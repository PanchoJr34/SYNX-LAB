import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X, ArrowRight, ShieldCheck } from 'lucide-react'
import SynxLogo from './brand/SynxLogo'
import { COPY } from '../content/synx'
import { useAppSettings } from '../context/AppSettings'
import { navigateToHash } from '../router'
import { cn } from '../lib/cn'
import TermsModal from './TermsModal'
import ShinyText from './reactbits/ShinyText'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [termsOpen, setTermsOpen] = useState(false)
  const [hoveredHref, setHoveredHref] = useState(null)
  const [activeSection, setActiveSection] = useState('')
  const { language, setLanguage } = useAppSettings()
  const shouldReduceMotion = useReducedMotion()
  const navRef = useRef(null)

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

  // Dynamic cursor spotlight tracking across the navbar
  const handlePointerMove = (e) => {
    if (e.pointerType === 'touch' || !navRef.current) return
    const rect = navRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    navRef.current.style.setProperty('--nav-x', `${x}px`)
    navRef.current.style.setProperty('--nav-y', `${y}px`)
    navRef.current.style.setProperty('--nav-spotlight-opacity', '1')
  }

  const handlePointerLeave = () => {
    if (!navRef.current) return
    navRef.current.style.setProperty('--nav-spotlight-opacity', '0')
    setHoveredHref(null)
  }

  // Active section spy
  useEffect(() => {
    const sectionIds = t.nav.links
      .filter((l) => !l.isTerms && l.href.startsWith('#'))
      .map((l) => l.href.replace('#', ''))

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

  // ESC and resize listeners for mobile drawer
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

  const handleLinkClick = (link) => (e) => {
    if (link.isTerms) {
      e.preventDefault()
      setTermsOpen(true)
      setOpen(false)
      return
    }
    setOpen(false)
    navigateToHash(link.href)(e)
  }

  return (
    <>
      <header className="fixed inset-x-0 top-4 sm:top-5 z-50 flex justify-center px-3 sm:px-6">
        <motion.nav
          ref={navRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Navegación principal"
          style={{
            '--nav-x': '-999px',
            '--nav-y': '-999px',
            '--nav-spotlight-opacity': '0',
          }}
          className={cn(
            'group/navbar relative flex w-full max-w-5xl items-center justify-between rounded-full transition-all duration-300',
            'bg-[#090812]/80 backdrop-blur-3xl border border-white/[0.09] ring-1 ring-white/[0.05]',
            scrolled
              ? 'py-2 px-3.5 sm:px-5 shadow-[0_20px_48px_-12px_rgba(0,0,0,0.92),0_0_24px_-4px_rgba(168,85,247,0.22)]'
              : 'py-2.5 px-4 sm:px-6 shadow-[0_12px_36px_-10px_rgba(0,0,0,0.7)]'
          )}
        >
          {/* Spotlight Cursor Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 rounded-full transition-opacity duration-300 ease-out"
            style={{
              opacity: 'var(--nav-spotlight-opacity, 0)',
              background:
                'radial-gradient(circle 220px at var(--nav-x, -999px) var(--nav-y, -999px), rgba(230, 213, 184, 0.12) 0%, rgba(168, 85, 247, 0.08) 45%, transparent 80%)',
            }}
          />

          {/* Top Specular Rim Light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-champagne/45 to-transparent"
          />

          {/* Logo */}
          <a
            href="#top"
            onClick={(e) => {
              setOpen(false)
              navigateToHash('#top')(e)
            }}
            className="inline-flex shrink-0 items-center rounded-full py-0.5 transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            aria-label="SYNX LAB inicio"
          >
            <SynxLogo size={scrolled ? 28 : 32} />
          </a>

          {/* Desktop Nav Links with ReactBits Magnetic Sliding Capsule */}
          <ul className="hidden items-center gap-0.5 lg:flex">
            {t.nav.links.map((link) => {
              const isActive = activeSection === link.href && !link.isTerms
              const isHovered = hoveredHref === link.href

              return (
                <li key={link.href} className="relative">
                  <a
                    href={link.href}
                    onClick={handleLinkClick(link)}
                    onMouseEnter={() => setHoveredHref(link.href)}
                    onFocus={() => setHoveredHref(link.href)}
                    onBlur={() => setHoveredHref(null)}
                    className={cn(
                      'relative z-10 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium tracking-normal transition-colors duration-200 cursor-pointer',
                      isActive
                        ? 'text-champagne font-semibold'
                        : isHovered
                        ? 'text-white'
                        : 'text-silver-muted hover:text-silver'
                    )}
                  >
                    {/* Active Link Ambient Pill */}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-indicator"
                        className="absolute inset-0 -z-10 rounded-full bg-white/[0.04] border border-champagne/30 shadow-[0_0_12px_rgba(230,213,184,0.15)]"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 400, damping: 30 }
                        }
                      />
                    )}

                    {/* Elastic Hover Gliding Capsule */}
                    {isHovered && (
                      <motion.span
                        layoutId="nav-hover-pill"
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.07] shadow-sm backdrop-blur-sm"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 450, damping: 32, mass: 0.8 }
                        }
                      />
                    )}

                    {link.isTerms && (
                      <ShieldCheck className="w-3 h-3 text-champagne/80 -mr-0.5" />
                    )}

                    <span>{link.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Right Actions: Modern Precision Language Toggle + Glowing CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Sleek Precision Language Pill */}
            <div
              role="group"
              aria-label="Seleccionar idioma"
              className="relative inline-flex items-center rounded-full border border-white/10 bg-surface/80 p-0.5 text-[11px] font-medium"
            >
              <button
                type="button"
                onClick={() => setLanguage('es')}
                aria-pressed={language === 'es'}
                className={cn(
                  'relative z-10 rounded-full px-2.5 py-0.5 transition-colors duration-200 cursor-pointer',
                  language === 'es' ? 'text-obsidian font-bold' : 'text-silver-muted hover:text-white'
                )}
              >
                {language === 'es' && (
                  <motion.span
                    layoutId="lang-slider"
                    className="absolute inset-0 -z-10 rounded-full bg-champagne shadow-sm"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 450, damping: 32 }
                    }
                  />
                )}
                ES
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                aria-pressed={language === 'en'}
                className={cn(
                  'relative z-10 rounded-full px-2.5 py-0.5 transition-colors duration-200 cursor-pointer',
                  language === 'en' ? 'text-obsidian font-bold' : 'text-silver-muted hover:text-white'
                )}
              >
                {language === 'en' && (
                  <motion.span
                    layoutId="lang-slider"
                    className="absolute inset-0 -z-10 rounded-full bg-champagne shadow-sm"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 450, damping: 32 }
                    }
                  />
                )}
                EN
              </button>
            </div>

            {/* Ultra-Modern ReactBits Shiny CTA Button */}
            <a
              href="#contact"
              onClick={navigateToHash('#contact')}
              className="group hidden lg:inline-flex items-center gap-2 rounded-full border border-champagne/50 bg-gradient-to-r from-surface via-white/[0.06] to-surface px-4 py-1.5 text-xs font-semibold text-silver transition-all duration-300 hover:-translate-y-0.5 hover:border-champagne hover:shadow-[0_0_24px_rgba(230,213,184,0.4),inset_0_1px_1px_rgba(255,255,255,0.4)] active:scale-95 cursor-pointer overflow-hidden"
            >
              <ShinyText speed={3.5} className="text-xs font-semibold">
                {t.nav.cta}
              </ShinyText>
              <ArrowRight
                size={13}
                className="text-champagne transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={open}
              aria-controls="mobile-nav-panel"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-surface/90 text-silver transition-colors duration-200 hover:border-champagne/40 hover:text-white active:scale-95 lg:hidden cursor-pointer"
            >
              {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </motion.nav>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-nav-panel"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-3 top-[calc(100%+0.75rem)] mx-auto max-w-5xl rounded-3xl border border-white/10 bg-[#090812]/95 backdrop-blur-3xl p-5 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.9),0_0_24px_-4px_rgba(168,85,247,0.3)] sm:inset-x-6 lg:hidden"
            >
              <ul className="flex flex-col gap-1.5">
                {t.nav.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={handleLinkClick(link)}
                      className={cn(
                        'flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors duration-200 active:scale-98 cursor-pointer',
                        link.isTerms
                          ? 'text-champagne bg-champagne/10 border border-champagne/20'
                          : 'text-silver hover:bg-surface/80 hover:text-champagne'
                      )}
                    >
                      <div className="flex items-center gap-2">
                        {link.isTerms && <ShieldCheck size={16} className="text-champagne" />}
                        <span>{link.fullLabel || link.label}</span>
                      </div>
                      <ArrowRight size={14} className="text-silver-muted/60" />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-3">
                <a
                  href="#contact"
                  onClick={handleLinkClick({ href: '#contact' })}
                  className="bg-champagne flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-obsidian shadow-[0_8px_24px_-4px_rgba(230,213,184,0.4)] active:scale-98 cursor-pointer"
                >
                  <span>{t.nav.cta}</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Términos y Condiciones Interactive Modal */}
      <TermsModal isOpen={termsOpen} onClose={() => setTermsOpen(false)} />
    </>
  )
}
