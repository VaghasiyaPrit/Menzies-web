import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

export default function CategoryCard({ category, index = 0 }) {
  const hasImage = Boolean(category.image)
  const initial = (category.title || 'P').trim().charAt(0).toUpperCase()

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ delay: index * 0.08, duration: 0.6 }}
      className="group relative overflow-hidden rounded-[1.75rem]"
    >
      <Link
        to={`/courses/${category.slug}`}
        className={`relative block aspect-[4/5] overflow-hidden ${
          hasImage ? '' : 'border border-white/10 bg-navy-soft'
        }`}
      >
        {hasImage ? (
          <>
            <img
              src={category.image}
              alt={category.title}
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/45 to-transparent" />
          </>
        ) : (
          <>
            <div
              className="absolute inset-0 opacity-90"
              style={{
                background: `linear-gradient(145deg, #101d35 0%, ${category.accent || '#315CE8'}55 48%, #0a1424 100%)`,
              }}
            />
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full border border-white/10" />
            <div className="absolute bottom-24 right-6 h-20 w-20 rounded-full border border-white/10" />
            <div className="absolute left-6 top-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 font-display text-2xl text-gold backdrop-blur-sm transition duration-500 group-hover:scale-105">
              {initial}
            </div>
          </>
        )}

        <div
          className={`absolute inset-x-0 bottom-0 p-6 text-white md:p-7 ${
            hasImage ? '' : 'bg-gradient-to-t from-navy/90 via-navy/40 to-transparent pt-16'
          }`}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Course Pathway
          </p>
          <h3 className="mt-3 font-display text-3xl leading-tight">{category.title}</h3>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">{category.description}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
            Explore courses
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </motion.article>
  )
}
