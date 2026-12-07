/**
 * One-time sign-in for Microsoft Graph mail (no SMTP).
 * 1) Set AZURE_TENANT_ID (in env) + AZURE_CLIENT_ID + SMTP_USER in .env
 * 2) node scripts/graph-mail-login.mjs
 * 3) Open the URL, sign in as the mailbox (e.g. noreply@), paste MAIL_GRAPH_REFRESH_TOKEN into .env
 */
import '../src/config/loadEnv.js'

const tenantId = process.env.AZURE_TENANT_ID?.trim()
const clientId = process.env.AZURE_CLIENT_ID?.trim()

if (!tenantId || !clientId) {
  console.error('Set AZURE_TENANT_ID (env file) and AZURE_CLIENT_ID (.env) first.')
  process.exit(1)
}

const deviceRes = await fetch(
  `https://login.microsoftonline.com/${encodeURIComponent(tenantId)}/oauth2/v2.0/devicecode`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: clientId,
      scope: 'openid profile offline_access https://graph.microsoft.com/Mail.Send',
    }),
  },
)
const device = await deviceRes.json()
if (!deviceRes.ok) {
  console.error('Device code failed:', device.error, device.error_description)
  process.exit(1)
}

console.log(device.message)
console.log(`\nVerification URL: ${device.verification_uri}\nCode: ${device.user_code}\n`)

const deadline = Date.now() + Number(device.expires_in || 900) * 1000
let tokenData = null

while (Date.now() < deadline) {
  await new Promise((r) => setTimeout(r, Number(device.interval || 5) * 1000))
  const tokenRes = await fetch(
    `https://login.microsoftonline.com/${encodeURIComponent(tenantId)}/oauth2/v2.0/token`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'urn:ietf:params:oauth:grant-type:device_code',
        client_id: clientId,
        device_code: device.device_code,
      }),
    },
  )
  tokenData = await tokenRes.json()
  if (tokenRes.ok && tokenData.refresh_token) {
    console.log('\nAdd to .env:\n')
    console.log(`MAIL_GRAPH_REFRESH_TOKEN=${tokenData.refresh_token}`)
    process.exit(0)
  }
  if (tokenData.error && tokenData.error !== 'authorization_pending') {
    console.error('Token error:', tokenData.error, tokenData.error_description)
    process.exit(1)
  }
}

console.error('Timed out waiting for sign-in.')
process.exit(1)