import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs = [],
  image,
  dark = true,
  compact = false,
  children,
}) {
  const reduce = useReducedMotion()

  return (
    <section
      className={`relative overflow-hidden ${dark ? 'bg-navy text-white' : 'bg-lavender text-navy'}`}
    >
      {image && (
        <div className="absolute inset-0">
          <img
            src={image}
            alt=""
            className="h-full w-full object-cover opacity-35"
            loading="eager"
          />
          <div
            className={`absolute inset-0 ${
              dark
                ? 'bg-gradient-to-r from-navy via-navy/90 to-navy/55'
                : 'bg-gradient-to-r from-lavender via-lavender/90 to-white/70'
            }`}
          />
        </div>
      )}

      <div
        className={`container-premium relative z-10 pb-14 md:pb-16 ${
          compact ? 'pt-[5.5rem] md:pt-24' : 'pt-32 md:pt-40'
        }`}
      >
        {breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className={`flex flex-wrap items-center gap-2 text-sm opacity-80 ${
              compact ? 'mb-4' : 'mb-8'
            }`}
          >
            {breadcrumbs.map((crumb, index) => (
              <span key={crumb.label} className="inline-flex items-center gap-2">
                {index > 0 && <ChevronRight className="h-3.5 w-3.5" />}
                {crumb.path ? (
                  <Link to={crumb.path} className="hover:opacity-100">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="opacity-100">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {eyebrow && <p className={`eyebrow mb-4 ${dark ? 'text-gold' : 'text-royal'}`}>{eyebrow}</p>}

        <motion.h1
          className="display-title max-w-4xl text-balance"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.h1>

        {description && (
          <motion.p
            className={`mt-6 max-w-2xl text-base leading-relaxed md:text-lg ${
              dark ? 'text-white/75' : 'text-slate'
            }`}
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {description}
          </motion.p>
        )}

        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  )
}
