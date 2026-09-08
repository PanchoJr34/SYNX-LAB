import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sun, Moon } from 'lucide-react'
import NexoLogo from './NexoLogo'
import { useAppSettings } from '../context/AppSettings'
import { Link, navigateToHash } from '../router'

const COPY = {
  en: {
    links: [
      { label: 'Solutions', href: '#services' },
      { label: 'Industries', href: '#industries' },
      { label: 'About', href: '#about' },
      { label: 'Terms', href: '/terminos', route: true },
      { label: 'Privacy', href: '/privacidad', route: true },
    ],
    cta: 'Start a Project',
    openMenu: 'Open menu',
  },
  es: {
    links: [
      { label: 'Soluciones', href: '#services' },
      { label: 'Industrias', href: '#industries' },
      { label: 'Nosotros', href: '#about' },
      { label: 'Términos', href: '/terminos', route: true },
      { label: 'Privacidad', href: '/privacidad', route: true },
    ],
    cta: 'Comenzar Proyecto',
    openMenu: 'Abrir menú',
  },
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { isDarkMode, setIsDarkMode, language, setLanguage } = useAppSettings()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const t = COPY[language]
  const handleHashNav = navigateToHash

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-50 flex justify-center px-4 transition-[padding] duration-300 ${scrolled ? 'pt-2' : 'pt-4'}`}
    >
      <nav
        className={`flex w-full max-w-5xl items-center justify-between rounded-full border backdrop-blur-2xl transition-all duration-300 ${
          scrolled
            ? 'border-slate-200/80 bg-white/70 px-5 py-2 shadow-lg shadow-slate-900/5 dark:border-slate-700/60 dark:bg-slate-900/70 dark:shadow-black/40'
            : 'border-slate-200/40 bg-white/40 px-6 py-2.5 dark:border-white/10 dark:bg-white/[0.02]'
        }`}
      >
        {/* Left: logo */}
        <a href="#top" onClick={handleHashNav('#top')} className="flex items-center gap-2">
          <NexoLogo size={34} />
          <span className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
            Nexo<span className="text-blue-600 dark:text-[#00E5FF]">Core</span>
          </span>
        </a>

        {/* Center: nav links */}
        <ul className="hidden items-center gap-6 lg:flex">
          {t.links.map((link) =>
            link.route ? (
              <li key={link.href}>
                <Link
                  to={link.href}
                  className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ) : (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleHashNav(link.href)}
                  className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            )
          )}
        </ul>

        {/* Right: theme/language pill + CTA */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 rounded-full border border-slate-300/60 bg-slate-200/80 p-1 backdrop-blur-md dark:border-white/10 dark:bg-white/10">
            <button
              onClick={() => setIsDarkMode((v) => !v)}
              aria-label="Toggle dark mode"
              className="relative flex h-7 w-7 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-white/60 dark:text-slate-300 dark:hover:bg-white/10"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isDarkMode ? 'moon' : 'sun'}
                  initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="flex items-center justify-center"
                >
                  {isDarkMode ? (
                    <Moon size={14} className="text-[#00E5FF]" />
                  ) : (
                    <Sun size={14} className="text-amber-500" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

            <div className="h-4 w-px bg-slate-300 dark:bg-white/10" />

            <div className="relative flex items-center rounded-full text-[10px] font-semibold">
              <button
                onClick={() => setLanguage('es')}
                aria-pressed={language === 'es'}
                aria-label="Español"
                className={`relative z-10 rounded-full px-2 py-1 transition-colors duration-200 ${
                  language === 'es'
                    ? 'text-slate-950'
                    : 'text-slate-500 dark:text-slate-500'
                }`}
              >
                ES
              </button>
              <button
                onClick={() => setLanguage('en')}
                aria-pressed={language === 'en'}
                aria-label="English"
                className={`relative z-10 rounded-full px-2 py-1 transition-colors duration-200 ${
                  language === 'en'
                    ? 'text-slate-950'
                    : 'text-slate-500 dark:text-slate-500'
                }`}
              >
                EN
              </button>
              <motion.div
                className="absolute inset-y-0 z-0 w-1/2 rounded-full bg-[#00E5FF]"
                animate={{ x: language === 'es' ? '0%' : '100%' }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            </div>
          </div>

          <a
            href="#contact"
            onClick={handleHashNav('#contact')}
            className="hidden rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 lg:inline-flex"
          >
            {t.cta}
          </a>

          <button
            onClick={() => setOpen((v) => !v)}
            className="text-slate-700 dark:text-slate-200 lg:hidden"
            aria-label={t.openMenu}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-20 w-[calc(100%-2rem)] max-w-6xl rounded-2xl border border-slate-200 bg-white/95 p-5 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/95 lg:hidden"
          >
            <ul className="flex flex-col gap-4">
              {t.links.map((link) =>
                link.route ? (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      onClick={() => setOpen(false)}
                      className="block text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ) : (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        handleHashNav(link.href)(e)
                        setOpen(false)
                      }}
                      className="block text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                )
              )}
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    handleHashNav('#contact')(e)
                    setOpen(false)
                  }}
                  className="mt-2 block rounded-full bg-slate-900 px-4 py-2 text-center text-sm font-semibold text-white dark:bg-white dark:text-slate-900"
                >
                  {t.cta}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
