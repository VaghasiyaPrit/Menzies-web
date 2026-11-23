import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import Navbar from '../components/navigation/Navbar'
import Footer from '../components/footer/Footer'
import BackToTop from '../components/common/BackToTop'
import { scrollToTop } from '../utils/lenisScroll'

export default function MainLayout() {
  const location = useLocation()

  useEffect(() => {
    scrollToTop(true)

    // Lazy pages mount a beat later — keep start of page visible
    const frame = window.requestAnimationFrame(() => scrollToTop(true))
    const timer = window.setTimeout(() => scrollToTop(true), 80)

    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(timer)
    }
  }, [location.pathname, location.search])

  return (
    <div className="min-h-screen bg-ivory">
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <Footer />
      <BackToTop />
    </div>
  )
}
