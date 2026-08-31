import NexoLogo from './NexoLogo'
import { useAppSettings } from '../context/AppSettings'
import { Link, navigateToHash } from '../router'

const COPY = {
  es: {
    tagline: 'Tecnología diseñada en Morelos. Construida para el mundo.',
    links: [
      { label: 'Soluciones', href: '#services' },
      { label: 'Industrias', href: '#industries' },
      { label: 'Tecnología', href: '#technology' },
      { label: 'Nosotros', href: '#about' },
      { label: 'Contacto', href: '#contact' },
    ],
    legalLinks: [
      { label: 'Términos y Condiciones', to: '/terminos' },
      { label: 'Aviso de Privacidad', to: '/privacidad' },
    ],
    location: 'Morelos, México',
  },
  en: {
    tagline: 'Technology engineered in Morelos. Built for the world.',
    links: [
      { label: 'Solutions', href: '#services' },
      { label: 'Industries', href: '#industries' },
      { label: 'Technology', href: '#technology' },
      { label: 'About', href: '#about' },
      { label: 'Contact', href: '#contact' },
    ],
    legalLinks: [
      { label: 'Terms and Conditions', to: '/terminos' },
      { label: 'Privacy Notice', to: '/privacidad' },
    ],
    location: 'Morelos, Mexico',
  },
}

export default function Footer() {
  const { language } = useAppSettings()
  const t = COPY[language]

  return (
    <footer className="border-t border-slate-100 px-6 py-12 dark:border-white/5">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row sm:items-start">
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center gap-2 sm:justify-start">
              <NexoLogo size={26} />
              <span className="text-base font-semibold text-slate-900 dark:text-white">
                Nexo<span className="text-cyan-500 dark:text-[#00E5FF]">Core</span>
              </span>
            </div>
            <p className="mt-2 max-w-xs text-sm text-slate-500 dark:text-slate-400">{t.tagline}</p>
          </div>

          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {t.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={navigateToHash(link.href)}
                  className="text-sm text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-6 text-xs text-slate-400 dark:border-white/5 dark:text-slate-500 sm:flex-row">
          <span>Nexo<span className="text-cyan-500 dark:text-cyan-400">Core</span> © {new Date().getFullYear()}</span>
          <div className="flex items-center gap-4">
            {t.legalLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="transition-colors hover:text-slate-900 dark:hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <span>{t.location}</span>
        </div>
      </div>
    </footer>
  )
}
