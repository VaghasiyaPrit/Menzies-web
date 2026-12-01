import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import CourseCard from '../../components/cards/CourseCard'
import PageHero from '../../components/common/PageHero'
import SEO from '../../components/common/SEO'
import Button from '../../components/common/Button'
import Reveal from '../../components/animations/Reveal'
import { useProgrammes } from '../../hooks/useProgrammes'
import { useCourses } from '../../hooks/useCourses'

export default function CoursesPage() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const { programmes: categories, loading: programmesLoading } = useProgrammes()
  const { courses, loading: coursesLoading } = useCourses()
  const loading = programmesLoading || coursesLoading

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return courses.filter((course) => {
      const matchCategory = activeCategory === 'all' || course.category === activeCategory
      const matchQuery =
        !q ||
        course.title.toLowerCase().includes(q) ||
        (course.vetCode || '').toLowerCase().includes(q) ||
        (course.cricos || '').toLowerCase().includes(q) ||
        (course.overview || '').toLowerCase().includes(q)
      return matchCategory && matchQuery
    })
  }, [courses, query, activeCategory])

  return (
    <>
      <SEO
        title="Courses"
        description="Browse nationally recognised vocational courses in nursing, dental health, aged care, pathology, automotive and OBA preparation at Menzies College."
        path="/courses"
      />

      <PageHero
        compact
        eyebrow="Course Catalogue"
        title="Qualifications built for real workplaces."
        description="Explore our pathways across healthcare and trades. Filter by study area or search by course name, national code or CRICOS."
        image="/img/site/photo-1523240795612-9a054b0db644.jpg"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Courses', path: null },
        ]}
      />

      <section className="section-pad bg-ivory">
        <div className="container-premium">
          <Reveal>
            <div className="mx-auto max-w-3xl">
              <label htmlFor="course-search" className="sr-only">
                Search courses
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate"
                  aria-hidden
                />
                <input
                  id="course-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by course name, VET code or CRICOS…"
                  className="w-full rounded-full border border-mist bg-white py-4 pl-14 pr-6 text-navy shadow-soft outline-none transition placeholder:text-slate/60 focus:border-royal focus:ring-2 focus:ring-royal/20"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="mt-10 flex flex-wrap justify-center gap-2 md:gap-3">
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  activeCategory === 'all'
                    ? 'bg-navy text-white shadow-soft'
                    : 'border border-mist bg-white text-navy hover:border-royal/40'
                }`}
              >
                All courses
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.slug)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                    activeCategory === category.slug
                      ? 'bg-navy text-white shadow-soft'
                      : 'border border-mist bg-white text-navy hover:border-royal/40'
                  }`}
                >
                  {category.shortTitle}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="mt-6 text-center text-sm text-slate">
            {loading
              ? 'Loading courses…'
              : `${results.length === 1 ? '1 course' : `${results.length} courses`}${
                  query.trim() ? ` matching “${query.trim()}”` : ''
                }`}
          </div>

          {results.length > 0 ? (
            <div className="mt-14 flex flex-wrap gap-6">
              {results.map((course, index) => (
                <Reveal
                  key={course.id}
                  delay={index * 0.04}
                  className="flex w-full sm:w-[calc(50%-0.75rem)] xl:w-[calc(33.333%-1rem)]"
                >
                  <CourseCard course={course} compact />
                </Reveal>
              ))}
            </div>
          ) : (
            !loading && (
              <Reveal>
                <div className="mx-auto mt-16 max-w-lg rounded-[1.75rem] border border-mist bg-white p-10 text-center shadow-soft">
                  <p className="font-display text-2xl text-navy">No courses found</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate">
                    Try adjusting your search or browse a different study area. Our admissions team can
                    also help you find the right qualification.
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Button
                      variant="secondary"
                      onClick={() => {
                        setQuery('')
                        setActiveCategory('all')
                      }}
                    >
                      Clear filters
                    </Button>
                    <Button to="/contact" variant="primary">
                      Enquire now
                    </Button>
                  </div>
                </div>
              </Reveal>
            )
          )}

          <Reveal>
            <div className="mt-20 rounded-[2rem] bg-lavender p-8 md:flex md:items-center md:justify-between md:p-12">
              <div className="max-w-xl">
                <p className="eyebrow text-royal">Study areas</p>
                <h2 className="display-title mt-3 text-navy">Explore by pathway</h2>
                <p className="mt-4 text-sm leading-relaxed text-slate">
                  Each category groups related qualifications — from certificate through to diploma
                  levels.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2 md:mt-0 md:justify-end">
                {categories.map((category) => (
                  <Link
                    key={category.id}
                    to={`/courses/${category.slug}`}
                    className="rounded-full border border-mist bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:border-royal/40"
                  >
                    {category.shortTitle}
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
