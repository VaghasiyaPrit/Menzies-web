import { loadBackendEnv } from '../config/loadEnv.js'

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function normalizeSmtpEnv(value) {
  return String(value ?? '')
    .replace(/^\uFEFF/, '')
    .trim()
}

function createMailError(code, userMessage) {
  const err = new Error(code)
  err.userMessage = userMessage
  return err
}

let lastGraphTokenError = ''

function smtpResponseToUserMessage(err) {
  const raw = String(err?.response || err?.message || '').trim()
  if (/basic authentication is disabled/i.test(raw)) {
    return 'Outlook blocked SMTP login (535 basic authentication disabled). Enable Authenticated SMTP on noreply@menzies.vic.edu.au or set AZURE_CLIENT_ID for Microsoft Graph on the server.'
  }
  if (raw) {
    return raw.length > 280 ? `${raw.slice(0, 277)}…` : raw
  }
  return err?.code
    ? `Mail server error (${err.code}).`
    : 'Notification email could not be sent.'
}

export function isSmtpConfigured() {
  loadBackendEnv({ force: true })
  return Boolean(getOutlookMailCredentials() || getSmtpConfig())
}

export function getOutlookMailCredentials() {
  const user = normalizeSmtpEnv(process.env.SMTP_USER)
  const pass = normalizeSmtpEnv(process.env.SMTP_PASS).replace(/\s/g, '')
  if (!user || !pass || !assertOutlookSenderEmail(user)) {
    return null
  }
  return { user, pass }
}

function isGraphRocpConfigured() {
  const creds = getOutlookMailCredentials()
  return Boolean(
    creds &&
      normalizeSmtpEnv(process.env.AZURE_TENANT_ID) &&
      normalizeSmtpEnv(process.env.AZURE_CLIENT_ID),
  )
}

function assertOutlookSenderEmail(address) {
  const normalized = String(address || '').trim().toLowerCase()
  if (!normalized || normalized.includes('gmail.com')) {
    return false
  }
  return normalized.endsWith('@menzies.vic.edu.au')
}

function getSmtpConfig() {
  const user = normalizeSmtpEnv(process.env.SMTP_USER)
  const pass = normalizeSmtpEnv(process.env.SMTP_PASS).replace(/\s/g, '')
  if (!user || !pass || !assertOutlookSenderEmail(user)) {
    return null
  }
  const host = (process.env.SMTP_HOST || 'smtp.office365.com').trim().toLowerCase()
  if (host.includes('gmail.com')) {
    return null
  }
  const port = Number(process.env.SMTP_PORT || 587)
  return {
    host: process.env.SMTP_HOST || 'smtp.office365.com',
    port,
    /** C# SmtpClient: Port 587 + EnableSsl = STARTTLS (not implicit SSL on 465). */
    secure: port === 465,
    auth: { user, pass },
  }
}

function getMailFromAddress() {
  const smtpUser = normalizeSmtpEnv(process.env.SMTP_USER)
  const fromName = normalizeSmtpEnv(process.env.SMTP_FROM_NAME) || 'Menzies College'
  return `"${fromName}" <${smtpUser}>`
}

function buildGraphSendPayload(mailOptions) {
  const toList = [mailOptions.to].flat().filter(Boolean)
  const bccList = mailOptions.bcc ? [mailOptions.bcc].flat().filter(Boolean) : []

  return {
    message: {
      subject: mailOptions.subject,
      body: {
        contentType: mailOptions.html ? 'HTML' : 'Text',
        content: mailOptions.html || mailOptions.text || '',
      },
      toRecipients: toList.map((address) => ({
        emailAddress: { address: String(address).trim() },
      })),
      ...(bccList.length && {
        bccRecipients: bccList.map((address) => ({
          emailAddress: { address: String(address).trim() },
        })),
      }),
      ...(mailOptions.replyTo && {
        replyTo: [{ emailAddress: { address: String(mailOptions.replyTo).trim() } }],
      }),
    },
    saveToSentItems: false,
  }
}

async function getMicrosoftGraphAccessToken(bodyParams) {
  const tenantId = normalizeSmtpEnv(process.env.AZURE_TENANT_ID)
  if (!tenantId) {
    throw new Error('GRAPH_TENANT_MISSING')
  }
  const tokenRes = await fetch(
    `https://login.microsoftonline.com/${encodeURIComponent(tenantId)}/oauth2/v2.0/token`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(bodyParams),
    },
  )
  const tokenData = await tokenRes.json().catch(() => ({}))
  if (!tokenRes.ok) {
    lastGraphTokenError =
      tokenData.error_description || tokenData.error || 'Microsoft Graph token request failed.'
    console.error('[contact-us-mail] Graph token failed', tokenData.error, lastGraphTokenError)
    throw createMailError('GRAPH_TOKEN_FAILED', lastGraphTokenError)
  }
  return tokenData.access_token
}

async function postGraphSendMail(accessToken, mailOptions, sendAsUser) {
  const endpoint = sendAsUser
    ? `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(sendAsUser)}/sendMail`
    : 'https://graph.microsoft.com/v1.0/me/sendMail'
  const sendRes = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(buildGraphSendPayload(mailOptions)),
  })
  if (!sendRes.ok) {
    const detail = await sendRes.text().catch(() => '')
    console.error('[contact-us-mail] Graph send failed', sendRes.status, detail.slice(0, 500))
    throw createMailError(
      'EMAIL_DELIVERY_FAILED',
      'Microsoft Graph rejected the send request. Check Mail.Send permission and admin consent.',
    )
  }
}

async function sendViaMicrosoftGraphRefreshToken(mailOptions) {
  const clientId = normalizeSmtpEnv(process.env.AZURE_CLIENT_ID)
  const refreshToken = normalizeSmtpEnv(process.env.MAIL_GRAPH_REFRESH_TOKEN)
  if (!clientId || !refreshToken) {
    throw new Error('GRAPH_REFRESH_NOT_CONFIGURED')
  }
  const accessToken = await getMicrosoftGraphAccessToken({
    client_id: clientId,
    grant_type: 'refresh_token',
    refresh_token: refreshToken,
    scope: 'https://graph.microsoft.com/Mail.Send offline_access',
  })
  await postGraphSendMail(accessToken, mailOptions)
}

async function sendViaMicrosoftGraphAppOnly(mailOptions, fromUser) {
  const clientId = normalizeSmtpEnv(process.env.AZURE_CLIENT_ID)
  const clientSecret =
    normalizeSmtpEnv(process.env.AZURE_CLIENT_SECRET).replace(/\s/g, '') ||
    normalizeSmtpEnv(process.env.SMTP_PASS).replace(/\s/g, '')
  if (!clientId || !clientSecret) {
    throw new Error('GRAPH_APP_NOT_CONFIGURED')
  }
  const accessToken = await getMicrosoftGraphAccessToken({
    client_id: clientId,
    client_secret: clientSecret,
    grant_type: 'client_credentials',
    scope: 'https://graph.microsoft.com/.default',
  })
  await postGraphSendMail(accessToken, mailOptions, fromUser)
}

async function sendViaMicrosoftGraphRocp(mailOptions) {
  const tenantId = normalizeSmtpEnv(process.env.AZURE_TENANT_ID)
  const clientId = normalizeSmtpEnv(process.env.AZURE_CLIENT_ID)
  const username = normalizeSmtpEnv(process.env.SMTP_USER)
  const password = normalizeSmtpEnv(process.env.SMTP_PASS).replace(/\s/g, '')
  if (!tenantId || !clientId || !username || !password) {
    throw new Error('GRAPH_ROCP_NOT_CONFIGURED')
  }

  const accessToken = await getMicrosoftGraphAccessToken({
    client_id: clientId,
    grant_type: 'password',
    username,
    password,
    scope: 'openid profile offline_access https://graph.microsoft.com/Mail.Send',
  })
  await postGraphSendMail(accessToken, mailOptions)
}

async function sendViaMicrosoftGraphWithoutSmtp(mailOptions, fromUser) {
  if (normalizeSmtpEnv(process.env.MAIL_GRAPH_REFRESH_TOKEN)) {
    await sendViaMicrosoftGraphRefreshToken(mailOptions)
    return 'graph-refresh'
  }
  if (normalizeSmtpEnv(process.env.AZURE_CLIENT_ID)) {
    try {
      await sendViaMicrosoftGraphAppOnly(mailOptions, fromUser)
      return 'graph-app'
    } catch (appErr) {
      console.error('[contact-us-mail] Graph app-only failed', appErr?.message || appErr)
    }
    if (isGraphRocpConfigured()) {
      await sendViaMicrosoftGraphRocp(mailOptions)
      return 'graph-ropc'
    }
  }
  throw createMailError(
    'GRAPH_NOT_CONFIGURED',
    normalizeSmtpEnv(process.env.AZURE_CLIENT_ID)
      ? 'Microsoft Graph mail failed. Check app password, Mail.Send permission, and admin consent.'
      : 'Microsoft Graph is not configured. Set AZURE_CLIENT_ID in server .env (Azure App Registration with Mail.Send).',
  )
}

async function sendViaOffice365DirectSend(mailOptions) {
  const host =
    normalizeSmtpEnv(process.env.SMTP_DIRECT_HOST) || 'menzies-vic-edu-au.mail.eo.outlook.com'
  const port = Number(process.env.SMTP_DIRECT_PORT || 25)
  const nodemailer = await loadNodemailer()
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: false,
    tls: { minVersion: 'TLSv1.2' },
    connectionTimeout: 25_000,
    greetingTimeout: 25_000,
  })

  const trySend = (options) => transporter.sendMail(options)
  try {
    await trySend(mailOptions)
  } catch (err) {
    if (!mailOptions.bcc) {
      throw err
    }
    await trySend({ ...mailOptions, bcc: undefined })
  }
}

let transporterPromise = null
let transporterCacheKey = null
let nodemailerLoadPromise = null

function getTransporterCacheKey(config) {
  return `${config.host}|${config.port}|${config.secure}|${config.auth.user}|${config.auth.pass}`
}

function resetTransporter() {
  transporterPromise = null
  transporterCacheKey = null
}

function loadNodemailer() {
  if (!nodemailerLoadPromise) {
    nodemailerLoadPromise = import('nodemailer')
      .then((mod) => mod.default)
      .catch(() => {
        nodemailerLoadPromise = null
        throw new Error('NODEMAILER_NOT_INSTALLED')
      })
  }
  return nodemailerLoadPromise
}

async function getTransporter() {
  const config = getSmtpConfig()
  if (!config) {
    throw new Error('SMTP_NOT_CONFIGURED')
  }
  const cacheKey = getTransporterCacheKey(config)
  if (!transporterPromise || transporterCacheKey !== cacheKey) {
    const nodemailer = await loadNodemailer()
    transporterPromise = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      requireTLS: !config.secure,
      auth: config.auth,
      authMethod: 'LOGIN',
      connectionTimeout: Number(process.env.SMTP_TIMEOUT || 30_000),
      greetingTimeout: Number(process.env.SMTP_TIMEOUT || 30_000),
      tls: { minVersion: 'TLSv1.2' },
    })
    transporterCacheKey = cacheKey
  }
  return transporterPromise
}

function rowField(row, ...keys) {
  for (const key of keys) {
    if (row[key] != null && String(row[key]).trim() !== '') {
      return row[key]
    }
  }
  const lower = {}
  for (const [k, v] of Object.entries(row)) {
    lower[k.toLowerCase()] = v
  }
  for (const key of keys) {
    const v = lower[key.toLowerCase()]
    if (v != null && String(v).trim() !== '') {
      return v
    }
  }
  return undefined
}

function normalizeContactRecord(row) {
  if (!row || typeof row !== 'object') {
    throw new Error('MISSING_CONTACT_RECORD')
  }

  const fName = rowField(row, 'f_name', 'F_name', 'firstName')
  const lName = rowField(row, 'l_name', 'L_name', 'lastName')
  const name =
    rowField(row, 'name', 'Name') ??
    [fName, lName].filter((part) => part != null && String(part).trim()).join(' ').trim()

  return {
    name: name || '—',
    email: rowField(row, 'email', 'Email') != null ? String(rowField(row, 'email', 'Email')).trim() : '',
    phone:
      rowField(row, 'phone', 'Phone') != null && String(rowField(row, 'phone', 'Phone')).trim()
        ? String(rowField(row, 'phone', 'Phone')).trim()
        : '—',
    course:
      rowField(row, 'course', 'Course') != null && String(rowField(row, 'course', 'Course')).trim()
        ? String(rowField(row, 'course', 'Course')).trim()
        : '—',
    citizenship:
      rowField(row, 'citizenship', 'Citizenship') != null &&
      String(rowField(row, 'citizenship', 'Citizenship')).trim()
        ? String(rowField(row, 'citizenship', 'Citizenship')).trim()
        : '—',
    msg: rowField(row, 'msg', 'Msg', 'message', 'Message') != null
      ? String(rowField(row, 'msg', 'Msg', 'message', 'Message'))
      : '',
  }
}

export function pickContactRowFromProcedureResult(result) {
  const sets = []
  if (Array.isArray(result?.recordsets) && result.recordsets.length) {
    for (const set of result.recordsets) {
      if (Array.isArray(set) && set.length) sets.push(set)
    }
  }
  if (Array.isArray(result?.recordset) && result.recordset.length) {
    sets.push(result.recordset)
  }

  for (const set of sets) {
    const row = set[0]
    if (!row || typeof row !== 'object') continue
    const email = rowField(row, 'email', 'Email')
    const msg = rowField(row, 'msg', 'Msg', 'message', 'Message')
    const name = rowField(row, 'name', 'Name')
    const fName = rowField(row, 'f_name', 'F_name')
    if (email != null || msg != null || name != null || fName != null) {
      return row
    }
  }

  return result?.recordset?.[0] ?? null
}

/** Mail uses only the row returned by ins_contact_us_sp (end exec sel inside SP). No extra procedure in Node. */
export function contactRowFromInsertResult(insertResult) {
  const row = pickContactRowFromProcedureResult(insertResult)
  if (!row) {
    throw new Error('MISSING_CONTACT_RECORD')
  }

  if (contactIdFromProcedureResult(insertResult) == null) {
    throw new Error('MISSING_CONTACT_ID')
  }

  const hasEmail = rowField(row, 'email', 'Email') != null
  const hasMsg = rowField(row, 'msg', 'Msg', 'message', 'Message') != null
  if (!hasEmail && !hasMsg) {
    throw new Error('MISSING_CONTACT_RECORD')
  }

  return row
}

export function contactIdFromProcedureResult(result) {
  const row = pickContactRowFromProcedureResult(result)
  const fromRow = row?.contact_id ?? row?.Contact_Id ?? row?.id
  if (fromRow != null) return Number(fromRow)

  const sets = Array.isArray(result?.recordsets) ? result.recordsets : []
  if (Array.isArray(result?.recordset) && result.recordset.length) {
    sets.push(result.recordset)
  }

  for (const set of sets) {
    for (const item of set || []) {
      const id = item?.contact_id ?? item?.Contact_Id ?? item?.id
      if (id != null) return Number(id)
    }
  }
  return null
}

function buildContactUsHtml({ name, email, phone, course, citizenship, msg }) {
  const rows = [
    ['Name', name],
    ['Email', email],
    ['Phone', phone],
    ['Course', course],
    ['Citizenship', citizenship],
    ['Message', msg || '—', true],
  ]

  const tableRows = rows
    .map(([label, value, isMessage]) => {
      const valueStyle = isMessage
        ? 'padding:12px 16px;border-bottom:none;color:#0f1729;font-size:14px;line-height:1.7;font-weight:400;vertical-align:top;white-space:pre-wrap;'
        : 'padding:12px 16px;border-bottom:1px solid #e5eaf0;color:#0f1729;font-size:14px;font-weight:600;vertical-align:top;'
      const labelStyle = isMessage
        ? 'padding:12px 16px;border-bottom:none;color:#64748b;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;width:34%;vertical-align:top;'
        : 'padding:12px 16px;border-bottom:1px solid #e5eaf0;color:#64748b;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;width:34%;vertical-align:top;'
      return `
        <tr>
          <td style="${labelStyle}">${escapeHtml(label)}</td>
          <td style="${valueStyle}">${escapeHtml(value)}</td>
        </tr>`
    })
    .join('')

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <title>New Contact Us enquiry — Menzies College</title>
</head>
<body style="margin:0;padding:0;background:#eef1f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;-webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef1f6;padding:40px 20px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 8px 40px rgba(15,23,41,0.07);">
          <tr>
            <td align="center" style="background:#101d35;padding:18px 28px 16px;border-bottom:3px solid #c45c4a;text-align:center;">
              <img
                src="https://website.menzies.vic.edu.au/img/cropped-MENZIES-LOGO-04-1-240x80.png"
                alt="Menzies College"
                width="168"
                height="56"
                style="display:block;border:0;outline:none;max-width:168px;height:auto;margin:0 auto 10px;"
              />
              <p style="margin:0 0 4px;font-size:10px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:#94b8d9;text-align:center;">Website contact form</p>
              <h1 style="margin:0;font-size:20px;font-weight:700;line-height:1.2;color:#ffffff;text-align:center;">New enquiry received</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 36px 12px;">
              <p style="margin:0;font-size:15px;line-height:1.65;color:#475569;">
                A prospective student or visitor has submitted an enquiry through the Menzies College website. Use <strong style="color:#1e293b;">Reply</strong> on this email to respond directly to them.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 36px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;border:1px solid #e5eaf0;border-radius:12px;overflow:hidden;">
                <tr>
                  <td colspan="2" style="padding:14px 16px;background:#1a365d;">
                    <p style="margin:0;font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#ffffff;">Enquiry details</p>
                  </td>
                </tr>
                ${tableRows}
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:0 36px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #e5eaf0;">
                <tr>
                  <td style="padding:20px 0 0;">
                    <p style="margin:0;font-size:12px;line-height:1.6;color:#94a3b8;text-align:center;">
                      New Contact Us Enquiry &ndash; Menzies College Website<br />
                      <span style="color:#cbd5e1;">Please do not forward this email externally without reviewing personal data.</span>
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

function buildContactUsText({ name, email, phone, course, citizenship, msg }) {
  return [
    'New Contact Us enquiry — Menzies College',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Course: ${course}`,
    `Citizenship: ${citizenship}`,
    '',
    'Message:',
    msg || '—',
  ]
    .filter(Boolean)
    .join('\n')
}

export async function sendContactUsNotification(dbRow) {
  loadBackendEnv({ force: true })
  if (!getOutlookMailCredentials() && !getSmtpConfig()) {
    throw createMailError(
      'SMTP_NOT_CONFIGURED',
      'Mail is not configured on the server (SMTP_USER / SMTP_PASS missing in .env).',
    )
  }

  const record = normalizeContactRecord(dbRow)

  const smtpUser = normalizeSmtpEnv(process.env.SMTP_USER)
  const notifyTo =
    normalizeSmtpEnv(process.env.CONTACT_US_NOTIFY_TO) || 'info@menzies.vic.edu.au'
  if (!notifyTo || !smtpUser) {
    throw createMailError('SMTP_NOT_CONFIGURED', 'Mail sender address is not configured (SMTP_USER).')
  }

  const preferGraph = process.env.CONTACT_MAIL_VIA_GRAPH_ROPC !== 'false'
  const smtpFallback = process.env.CONTACT_MAIL_SMTP_FALLBACK !== 'false'

  const subject = `Contact Us: ${record.name}`

  const mailOptions = {
    from: getMailFromAddress(),
    to: notifyTo,
    bcc: normalizeSmtpEnv(process.env.CONTACT_US_BCC) || 'vaghasiyaprit799@gmail.com',
    subject,
    text: buildContactUsText(record),
    html: buildContactUsHtml(record),
  }

  const sendOnceSmtp = async () => {
    const transporter = await getTransporter()
    await transporter.sendMail(mailOptions)
  }

  if (preferGraph) {
    try {
      const mode = await sendViaMicrosoftGraphWithoutSmtp(mailOptions, smtpUser)
      console.log(`[contact-us-mail] Sent via Microsoft Graph (${mode}, no SMTP).`)
      return
    } catch (graphErr) {
      console.error(
        '[contact-us-mail] Graph send failed',
        graphErr?.message || graphErr,
      )
      if (!smtpFallback) {
        throw graphErr?.userMessage
          ? graphErr
          : createMailError(
              'EMAIL_DELIVERY_FAILED',
              graphErr?.message === 'GRAPH_NOT_CONFIGURED'
                ? 'Microsoft Graph is not configured. Set AZURE_CLIENT_ID in server .env.'
                : lastGraphTokenError || 'Microsoft Graph mail failed.',
            )
      }
    }
  }

  if (!getSmtpConfig()) {
    throw createMailError(
      'EMAIL_DELIVERY_FAILED',
      'SMTP mail is unavailable and Microsoft Graph did not send the message.',
    )
  }

  try {
    await sendOnceSmtp()
  } catch (err) {
    if (err?.code === 'EAUTH') {
      resetTransporter()
      const smtpDetail = err?.response || err?.message || ''
      console.error('[contact-us-mail] Outlook SMTP auth failed', err?.responseCode, smtpDetail)
      if (assertOutlookSenderEmail(smtpUser) && process.env.SMTP_DIRECT_SEND_FALLBACK !== 'false') {
        try {
          await sendViaOffice365DirectSend(mailOptions)
          console.log('[contact-us-mail] Sent via Office 365 Direct Send (Outlook, no SMTP password).')
          return
        } catch (directErr) {
          console.error(
            '[contact-us-mail] Direct Send failed',
            directErr?.code || 'SEND_FAILED',
            directErr?.response || directErr?.message,
          )
        }
      }
      try {
        const mode = await sendViaMicrosoftGraphWithoutSmtp(mailOptions, smtpUser)
        console.log(`[contact-us-mail] Sent via Microsoft Graph fallback (${mode}).`)
        return
      } catch (graphErr) {
        console.error('[contact-us-mail] Graph fallback failed', graphErr?.message || graphErr)
      }
      throw createMailError('EMAIL_DELIVERY_FAILED', smtpResponseToUserMessage(err))
    }
    const smtpDetail = err?.response || err?.message || ''
    console.error(
      '[contact-us-mail] Outlook SMTP error',
      err?.code || 'SEND_FAILED',
      err?.responseCode,
      smtpDetail,
    )
    throw createMailError('EMAIL_DELIVERY_FAILED', smtpResponseToUserMessage(err))
  }
}