import { Navigate, useParams } from 'react-router-dom'
import { getCategory } from '../../data/courses'
import CourseCard from '../../components/cards/CourseCard'
import PageHero from '../../components/common/PageHero'
import SEO from '../../components/common/SEO'
import Button from '../../components/common/Button'
import Reveal from '../../components/animations/Reveal'
import { useCoursesByCategorySlug } from '../../hooks/useCourses'
import { useProgrammes } from '../../hooks/useProgrammes'

export default function CategoryPage() {
  const { slug } = useParams()
  const { programmes } = useProgrammes()
  const apiCategory = programmes.find((item) => item.slug === slug)
  const staticCategory = getCategory(slug)
  const category = apiCategory || staticCategory
  const { courses: categoryCourses, loading } = useCoursesByCategorySlug(slug)

  if (!category && !loading) {
    return <Navigate to="/courses" replace />
  }

  if (!category) {
    return null
  }

  return (
    <>
      <SEO
        title={category.title}
        description={category.description}
        path={`/courses/${category.slug}`}
        image={category.image || undefined}
      />

      <PageHero
        compact
        eyebrow="Course Pathway"
        title={category.title}
        description={category.description}
        image={category.image || undefined}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Courses', path: '/courses' },
          { label: category.title, path: null },
        ]}
      />

      <section className="section-pad bg-ivory">
        <div className="container-premium">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="eyebrow">Available qualifications</p>
                <h2 className="display-title mt-4">
                  {loading
                    ? 'Loading courses…'
                    : categoryCourses.length === 1
                      ? '1 course in this pathway'
                      : `${categoryCourses.length} courses in this pathway`}
                </h2>
              </div>
              <Button to="/courses" variant="secondary">
                View all courses
              </Button>
            </div>
          </Reveal>

          {categoryCourses.length > 0 ? (
            <div className="mt-14 flex flex-wrap gap-6">
              {categoryCourses.map((course, index) => (
                <Reveal
                  key={course.id}
                  delay={index * 0.05}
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
                  <p className="font-display text-2xl text-navy">Courses coming soon</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate">
                    There are no published courses in this category at the moment. Contact admissions
                    for the latest intake information.
                  </p>
                  <div className="mt-8">
                    <Button to="/contact" variant="primary">
                      Contact admissions
                    </Button>
                  </div>
                </div>
              </Reveal>
            )
          )}
        </div>
      </section>

      <section className="section-pad bg-navy text-white">
        <div className="container-premium text-center">
          <Reveal>
            <p className="eyebrow text-gold">Not sure which course?</p>
            <h2 className="display-title mx-auto mt-4 max-w-2xl text-balance">
              Our team can help you choose the right qualification.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/70">
              Share your background and career goals — we will guide you toward a suitable pathway
              within {category.title}.
            </p>
            <div className="mt-8">
              <Button to="/contact" variant="coral">
                Speak with admissions
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
