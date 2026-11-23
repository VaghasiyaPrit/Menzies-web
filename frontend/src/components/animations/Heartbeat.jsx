import { motion, useReducedMotion } from 'framer-motion'

/** Wide ECG path — few clean QRS beats across the viewport */
const ECG_PATH =
  'M0 50 H280 L300 50 L320 18 L340 82 L360 50 H620 L640 50 L660 22 L680 78 L700 50 H1000'

const SWEEP = 4.8
const softInOut = [0.4, 0, 0.2, 1]

export default function Heartbeat({ className = '' }) {
  const reduce = useReducedMotion()

  if (reduce) {
    return (
      <div className={`pointer-events-none ${className}`} aria-hidden>
        <svg
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          className="h-full w-full"
          fill="none"
        >
          <path
            d={ECG_PATH}
            stroke="rgba(232,190,119,0.4)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    )
  }

  return (
    <div className={`pointer-events-none ${className}`} aria-hidden>
      <div className="relative h-full w-full">
        <motion.div
          className="absolute top-1/2 h-24 w-24 -translate-y-1/2 rounded-full bg-coral/20 blur-3xl md:h-32 md:w-32"
          style={{ left: 0 }}
          animate={{
            x: ['0vw', '78vw'],
            scale: [1, 1.2, 1, 1.15, 1],
            opacity: [0.15, 0.4, 0.2, 0.35, 0.15],
          }}
          transition={{
            x: { duration: SWEEP, repeat: Infinity, ease: 'linear', repeatDelay: 0.35 },
            scale: { duration: SWEEP, repeat: Infinity, ease: softInOut, repeatDelay: 0.35 },
            opacity: { duration: SWEEP, repeat: Infinity, ease: softInOut, repeatDelay: 0.35 },
          }}
        />

        <svg
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          className="h-full w-full overflow-visible"
          fill="none"
        >
          <defs>
            <linearGradient id="ecg-stroke-full" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ff806b" stopOpacity="0.08" />
              <stop offset="30%" stopColor="#ff806b" stopOpacity="0.9" />
              <stop offset="55%" stopColor="#e8be77" stopOpacity="1" />
              <stop offset="100%" stopColor="#e8be77" stopOpacity="0.12" />
            </linearGradient>
            <filter id="ecg-glow-full" x="-5%" y="-50%" width="110%" height="200%">
              <feGaussianBlur stdDeviation="1.8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <path
            d={ECG_PATH}
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="1.75"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <motion.path
            d={ECG_PATH}
            stroke="url(#ecg-stroke-full)"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#ecg-glow-full)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: [0, 1],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              pathLength: {
                duration: SWEEP,
                repeat: Infinity,
                ease: 'linear',
                repeatDelay: 0.35,
              },
              opacity: {
                duration: SWEEP,
                repeat: Infinity,
                ease: softInOut,
                times: [0, 0.08, 0.88, 1],
                repeatDelay: 0.35,
              },
            }}
          />
        </svg>

        <motion.svg
          viewBox="0 0 24 24"
          className="absolute right-[6%] top-1/2 h-6 w-6 -translate-y-1/2 text-coral drop-shadow-[0_0_12px_rgba(255,128,107,0.55)] sm:h-7 sm:w-7 md:right-[8%]"
          fill="currentColor"
          animate={{ scale: [1, 1.14, 1, 1.1, 1] }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            ease: softInOut,
            times: [0, 0.18, 0.36, 0.52, 1],
          }}
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </motion.svg>
      </div>
    </div>
  )
}
