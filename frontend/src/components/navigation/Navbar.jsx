import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import { primaryNav } from '../../data/navigation'
import { useScrolled } from '../../hooks/useScrolled'
import Button from '../common/Button'
import { cn } from '../../utils/cn'
import { useProgrammes } from '../../hooks/useProgrammes'

export default function Navbar() {
  const scrolled = useScrolled(20)
  const [openMenu, setOpenMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState(null)
  const location = useLocation()
  const isHome = location.pathname === '/'
  const solid = scrolled || !isHome || mobileOpen
  const { programmes } = useProgrammes()

  const navItems = useMemo(
    () =>
      primaryNav.map((item) => {
        if (item.label !== 'Courses') return item
        return {
          ...item,
          children: [
            { label: 'All Courses', path: '/courses' },
            ...programmes.map((programme) => ({
              label: programme.title,
              path: `/courses/${programme.slug}`,
            })),
          ],
        }
      }),
    [programmes],
  )

  useEffect(() => {
    setMobileOpen(false)
    setOpenMenu(null)
    setMobileExpanded(null)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          solid
            ? cn('bg-navy/95 py-3 shadow-soft', !mobileOpen && 'backdrop-blur-xl')
            : 'bg-transparent py-5',
        )}
      >
        <div className="container-premium flex items-center justify-between gap-6">
          <Link to="/" className="relative z-[60] flex items-center">
            <img
              src="/img/cropped-MENZIES-LOGO-04-1-240x80.png"
              alt="Menzies College"
              className="h-10 w-auto sm:h-11"
            />
          </Link>

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenMenu(item.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                {item.children ? (
                  <>
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-white/85 hover:text-white"
                      aria-expanded={openMenu === item.label}
                    >
                      {item.label}
                      <ChevronDown className="h-4 w-4" />
                    </button>
                    <AnimatePresence>
                      {openMenu === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.2 }}
                          className="absolute left-0 top-full min-w-[260px] pt-3"
                        >
                          <div className="overflow-hidden rounded-2xl border border-white/10 bg-navy-soft p-2 shadow-lift">
                            {item.children.map((child) =>
                              child.external ? (
                                <a
                                  key={child.label}
                                  href={child.path}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="block rounded-xl px-4 py-3 text-sm text-white/80 hover:bg-white/5 hover:text-white"
                                >
                                  {child.label}
                                </a>
                              ) : (
                                <Link
                                  key={child.label}
                                  to={child.path}
                                  className="block rounded-xl px-4 py-3 text-sm text-white/80 hover:bg-white/5 hover:text-white"
                                >
                                  {child.label}
                                </Link>
                              ),
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      cn(
                        'rounded-full px-3 py-2 text-sm font-medium transition',
                        isActive ? 'text-gold' : 'text-white/85 hover:text-white',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                )}
              </div>
            ))}
          </nav>

          <div className="relative z-[60] flex items-center gap-3">
            <div className="hidden sm:block">
              <Button to="/apply" variant="coral" className="!px-5 !py-2.5">
                Apply Now
              </Button>
            </div>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white xl:hidden"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Outside header so backdrop-blur does not trap position:fixed */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[55] overflow-y-auto bg-navy pt-[72px] xl:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container-premium space-y-2 py-6 pb-24">
              {navItems.map((item) => (
                <div key={item.label} className="border-b border-white/10 pb-2">
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between py-3 text-left text-base font-semibold text-white"
                        onClick={() =>
                          setMobileExpanded((v) => (v === item.label ? null : item.label))
                        }
                      >
                        {item.label}
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 transition',
                            mobileExpanded === item.label && 'rotate-180',
                          )}
                        />
                      </button>
                      <AnimatePresence>
                        {mobileExpanded === item.label && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden pb-3"
                          >
                            {item.children.map((child) =>
                              child.external ? (
                                <a
                                  key={child.label}
                                  href={child.path}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="block py-2 pl-3 text-sm text-white/75"
                                  onClick={() => setMobileOpen(false)}
                                >
                                  {child.label}
                                </a>
                              ) : (
                                <Link
                                  key={child.label}
                                  to={child.path}
                                  className="block py-2 pl-3 text-sm text-white/75"
                                  onClick={() => setMobileOpen(false)}
                                >
                                  {child.label}
                                </Link>
                              ),
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      to={item.path}
                      className="block py-3 text-base font-semibold text-white"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
              <Button to="/apply" variant="coral" className="mt-4 w-full">
                Apply Now
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
