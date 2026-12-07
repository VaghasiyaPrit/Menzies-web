import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import SEO from '../../components/common/SEO'
import PageHero from '../../components/common/PageHero'
import Reveal from '../../components/animations/Reveal'
import { blogCategories, searchBlogs } from '../../data/blogs'

export default function BlogsPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const results = useMemo(() => searchBlogs(query, category), [query, category])

  return (
    <>
      <SEO
        title="Blogs"
        description="Insights on nursing, dental health, aged care, automotive training and international nursing pathways from Menzies College."
        path="/blogs"
      />
      <PageHero
        eyebrow="Insights"
        title="Ideas, pathways and student guidance."
        description="Explore articles on vocational careers, course pathways and studying in Australia."
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Blogs' },
        ]}
        image="/img/site/photo-1454165804606-c3d57bc86b40.jpg"
      />

      <section className="section-pad bg-ivory">
        <div className="container-premium">
          <div className="flex items-center gap-3 lg:gap-4">
            <div className="relative w-full max-w-[240px] shrink-0 lg:max-w-[280px]">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles…"
                className="w-full rounded-full border border-mist bg-white py-3 pl-11 pr-4 outline-none focus:border-royal"
              />
            </div>
            <div className="flex min-w-0 flex-1 flex-nowrap items-center gap-2 overflow-x-auto">
              <button
                type="button"
                onClick={() => setCategory('all')}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap ${
                  category === 'all' ? 'bg-navy text-white' : 'bg-white text-navy border border-mist'
                }`}
              >
                All
              </button>
              {blogCategories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap ${
                    category === item ? 'bg-navy text-white' : 'bg-white text-navy border border-mist'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-6">
            {results.map((blog, index) => (
              <Reveal
                key={blog.id}
                delay={index * 0.04}
                className="flex w-full md:w-[calc(50%-0.75rem)] xl:w-[calc(33.333%-1rem)]"
              >
                <article className="flex h-full w-full flex-col overflow-hidden rounded-[1.5rem] border border-mist bg-white shadow-soft">
                  <Link to={`/blogs/${blog.slug}`} className="flex h-full w-full flex-col">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="aspect-[16/10] w-full object-cover"
                      loading="lazy"
                    />
                    <div className="p-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-royal">
                        {blog.category} · {blog.date}
                      </p>
                      <h2 className="mt-3 font-display text-2xl leading-tight text-navy">{blog.title}</h2>
                      <p className="mt-3 line-clamp-3 text-sm text-slate">{blog.excerpt}</p>
                      <span className="mt-5 inline-block text-sm font-semibold text-navy">Read more</span>
                    </div>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
          {results.length === 0 && (
            <p className="mt-16 text-center text-slate">No articles match your search.</p>
          )}
        </div>
      </section>
    </>
  )
}
