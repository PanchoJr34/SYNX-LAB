import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X, ArrowRight, ChevronDown } from 'lucide-react'
import SynxLogo from './brand/SynxLogo'
import { useAppSettings } from '../context/AppSettings'
import { navigate, navigateToHash, useRoute } from '../router'
import { cn } from '../lib/cn'

const SERVICE_ITEMS = {
  es: [
    {
      id: 'software-planta',
      title: 'Software a la Medida y Planta',
      to: '/servicios/software-a-la-medida',
    },
    {
      id: 'automatizacion-ia',
      title: 'Automatización e IA Aplicada',
      to: '/servicios/automatizacion-ia',
    },
    {
      id: 'desarrollo-web',
      title: 'Desarrollo Web y Tiendas en Línea',
      to: '/servicios/desarrollo-web-ecommerce',
    },
    {
      id: 'catalogos-3d',
      title: 'Catálogos 3D y Realidad Aumentada',
      to: '/servicios/catalogos-3d-ar',
    },
    {
      id: 'infraestructura-ti',
      title: 'Infraestructura TI e ISO 9001',
      to: '/servicios/infraestructura-iso-9001',
    },
    {
      id: 'mantenimiento-soporte',
      title: 'Mantenimiento y Soporte Técnico',
      to: '/servicios/mantenimiento-soporte',
    },
  ],
  en: [
    {
      id: 'software-planta',
      title: 'Custom Software & Plant Floor',
      to: '/servicios/software-a-la-medida',
    },
    {
      id: 'automatizacion-ia',
      title: 'Process Automation & AI',
      to: '/servicios/automatizacion-ia',
    },
    {
      id: 'desarrollo-web',
      title: 'Web Development & E-Commerce',
      to: '/servicios/desarrollo-web-ecommerce',
    },
    {
      id: 'catalogos-3d',
      title: '3D Catalogs & Augmented Reality',
      to: '/servicios/catalogos-3d-ar',
    },
    {
      id: 'infraestructura-ti',
      title: 'IT Infrastructure & ISO 9001',
      to: '/servicios/infraestructura-iso-9001',
    },
    {
      id: 'mantenimiento-soporte',
      title: 'Maintenance & Tech Support',
      to: '/servicios/mantenimiento-soporte',
    },
  ],
}

const NAV_COPY = {
  es: {
    links: [
      { label: 'Servicios', href: '#servicios', hasDropdown: true },
      { label: 'Portafolio', href: '#projects' },
      { label: 'Equipo', href: '#equipo' },
      { label: 'Por qué SYNX', href: '#respaldo' },
      { label: 'Mentorías', to: '/mentorias' },
    ],
    cta: 'Cotizar proyecto',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
  },
  en: {
    links: [
      { label: 'Services', href: '#servicios', hasDropdown: true },
      { label: 'Portfolio', href: '#projects' },
      { label: 'Team', href: '#equipo' },
      { label: 'Why SYNX', href: '#respaldo' },
      { label: 'Mentoring', to: '/mentorias' },
    ],
    cta: 'Quote project',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [hoveredKey, setHoveredKey] = useState(null)
  const [activeSection, setActiveSection] = useState('')
  const { language, setLanguage } = useAppSettings()
  const currentPath = useRoute()
  const shouldReduceMotion = useReducedMotion()
  const navRef = useRef(null)
  const dropdownTimeoutRef = useRef(null)

  const t = NAV_COPY[language] ?? NAV_COPY.es
  const serviceItems = SERVICE_ITEMS[language] ?? SERVICE_ITEMS.es

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (currentPath !== '/') return undefined
    const sectionIds = ['servicios', 'projects', 'equipo', 'respaldo', 'contact']

    const onScrollSpy = () => {
      const scrollPos = window.scrollY + 220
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
  }, [currentPath])

  useEffect(() => {
    if (!open && !servicesOpen) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        setServicesOpen(false)
      }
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
  }, [open, servicesOpen])

  const openDropdown = () => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current)
    setServicesOpen(true)
  }

  const closeDropdownWithDelay = () => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current)
    dropdownTimeoutRef.current = setTimeout(() => {
      setServicesOpen(false)
    }, 130)
  }

  const handleHashJump = (href) => (e) => {
    setOpen(false)
    setServicesOpen(false)
    navigateToHash(href)(e)
  }

  const handleRouteJump = (to) => (e) => {
    e.preventDefault()
    setOpen(false)
    setServicesOpen(false)
    navigate(to)
  }

  return (
    <header className="fixed inset-x-0 top-4 sm:top-5 z-50 flex justify-center px-3 sm:px-6">
      <motion.nav
        ref={navRef}
        onMouseLeave={() => setHoveredKey(null)}
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        aria-label="Navegación principal"
        className={cn(
          'relative flex w-full max-w-5xl items-center justify-between rounded-full transition-all duration-300',
          'bg-[#0b0b10]/95 backdrop-blur-xl border border-white/10',
          scrolled
            ? 'py-2 px-4 sm:px-5 shadow-[0_20px_48px_-12px_rgba(0,0,0,0.9)]'
            : 'py-2.5 px-4 sm:px-6 shadow-[0_12px_36px_-10px_rgba(0,0,0,0.75)]'
        )}
      >
        {/* Logo */}
        <a
          href="/"
          onClick={handleRouteJump('/')}
          className="inline-flex shrink-0 items-center rounded-full py-0.5 transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
          aria-label="SYNX LAB inicio"
        >
          <SynxLogo size={scrolled ? 28 : 30} />
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden items-center gap-0.5 lg:flex">
          {t.links.map((link) => {
            const key = link.to || link.href
            const isActive = link.hasDropdown
              ? currentPath.startsWith('/servicios/') || activeSection === '#servicios'
              : link.to
              ? currentPath === link.to
              : currentPath === '/' && activeSection === link.href

            const isHovered =
              hoveredKey === key || (link.hasDropdown && servicesOpen)

            if (link.hasDropdown) {
              return (
                <li
                  key={key}
                  className="relative"
                  onMouseEnter={() => {
                    setHoveredKey(key)
                    openDropdown()
                  }}
                  onMouseLeave={closeDropdownWithDelay}
                >
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    className={cn(
                      'relative z-10 inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 cursor-pointer',
                      isActive
                        ? 'text-white font-semibold'
                        : isHovered
                        ? 'text-white'
                        : 'text-zinc-400 hover:text-zinc-200'
                    )}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      size={13}
                      aria-hidden="true"
                      className={cn(
                        'transition-transform duration-200',
                        servicesOpen ? 'rotate-180 text-indigo-400' : 'text-zinc-500'
                      )}
                    />
                  </button>

                  {/* Dropdown compacto de 1 sola columna con fondo 100% opaco conectado a las 6 páginas */}
                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.15, ease: 'easeOut' }}
                        onMouseEnter={openDropdown}
                        onMouseLeave={closeDropdownWithDelay}
                        className="absolute left-0 top-[calc(100%+0.6rem)] z-50 w-64 rounded-xl border border-white/15 bg-[#0b0b10] p-2 shadow-[0_20px_50px_rgba(0,0,0,0.9)]"
                      >
                        <div className="flex flex-col gap-0.5">
                          {serviceItems.map((item) => {
                            const isCurrentService = currentPath === item.to
                            return (
                              <a
                                key={item.id}
                                href={item.to}
                                onClick={handleRouteJump(item.to)}
                                className={cn(
                                  'flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm transition-colors',
                                  isCurrentService
                                    ? 'bg-indigo-500/20 text-white font-semibold'
                                    : 'text-zinc-300 hover:bg-white/[0.06] hover:text-white'
                                )}
                              >
                                <span>{item.title}</span>
                              </a>
                            )
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            }

            return (
              <li key={key} className="relative">
                <a
                  href={link.to || link.href}
                  onClick={link.to ? handleRouteJump(link.to) : handleHashJump(link.href)}
                  onMouseEnter={() => setHoveredKey(key)}
                  onFocus={() => setHoveredKey(key)}
                  onBlur={() => setHoveredKey(null)}
                  className={cn(
                    'relative z-10 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 cursor-pointer',
                    isActive
                      ? 'text-white font-semibold'
                      : isHovered
                      ? 'text-white'
                      : 'text-zinc-400 hover:text-zinc-200'
                  )}
                >
                  <span>{link.label}</span>
                </a>
              </li>
            )
          })}
        </ul>

        {/* Right Actions: Language Toggle + Uniform Compact CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <div
            role="group"
            aria-label="Seleccionar idioma"
            className="relative inline-flex items-center rounded-full border border-white/10 bg-zinc-900/90 p-0.5 text-[11px] font-medium"
          >
            <button
              type="button"
              onClick={() => setLanguage('es')}
              aria-pressed={language === 'es'}
              className={cn(
                'relative z-10 rounded-full px-2.5 py-0.5 transition-colors duration-200 cursor-pointer',
                language === 'es'
                  ? 'bg-white text-zinc-950 font-semibold'
                  : 'text-zinc-400 hover:text-white'
              )}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={cn(
                'relative z-10 rounded-full px-2.5 py-0.5 transition-colors duration-200 cursor-pointer',
                language === 'en'
                  ? 'bg-white text-zinc-950 font-semibold'
                  : 'text-zinc-400 hover:text-white'
              )}
            >
              EN
            </button>
          </div>

          <a
            href="#contact"
            onClick={handleHashJump('#contact')}
            className="group hidden lg:inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-indigo-500 cursor-pointer"
          >
            <span>{t.cta}</span>
            <ArrowRight
              size={14}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t.closeMenu : t.openMenu}
            aria-expanded={open}
            aria-controls="mobile-nav-panel"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-zinc-900 text-zinc-200 transition-colors hover:border-white/25 hover:text-white lg:hidden cursor-pointer"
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
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute inset-x-3 top-[calc(100%+0.6rem)] mx-auto max-w-5xl rounded-2xl border border-white/15 bg-[#0b0b10] p-4 shadow-[0_24px_48px_rgba(0,0,0,0.95)] sm:inset-x-6 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {t.links.map((link) => {
                const key = link.to || link.href
                if (link.hasDropdown) {
                  return (
                    <li key={key}>
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((v) => !v)}
                        className="flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/[0.06] hover:text-white"
                      >
                        <span>{link.label}</span>
                        <ChevronDown
                          size={15}
                          className={cn(
                            'text-zinc-400 transition-transform duration-200',
                            mobileServicesOpen && 'rotate-180 text-indigo-400'
                          )}
                        />
                      </button>
                      {mobileServicesOpen && (
                        <div className="mt-1 space-y-1 pl-3 border-l border-white/10 ml-4">
                          {serviceItems.map((item) => (
                            <a
                              key={item.id}
                              href={item.to}
                              onClick={handleRouteJump(item.to)}
                              className="block rounded-lg px-3 py-2 text-xs text-zinc-300 hover:bg-white/[0.06] hover:text-white"
                            >
                              {item.title}
                            </a>
                          ))}
                        </div>
                      )}
                    </li>
                  )
                }

                return (
                  <li key={key}>
                    <a
                      href={link.to || link.href}
                      onClick={
                        link.to
                          ? handleRouteJump(link.to)
                          : handleHashJump(link.href)
                      }
                      className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/[0.06] hover:text-white"
                    >
                      <span>{link.label}</span>
                      <ArrowRight size={14} className="text-zinc-500" />
                    </a>
                  </li>
                )
              })}
            </ul>

            <div className="mt-4 pt-4 border-t border-white/10">
              <a
                href="#contact"
                onClick={handleHashJump('#contact')}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-indigo-600 py-3 text-sm font-medium text-white hover:bg-indigo-500"
              >
                <span>{t.cta}</span>
                <ArrowRight size={15} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
