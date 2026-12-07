import { Router } from 'express'
import { getOutlookMailCredentials, isSmtpConfigured } from '../services/contactUsMail.js'
import { loadBackendEnv } from '../config/loadEnv.js'

const router = Router()

/** Dev-only: where contact mail config breaks (no secrets returned). */
router.get('/', (_req, res) => {
  loadBackendEnv({ force: true })
  const user = process.env.SMTP_USER?.trim() || ''
  const fromDomainOk = user.toLowerCase().endsWith('@menzies.vic.edu.au')
  const creds = getOutlookMailCredentials()
  const graphId = process.env.AZURE_CLIENT_ID?.trim()
  const graphRefresh = Boolean(process.env.MAIL_GRAPH_REFRESH_TOKEN?.trim())
  const tenant = process.env.AZURE_TENANT_ID?.trim()

  const issues = []
  if (!user) issues.push('SMTP_USER is empty.')
  if (user && !fromDomainOk) {
    issues.push(`SMTP_USER must be noreply@menzies.vic.edu.au (got ${user}). Check backend/.env vs secrets.env load order.`)
  }
  if (!process.env.SMTP_PASS?.trim()) issues.push('SMTP_PASS is empty.')
  if (!creds && !isSmtpConfigured()) {
    issues.push('Mail credentials failed validation (Outlook sender + password).')
  }
  if (process.env.CONTACT_MAIL_VIA_GRAPH_ROPC !== 'false' && !graphRefresh && !graphId) {
    issues.push('Microsoft Graph enabled but AZURE_CLIENT_ID (or MAIL_GRAPH_REFRESH_TOKEN) is missing.')
  }
  if (!tenant && graphId) issues.push('AZURE_TENANT_ID missing in backend/env.')

  res.json({
    ok: issues.length === 0,
    contactMailConfigured: isSmtpConfigured(),
    from: user ? `${user.slice(0, 3)}…@${user.split('@')[1] || ''}` : null,
    notifyTo: process.env.CONTACT_US_NOTIFY_TO?.trim() || null,
    graph: {
      tenantConfigured: Boolean(tenant),
      clientIdConfigured: Boolean(graphId),
      refreshTokenConfigured: graphRefresh,
    },
    issues,
    submitFlow: [
      '1. Browser: ContactForm → POST /api/enquiry',
      '2. enquiry.js → DB save (ins_contact_us_sp)',
      '3. contactUsMail.js → Graph (if configured) then SMTP',
      '4. Response: emailNotificationSent + emailError',
    ],
  })
})

export default router