import { Router } from 'express'
import { getPool, sql } from '../config/db.js'

const router = Router()

router.get('/', async (req, res) => {
  try {
    const courseId = Number(req.query.course_id)

    if (!courseId) {
      return res.status(400).json({
        success: false,
        message: 'course_id is required. Example: /api/course-detail?course_id=1',
      })
    }

    const pool = getPool()
    const result = await pool
      .request()
      .input('course_id', sql.Int, courseId)
      .execute('sel_course_sp')

    return res.json({
      success: true,
      course_id: courseId,
      data: result.recordset?.[0] || null,
      rows: result.recordset || [],
      count: result.recordset?.length || 0,
    })
  } catch (error) {
    console.error('[sel_course_sp]', error)
    return res.status(500).json({
      success: false,
      message: 'Could not fetch course detail.',
      error: error.message,
    })
  }
})

export default router
