import { useMemo, useState } from 'react'
import { ExternalLink, Search } from 'lucide-react'
import SEO from '../../components/common/SEO'
import PageHero from '../../components/common/PageHero'
import Button from '../../components/common/Button'
import Reveal from '../../components/animations/Reveal'
import { documentCategories, searchDocuments } from '../../data/documents'

export default function FormsPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')

  const results = useMemo(() => searchDocuments(query, category), [query, category])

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
        description="Find student handbooks, enrolment and assessment forms, financial documents and application packs. Filter by category or search by name."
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
                <label htmlFor="doc-search" className="text-xs font-semibold uppercase tracking-wider text-navy">
                  Search
                </label>
                <div className="relative mt-2">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate" />
                  <input
                    id="doc-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by name, description or category…"
                    className="w-full rounded-full border border-mist bg-ivory/50 py-3 pl-11 pr-4 text-sm text-navy outline-none ring-royal/30 focus:ring-2"
                  />
                </div>
              </div>
              <div className="md:w-64">
                <label htmlFor="doc-category" className="text-xs font-semibold uppercase tracking-wider text-navy">
                  Category
                </label>
                <select
                  id="doc-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-2 w-full rounded-full border border-mist bg-ivory/50 px-4 py-3 text-sm text-navy outline-none ring-royal/30 focus:ring-2"
                >
                  <option value="all">All categories</option>
                  {documentCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </Reveal>

          <p className="mt-6 text-sm text-slate">
            {results.length} document{results.length === 1 ? '' : 's'} found
          </p>

          <div className="mt-8 grid gap-4">
            {results.map((doc, index) => (
              <Reveal key={doc.id} delay={Math.min(index * 0.03, 0.3)}>
                <article className="flex flex-col gap-4 rounded-[1.25rem] border border-mist bg-white p-6 shadow-soft md:flex-row md:items-center md:justify-between">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-royal">
                      {doc.category}
                    </p>
                    <h2 className="mt-2 font-display text-xl text-navy">{doc.name}</h2>
                    <p className="mt-2 text-sm text-slate">{doc.description}</p>
                  </div>
                  <Button href={doc.url} external variant="secondary" className="shrink-0">
                    <ExternalLink className="h-4 w-4" />
                    Open / download
                  </Button>
                </article>
              </Reveal>
            ))}

            {results.length === 0 && (
              <div className="rounded-[1.25rem] border border-dashed border-mist bg-white p-12 text-center text-slate">
                No documents match your search. Try a different keyword or category.
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
