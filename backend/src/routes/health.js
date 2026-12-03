import { Router } from 'express'
import { isDbConnected } from '../config/db.js'
import { isSmtpConfigured } from '../services/contactUsMail.js'

const router = Router()

router.get('/', (_req, res) => {
  const smtpReady = isSmtpConfigured()
  res.json({
    ok: true,
    service: 'menzies-backend',
    database: isDbConnected() ? 'connected' : 'disconnected',
    contactMail: smtpReady ? 'configured' : 'missing-smtp-env',
  })
})

export default router
