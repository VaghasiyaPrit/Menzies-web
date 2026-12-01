import { Router } from 'express'
import { getPool } from '../config/db.js'

const router = Router()

router.get('/', async (_req, res) => {
  try {
    const pool = getPool()
    const result = await pool.request().execute('dis_tearm_condition_sp')

    return res.json({
      success: true,
      data: result.recordset || [],
      count: result.recordset?.length || 0,
    })
  } catch (error) {
    console.error('[dis_tearm_condition_sp]', error)
    return res.status(500).json({
      success: false,
      message: 'Could not fetch terms and conditions.',
      error: error.message,
    })
  }
})

export default router
