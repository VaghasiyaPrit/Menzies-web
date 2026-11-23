import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  GraduationCap,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  Sparkles,
} from 'lucide-react'
import { DEFAULT_PROGRAMME_IMAGE } from '../../utils/defaultImage'
import SEO from '../../components/common/SEO'
import Button from '../../components/common/Button'
import Reveal from '../../components/animations/Reveal'
import { useCourseDetail } from '../../hooks/useCourseDetail'

function EnquiryPrompt({ topic }) {
  return (
    <p className="rounded-2xl border border-dashed border-mist bg-lavender/50 px-5 py-4 text-sm leading-relaxed text-slate">
      {topic} is not published for this course.{' '}
      <Link to="/contact" className="font-semibold text-royal hover:underline">
        Contact admissions
      </Link>{' '}
      for verified information.
    </p>
  )
}

function HtmlBlock({ html, emptyTopic }) {
  const content = String(html || '').trim()
  if (!content) return <EnquiryPrompt topic={emptyTopic} />
  return (
    <div className="w-full max-w-full overflow-x-auto">
      <div
        className="course-html min-w-0 max-w-none text-[15px] leading-[1.75] text-slate md:text-base [&_a]:font-medium [&_a]:text-royal [&_a]:underline [&_a]:underline-offset-4 [&_h1]:mb-3 [&_h1]:font-display [&_h1]:text-xl [&_h1]:text-navy [&_h2]:mb-3 [&_h2]:font-display [&_h2]:text-lg [&_h2]:text-navy [&_h3]:mb-2 [&_h3]:font-semibold [&_h3]:text-navy [&_img]:h-auto [&_img]:max-w-full [&_li]:my-1.5 [&_ol]:my-3 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-3 [&_p:last-child]:mb-0 [&_strong]:font-semibold [&_strong]:text-navy [&_table]:my-4 [&_table]:w-full [&_table]:min-w-[520px] [&_table]:border-collapse [&_table]:rounded-xl [&_td]:border [&_td]:border-mist [&_td]:bg-white [&_td]:px-3 [&_td]:py-2.5 [&_td]:align-top [&_td]:break-words [&_th]:border [&_th]:border-mist [&_th]:bg-lavender/60 [&_th]:px-3 [&_th]:py-2.5 [&_th]:text-left [&_th]:font-semibold [&_th]:text-navy [&_th]:align-top [&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-5"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </div>
  )
}

function DetailDropdown({ id, index, eyebrow, title, isOpen, onToggle, children }) {
  return (
    <div
      id={id}
      className={`scroll-mt-28 rounded-2xl border border-mist/80 bg-white shadow-[0_8px_30px_rgba(16,29,53,0.04)] ${
        isOpen ? 'overflow-visible' : 'overflow-hidden'
      }`}
    >
      <button
        type="button"
        className="flex w-full items-center gap-4 px-5 py-4 text-left transition hover:bg-ivory/70 md:px-6 md:py-5"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lavender text-[11px] font-bold text-royal">
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="min-w-0 flex-1">
          {eyebrow && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-royal/80">
              {eyebrow}
            </p>
          )}
          <h2 className="font-display text-lg leading-snug text-navy md:text-xl">{title}</h2>
        </div>
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
            isOpen
              ? 'border-navy bg-navy text-white'
              : 'border-mist bg-ivory text-navy'
          }`}
          aria-hidden
        >
          {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key={`${id}-panel`}
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: 'auto',
              opacity: 1,
              transitionEnd: { overflow: 'visible' },
            }}
            exit={{ height: 0, opacity: 0, overflow: 'hidden' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div className="border-t border-mist/70 px-5 py-5 md:px-6 md:py-6">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function LoadingState() {
  const reduce = useReducedMotion()
  return (
    <section className="relative min-h-[70vh] overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,128,107,0.2),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(49,92,232,0.25),transparent_40%)]" />
      <div className="container-premium relative flex min-h-[70vh] flex-col items-center justify-center text-center">
        <motion.div
          className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-gold"
          animate={reduce ? undefined : { scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <BookOpen className="h-7 w-7" />
        </motion.div>
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/60">Menzies College</p>
        <p className="mt-3 text-sm text-white/75">Loading course details…</p>
      </div>
    </section>
  )
}

export default function CourseDetailPage() {
  const { category: categorySlug, slug } = useParams()
  const [searchParams] = useSearchParams()
  const courseIdFromQuery = searchParams.get('id')
  const reduce = useReducedMotion()

  const { detail, programme, loading, error, notFound } = useCourseDetail({
    categorySlug,
    slug,
    courseIdFromQuery,
  })
  const [openSection, setOpenSection] = useState(0)
  const scrollTimeoutRef = useRef(null)

  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current) window.clearTimeout(scrollTimeoutRef.current)
    }
  }, [])

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId)
    if (!el) return
    const headerOffset = 112
    const y = el.getBoundingClientRect().top + window.scrollY - headerOffset
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' })
  }

  const handleSectionToggle = (index, sectionId) => {
    if (scrollTimeoutRef.current) window.clearTimeout(scrollTimeoutRef.current)

    // Close currently open section
    if (openSection === index) {
      setOpenSection(-1)
      return
    }

    // If another long section is open, close it first, then open + scroll
    if (openSection !== -1) {
      setOpenSection(-1)
      scrollTimeoutRef.current = window.setTimeout(() => {
        setOpenSection(index)
        scrollTimeoutRef.current = window.setTimeout(() => {
          scrollToSection(sectionId)
        }, 120)
      }, 420)
      return
    }

    setOpenSection(index)
    scrollTimeoutRef.current = window.setTimeout(() => {
      scrollToSection(sectionId)
    }, 120)
  }

  if (loading) return <LoadingState />

  if (notFound || (!detail && !loading)) {
    return <Navigate to="/courses" replace />
  }

  if (error) {
    return (
      <section className="section-pad bg-ivory">
        <div className="container-premium max-w-xl">
          <p className="font-display text-3xl text-navy">Unable to load this course</p>
          <p className="mt-3 text-sm text-coral">{error}</p>
          <div className="mt-8">
            <Button to="/courses" variant="secondary">
              Back to courses
            </Button>
          </div>
        </div>
      </section>
    )
  }

  const title = detail.course_name || 'Course'
  const code = detail.course_code || ''
  const cricos = detail.cricos_code || ''
  const categoryTitle = programme?.title || categorySlug
  const image = programme?.image || DEFAULT_PROGRAMME_IMAGE
  const overviewText = String(detail.course_detail || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 220)

  const sections = [
    { key: 'course_detail', eyebrow: 'Overview', title: 'About this qualification', topic: 'Overview information' },
    { key: 'about_program', eyebrow: 'Program', title: 'About the program', topic: 'Program information' },
    { key: 'key_objectives', eyebrow: 'Objectives', title: 'Key objectives', topic: 'Key objectives' },
    { key: 'course_details', eyebrow: 'Structure', title: 'Course details', topic: 'Course details' },
    { key: 'entry_requirements', eyebrow: 'Admission', title: 'Entry requirements', topic: 'Entry requirements' },
    { key: 'licensing_requirements', eyebrow: 'Licensing', title: 'Licensing requirements', topic: 'Licensing requirements' },
    { key: 'pathways', eyebrow: 'Pathways', title: 'Educational pathways', topic: 'Pathway information' },
    { key: 'assessment_methods', eyebrow: 'Assessment', title: 'Assessment methods', topic: 'Assessment methods' },
    { key: 'modes_of_delivery_location', eyebrow: 'Delivery', title: 'Modes of delivery & location', topic: 'Delivery information' },
    { key: 'credit_transfer_rpl', eyebrow: 'Recognition', title: 'Credit transfer & RPL', topic: 'Credit transfer / RPL' },
    { key: 'immunisation_vaccination_requirements', eyebrow: 'Placement', title: 'Immunisation requirements', topic: 'Immunisation requirements' },
    { key: 'inherent_requirements', eyebrow: 'Requirements', title: 'Inherent requirements', topic: 'Inherent requirements' },
    { key: 'course_fee', eyebrow: 'Investment', title: 'Fees', topic: 'Fee information' },
    { key: 'intake_dates', eyebrow: 'Intakes', title: 'Intake dates', topic: 'Intake dates' },
    { key: 'diversity', eyebrow: 'Inclusion', title: 'Diversity', topic: 'Diversity information' },
    { key: 'privacy_statement', eyebrow: 'Privacy', title: 'Privacy statement', topic: 'Privacy statement' },
    { key: 'student_handbook', eyebrow: 'Resources', title: 'Student handbook', topic: 'Student handbook' },
    { key: 'download_program_brochure', eyebrow: 'Brochure', title: 'Program brochure', topic: 'Program brochure' },
    { key: 'other_details', eyebrow: 'More', title: 'Other details', topic: 'Other details' },
  ].filter((section) => String(detail[section.key] || '').trim())

  const breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'Courses', path: '/courses' },
    { label: categoryTitle, path: `/courses/${categorySlug}` },
    { label: title, path: null },
  ]

  return (
    <>
      <SEO
        title={title}
        description={overviewText || `${title} at Menzies College of Nursing & Health.`}
        path={`/courses/${categorySlug}/${slug}`}
        image={image}
      />

      {/* Premium course hero */}
      <section className="relative min-h-[42vh] overflow-hidden bg-navy text-white md:min-h-[46vh]">
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src={image} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/88 to-navy/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/35" />
        </motion.div>

        {!reduce && (
          <>
            <motion.div
              className="absolute right-[10%] top-[26%] h-28 w-28 rounded-full border border-white/15"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute bottom-[24%] left-[8%] h-2.5 w-2.5 rounded-full bg-coral"
              animate={{ opacity: [0.4, 1, 0.4], y: [0, 8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </>
        )}

        <div className="container-premium relative z-10 flex min-h-[42vh] flex-col justify-start pb-10 pt-28 md:min-h-[46vh] md:pb-12 md:pt-32">
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-sm text-white/70">
            {breadcrumbs.map((crumb, index) => (
              <span key={crumb.label} className="inline-flex items-center gap-2">
                {index > 0 && <ChevronRight className="h-3.5 w-3.5" />}
                {crumb.path ? (
                  <Link to={crumb.path} className="hover:text-white">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>

          <motion.div
            className="mb-5 flex flex-wrap gap-2"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {code && (
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-gold backdrop-blur-sm">
                {code}
              </span>
            )}
            {cricos && (
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-white/85 backdrop-blur-sm">
                CRICOS {cricos}
              </span>
            )}
            <span className="rounded-full border border-coral/30 bg-coral/15 px-3 py-1.5 text-xs font-semibold tracking-wide text-coral backdrop-blur-sm">
              {categoryTitle}
            </span>
          </motion.div>

          <motion.h1
            className="max-w-4xl font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
            initial={reduce ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {title}
          </motion.h1>

          {overviewText && (
            <motion.p
              className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12 }}
            >
              {overviewText}
              {overviewText.length >= 220 ? '…' : ''}
            </motion.p>
          )}

          <motion.div
            className="mt-9 flex flex-wrap gap-3"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Button to="/apply" variant="coral">
              Apply now
              <ArrowUpRight className="h-4 w-4" />
            </Button>
            <Button to="/contact" variant="ghost">
              Enquire about this course
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Quick facts strip */}
      <section className="border-b border-mist bg-white">
        <div className="container-premium grid gap-4 py-6 sm:grid-cols-3">
          {[
            { label: 'National code', value: code || '—' },
            { label: 'CRICOS', value: cricos || '—' },
            { label: 'Study area', value: categoryTitle },
          ].map((item, index) => (
            <Reveal key={item.label} delay={index * 0.05}>
              <div className="rounded-2xl bg-ivory px-5 py-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-royal">{item.label}</p>
                <p className="mt-2 font-display text-xl text-navy">{item.value}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-premium">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start lg:gap-8 xl:gap-10">
            <div className="min-w-0 overflow-visible space-y-3 md:space-y-4">
              {sections.length > 0 ? (
                sections.map((section, index) => (
                  <Reveal key={section.key} delay={Math.min(index * 0.03, 0.18)}>
                    <DetailDropdown
                      id={section.key}
                      index={index}
                      eyebrow={section.eyebrow}
                      title={section.title}
                      isOpen={openSection === index}
                      onToggle={() => handleSectionToggle(index, section.key)}
                    >
                      <HtmlBlock html={detail[section.key]} emptyTopic={section.topic} />
                    </DetailDropdown>
                  </Reveal>
                ))
              ) : (
                <EnquiryPrompt topic="Course content" />
              )}
            </div>

            <aside className="w-full lg:sticky lg:top-28 lg:w-max lg:max-w-sm lg:self-start">
              <Reveal delay={0.1}>
                <motion.div
                  className="min-h-[520px] w-full min-w-[260px] overflow-hidden rounded-[1.75rem] border border-mist bg-white shadow-lift lg:min-h-[580px] lg:flex lg:flex-col"
                  animate={reduce ? undefined : { y: [0, -4, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <div className="bg-gradient-to-br from-navy via-navy-soft to-[#2548c7] p-7 text-white md:p-8">
                    <div className="flex items-center gap-2 text-gold">
                      <Sparkles className="h-4 w-4" />
                      <p className="text-xs font-semibold uppercase tracking-[0.2em]">At a glance</p>
                    </div>
                    <p className="mt-4 font-display text-2xl leading-tight md:text-[1.7rem]">{title}</p>
                  </div>

                  <dl className="flex-1 space-y-7 p-7 text-sm md:space-y-8 md:p-8">
                    {code && (
                      <div>
                        <dt className="font-semibold text-navy">National code</dt>
                        <dd className="mt-1 text-slate">{code}</dd>
                      </div>
                    )}
                    {cricos && (
                      <div>
                        <dt className="font-semibold text-navy">CRICOS</dt>
                        <dd className="mt-1 text-slate">{cricos}</dd>
                      </div>
                    )}
                    {String(detail.intake_dates || '').trim() && (
                      <div>
                        <dt className="font-semibold text-navy">Intake dates</dt>
                        <dd
                          className="mt-1 text-slate [&_p]:m-0"
                          dangerouslySetInnerHTML={{ __html: detail.intake_dates }}
                        />
                      </div>
                    )}
                    <div>
                      <dt className="flex items-center gap-2 font-semibold text-navy">
                        <MapPin className="h-4 w-4 text-royal" aria-hidden />
                        Study area
                      </dt>
                      <dd className="mt-1">
                        <Link
                          to={`/courses/${categorySlug}`}
                          className="font-medium text-royal hover:underline"
                        >
                          {categoryTitle}
                        </Link>
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-auto space-y-3 px-7 pb-8 md:px-8 md:pb-9">
                    <Button to="/apply" variant="primary" className="w-full">
                      Apply now
                    </Button>
                    <Button to="/contact" variant="secondary" className="w-full">
                      Enquire
                    </Button>
                  </div>
                </motion.div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,128,107,0.18),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(49,92,232,0.25),transparent_40%)]" />
        {!reduce && (
          <>
            <motion.div
              className="absolute -left-10 top-1/3 h-40 w-40 rounded-full bg-coral/15 blur-3xl"
              animate={{ x: [0, 24, 0], opacity: [0.25, 0.45, 0.25] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute -right-8 bottom-1/4 h-48 w-48 rounded-full bg-royal/20 blur-3xl"
              animate={{ x: [0, -20, 0], opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            />
          </>
        )}
        <div className="container-premium relative section-pad">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <motion.div
                className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-gold"
                animate={reduce ? undefined : { scale: [1, 1.06, 1] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <GraduationCap className="h-7 w-7" aria-hidden />
              </motion.div>
              <h2 className="display-title mt-8 text-balance">Ready to take the next step?</h2>
              <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/70 md:text-base">
                Apply online or speak with our admissions team about entry requirements, intakes and
                fees for {title}.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Button to="/apply" variant="coral">
                  Start your application
                </Button>
                <Button to="/contact" variant="ghost">
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  Contact us
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
