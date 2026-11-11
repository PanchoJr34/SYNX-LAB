import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import SynxLogo from './brand/SynxLogo'
import StarBorder from './reactbits/StarBorder'
import { COPY } from '../content/synx'
import { useAppSettings } from '../context/AppSettings'
import { navigateToHash } from '../router'
import { cn } from '../lib/cn'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [hoveredHref, setHoveredHref] = useState(null)
  const { language, setLanguage } = useAppSettings()
  const shouldReduceMotion = useReducedMotion()

  const t = COPY[language] ?? COPY.es

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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
    <header className="fixed inset-x-0 top-6 z-50 flex justify-center px-4 sm:px-6">
      <motion.nav
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.23, 1, 0.32, 1] }}
        aria-label="Primary"
        className={cn(
          'glass hairline flex w-full max-w-5xl items-center justify-between rounded-full border transition-[background-color,border-color,box-shadow,transform] duration-300',
          scrolled
            ? '-translate-y-1 border-silver/20 bg-surface/90 px-4 py-2 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.75)] sm:px-5'
            : 'px-5 py-2.5 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.45)] sm:px-6'
        )}
      >
        <a
          href="#top"
          onClick={(e) => {
            setOpen(false)
            navigateToHash('#top')(e)
          }}
          className="inline-flex shrink-0 items-center rounded-full py-0.5"
        >
          <SynxLogo size={scrolled ? 30 : 34} />
        </a>

        <ul
          onMouseLeave={() => setHoveredHref(null)}
          className="hidden items-center gap-1 lg:flex"
        >
          {t.nav.links.map((link) => (
            <li key={link.href} className="relative">
              <a
                href={link.href}
                onClick={navigateToHash(link.href)}
                onMouseEnter={() => setHoveredHref(link.href)}
                onFocus={() => setHoveredHref(link.href)}
                onBlur={() => setHoveredHref(null)}
                className="relative z-10 inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-medium text-silver-muted transition-colors duration-200 hover:text-silver focus-visible:text-silver"
              >
                {hoveredHref === link.href && (
                  <motion.span
                    layoutId="navbar-magnetic-pill"
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/5"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 32, mass: 0.8 }
                    }
                  />
                )}
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <div
            role="group"
            aria-label="Language"
            className="hairline relative inline-flex items-center rounded-full border bg-obsidian/70 p-0.5 font-mono text-[11px] font-semibold tracking-wider"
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
                'relative z-10 min-w-[2.15rem] rounded-full px-2.5 py-1 text-center transition-colors duration-200',
                language === 'es' ? 'text-obsidian' : 'text-silver-muted hover:text-silver'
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
                'relative z-10 min-w-[2.15rem] rounded-full px-2.5 py-1 text-center transition-colors duration-200',
                language === 'en' ? 'text-obsidian' : 'text-silver-muted hover:text-silver'
              )}
            >
              EN
            </button>
          </div>

          <StarBorder
            as="a"
            href="#contact"
            color="#E6D5B8"
            onClick={navigateToHash('#contact')}
            className="hidden lg:inline-flex"
          >
            {t.nav.cta}
          </StarBorder>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            aria-controls="mobile-nav-panel"
            className="hairline inline-flex h-10 w-10 items-center justify-center rounded-full border bg-obsidian/60 text-silver transition-colors duration-200 hover:border-champagne/40 hover:text-white active:scale-[0.96] lg:hidden"
          >
            {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-panel"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="glass hairline absolute inset-x-4 top-[calc(100%+0.75rem)] mx-auto max-w-5xl rounded-3xl border bg-surface/95 p-5 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.8)] sm:inset-x-6 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {t.nav.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={handleMobileLinkClick(link.href)}
                    className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium text-silver transition-colors duration-200 hover:bg-white/5 hover:text-champagne"
                  >
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="hairline mt-4 flex flex-col gap-4 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center justify-between gap-3 sm:justify-start">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-silver-muted">
                  ES / EN
                </span>
                <div
                  role="group"
                  aria-label="Language"
                  className="hairline relative inline-flex items-center rounded-full border bg-obsidian/80 p-0.5 font-mono text-xs font-semibold tracking-wider"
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
                      'relative z-10 min-w-[2.5rem] rounded-full px-3 py-1 text-center transition-colors duration-200',
                      language === 'es' ? 'text-obsidian' : 'text-silver-muted hover:text-silver'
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
                      'relative z-10 min-w-[2.5rem] rounded-full px-3 py-1 text-center transition-colors duration-200',
                      language === 'en' ? 'text-obsidian' : 'text-silver-muted hover:text-silver'
                    )}
                  >
                    EN
                  </button>
                </div>
              </div>

              <StarBorder
                as="a"
                href="#contact"
                color="#E6D5B8"
                onClick={handleMobileLinkClick('#contact')}
                className="w-full sm:w-auto"
              >
                {t.nav.cta}
              </StarBorder>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
