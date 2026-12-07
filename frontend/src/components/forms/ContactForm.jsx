import { useState } from 'react'
import Button from '../common/Button'
import { submitEnquiry } from '../../services/api'
import { site } from '../../data/site'
import { useCourses } from '../../hooks/useCourses'

const initial = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  courseInterest: '',
  citizenship: '',
  message: '',
  privacyConsent: false,
}

export default function ContactForm() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const { courses } = useCourses()

  const update = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    const next = {}
    if (!form.firstName.trim()) next.firstName = 'First name is required.'
    if (!form.lastName.trim()) next.lastName = 'Last name is required.'
    if (!form.email.trim()) next.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address.'
    if (form.phone && form.phone.replace(/\D/g, '').length < 8) {
      next.phone = 'Enter a valid phone number.'
    }
    if (!form.courseInterest) next.courseInterest = 'Select a course of interest.'
    if (!form.citizenship) next.citizenship = 'Select citizenship / residency status.'
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please include a short message (at least 10 characters).'
    }
    if (!form.privacyConsent) next.privacyConsent = 'Privacy consent is required.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus(null)
    if (!validate()) return

    setSubmitting(true)
    try {
      const result = await submitEnquiry(form)
      const base = result.message || 'Enquiry saved successfully.'
      if (result.emailNotificationSent === true) {
        setStatus({
          type: 'success',
          message: `${base} ${result.emailMessage || 'Notification email sent.'}`,
        })
        setForm(initial)
      } else if (result.emailStatus === 'failed' && result.emailError) {
        setStatus({
          type: 'error',
          message: `${base} Notification email failed: ${result.emailError}`,
        })
      } else {
        setStatus({ type: 'success', message: base })
        setForm(initial)
      }
    } catch (err) {
      const networkFailed =
        err?.name === 'TypeError' || /failed to fetch|networkerror/i.test(String(err?.message))
      setStatus({
        type: 'info',
        message: networkFailed
          ? `Could not reach the enquiry server. Please email ${site.email} or call ${site.phone}.`
          : err?.message ||
            `We could not send your enquiry. Please email ${site.email} or call ${site.phone}.`,
      })
    } finally {
      setSubmitting(false)
    }
  }

  const fieldClass =
    'w-full rounded-xl border border-mist bg-white px-4 py-3 text-navy outline-none transition focus:border-royal focus:ring-2 focus:ring-royal/15'

  return (
    <form
      onSubmit={onSubmit}
      className="relative overflow-hidden rounded-[1.75rem] border border-mist bg-white p-6 shadow-soft md:p-8"
      noValidate
      aria-busy={submitting}
    >
      {submitting && (
        <div
          className="absolute inset-0 z-20 flex items-center justify-center bg-white/75"
          role="status"
          aria-label="Sending your enquiry"
        >
          <div
            className="h-10 w-10 animate-spin rounded-full border-[3px] border-mist border-t-royal"
            aria-hidden
          />
        </div>
      )}
      <h2 className="font-display text-3xl text-navy">Enquiry form</h2>
      <p className="mt-2 text-sm text-slate">
        Ask about a course, application process or campus visit. We respond during business hours.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className="mb-1.5 block text-sm font-semibold text-navy">
            First Name
          </label>
          <input
            id="firstName"
            className={fieldClass}
            value={form.firstName}
            onChange={(e) => update('firstName', e.target.value)}
          />
          {errors.firstName && <p className="mt-1 text-xs text-coral">{errors.firstName}</p>}
        </div>
        <div>
          <label htmlFor="lastName" className="mb-1.5 block text-sm font-semibold text-navy">
            Last Name
          </label>
          <input
            id="lastName"
            className={fieldClass}
            value={form.lastName}
            onChange={(e) => update('lastName', e.target.value)}
          />
          {errors.lastName && <p className="mt-1 text-xs text-coral">{errors.lastName}</p>}
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-navy">
            Email
          </label>
          <input
            id="email"
            type="email"
            className={fieldClass}
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
          />
          {errors.email && <p className="mt-1 text-xs text-coral">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-navy">
            Phone
          </label>
          <input
            id="phone"
            type="tel"
            className={fieldClass}
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
          />
          {errors.phone && <p className="mt-1 text-xs text-coral">{errors.phone}</p>}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="courseInterest" className="mb-1.5 block text-sm font-semibold text-navy">
            Course of Interest
          </label>
          <select
            id="courseInterest"
            className={fieldClass}
            value={form.courseInterest}
            onChange={(e) => update('courseInterest', e.target.value)}
          >
            <option value="">Select a course</option>
            {courses.map((course) => (
              <option key={course.id} value={course.title}>
                {course.title}
                {course.vetCode ? ` (${course.vetCode})` : ''}
              </option>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
          {errors.courseInterest && <p className="mt-1 text-xs text-coral">{errors.courseInterest}</p>}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="citizenship" className="mb-1.5 block text-sm font-semibold text-navy">
            Citizenship / Residency Status
          </label>
          <select
            id="citizenship"
            className={fieldClass}
            value={form.citizenship}
            onChange={(e) => update('citizenship', e.target.value)}
          >
            <option value="">Select status</option>
            <option value="Australian Citizen">Australian Citizen</option>
            <option value="Permanent Resident">Permanent Resident</option>
            <option value="International Student">International Student</option>
            <option value="Other">Other</option>
          </select>
          {errors.citizenship && <p className="mt-1 text-xs text-coral">{errors.citizenship}</p>}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-navy">
            Message
          </label>
          <textarea
            id="message"
            rows={5}
            className={fieldClass}
            value={form.message}
            onChange={(e) => update('message', e.target.value)}
          />
          {errors.message && <p className="mt-1 text-xs text-coral">{errors.message}</p>}
        </div>
      </div>

      <label className="mt-5 flex items-start gap-3 text-sm text-slate">
        <input
          type="checkbox"
          checked={form.privacyConsent}
          onChange={(e) => update('privacyConsent', e.target.checked)}
          className="mt-1"
        />
        <span>
          I consent to Menzies College collecting my details to respond to this enquiry in accordance
          with the college privacy policy.
        </span>
      </label>
      {errors.privacyConsent && <p className="mt-1 text-xs text-coral">{errors.privacyConsent}</p>}

      <Button type="submit" className="mt-6" variant="dark" disabled={submitting}>
        Send enquiry
      </Button>

      {status && (
        <p
          className={`mt-4 text-sm ${
            status.type === 'success'
              ? 'text-royal'
              : status.type === 'error'
                ? 'text-coral'
                : 'text-slate'
          }`}
        >
          {status.message}
        </p>
      )}
    </form>
  )
}
