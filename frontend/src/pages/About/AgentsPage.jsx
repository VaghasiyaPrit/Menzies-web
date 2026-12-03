import { useState } from 'react'
import { FileText, ArrowUpRight } from 'lucide-react'
import SEO from '../../components/common/SEO'
import PageHero from '../../components/common/PageHero'
import Reveal from '../../components/animations/Reveal'
import Button from '../../components/common/Button'
import { submitAgentEnquiry } from '../../services/api'
import { useEducationAgents } from '../../hooks/useEducationAgents'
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
  const { agents, loading: agentsLoading, error: agentsError } = useEducationAgents()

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
    } catch (err) {
      const networkFailed =
        err?.name === 'TypeError' || /failed to fetch|networkerror/i.test(String(err?.message))
      setStatus({
        type: 'info',
        message: networkFailed
          ? `Could not reach the enquiry server. Please email ${site.email} or call ${site.phone}.`
          : err?.message ||
            `We could not submit your agency enquiry. Please email ${site.email} or call ${site.phone}.`,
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

            <div className="mt-8 overflow-hidden rounded-[1.5rem] border border-royal/15 bg-gradient-to-br from-lavender/70 via-white to-white p-5 shadow-soft ring-1 ring-royal/10 md:p-6">
              <div className="flex items-center gap-3">
                <span className="h-px flex-1 bg-royal/20" aria-hidden />
                <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.2em] text-royal">
                  Approved agents
                </p>
                <span className="h-px flex-1 bg-royal/20" aria-hidden />
              </div>

              <div className="mt-5">
                {agentsLoading && (
                  <div className="h-[4.75rem] animate-pulse rounded-2xl bg-lavender/55" aria-hidden />
                )}
                {!agentsLoading && agentsError && (
                  <p className="rounded-2xl border border-mist bg-white px-5 py-4 text-sm text-slate">
                    {agentsError}
                  </p>
                )}
                {!agentsLoading && !agentsError && agents.length === 0 && (
                  <p className="rounded-2xl border border-dashed border-mist bg-white px-5 py-4 text-sm text-slate">
                    The approved agents list is not available yet.
                  </p>
                )}
                {!agentsLoading && !agentsError && agents.length > 0 && (
                  <ul className="space-y-3">
                    {agents.map((item) => (
                      <li key={item.id}>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-4 rounded-2xl border border-mist bg-white px-5 py-5 shadow-soft transition hover:-translate-y-0.5 hover:border-royal/35 hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal md:gap-5 md:px-6"
                        >
                          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-lavender text-royal shadow-sm transition group-hover:bg-royal group-hover:text-white group-hover:shadow-soft">
                            <FileText className="h-5 w-5" aria-hidden />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-display text-lg leading-snug text-navy transition group-hover:text-royal md:text-xl">
                              {item.title}
                            </span>
                            <span className="mt-1.5 block text-xs font-semibold tracking-wide text-royal md:text-sm">
                              View document
                            </span>
                          </span>
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-mist bg-ivory text-slate transition group-hover:border-royal group-hover:bg-royal group-hover:text-white">
                            <ArrowUpRight className="h-4 w-4" aria-hidden />
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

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
