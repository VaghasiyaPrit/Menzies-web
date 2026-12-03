import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  CalendarCheck,
  Heart,
  Plus,
  FileText,
  Globe2,
  HeartHandshake,
  Sparkles,
  Users,
} from 'lucide-react'
import SEO from '../../components/common/SEO'
import Button from '../../components/common/Button'
import Heartbeat from '../../components/animations/Heartbeat'
import { blogs } from '../../data/blogs'
import { site } from '../../data/site'
import { useProgrammes } from '../../hooks/useProgrammes'
import { useCourses } from '../../hooks/useCourses'

const premiumEase = [0.22, 1, 0.36, 1]

function Reveal({ children, className = '', delay = 0, y = 36, once = true }) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(12px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once, margin: '-8% 0px' }}
      transition={{ duration: 0.9, ease: premiumEase, delay }}
    >
      {children}
    </motion.div>
  )
}

function FloatingOrb({ className, duration = 8, delay = 0, x = 20, y = 16 }) {
  const reduce = useReducedMotion()
  if (reduce) return null
  return (
    <motion.div
      className={`pointer-events-none absolute rounded-full blur-3xl ${className}`}
      animate={{
        x: [0, x, 0, -x * 0.6, 0],
        y: [0, -y, 0, y * 0.5, 0],
        opacity: [0.2, 0.45, 0.28, 0.5, 0.2],
        scale: [1, 1.12, 1, 1.08, 1],
      }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

const whyItems = [
  {
    title: 'Industry-focused qualifications',
    text: 'Nationally recognised vocational pathways shaped around workplace practice and professional standards.',
    icon: Award,
  },
  {
    title: 'Experienced trainers',
    text: 'Learn with dedicated teachers, trainers and assessors who bring practical industry insight into every program.',
    icon: Users,
  },
  {
    title: 'Practical training',
    text: 'Simulation labs, workshops and placement experiences help convert knowledge into job-ready capability.',
    icon: Sparkles,
  },
  {
    title: 'Student support',
    text: 'Academic, welfare and learning support services designed to help students stay on track.',
    icon: HeartHandshake,
  },
  {
    title: 'Learning resources',
    text: 'Purpose-built facilities across nursing, dental, pathology, aged care and automotive training environments.',
    icon: BookOpen,
  },
  {
    title: 'Career-focused education',
    text: 'Clear pathways into healthcare and trades careers, with guidance for domestic and international students.',
    icon: Briefcase,
  },
]

const experienceImages = [
  {
    src: '/img/home/photo-1576091160550-2173dba999ef.avif',
    label: 'Nursing simulation',
  },
  {
    src: '/img/home/photo-1606811841689-23dfddce3e95.avif',
    label: 'Dental laboratories',
  },
  {
    src: '/img/home/photo-1487754180451-c456f719a1fc.avif',
    label: 'Automotive workshops',
  },
  {
    src: '/img/home/photo-1523240795612-9a054b0db644.avif',
    label: 'Collaborative learning',
  },
]

const quickAccessItems = [
  {
    title: 'Apply now',
    text: 'Start your application online.',
    to: '/apply',
    icon: FileText,
    featured: true,
  },
  {
    title: 'Our education agents',
    text: 'Find an agent who can help you apply.',
    to: '/about/agents',
    icon: Users,
  },
  {
    title: 'Intake dates',
    text: 'See when each course starts.',
    to: '/courses',
    icon: CalendarCheck,
  },
]

const INTRO_ECG_PATH =
  'M2 16 H14 L18 16 L20 8 L24 24 L28 16 H40 L44 16 L46 10 L50 22 L54 16 H70'

const introEcgSoftInOut = [0.4, 0, 0.2, 1]
const introEcgSweep = 2.35

function IntroEcgIcon({ className }) {
  const reduce = useReducedMotion()
  const baseId = useId().replace(/:/g, '')
  const gradId = `intro-ecg-grad-${baseId}`
  const glowId = `intro-ecg-glow-${baseId}`

  if (reduce) {
    return (
      <svg className={className} viewBox="0 0 72 32" fill="none" aria-hidden>
        <path
          d={INTRO_ECG_PATH}
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  return (
    <svg
      className={className}
      viewBox="0 0 72 32"
      fill="none"
      aria-hidden
      overflow="visible"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.08" />
          <stop offset="32%" stopColor="currentColor" stopOpacity="0.88" />
          <stop offset="52%" stopColor="currentColor" stopOpacity="1" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.12" />
        </linearGradient>
        <filter id={glowId} x="-20%" y="-100%" width="140%" height="300%">
          <feGaussianBlur stdDeviation="0.45" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <path
        d={INTRO_ECG_PATH}
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <motion.path
        d={INTRO_ECG_PATH}
        stroke={`url(#${gradId})`}
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={`url(#${glowId})`}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{
          pathLength: [0, 1],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          pathLength: {
            duration: introEcgSweep,
            repeat: Infinity,
            ease: 'linear',
            repeatDelay: 0.28,
          },
          opacity: {
            duration: introEcgSweep,
            repeat: Infinity,
            ease: introEcgSoftInOut,
            times: [0, 0.06, 0.9, 1],
            repeatDelay: 0.28,
          },
        }}
      />
    </svg>
  )
}

function useElementHeight(ref, active) {
  const [height, setHeight] = useState(0)

  useEffect(() => {
    if (!active || !ref.current) {
      setHeight(0)
      return undefined
    }

    const el = ref.current
    const update = () => setHeight(Math.round(el.getBoundingClientRect().height))
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref, active])

  return height
}

function CollegeIntroVisual({ reduce, rto, size, className = '' }) {
  const tile =
    '@container/tile relative flex aspect-square w-full min-h-0 items-center justify-center rounded-[1.15rem] sm:rounded-[1.35rem]'
  const wordNavy =
    'font-display text-[length:clamp(1.35rem,13cqi,2.2rem)] leading-none text-navy'
  const wordGold =
    'font-display text-[length:clamp(1.35rem,13cqi,2.2rem)] leading-none text-gold'
  const icon = 'h-[min(40%,2.75rem)] w-[min(40%,2.75rem)] shrink-0'

  const frameStyle = size
    ? { width: size, maxWidth: '100%', aspectRatio: '1 / 1' }
    : undefined

  const frameWrap = size
    ? 'relative w-full'
    : 'relative mx-auto w-full max-w-[21rem] sm:max-w-[24rem]'

  return (
    <div className={`pb-6 sm:pb-7 ${frameWrap} ${className}`} style={frameStyle}>
      <motion.div
        className="relative aspect-square w-full rounded-[1.7rem] bg-[#ebe6de] p-2.5 shadow-[0_18px_50px_rgba(16,29,53,0.1)] sm:rounded-[1.85rem] sm:p-3"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.85, ease: premiumEase }}
      >
        <div className="grid w-full grid-cols-3 gap-2 sm:gap-2.5">
          <div className={`${tile} bg-navy`}>
            <Heart className={`${icon} fill-coral/35 text-coral`} strokeWidth={1.6} aria-hidden />
          </div>
          <div className={`${tile} bg-white`}>
            <span className={wordNavy}>Care</span>
          </div>
          <div className={`${tile} bg-gold`}>
            <Plus className={`${icon} text-white`} strokeWidth={2.25} aria-hidden />
          </div>

          <div className={`${tile} bg-lavender`}>
            <BookOpen className={`${icon} text-indigo`} strokeWidth={1.65} aria-hidden />
          </div>
          <div className={`${tile} bg-navy px-1.5`}>
            <IntroEcgIcon className="h-[min(36%,2.1rem)] w-full text-royal" />
          </div>
          <div className={`${tile} bg-white`}>
            <span className={wordNavy}>Learn</span>
          </div>

          <div className="@container/tile relative aspect-square w-full min-h-0 overflow-hidden rounded-[1.15rem] bg-white sm:rounded-[1.35rem]">
            <div className="flex h-full w-full flex-col items-start justify-end p-2.5 text-left sm:p-3">
              <p className="text-[length:clamp(0.58rem,6.2cqi,0.72rem)] font-semibold uppercase tracking-[0.2em] text-royal">
                Campuses
              </p>
              <p className="mt-1.5 text-[length:clamp(0.88rem,9.5cqi,1.05rem)] font-bold leading-[1.15] text-navy">
                Melbourne
              </p>
              <p className="text-[length:clamp(0.88rem,9.5cqi,1.05rem)] font-bold leading-[1.15] text-navy">
                Perth
              </p>
            </div>
          </div>
          <div className={`${tile} bg-gold`}>
            <Users className={`${icon} text-white`} strokeWidth={1.65} aria-hidden />
          </div>
          <div className={`${tile} bg-navy`}>
            <span className={wordGold}>Grow</span>
          </div>
        </div>

        <motion.div
          className="absolute -bottom-2.5 right-2 flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2 shadow-lift sm:-bottom-3 sm:right-3 sm:px-4 sm:py-2.5"
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          whileInView={reduce ? undefined : { opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.12, ease: premiumEase }}
        >
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-navy sm:text-sm">RTO</span>
          <span className="font-display text-xl leading-none text-gold sm:text-2xl">{rto}</span>
        </motion.div>
      </motion.div>
    </div>
  )
}

function AnimatedHeadline({ text }) {
  const reduce = useReducedMotion()
  const words = text.split(' ')

  if (reduce) {
    return <span>{text}</span>
  }

  return (
    <span className="inline-flex flex-wrap justify-center gap-x-3 gap-y-2 md:justify-start">
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden"
        >
          <motion.span
            className="inline-block"
            initial={{ opacity: 0, y: '110%', rotateX: 40 }}
            animate={{ opacity: 1, y: '0%', rotateX: 0 }}
            transition={{
              duration: 0.85,
              delay: 0.1 + index * 0.1,
              ease: premiumEase,
            }}
          >
            {word}
          </motion.span>
        </motion.span>
      ))}
    </span>
  )
}

export default function HomePage() {
  const heroRef = useRef(null)
  const introCopyRef = useRef(null)
  const reduce = useReducedMotion()
  const [syncIntroSize, setSyncIntroSize] = useState(false)
  const { programmes: categories, loading: programmesLoading } = useProgrammes()
  const [activeSlug, setActiveSlug] = useState(null)
  const [previewCourseId, setPreviewCourseId] = useState(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.12, 1])
  const heroContentY = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])
  const heroContentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0])
  const heroContentBlur = useTransform(scrollYProgress, [0, 0.55], ['blur(0px)', 'blur(8px)'])

  useEffect(() => {
    document.documentElement.classList.add('lenis')
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const update = () => setSyncIntroSize(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const introCopyHeight = useElementHeight(introCopyRef, syncIntroSize)

  useEffect(() => {
    if (!activeSlug && categories.length > 0) {
      setActiveSlug(categories[0].slug)
    }
  }, [categories, activeSlug])

  useEffect(() => {
    setPreviewCourseId(null)
  }, [activeSlug])

  const activeProgramme = useMemo(
    () => categories.find((item) => item.slug === activeSlug) || null,
    [categories, activeSlug],
  )

  const programmeId = activeProgramme?.programmeId
    ? Number(activeProgramme.programmeId)
    : null

  const { courses: programmeCourses, loading: coursesLoading } = useCourses(programmeId, {
    enabled: programmeId != null,
  })

  const homeCourses = useMemo(
    () =>
      programmeCourses.map((course) => ({
        ...course,
        category: activeProgramme?.slug || course.category,
      })),
    [programmeCourses, activeProgramme?.slug],
  )

  return (
    <>
      <SEO
        title="Shape Your Future"
        description="Discover industry-focused education, practical training and career opportunities with Menzies College of Nursing & Health."
        path="/"
      />

      <section ref={heroRef} className="relative min-h-[100svh] overflow-hidden bg-navy text-white">
        <motion.div style={reduce ? {} : { y: imageY, scale: imageScale }} className="absolute inset-0">
          <img
            src="/img/home/photo-1576091160399-112ba8d25d1d.avif"
            alt="Nursing and healthcare students in a modern learning environment"
            className="h-full w-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/30" />
          <div className="grain absolute inset-0 opacity-40" />
        </motion.div>

        {!reduce && (
          <>
            <motion.div
              className="pointer-events-none absolute -left-1/4 top-0 hidden h-full w-1/2 skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent sm:block"
              animate={{ x: ['0%', '220%'] }}
              transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 3 }}
            />
            <motion.div
              className="absolute right-[12%] top-[28%] hidden h-28 w-28 rounded-full border border-white/15 md:block"
              animate={{ y: [0, -14, 0], rotate: [0, 8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute right-[18%] top-[34%] hidden h-16 w-16 rounded-full border border-gold/25 md:block"
              animate={{ y: [0, 12, 0], opacity: [0.35, 0.7, 0.35] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            />
            <motion.div
              className="absolute bottom-[22%] left-[8%] hidden h-3 w-3 rounded-full bg-coral sm:block"
              animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute left-[18%] top-[42%] hidden h-2 w-2 rounded-full bg-gold/70 sm:block"
              animate={{ y: [0, -16, 0], opacity: [0.3, 0.9, 0.3] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            />
            <motion.div
              className="absolute bottom-[32%] right-[30%] hidden h-1.5 w-1.5 rounded-full bg-white/50 sm:block"
              animate={{ scale: [1, 1.6, 1], opacity: [0.25, 0.7, 0.25] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </>
        )}

        <motion.div
          style={reduce ? {} : { y: heroContentY, opacity: heroContentOpacity, filter: heroContentBlur }}
          className="container-premium relative z-10 flex min-h-[100svh] flex-col justify-center pb-24 pt-28 sm:pb-28 sm:pt-36 md:pb-32"
        >
          <motion.p
            className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold sm:mb-5"
            initial={reduce ? false : { opacity: 0, y: 16, letterSpacing: '0.4em' }}
            animate={{ opacity: 1, y: 0, letterSpacing: '0.28em' }}
            transition={{ duration: 0.8, delay: 0.05, ease: premiumEase }}
          >
            Melbourne & Perth
          </motion.p>

          <h1 className="max-w-4xl font-display text-[2.35rem] leading-[1.05] tracking-tight text-white sm:text-6xl sm:leading-[1.02] lg:text-7xl [perspective:800px]">
            <AnimatedHeadline text="Menzies College of Nursing & Health" />
          </h1>

          <motion.div
            className="mt-5 h-px max-w-[120px] origin-left bg-gradient-to-r from-gold via-coral to-transparent sm:mt-6 sm:max-w-[140px]"
            initial={reduce ? false : { scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.85, ease: premiumEase }}
          />

          <motion.p
            className="mt-5 max-w-xl text-lg font-medium leading-snug text-white/80 sm:mt-7 sm:text-2xl md:text-3xl"
            initial={reduce ? false : { opacity: 0, y: 28, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.85, delay: 0.55, ease: premiumEase }}
          >
            Shape Your Future. Make a Difference.
          </motion.p>
          <motion.p
            className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/75 sm:mt-5 sm:text-base md:text-lg"
            initial={reduce ? false : { opacity: 0, y: 28, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.85, delay: 0.7, ease: premiumEase }}
          >
            Discover industry-focused education, practical training and career opportunities with
            Menzies College of Nursing & Health.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-wrap gap-3 sm:mt-10 sm:gap-4"
            initial={reduce ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.88, ease: premiumEase }}
          >
            <motion.div whileHover={reduce ? undefined : { y: -3, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button to="/courses" variant="coral">
                Explore Our Courses
              </Button>
            </motion.div>
            <motion.div whileHover={reduce ? undefined : { y: -3, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button to="/apply" variant="ghost">
                Apply Now
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            className="mt-10 flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-white/55 sm:mt-16 sm:text-xs"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <motion.span
              className="relative flex h-8 w-5 items-start justify-center rounded-full border border-white/30 pt-1.5"
              animate={reduce ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <motion.span
                className="h-1.5 w-1.5 rounded-full bg-gold"
                animate={reduce ? {} : { y: [0, 10, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.6, repeat: Infinity }}
              />
            </motion.span>
            Scroll to explore
          </motion.div>
        </motion.div>

        <Heartbeat className="absolute inset-x-0 bottom-0 z-[2] h-20 w-screen max-w-[100vw] sm:h-24 md:h-28" />
      </section>

      <section className="section-pad relative overflow-hidden bg-ivory">
        <FloatingOrb className="-right-20 top-10 h-64 w-64 bg-gold/20" duration={9} x={24} y={18} />
        <FloatingOrb className="-left-16 bottom-10 h-48 w-48 bg-royal/10" duration={11} delay={1.2} x={-18} y={14} />
        <div className="container-premium relative grid items-center gap-12 sm:gap-14 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <Reveal className="flex justify-center lg:justify-start">
            <CollegeIntroVisual
              reduce={reduce}
              rto={site.rto}
              size={syncIntroSize && introCopyHeight > 0 ? introCopyHeight : undefined}
              className="w-full"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div ref={introCopyRef}>
              <p className="eyebrow">College Introduction</p>
              <h2 className="display-title mt-4 text-balance">
                Learn today for a stronger tomorrow.
              </h2>
              <div className="prose-premium mt-6 space-y-4">
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.15 }}
              >
                Menzies College of Nursing & Health is an accredited training organisation with a
                strong educational presence across Melbourne and Perth. We are committed to helping
                students meet their future goals through practical, career-focused learning.
              </motion.p>
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.28 }}
              >
                Our approach combines quality training and assessment, dedicated trainers and
                continuously developing facilities. Students learn in a supportive environment that
                values cultural diversity, professional standards and real workplace readiness.
              </motion.p>
            </div>
            <motion.div
              className="mt-8"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.38 }}
            >
              <Button to="/about/welcome" variant="dark">
                Welcome to Menzies
              </Button>
            </motion.div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(49,92,232,0.22),transparent_42%),radial-gradient(ellipse_at_bottom_right,rgba(255,128,107,0.14),transparent_40%)]" />
          <FloatingOrb className="left-[6%] top-[12%] h-56 w-56 bg-royal/25" duration={12} x={30} y={22} />
          <FloatingOrb className="bottom-[8%] right-[6%] h-44 w-44 bg-coral/20" duration={10} delay={0.8} x={-22} y={16} />
          {!reduce && (
            <>
              <motion.div
                className="absolute left-[8%] top-[18%] h-40 w-40 rounded-full border border-white/10"
                animate={{ y: [0, -18, 0], rotate: [0, 12, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className="absolute bottom-[12%] right-[10%] h-2 w-2 rounded-full bg-coral"
                animate={{ opacity: [0.35, 1, 0.35], scale: [1, 1.4, 1] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className="absolute left-1/2 top-0 h-px w-1/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/40 to-transparent"
                animate={{ opacity: [0.15, 0.7, 0.15], scaleX: [0.6, 1, 0.6] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              />
            </>
          )}
        </div>

        <div className="container-premium relative section-pad">
          <Reveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="eyebrow text-gold">Explore Our Courses</p>
                <h2 className="display-title mt-4 text-balance">
                  Pathways shaped for your future.
                </h2>
                <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/65 sm:text-base md:text-[17px]">
                  <span className="lg:hidden">
                    Choose a programme above, then explore every nationally recognised qualification
                    inside that pathway.
                  </span>
                  <span className="hidden lg:inline">
                    Choose a programme on the left, then explore every nationally recognised
                    qualification inside that pathway.
                  </span>
                </p>
              </div>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 lg:mt-14 lg:grid-cols-[minmax(240px,300px)_minmax(0,1fr)] lg:gap-6 xl:gap-8">
            {/* Left — Menzies logo gold programme rail */}
            <Reveal delay={0.05}>
              <aside className="relative z-20 overflow-hidden rounded-[1.25rem] bg-gradient-to-b from-gold via-[#e8be77] to-[#d4a85a] p-2.5 text-navy shadow-[0_24px_60px_rgba(232,190,119,0.35)] max-lg:sticky max-lg:top-[4.75rem] sm:rounded-[1.75rem] sm:p-3 lg:sticky lg:top-28 lg:self-start lg:p-4">
                <div className="pointer-events-none absolute -right-10 -top-10 hidden h-36 w-36 rounded-full bg-white/30 blur-2xl sm:block" />
                <div className="pointer-events-none absolute -bottom-14 left-0 hidden h-32 w-32 rounded-full bg-navy/10 blur-2xl sm:block" />

                <div className="relative mb-2 flex items-center justify-between px-1.5 pt-0.5 sm:mb-3 sm:px-2 sm:pt-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-navy/70 sm:text-[11px]">
                    Programmes
                  </p>
                  <span className="rounded-full bg-navy/10 px-2 py-0.5 text-[10px] font-semibold text-navy/75 sm:px-2.5 sm:py-1 sm:text-[11px]">
                    {programmesLoading ? '—' : categories.length}
                  </span>
                </div>

                {/* Mobile / tablet: 2-col programme chips */}
                <div className="relative grid grid-cols-2 gap-2 lg:hidden">
                  {programmesLoading &&
                    Array.from({ length: 6 }).map((_, index) => (
                      <div
                        key={`home-prog-pill-skel-${index}`}
                        className="h-11 animate-pulse rounded-xl bg-navy/10"
                      />
                    ))}
                  {!programmesLoading &&
                    categories.map((programme) => {
                      const active = programme.slug === activeSlug
                      return (
                        <motion.button
                          key={programme.id}
                          type="button"
                          onClick={() => setActiveSlug(programme.slug)}
                          whileTap={{ scale: 0.97 }}
                          className={`relative min-h-[44px] overflow-hidden rounded-xl px-2.5 py-2.5 text-left text-[12px] font-semibold leading-snug sm:rounded-full sm:px-3.5 sm:text-[13px] ${
                            active ? 'text-gold' : 'border border-navy/20 bg-white/35 text-navy/85'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="home-prog-pill"
                              className="absolute inset-0 bg-navy"
                              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                            />
                          )}
                          <span className="relative z-10 line-clamp-2">{programme.shortTitle}</span>
                        </motion.button>
                      )
                    })}
                </div>

                {/* Desktop: vertical programme list — unchanged */}
                <nav aria-label="Programmes" className="relative hidden space-y-1 lg:block">
                  {programmesLoading &&
                    Array.from({ length: 6 }).map((_, index) => (
                      <div
                        key={`home-prog-skel-${index}`}
                        className="h-[3.35rem] animate-pulse rounded-2xl bg-navy/10"
                      />
                    ))}

                  {!programmesLoading &&
                    categories.map((programme, index) => {
                      const active = programme.slug === activeSlug
                      return (
                        <motion.button
                          key={programme.id}
                          type="button"
                          onClick={() => setActiveSlug(programme.slug)}
                          initial={reduce ? false : { opacity: 0, x: -12 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: Math.min(index * 0.04, 0.24), duration: 0.4 }}
                          whileHover={reduce ? undefined : { x: 4 }}
                          className="group relative flex w-full items-center gap-3 overflow-hidden rounded-2xl px-3.5 py-3.5 text-left"
                        >
                          {active && (
                            <motion.span
                              layoutId="home-prog-active-bg"
                              className="absolute inset-0 rounded-2xl bg-navy shadow-[0_14px_36px_rgba(16,29,53,0.28)]"
                              transition={{ type: 'spring', stiffness: 340, damping: 30 }}
                            />
                          )}
                          <span
                            className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold tracking-wider transition ${
                              active
                                ? 'bg-white/15 text-gold'
                                : 'bg-navy/10 text-navy/55 group-hover:bg-navy/15 group-hover:text-navy/80'
                            }`}
                          >
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span
                            className={`relative z-10 min-w-0 flex-1 font-display text-[1.05rem] leading-snug transition ${
                              active ? 'text-white' : 'text-navy/85 group-hover:text-navy'
                            }`}
                          >
                            {programme.shortTitle}
                          </span>
                          <motion.span
                            className={`relative z-10 ${active ? 'text-gold' : 'text-navy/35 group-hover:text-navy/70'}`}
                            animate={active && !reduce ? { x: [0, 3, 0] } : undefined}
                            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                          >
                            <ArrowRight className="h-4 w-4" />
                          </motion.span>
                        </motion.button>
                      )
                    })}
                </nav>
              </aside>
            </Reveal>

            {/* Right — warm ivory courses panel */}
            <Reveal delay={0.1}>
              <div className="relative flex h-[min(62svh,460px)] flex-col overflow-hidden rounded-[1.25rem] border border-gold/25 bg-gradient-to-br from-[#fffaf4] via-[#fff7f0] to-[#f3efe8] shadow-[0_24px_60px_rgba(0,0,0,0.22)] sm:h-[520px] sm:rounded-[1.75rem] md:h-[560px] lg:h-[600px]">
                <AnimatePresence mode="wait">
                  {activeProgramme?.image && (
                    <motion.div
                      key={`bg-${activeSlug}`}
                      className="pointer-events-none absolute inset-x-0 top-0 h-28 sm:h-44"
                      initial={reduce ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45 }}
                    >
                      <img
                        src={activeProgramme.image}
                        alt=""
                        className="h-full w-full object-cover opacity-20"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-[#fffaf4]/50 via-[#fff7f0]/90 to-[#fff7f0]" />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="relative z-10 flex min-h-0 flex-1 flex-col p-3.5 sm:p-5 md:p-7 lg:p-8">
                  <div className="mb-3 flex shrink-0 items-start justify-between gap-2 border-b border-[#e8dccf] pb-3 sm:mb-5 sm:gap-4 sm:pb-5">
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#0b6e6f] sm:text-[11px]">
                        Selected pathway
                      </p>
                      <AnimatePresence mode="wait">
                        <motion.h3
                          key={activeSlug || 'title'}
                          className="mt-1.5 max-w-xl font-display text-[1.35rem] leading-[1.2] text-navy sm:mt-2 sm:text-3xl md:text-4xl"
                          initial={reduce ? false : { opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        >
                          {activeProgramme?.title || 'Select a programme'}
                        </motion.h3>
                      </AnimatePresence>
                    </div>

                    <motion.div
                      key={`count-${activeSlug}-${homeCourses.length}`}
                      initial={reduce ? false : { scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="shrink-0 rounded-xl border border-[#0b6e6f]/15 bg-[#0b6e6f]/10 px-2.5 py-2 text-right sm:rounded-2xl sm:px-4 sm:py-3"
                    >
                      <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#0b6e6f] sm:text-[10px]">
                        Available
                      </p>
                      <p className="mt-0.5 font-display text-lg text-navy sm:mt-1 sm:text-2xl">
                        {coursesLoading ? '…' : homeCourses.length}
                      </p>
                    </motion.div>
                  </div>

                  <div
                    data-lenis-prevent
                    className="min-h-0 flex-1 overflow-y-auto overscroll-contain touch-pan-y pr-0.5 [-ms-overflow-style:none] [scrollbar-width:thin] [scrollbar-color:rgba(11,110,111,0.4)_transparent] sm:pr-1"
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeSlug || 'empty'}
                        initial={reduce ? false : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? undefined : { opacity: 0, y: -12 }}
                        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                        onMouseLeave={() => setPreviewCourseId(null)}
                      >
                        {coursesLoading || programmesLoading ? (
                          <div className="space-y-2.5 sm:space-y-3">
                            {Array.from({ length: 4 }).map((_, index) => (
                              <div
                                key={`home-course-skel-${index}`}
                                className="h-[4.25rem] animate-pulse rounded-2xl bg-white/70 sm:h-[4.75rem]"
                              />
                            ))}
                          </div>
                        ) : homeCourses.length > 0 ? (
                          <ul className="space-y-2 sm:space-y-2.5">
                            {homeCourses.map((course, index) => {
                              const isPreview = previewCourseId === course.id
                              const previewText = String(course.overview || course.description || '').trim()

                              return (
                                <motion.li
                                  key={course.id}
                                  initial={reduce ? false : { opacity: 0, y: 16 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{
                                    delay: Math.min(index * 0.05, 0.35),
                                    duration: 0.4,
                                    ease: [0.22, 1, 0.36, 1],
                                  }}
                                  onMouseEnter={() => setPreviewCourseId(course.id)}
                                >
                                  <Link
                                    to={`/courses/${course.category}/${course.slug}${
                                      course.courseId ? `?id=${course.courseId}` : ''
                                    }`}
                                    className="group relative flex items-start gap-2.5 overflow-hidden rounded-xl border border-[#e8dccf] bg-white/80 px-3 py-3 transition duration-300 hover:border-[#0b6e6f]/35 hover:bg-white hover:shadow-[0_16px_40px_rgba(16,29,53,0.1)] active:bg-white sm:gap-4 sm:rounded-2xl sm:px-4 sm:py-4 md:gap-5 md:px-5 md:py-5"
                                  >
                                    <span className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-[#0b6e6f] opacity-0 transition group-hover:opacity-100" />
                                    <span className="relative mt-0.5 hidden font-display text-2xl text-[#e8dccf] transition group-hover:text-[#0b6e6f]/45 sm:block">
                                      {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <span className="relative min-w-0 flex-1">
                                      <span className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                                        {course.vetCode && (
                                          <span className="rounded-full bg-[#0b6e6f]/10 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-[#0b6e6f] sm:px-2.5 sm:py-1 sm:text-[11px]">
                                            {course.vetCode}
                                          </span>
                                        )}
                                        {course.cricos && (
                                          <span className="rounded-full border border-[#e8dccf] bg-white px-2 py-0.5 text-[10px] font-semibold tracking-wide text-slate sm:px-2.5 sm:py-1 sm:text-[11px]">
                                            CRICOS {course.cricos}
                                          </span>
                                        )}
                                      </span>
                                      <span className="mt-1.5 block font-display text-[15px] leading-snug text-navy transition duration-300 group-hover:text-[#0b6e6f] sm:mt-2 sm:text-lg md:text-xl">
                                        {course.title}
                                      </span>

                                      <AnimatePresence initial={false}>
                                        {isPreview && previewText ? (
                                          <motion.span
                                            key="preview"
                                            initial={reduce ? false : { opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                                            className="mt-2 hidden overflow-hidden text-sm leading-relaxed text-slate sm:mt-3 sm:block"
                                          >
                                            {previewText}
                                          </motion.span>
                                        ) : null}
                                      </AnimatePresence>
                                    </span>
                                    <span className="relative mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#e8dccf] bg-white text-navy transition duration-300 group-hover:border-transparent group-hover:bg-[#0b6e6f] group-hover:text-white group-hover:shadow-soft sm:mt-1 sm:h-11 sm:w-11">
                                      <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                                    </span>
                                  </Link>
                                </motion.li>
                              )
                            })}
                          </ul>
                        ) : (
                          <div className="flex flex-col items-center justify-center py-10 text-center sm:py-16">
                            <motion.div
                              className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0b6e6f]/10 text-[#0b6e6f] sm:h-14 sm:w-14"
                              animate={reduce ? undefined : { y: [0, -6, 0] }}
                              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                            >
                              <BookOpen className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden />
                            </motion.div>
                            <p className="mt-4 font-display text-xl text-navy sm:mt-5 sm:text-2xl">
                              No courses yet
                            </p>
                            <p className="mt-2 max-w-sm px-2 text-sm text-slate">
                              Try another programme or open the full course catalogue.
                            </p>
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="mt-3 flex shrink-0 flex-col gap-2 border-t border-[#e8dccf] pt-3 sm:mt-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 sm:pt-5">
                    <div className="w-full sm:w-auto [&>div]:w-full [&>div>a]:w-full">
                      <Button to="/courses" variant="coral">
                        View full catalogue
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                    {activeProgramme && (
                      <div className="w-full sm:w-auto [&>div]:w-full [&>div>a]:w-full">
                        <Button to={`/courses/${activeProgramme.slug}`} variant="secondary">
                          Programme details
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad relative overflow-hidden bg-white">
        <FloatingOrb className="-right-12 top-8 h-44 w-44 bg-gold/10" duration={9} />
        <div className="container-premium relative">
          <Reveal>
            <h2 className="font-display text-3xl tracking-tight text-navy sm:text-4xl md:text-5xl">
              Quick access
            </h2>
          </Reveal>

          <div className="mt-6 grid gap-3 sm:mt-8 sm:gap-4 md:grid-cols-3 md:gap-5">
            {quickAccessItems.map((item, index) => {
              const Icon = item.icon
              const featured = Boolean(item.featured)

              return (
                <Reveal key={item.title} delay={index * 0.06}>
                  <motion.div
                    whileHover={reduce ? undefined : { y: -8, scale: 1.015 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full"
                  >
                    <Link
                      to={item.to}
                      className={`group relative flex h-full min-h-[160px] flex-col overflow-hidden rounded-2xl p-5 transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal sm:min-h-[190px] sm:p-7 md:p-8 ${
                        featured
                          ? 'bg-gradient-to-br from-[#0b6e6f] to-[#0a8a7c] text-white shadow-[0_18px_40px_rgba(11,110,111,0.28)]'
                          : 'border border-[#e6eaef] bg-[#f4f6f8] text-navy hover:border-mist hover:bg-[#eef1f4]'
                      }`}
                    >
                      {!reduce && featured && (
                        <motion.span
                          className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/10"
                          animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.6, 0.35] }}
                          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                        />
                      )}
                      <motion.span
                        className="inline-flex"
                        whileHover={reduce ? undefined : { rotate: [0, -8, 8, 0], scale: 1.08 }}
                        transition={{ duration: 0.55 }}
                      >
                        <Icon
                          className={`h-8 w-8 stroke-[1.5] ${
                            featured ? 'text-coral' : 'text-[#0b6e6f]'
                          }`}
                          aria-hidden
                        />
                      </motion.span>
                      <h3
                        className={`mt-5 text-[1.2rem] font-semibold leading-snug tracking-tight sm:mt-8 sm:text-[1.35rem] md:text-xl ${
                          featured ? 'text-white' : 'text-navy'
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`mt-2 text-[15px] leading-relaxed ${
                          featured ? 'text-white/85' : 'text-slate'
                        }`}
                      >
                        {item.text}
                      </p>
                      <span
                        className={`mt-auto pt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] ${
                          featured ? 'text-white/80' : 'text-[#0b6e6f]'
                        }`}
                      >
                        Open
                        <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                      </span>
                    </Link>
                  </motion.div>
                </Reveal>
              )
            })}
          </div>

          <Reveal delay={0.15}>
            <motion.div
              className="mt-4 flex flex-col gap-4 rounded-2xl bg-navy px-5 py-6 text-white sm:mt-5 sm:gap-5 sm:px-7 sm:py-7 md:mt-6 md:flex-row md:items-center md:justify-between md:px-9 md:py-8"
              whileHover={reduce ? undefined : { y: -3 }}
              transition={{ duration: 0.3 }}
            >
              <div className="max-w-xl">
                <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
                  Have a question?
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/70">
                  Send us your question and our team will get back to you.
                </p>
              </div>
              <motion.div whileHover={reduce ? undefined : { scale: 1.04 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/contact"
                  className="inline-flex w-full shrink-0 items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-navy transition hover:bg-ivory sm:w-auto"
                >
                  Make an enquiry
                </Link>
              </motion.div>
            </motion.div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad relative overflow-hidden bg-lavender">
        <FloatingOrb className="-left-10 top-16 h-52 w-52 bg-royal/15" duration={10} />
        <FloatingOrb className="-right-8 bottom-10 h-40 w-40 bg-coral/15" duration={8} delay={1} x={-16} />
        <div className="container-premium relative">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <motion.p
                className="eyebrow"
                animate={reduce ? undefined : { opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                Why Choose Menzies
              </motion.p>
              <h2 className="display-title mt-4">Built for capability, confidence and career momentum.</h2>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:mt-14 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
            {whyItems.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.07}>
                <motion.article
                  className="h-full rounded-[1.5rem] bg-white p-5 shadow-soft sm:rounded-[1.75rem] sm:p-7"
                  whileHover={
                    reduce
                      ? undefined
                      : {
                          y: -10,
                          scale: 1.015,
                          boxShadow: '0 28px 70px rgba(16, 29, 53, 0.14)',
                        }
                  }
                  transition={{ duration: 0.4, ease: premiumEase }}
                >
                  <motion.div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-gold"
                    whileHover={reduce ? undefined : { rotate: [0, -10, 10, 0], scale: 1.08 }}
                    transition={{ duration: 0.6 }}
                  >
                    <item.icon className="h-5 w-5" />
                  </motion.div>
                  <h3 className="mt-5 font-display text-xl text-navy sm:mt-6 sm:text-2xl">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate">{item.text}</p>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-premium">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="eyebrow">Learning Experience</p>
                <h2 className="display-title mt-4">Where practice becomes professional instinct.</h2>
              </div>
              <Button to="/about/campuses" variant="secondary">
                View Campuses
              </Button>
            </div>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 md:grid-cols-2 xl:grid-cols-4">
            {experienceImages.map((item, index) => (
              <Reveal key={item.label} delay={index * 0.08}>
                <motion.figure
                  className="group relative overflow-hidden rounded-[1.25rem] sm:rounded-[1.5rem]"
                  whileHover={reduce ? undefined : { y: -8, scale: 1.02 }}
                  transition={{ duration: 0.45, ease: premiumEase }}
                >
                  <motion.img
                    src={item.src}
                    alt={item.label}
                    className="aspect-[3/4] w-full object-cover"
                    loading="lazy"
                    initial={reduce ? false : { scale: 1.12 }}
                    whileInView={reduce ? undefined : { scale: 1 }}
                    whileHover={reduce ? undefined : { scale: 1.1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: premiumEase }}
                  />
                  <motion.figcaption
                    className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/80 to-transparent p-3 text-xs font-semibold text-white sm:p-5 sm:text-sm"
                    initial={reduce ? false : { y: 12, opacity: 0 }}
                    whileInView={reduce ? undefined : { y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.15 + index * 0.05, ease: premiumEase }}
                  >
                    {item.label}
                  </motion.figcaption>
                </motion.figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0">
          <motion.img
            src="/img/home/photo-1521737711867-e3b97375f902.avif"
            alt=""
            className="h-full w-full object-cover opacity-25"
            loading="lazy"
            animate={reduce ? undefined : { scale: [1, 1.06, 1] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
        <FloatingOrb className="right-[10%] top-[20%] h-40 w-40 bg-gold/15" duration={9} />
        <div className="container-premium relative section-pad grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="eyebrow text-gold">Career Opportunities</p>
            <h2 className="display-title mt-4">Education that opens professional doors.</h2>
            <p className="mt-5 max-w-xl text-white/70">
              Whether you are entering healthcare, community services or automotive trades, Menzies
              pathways are designed to connect learning with workplace relevance and further study
              options.
            </p>
            <div className="mt-8">
              <Button to="/courses" variant="coral">
                Find Your Course
              </Button>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              'Enrolled nursing pathways',
              'Dental laboratory and clinic roles',
              'Aged care and community support',
              'Pathology assistance roles',
              'Automotive mechanical & electrical careers',
              'International nurse registration preparation',
            ].map((item, index) => (
              <Reveal key={item} delay={0.05 + index * 0.07}>
                <motion.div
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/85 backdrop-blur"
                  whileHover={
                    reduce
                      ? undefined
                      : {
                          y: -6,
                          scale: 1.02,
                          backgroundColor: 'rgba(255,255,255,0.12)',
                          borderColor: 'rgba(232,190,119,0.4)',
                        }
                  }
                  transition={{ duration: 0.35, ease: premiumEase }}
                >
                  {item}
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-premium grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">International Students</p>
            <h2 className="display-title mt-4">Study in Melbourne. Grow with confidence.</h2>
            <p className="mt-5 text-slate">
              International students learn in a safe, welcoming environment close to Melbourne’s
              culture, transport and lifestyle. Support includes accommodation guidance, student
              welfare information and access to the International Student Handbook.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-navy">
              {[
                'Studying in Australia with CRICOS-registered delivery',
                'Melbourne lifestyle, landmarks and student life',
                'Accommodation guidance and airport pickup information',
                'Dedicated student support services',
              ].map((item, index) => (
                <motion.li
                  key={item}
                  className="flex items-start gap-3"
                  initial={reduce ? false : { opacity: 0, x: -12 }}
                  whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.15 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Globe2 className="mt-0.5 h-4 w-4 text-royal" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8">
              <Button to="/students/international-students">Explore International Study</Button>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <motion.div
              className="overflow-hidden rounded-[2rem]"
              whileHover={reduce ? undefined : { scale: 1.02 }}
              transition={{ duration: 0.55, ease: premiumEase }}
            >
              <motion.img
                src="/img/home/photo-1506973035872-a4ec16b8e8d9.avif"
                alt="Melbourne city skyline and lifestyle"
                className="aspect-[5/4] w-full object-cover"
                loading="lazy"
                initial={reduce ? false : { scale: 1.14, filter: 'blur(4px)' }}
                whileInView={reduce ? undefined : { scale: 1, filter: 'blur(0px)' }}
                viewport={{ once: true }}
                transition={{ duration: 1.25, ease: premiumEase }}
              />
            </motion.div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-lavender">
        <div className="container-premium grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <p className="eyebrow">Student Experience</p>
            <h2 className="display-title mt-4">Support that stays with you through the journey.</h2>
            <p className="mt-5 text-slate">
              From academic guidance and study skills to welfare referrals, placement information and
              learning resources, student support is part of the Menzies experience.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/students/support" variant="dark">
                Student Support
              </Button>
              <Button to="/current-students" variant="secondary">
                Current Students
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: 'Academic support',
                  text: 'Guidance to help you manage assessments, study load and learning goals.',
                },
                {
                  title: 'Professional practice',
                  text: 'Clear information to help you prepare for workplace learning and professional practice.',
                },
                {
                  title: 'Welfare support',
                  text: 'Access to welfare information and referral pathways when you need them.',
                },
                {
                  title: 'Forms & policies',
                  text: 'Organised document library for handbooks, forms and institutional policies.',
                },
              ].map((card, index) => (
                <motion.article
                  key={card.title}
                  className="rounded-[1.5rem] bg-white p-6 shadow-soft"
                  initial={reduce ? false : { opacity: 0, y: 24, filter: 'blur(8px)' }}
                  whileInView={reduce ? undefined : { opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: index * 0.08, ease: premiumEase }}
                  whileHover={reduce ? undefined : { y: -8, scale: 1.02 }}
                >
                  <h3 className="font-display text-xl text-navy">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate">{card.text}</p>
                </motion.article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-ivory">
        <div className="container-premium">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow">Latest Insights</p>
                <h2 className="display-title mt-4">Blogs and career guidance.</h2>
              </div>
              <Button to="/blogs" variant="secondary">
                View all blogs
              </Button>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
            {blogs.slice(0, 3).map((blog, index) => (
              <Reveal key={blog.id} delay={index * 0.09}>
                <motion.article
                  className="group overflow-hidden rounded-[1.5rem] border border-mist bg-white shadow-soft"
                  whileHover={reduce ? undefined : { y: -10, scale: 1.015 }}
                  transition={{ duration: 0.45, ease: premiumEase }}
                >
                  <Link to={`/blogs/${blog.slug}`}>
                    <div className="overflow-hidden">
                      <motion.img
                        src={blog.image}
                        alt={blog.title}
                        className="aspect-[16/10] w-full object-cover"
                        loading="lazy"
                        whileHover={reduce ? undefined : { scale: 1.06 }}
                        transition={{ duration: 0.7 }}
                      />
                    </div>
                    <div className="p-5 sm:p-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-royal">
                        {blog.category}
                      </p>
                      <h3 className="mt-3 font-display text-xl leading-tight text-navy sm:text-2xl">
                        {blog.title}
                      </h3>
                      <p className="mt-3 line-clamp-3 text-sm text-slate">{blog.excerpt}</p>
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy">
                        Read more{' '}
                        <motion.span
                          className="inline-flex"
                          animate={reduce ? undefined : { x: [0, 4, 0] }}
                          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                        >
                          <ArrowRight className="h-4 w-4" />
                        </motion.span>
                      </span>
                    </div>
                  </Link>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,128,107,0.18),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(49,92,232,0.25),transparent_40%)]" />
        {!reduce && (
          <>
            <motion.div
              className="absolute -left-10 top-1/3 h-40 w-40 rounded-full bg-coral/15 blur-3xl"
              animate={{ x: [0, 30, 0], opacity: [0.25, 0.5, 0.25] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute -right-8 bottom-1/4 h-48 w-48 rounded-full bg-royal/20 blur-3xl"
              animate={{ x: [0, -24, 0], opacity: [0.2, 0.45, 0.2] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            />
            <motion.div
              className="absolute left-1/2 top-10 h-px w-40 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/50 to-transparent"
              animate={{ opacity: [0.2, 0.8, 0.2], scaleX: [0.7, 1, 0.7] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </>
        )}
        <div className="container-premium relative section-pad text-center">
          <Reveal>
            <motion.p
              className="eyebrow text-gold"
              initial={reduce ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Next step
            </motion.p>
            <motion.h2
              className="display-title mx-auto mt-4 max-w-3xl"
              animate={reduce ? undefined : { y: [0, -6, 0], scale: [1, 1.015, 1] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              Your Future Starts Here.
            </motion.h2>
            <motion.p
              className="mx-auto mt-5 max-w-xl text-white/70"
              initial={reduce ? false : { opacity: 0, y: 14 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1, ease: premiumEase }}
            >
              Choose a course, review eligibility and take the next step toward professional training
              with Menzies.
            </motion.p>
            <motion.div
              className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2, ease: premiumEase }}
            >
              <motion.div whileHover={reduce ? undefined : { y: -4, scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Button to="/courses" variant="coral">
                  Find Your Course
                </Button>
              </motion.div>
              <motion.div whileHover={reduce ? undefined : { y: -4, scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Button to="/apply" variant="ghost">
                  Apply Now
                </Button>
              </motion.div>
            </motion.div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
