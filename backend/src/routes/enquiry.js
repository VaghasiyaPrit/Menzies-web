import { Router } from 'express'
import { getPool, sql } from '../config/db.js'
import {
  contactIdFromProcedureResult,
  contactRowFromInsertResult,
  sendContactUsNotification,
} from '../services/contactUsMail.js'
import { contactEnquiryRateLimit } from '../middleware/contactRateLimit.js'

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
    const createBy = Number(process.env.CONTACT_US_CREATE_BY || 0)

    const result = await pool
      .request()
      .input('f_name', sql.VarChar(250), firstName.trim())
      .input('l_name', sql.VarChar(250), lastName.trim())
      .input('email', sql.VarChar(350), email.trim())
      .input('phone', sql.VarChar(15), phone ? String(phone).trim().slice(0, 15) : null)
      .input('course', sql.VarChar(750), courseInterest || null)
      .input('citizenship', sql.VarChar(550), citizenship || null)
      .input('msg', sql.NVarChar(sql.MAX), message.trim())
      .input('create_by', sql.Int, createBy)
      .execute('ins_contact_us_sp')

    const row = contactRowFromInsertResult(result)
    const id = row.contact_id ?? row.Contact_Id ?? contactIdFromProcedureResult(result)

    try {
      await sendContactUsNotification(row)
      return res.status(201).json({
        success: true,
        message: 'Enquiry saved successfully.',
        id,
        data: row || null,
        emailNotificationSent: true,
        emailStatus: 'sent',
        emailMessage: 'Notification email sent.',
      })
    } catch (mailErr) {
      const reason = mailErr?.message || 'EMAIL_DELIVERY_FAILED'
      const emailError =
        mailErr?.userMessage ||
        mailErr?.message ||
        'Notification email could not be sent.'
      console.error('[enquiry] mail failed', reason, emailError)
      if (reason === 'MISSING_CONTACT_RECORD' || reason === 'MISSING_CONTACT_ID') {
        return res.status(500).json({
          success: false,
          message: 'Enquiry was saved but contact record could not be loaded for email.',
          id,
          emailNotificationSent: false,
          emailStatus: 'failed',
          emailError,
        })
      }
      if (reason === 'SMTP_NOT_CONFIGURED') {
        console.error(
          '[enquiry] Set SMTP_USER and SMTP_PASS in httpdocs/.env or Plesk Environment Variables, then restart the app.',
        )
      }
      return res.status(201).json({
        success: true,
        message: 'Enquiry saved successfully.',
        id,
        data: row || null,
        emailNotificationSent: false,
        emailStatus: 'failed',
        emailError,
      })
    }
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

router.post('/', contactEnquiryRateLimit, createContactEnquiry)
router.post('/agent', createAgentEnquiry)

export default router
