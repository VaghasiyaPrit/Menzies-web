import { ArrowUpRight, FileText } from 'lucide-react'
import SEO from '../../components/common/SEO'
import PageHero from '../../components/common/PageHero'
import Button from '../../components/common/Button'
import Reveal from '../../components/animations/Reveal'
import { useFees } from '../../hooks/useFees'
import { site } from '../../data/site'

const TYPE_ORDER = [
  'Domestic Students Fees',
  'International Students Fees',
  'Miscellaneous Fees',
  'Redo and Reassessment Fee Schedule',
]

export default function FeesPage() {
  const { fees, types, loading, error } = useFees()

  const orderedTypes = [
    ...TYPE_ORDER.filter((type) => types.includes(type)),
    ...types.filter((type) => !TYPE_ORDER.includes(type)).sort((a, b) => a.localeCompare(b)),
  ]

  const grouped = orderedTypes
    .map((type) => [type, fees.filter((item) => item.type === type)])
    .filter(([, items]) => items.length > 0)

  return (
    <>
      <SEO
        title="Fees"
        description="Download current Menzies College fee schedules for domestic, international, miscellaneous and reassessment fees."
        path="/students/fees"
      />

      <PageHero
        eyebrow="Students"
        title="Fees and payments"
        description="View and download the current published fee schedules. Always confirm the fees that apply to your course, campus and enrolment."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Students', path: '/students/international-students' },
          { label: 'Fees' },
        ]}
        image="/img/site/photo-1554224155-6726b3ff858f.jpg"
        dark={false}
      />

      <section className="section-pad bg-ivory">
        <div className="container-premium max-w-4xl">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow">Fee schedules</p>
              <h2 className="display-title mt-4 text-balance">Published fee documents</h2>
              <p className="mt-5 text-base leading-relaxed text-slate md:text-lg">
                Select the schedule for your student type. Each link opens the official PDF in a new
                tab. Fees are subject to change without notice.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="mt-8 flex items-center justify-between gap-4 border-b border-mist pb-4">
              {(loading || error) && (
                <p className="text-sm text-slate">
                  {loading ? 'Loading fee schedules…' : 'Unable to load fee schedules'}
                </p>
              )}
             
            </div>
          </Reveal>

          {loading && (
            <div className="mt-8 space-y-8" aria-hidden>
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="space-y-3">
                  <div className="h-6 w-48 animate-pulse rounded-lg bg-white/80" />
                  <div className="h-16 animate-pulse rounded-2xl bg-white/80" />
                  <div className="h-16 animate-pulse rounded-2xl bg-white/80" />
                </div>
              ))}
            </div>
          )}

          {!loading && error && (
            <Reveal>
              <div className="mt-8 rounded-2xl border border-dashed border-mist bg-white px-6 py-10 text-center">
                <p className="text-sm text-slate">{error}</p>
              </div>
            </Reveal>
          )}

          {!loading && !error && fees.length === 0 && (
            <Reveal>
              <div className="mt-8 rounded-2xl border border-dashed border-mist bg-white px-6 py-10 text-center">
                <p className="text-sm text-slate">No fee schedules are available yet.</p>
              </div>
            </Reveal>
          )}

          {!loading && !error && grouped.length > 0 && (
            <div className="mt-10 space-y-12">
              {grouped.map(([type, items]) => (
                <section key={type}>
                  <Reveal>
                    <h3 className="font-display text-2xl text-navy md:text-3xl">{type}</h3>
                  </Reveal>

                  <ul className="mt-5 space-y-3">
                    {items.map((doc, index) => (
                      <Reveal key={doc.id} delay={Math.min(index * 0.04, 0.2)}>
                        <li>
                          <a
                            href={doc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-4 rounded-2xl border border-mist bg-white px-5 py-5 shadow-soft transition hover:-translate-y-0.5 hover:border-royal/35 hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal md:gap-5 md:px-6"
                          >
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-lavender text-royal transition group-hover:bg-royal group-hover:text-white">
                              <FileText className="h-5 w-5" aria-hidden />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block font-display text-lg leading-snug text-navy transition group-hover:text-royal md:text-xl">
                                {doc.title}
                              </span>
                              <span className="mt-1.5 block text-xs font-semibold tracking-wide text-royal md:text-sm">
                                Download
                              </span>
                            </span>
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-mist bg-ivory text-slate transition group-hover:border-royal group-hover:bg-royal group-hover:text-white">
                              <ArrowUpRight className="h-4 w-4" aria-hidden />
                            </span>
                          </a>
                        </li>
                      </Reveal>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section-pad bg-lavender">
        <div className="container-premium grid gap-10 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <p className="eyebrow">Payments</p>
            <h2 className="display-title mt-4">Payment and refunds</h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate md:text-base">
              <p>
                Payment arrangements, due dates and accepted methods are outlined in the Fees and
                Payments policy and your enrolment documentation.
              </p>
              <p>
                Refund requests must be submitted using the Application for Refund of Fees Form and
                assessed according to the college Refunds policy.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/students/forms" variant="dark">
                Financial forms
              </Button>
              <Button to="/students/terms" variant="secondary">
                Fees & refund policies
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="rounded-[1.75rem] border border-mist bg-white p-8 shadow-soft md:p-10">
              <h3 className="font-display text-2xl text-navy md:text-3xl">Need a fee quote?</h3>
              <p className="mt-4 text-sm leading-relaxed text-slate md:text-base">
                Contact admissions with your course and preferred intake. We will confirm tuition,
                enrolment and material fees for your circumstances.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-navy">
                <li>
                  <span className="text-slate">Phone:</span>{' '}
                  <a href={`tel:${site.phone}`} className="font-semibold text-royal hover:underline">
                    {site.phone}
                  </a>
                </li>
                <li>
                  <span className="text-slate">Email:</span>{' '}
                  <a
                    href={`mailto:${site.email}`}
                    className="font-semibold text-royal hover:underline"
                  >
                    {site.email}
                  </a>
                </li>
              </ul>
              <div className="mt-8">
                <Button to="/contact" variant="coral">
                  Enquire about fees
                </Button>
              </div>
            </article>
          </Reveal>
        </div>
      </section>
    </>
  )
}
