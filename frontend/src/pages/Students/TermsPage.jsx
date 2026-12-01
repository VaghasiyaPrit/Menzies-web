import { FileText, ArrowUpRight } from 'lucide-react'
import SEO from '../../components/common/SEO'
import PageHero from '../../components/common/PageHero'
import Reveal from '../../components/animations/Reveal'
import { useTerms } from '../../hooks/useTerms'

export default function TermsPage() {
  const { terms, loading, error } = useTerms()

  return (
    <>
      <SEO
        title="Terms and Conditions"
        description="Menzies College policies and procedures. Open each title to view the full document."
        path="/students/terms"
      />

      <PageHero
        eyebrow="Students"
        title="Terms and Conditions"
        description="Official Menzies policies and procedures. Open any title to view or download the full document."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Students', path: '/students/international-students' },
          { label: 'Terms and Conditions' },
        ]}
        image="/img/site/photo-1589829085413-56de944ae491.jpg"
      />

      <section className="relative overflow-hidden section-pad bg-ivory">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-lavender/70 to-transparent"
          aria-hidden
        />

        <div className="container-premium relative max-w-4xl">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow">Policy library</p>
              <h2 className="display-title mt-4 text-balance">
                Menzies Policies and Procedures
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate md:text-lg">
                Browse the complete list of institutional policies. Each title opens the
                related file hosted on the Menzies website.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-10 flex items-center justify-between gap-4 border-b border-mist pb-4">
              <p className="text-sm text-slate">
                {loading
                  ? 'Loading documents…'
                  : error
                    ? 'Unable to load documents'
                    : `${terms.length} document${terms.length === 1 ? '' : 's'}`}
              </p>
              {!loading && !error && terms.length > 0 && (
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-royal">
                  Opens in new tab
                </p>
              )}
            </div>
          </Reveal>

          <div className="mt-2">
            {loading && (
              <div className="space-y-3 pt-4" aria-hidden>
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className="h-14 animate-pulse rounded-2xl bg-white/80"
                    style={{ animationDelay: `${index * 80}ms` }}
                  />
                ))}
              </div>
            )}

            {!loading && error && (
              <Reveal>
                <div className="mt-6 rounded-2xl border border-dashed border-mist bg-white/70 px-6 py-10 text-center">
                  <p className="text-sm text-slate">{error}</p>
                </div>
              </Reveal>
            )}

            {!loading && !error && terms.length === 0 && (
              <Reveal>
                <div className="mt-6 rounded-2xl border border-dashed border-mist bg-white/70 px-6 py-10 text-center">
                  <p className="text-sm text-slate">
                    No terms and conditions are available yet.
                  </p>
                </div>
              </Reveal>
            )}

            {!loading && !error && terms.length > 0 && (
              <ul className="divide-y divide-mist/80">
                {terms.map((item, index) => (
                  <Reveal key={item.id} delay={Math.min(index * 0.03, 0.35)} y={18}>
                    <li>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-4 py-4 transition md:gap-5 md:py-5"
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-lavender text-royal transition group-hover:bg-royal group-hover:text-white">
                          <FileText className="h-5 w-5" aria-hidden />
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="block font-display text-lg leading-snug text-navy transition group-hover:text-royal md:text-xl">
                            {item.title}
                          </span>
                          <span className="mt-1 block text-xs text-slate md:text-sm">
                            View document
                          </span>
                        </span>

                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-mist text-slate transition group-hover:border-royal group-hover:bg-royal group-hover:text-white">
                          <ArrowUpRight className="h-4 w-4" aria-hidden />
                        </span>
                      </a>
                    </li>
                  </Reveal>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
