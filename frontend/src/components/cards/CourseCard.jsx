import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'

export default function CourseCard({ course, compact = false }) {
  const hasImage = Boolean(course.image)
  const initial = (course.title || 'C').trim().charAt(0).toUpperCase()

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35 }}
      className="group flex h-full overflow-hidden rounded-[1.5rem] border border-mist bg-white shadow-soft"
    >
      <Link
        to={`/courses/${course.category}/${course.slug}${
          course.courseId ? `?id=${course.courseId}` : ''
        }`}
        className="flex h-full w-full flex-col"
      >
        <div
          className={`relative shrink-0 overflow-hidden bg-navy-soft ${
            compact ? 'aspect-[16/9]' : 'aspect-[16/11]'
          }`}
        >
          {hasImage ? (
            <img
              src={course.image}
              alt={course.title}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-soft to-[#2548c7]/40">
              <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 font-display text-xl text-gold">
                {initial}
              </div>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-navy/55 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-navy">
            {course.level}
          </span>
        </div>
        <div className={`flex flex-1 flex-col ${compact ? 'p-5' : 'p-6'}`}>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-royal">
            {course.vetCode}
            {course.cricos ? ` · CRICOS ${course.cricos}` : ''}
          </p>
          <h3
            className={`font-display leading-tight text-navy ${
              compact ? 'mt-2 text-xl' : 'mt-3 text-2xl'
            }`}
          >
            {course.title}
          </h3>
          {!compact && course.overview ? (
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate">{course.overview}</p>
          ) : null}
          <div
            className={`mt-auto ${compact ? 'pt-4' : 'pt-5'} inline-flex items-center gap-2 text-sm font-semibold text-navy`}
          >
            Explore course
            <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
