import { Router } from 'express'
import { isDbConnected } from '../config/db.js'

const router = Router()

router.get('/', (_req, res) => {
  res.json({
    ok: true,
    service: 'menzies-backend',
    database: isDbConnected() ? 'connected' : 'disconnected',
  })
})

export default router
