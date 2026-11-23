import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

export default function PageLoader({ loading }) {
  const reduce = useReducedMotion()
 
  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: reduce ? 0.1 : 0.6 } }}
        >
          <div className="text-center">
            <motion.div
              className="mx-auto mb-6 flex items-center justify-center"
              animate={reduce ? {} : { scale: [1, 1.06, 1] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img
                src="/img/cropped-MENZIES-LOGO-04-1-240x80.png"
                alt="Menzies College"
                className="h-14 w-auto"
              />
            </motion.div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/70">
              Menzies College
            </p>
            <div className="mx-auto mt-6 h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-coral via-gold to-royal"
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
