import { Router } from 'express'
import { getPool, sql } from '../config/db.js'

const router = Router()

export async function createContactEnquiry(req, res) {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      courseInterest,
      citizenship,
      message,
      privacyConsent,
    } = req.body || {}

    if (!firstName || !lastName || !email || !message || !privacyConsent) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields.',
      })
    }

    const pool = getPool()
    const result = await pool
      .request()
      .input('type', sql.NVarChar(20), 'contact')
      .input('firstName', sql.NVarChar(100), firstName)
      .input('lastName', sql.NVarChar(100), lastName)
      .input('name', sql.NVarChar(150), null)
      .input('agency', sql.NVarChar(150), null)
      .input('email', sql.NVarChar(150), email)
      .input('phone', sql.NVarChar(50), phone || null)
      .input('courseInterest', sql.NVarChar(150), courseInterest || null)
      .input('citizenship', sql.NVarChar(100), citizenship || null)
      .input('country', sql.NVarChar(100), null)
      .input('message', sql.NVarChar(sql.MAX), message)
      .input('privacyConsent', sql.Bit, privacyConsent ? 1 : 0)
      .query(`
        INSERT INTO Enquiries
          (type, firstName, lastName, name, agency, email, phone, courseInterest, citizenship, country, message, privacyConsent)
        OUTPUT INSERTED.id
        VALUES
          (@type, @firstName, @lastName, @name, @agency, @email, @phone, @courseInterest, @citizenship, @country, @message, @privacyConsent)
      `)

    return res.status(201).json({
      success: true,
      message: 'Enquiry received',
      id: result.recordset[0]?.id,
    })
  } catch (error) {
    console.error('[enquiry]', error)
    return res.status(500).json({
      success: false,
      message: 'Could not save enquiry.',
    })
  }
}

export async function createAgentEnquiry(req, res) {
  try {
    const { name, agency, email, phone, country, message } = req.body || {}

    if (!name || !agency || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields.',
      })
    }

    const pool = getPool()
    const result = await pool
      .request()
      .input('type', sql.NVarChar(20), 'agent')
      .input('firstName', sql.NVarChar(100), null)
      .input('lastName', sql.NVarChar(100), null)
      .input('name', sql.NVarChar(150), name)
      .input('agency', sql.NVarChar(150), agency)
      .input('email', sql.NVarChar(150), email)
      .input('phone', sql.NVarChar(50), phone || null)
      .input('courseInterest', sql.NVarChar(150), null)
      .input('citizenship', sql.NVarChar(100), null)
      .input('country', sql.NVarChar(100), country || null)
      .input('message', sql.NVarChar(sql.MAX), message)
      .input('privacyConsent', sql.Bit, null)
      .query(`
        INSERT INTO Enquiries
          (type, firstName, lastName, name, agency, email, phone, courseInterest, citizenship, country, message, privacyConsent)
        OUTPUT INSERTED.id
        VALUES
          (@type, @firstName, @lastName, @name, @agency, @email, @phone, @courseInterest, @citizenship, @country, @message, @privacyConsent)
      `)

    return res.status(201).json({
      success: true,
      message: 'Agent enquiry received.',
      id: result.recordset[0]?.id,
    })
  } catch (error) {
    console.error('[agent-enquiry]', error)
    return res.status(500).json({
      success: false,
      message: 'Could not save agent enquiry.',
    })
  }
}

router.post('/', createContactEnquiry)
router.post('/agent', createAgentEnquiry)

export default router
