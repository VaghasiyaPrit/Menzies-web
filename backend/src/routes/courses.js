import { Router } from 'express'
import { getPool, sql } from '../config/db.js'

const router = Router()

router.get('/', async (req, res) => {
  try {
    const programmeId = Number(req.query.programme_id)

    if (!programmeId) {
      return res.status(400).json({
        success: false,
        message: 'programme_id is required. Example: /api/courses?programme_id=1',
      })
    }

    const pool = getPool()
    const result = await pool
      .request()
      .input('programme_id', sql.Int, programmeId)
      .execute('dis_course_sp')

    return res.json({
      success: true,
      programme_id: programmeId,
      data: result.recordset || [],
      count: result.recordset?.length || 0,
    })
  } catch (error) {
    console.error('[dis_course_sp]', error)
    return res.status(500).json({
      success: false,
      message: 'Could not fetch courses.',
      error: error.message,
    })
  }
})

export default router
