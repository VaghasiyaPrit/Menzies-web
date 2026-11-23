import { useEffect } from 'react'
import Lenis from 'lenis'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { setLenisInstance } from '../../utils/lenisScroll'

export default function SmoothScroll() {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) {
      setLenisInstance(null)
      return undefined
    }

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      touchMultiplier: 1.2,
    })

    setLenisInstance(lenis)

    let frame
    const raf = (time) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frame)
      setLenisInstance(null)
      lenis.destroy()
    }
  }, [reduced])

  return null
}
