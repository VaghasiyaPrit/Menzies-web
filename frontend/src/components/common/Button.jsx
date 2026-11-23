import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

const variants = {
  primary:
    'bg-royal text-white hover:bg-[#2548c7] shadow-[0_14px_40px_rgba(49,92,232,0.28)]',
  secondary: 'bg-white text-navy hover:bg-lavender border border-mist',
  coral: 'bg-coral text-navy hover:brightness-105 shadow-[0_14px_40px_rgba(255,128,107,0.28)]',
  ghost: 'bg-transparent text-white border border-white/30 hover:bg-white/10',
  dark: 'bg-navy text-white hover:bg-navy-soft',
}

export default function Button({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  external = false,
  disabled = false,
  ...props
}) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60',
    variants[variant],
    className,
  )

  const motionProps = {
    whileHover: { y: -2 },
    whileTap: { scale: 0.98 },
  }

  if (to) {
    return (
      <motion.div {...motionProps} className="inline-flex">
        <Link to={to} className={classes} {...props}>
          {children}
        </Link>
      </motion.div>
    )
  }

  if (href) {
    return (
      <motion.div {...motionProps} className="inline-flex">
        <a
          href={href}
          className={classes}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          {...props}
        >
          {children}
        </a>
      </motion.div>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={classes}
      disabled={disabled}
      {...motionProps}
      {...props}
    >
      {children}
    </motion.button>
  )
}
