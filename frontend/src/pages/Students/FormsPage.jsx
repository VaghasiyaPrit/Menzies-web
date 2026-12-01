import { useMemo, useState } from 'react'
import { ExternalLink, FileText, Search } from 'lucide-react'
import SEO from '../../components/common/SEO'
import PageHero from '../../components/common/PageHero'
import Reveal from '../../components/animations/Reveal'
import { useForms } from '../../hooks/useForms'

export default function FormsPage() {
  const { forms, types, loading, error } = useForms()
  const [query, setQuery] = useState('')
  const [selectedType, setSelectedType] = useState('all')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return forms.filter((item) => {
      const matchType = selectedType === 'all' || item.type === selectedType
      const matchQuery = !q || item.title.toLowerCase().includes(q)
      return matchType && matchQuery
    })
  }, [forms, query, selectedType])

  const grouped = useMemo(() => {
    const map = new Map()
    filtered.forEach((item) => {
      const key = item.type || 'Other'
      if (!map.has(key)) map.set(key, [])
      map.get(key).push(item)
    })
    return [...map.entries()].sort(([a], [b]) => a.localeCompare(b))
  }, [filtered])

  return (
    <>
      <SEO
        title="Forms and Documents"
        description="Search Menzies College handbooks, enrolment forms, financial forms and policies in one document library."
        path="/students/forms"
      />

      <PageHero
        eyebrow="Students"
        title="Forms and documents"
        description="Find student handbooks, enrolment and assessment forms, financial documents and application packs. Filter by type or search by name."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Students', path: '/students/international-students' },
          { label: 'Forms and Documents' },
        ]}
        image="/img/site/photo-1450101499163-c8848c66ca85.jpg"
        dark={false}
      />

      <section className="section-pad bg-ivory">
        <div className="container-premium">
          <Reveal>
            <div className="flex flex-col gap-4 rounded-[1.5rem] border border-mist bg-white p-6 shadow-soft md:flex-row md:items-end">
              <div className="flex-1">
                <label
                  htmlFor="doc-search"
                  className="text-xs font-semibold uppercase tracking-wider text-navy"
                >
                  Search
                </label>
                <div className="relative mt-2">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate" />
                  <input
                    id="doc-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by name…"
                    className="w-full rounded-full border border-mist bg-ivory/50 py-3 pl-11 pr-4 text-sm text-navy outline-none ring-royal/30 focus:ring-2"
                  />
                </div>
              </div>
              <div className="md:w-72">
                <label
                  htmlFor="doc-type"
                  className="text-xs font-semibold uppercase tracking-wider text-navy"
                >
                  Category
                </label>
                <select
                  id="doc-type"
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="mt-2 w-full rounded-full border border-mist bg-ivory/50 px-4 py-3 text-sm text-navy outline-none ring-royal/30 focus:ring-2"
                >
                  <option value="all">All types</option>
                  {types.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </Reveal>

          <p className="mt-6 text-sm text-slate">
            {loading
              ? 'Loading forms…'
              : error
                ? error
                : `${filtered.length} document${filtered.length === 1 ? '' : 's'} found`}
          </p>

          {loading && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-hidden>
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="h-36 animate-pulse rounded-[1.25rem] bg-white" />
              ))}
            </div>
          )}

          {!loading && !error && filtered.length === 0 && (
            <div className="mt-8 rounded-[1.25rem] border border-dashed border-mist bg-white p-12 text-center text-slate">
              No documents match your search. Try a different keyword or type.
            </div>
          )}

          {!loading && !error && grouped.length > 0 && (
            <div className="mt-10 space-y-12">
              {grouped.map(([type, items]) => (
                <section key={type}>
                  <Reveal>
                    <div className="mb-5 flex items-end justify-between gap-4 border-b border-mist pb-3">
                      <h2 className="font-display text-2xl text-navy md:text-3xl">{type}</h2>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-royal">
                        {items.length} file{items.length === 1 ? '' : 's'}
                      </p>
                    </div>
                  </Reveal>

                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((doc, index) => (
                      <Reveal key={doc.id} delay={Math.min(index * 0.04, 0.28)}>
                        <a
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex h-full flex-col justify-between rounded-[1.25rem] border border-mist bg-white p-5 shadow-soft transition hover:-translate-y-1 hover:border-royal/40 hover:shadow-lift"
                        >
                          <div className="flex items-start gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lavender text-royal transition group-hover:bg-royal group-hover:text-white">
                              <FileText className="h-5 w-5" aria-hidden />
                            </span>
                            <h3 className="font-display text-lg leading-snug text-navy transition group-hover:text-royal">
                              {doc.title}
                            </h3>
                          </div>
                          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-royal">
                            Open / download
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                          </span>
                        </a>
                      </Reveal>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
