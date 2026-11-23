import { useState } from 'react'
import SEO from '../../components/common/SEO'
import PageHero from '../../components/common/PageHero'
import Reveal from '../../components/animations/Reveal'
import Button from '../../components/common/Button'
import { submitAgentEnquiry } from '../../services/api'
import { site } from '../../data/site'

const initial = {
  name: '',
  agency: '',
  email: '',
  phone: '',
  country: '',
  message: '',
}

export default function AgentsPage() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Name is required.'
    if (!form.agency.trim()) next.agency = 'Agency name is required.'
    if (!form.email.trim()) next.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email.'
    if (!form.message.trim()) next.message = 'Message is required.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus(null)
    if (!validate()) return

    setSubmitting(true)
    try {
      const result = await submitAgentEnquiry(form)
      setStatus({ type: 'success', message: result.message })
      setForm(initial)
    } catch {
      setStatus({
        type: 'info',
        message: `Form validated. The API endpoint is not connected yet. Please email ${site.email} with your agency enquiry.`,
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <SEO
        title="Education Agents"
        description="Partner with Menzies College of Nursing & Health as an education agent. Enquire about representation and student pathways."
        path="/about/agents"
      />
      <PageHero
        eyebrow="Partnerships"
        title="Education Agents"
        description="We welcome enquiries from education agents supporting prospective students into vocational pathways at Menzies."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'About Us', path: '/about/welcome' },
          { label: 'Education Agents' },
        ]}
      />

      <section className="section-pad bg-ivory">
        <div className="container-premium grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Work with Menzies</p>
            <h2 className="display-title mt-4">Supporting informed student choices.</h2>
            <p className="mt-5 text-slate">
              Education agents play an important role in helping students understand course options,
              entry requirements and life in Australia. Contact us for verified course information,
              campus details and partnership discussions.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-navy">
              <li>RTO {site.rto} · CRICOS {site.cricos}</li>
              <li>Email: {site.email}</li>
              <li>Phone: {site.phone}</li>
            </ul>
            <div className="mt-8">
              <Button href={`mailto:${site.email}`} variant="secondary">
                Email Admissions
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} className="rounded-[1.75rem] border border-mist bg-white p-6 shadow-soft md:p-8" noValidate>
              <h3 className="font-display text-2xl text-navy">Agent enquiry</h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  { name: 'name', label: 'Full name', type: 'text' },
                  { name: 'agency', label: 'Agency name', type: 'text' },
                  { name: 'email', label: 'Email', type: 'email' },
                  { name: 'phone', label: 'Phone', type: 'tel' },
                  { name: 'country', label: 'Country', type: 'text', full: true },
                ].map((field) => (
                  <div key={field.name} className={field.full ? 'sm:col-span-2' : ''}>
                    <label className="mb-1.5 block text-sm font-semibold text-navy" htmlFor={field.name}>
                      {field.label}
                    </label>
                    <input
                      id={field.name}
                      type={field.type}
                      value={form[field.name]}
                      onChange={(e) => setForm((prev) => ({ ...prev, [field.name]: e.target.value }))}
                      className="w-full rounded-xl border border-mist px-4 py-3 outline-none focus:border-royal"
                    />
                    {errors[field.name] && (
                      <p className="mt-1 text-xs text-coral">{errors[field.name]}</p>
                    )}
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-semibold text-navy" htmlFor="message">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                    className="w-full rounded-xl border border-mist px-4 py-3 outline-none focus:border-royal"
                  />
                  {errors.message && <p className="mt-1 text-xs text-coral">{errors.message}</p>}
                </div>
              </div>
              <Button type="submit" className="mt-6" variant="dark" disabled={submitting}>
                {submitting ? 'Sending…' : 'Submit enquiry'}
              </Button>
              {status && (
                <p
                  className={`mt-4 text-sm ${
                    status.type === 'success' ? 'text-royal' : 'text-slate'
                  }`}
                >
                  {status.message}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </section>
    </>
  )
}
