import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X, ArrowRight } from 'lucide-react'
import SynxLogo from './brand/SynxLogo'
import { COPY } from '../content/synx'
import { useAppSettings } from '../context/AppSettings'
import { navigateToHash } from '../router'
import { cn } from '../lib/cn'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [hoveredHref, setHoveredHref] = useState(null)
  const [activeSection, setActiveSection] = useState('')
  const { language, setLanguage } = useAppSettings()
  const shouldReduceMotion = useReducedMotion()

  const t = COPY[language] ?? COPY.es

  // Track scroll depth
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Active section spy
  useEffect(() => {
    const sectionIds = t.nav.links.map((l) => l.href.replace('#', ''))
    const onScrollSpy = () => {
      const scrollPos = window.scrollY + 200
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i])
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection('#' + sectionIds[i])
          return
        }
      }
      if (window.scrollY < 300) {
        setActiveSection('')
      }
    }
    window.addEventListener('scroll', onScrollSpy, { passive: true })
    onScrollSpy()
    return () => window.removeEventListener('scroll', onScrollSpy)
  }, [t.nav.links])

  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const handleMobileLinkClick = (href) => (e) => {
    setOpen(false)
    navigateToHash(href)(e)
  }

  return (
    <header className="fixed inset-x-0 top-5 z-50 flex justify-center px-4 sm:px-6">
      <motion.nav
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Primary"
        className={cn(
          'relative flex w-full max-w-5xl items-center justify-between rounded-full transition-all duration-300',
          'bg-obsidian/85 backdrop-blur-2xl border border-white/10 ring-1 ring-white/5',
          scrolled
            ? 'py-2 px-4 sm:px-5 shadow-[0_16px_40px_-10px_rgba(0,0,0,0.85),0_0_20px_-4px_rgba(168,85,247,0.25)]'
            : 'py-2.5 px-5 sm:px-6 shadow-[0_12px_32px_-10px_rgba(0,0,0,0.6)]'
        )}
      >
        {/* Subtle top specular border highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-champagne/40 to-transparent"
        />

        {/* Logo */}
        <a
          href="#top"
          onClick={(e) => {
            setOpen(false)
            navigateToHash('#top')(e)
          }}
          className="inline-flex shrink-0 items-center rounded-full py-0.5 transition-transform duration-200 hover:scale-105 active:scale-95"
        >
          <SynxLogo size={scrolled ? 30 : 34} />
        </a>

        {/* Desktop nav links */}
        <ul
          onMouseLeave={() => setHoveredHref(null)}
          className="hidden items-center gap-1 lg:flex"
        >
          {t.nav.links.map((link) => {
            const isActive = activeSection === link.href
            return (
              <li key={link.href} className="relative">
                <a
                  href={link.href}
                  onClick={navigateToHash(link.href)}
                  onMouseEnter={() => setHoveredHref(link.href)}
                  onFocus={() => setHoveredHref(link.href)}
                  onBlur={() => setHoveredHref(null)}
                  className={cn(
                    'relative z-10 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200',
                    isActive
                      ? 'text-champagne font-semibold'
                      : 'text-silver-muted hover:text-silver focus-visible:text-silver'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="h-1.5 w-1.5 rounded-full bg-champagne shadow-[0_0_8px_#e6d5b8]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {hoveredHref === link.href && (
                    <motion.span
                      layoutId="navbar-magnetic-pill"
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.06] shadow-sm"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 32, mass: 0.8 }
                      }
                    />
                  )}
                  <span>{link.label}</span>
                </a>
              </li>
            )
          })}
        </ul>

        {/* Right actions: Language toggle + Primary CTA + Mobile hamburger */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Language pill */}
          <div
            role="group"
            aria-label="Language"
            className="hairline relative inline-flex items-center rounded-full border bg-surface/90 p-0.5 font-mono text-[10px] font-semibold tracking-wider"
          >
            <motion.span
              aria-hidden="true"
              className="bg-synx-champagne pointer-events-none absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full shadow-sm"
              animate={{ x: language === 'es' ? '0%' : '100%' }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 420, damping: 32 }
              }
            />
            <button
              type="button"
              onClick={() => setLanguage('es')}
              aria-pressed={language === 'es'}
              aria-label="Español"
              className={cn(
                'relative z-10 min-w-[2rem] rounded-full px-2 py-0.5 text-center transition-colors duration-200 cursor-pointer',
                language === 'es' ? 'text-obsidian font-bold' : 'text-silver-muted hover:text-silver'
              )}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              aria-label="English"
              className={cn(
                'relative z-10 min-w-[2rem] rounded-full px-2 py-0.5 text-center transition-colors duration-200 cursor-pointer',
                language === 'en' ? 'text-obsidian font-bold' : 'text-silver-muted hover:text-silver'
              )}
            >
              EN
            </button>
          </div>

          {/* Glowing CTA pill */}
          <a
            href="#contact"
            onClick={navigateToHash('#contact')}
            className="group hidden lg:inline-flex items-center gap-2 rounded-full border border-champagne/40 bg-surface px-4 py-1.5 text-xs font-semibold text-silver transition-all duration-200 hover:-translate-y-0.5 hover:border-champagne hover:bg-champagne hover:text-obsidian hover:shadow-[0_0_24px_rgba(230,213,184,0.45)] active:scale-95"
          >
            <span>{t.nav.cta}</span>
            <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            aria-controls="mobile-nav-panel"
            className="hairline inline-flex h-9 w-9 items-center justify-center rounded-full border bg-surface/90 text-silver transition-colors duration-200 hover:border-champagne/40 hover:text-white active:scale-95 lg:hidden cursor-pointer"
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-panel"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="glass hairline absolute inset-x-4 top-[calc(100%+0.75rem)] mx-auto max-w-5xl rounded-3xl border border-white/10 bg-obsidian/95 p-5 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.9),0_0_24px_-4px_rgba(168,85,247,0.3)] sm:inset-x-6 lg:hidden"
          >
            <ul className="flex flex-col gap-1.5">
              {t.nav.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={handleMobileLinkClick(link.href)}
                    className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-silver transition-colors duration-200 hover:bg-surface/80 hover:text-champagne active:scale-98"
                  >
                    <span>{link.label}</span>
                    <ArrowRight size={14} className="text-silver-muted/60" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-4 pt-4 border-t hairline flex flex-col gap-3">
              <a
                href="#contact"
                onClick={handleMobileLinkClick('#contact')}
                className="bg-synx-champagne flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-obsidian shadow-[0_8px_24px_-4px_rgba(230,213,184,0.4)] active:scale-98"
              >
                <span>{t.nav.cta}</span>
                <ArrowRight size={15} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
