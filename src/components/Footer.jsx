import { useEffect, useRef, useState } from 'react'
import { Check, Copy, MessageCircle } from 'lucide-react'
import SynxLogo from './brand/SynxLogo'
import VisitCounter from './VisitCounter'
import { COPY, CONTACT_EMAIL } from '../content/synx'
import { useAppSettings } from '../context/AppSettings'
import { Link, navigate, navigateToHash } from '../router'
import { WHATSAPP_NUMBERS } from '../whatsapp'

const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950'

const FOOTER_COLUMNS = {
  es: [
    {
      title: 'Servicios',
      links: [
        { label: 'Software a la Medida y Planta', to: '/servicios/software-a-la-medida' },
        { label: 'Automatización e IA Aplicada', to: '/servicios/automatizacion-ia' },
        { label: 'Desarrollo Web y Tiendas en Línea', to: '/servicios/desarrollo-web-ecommerce' },
        { label: 'Catálogos 3D y Realidad Aumentada', to: '/servicios/catalogos-3d-ar' },
        { label: 'Infraestructura TI e ISO 9001', to: '/servicios/infraestructura-iso-9001' },
        { label: 'Mantenimiento y Soporte Técnico', to: '/servicios/mantenimiento-soporte' },
      ],
    },
    {
      title: 'Estudio',
      links: [
        { label: 'Portafolio de Proyectos', href: '#projects' },
        { label: 'Equipo de Ingeniería', href: '#equipo' },
        { label: 'Por qué elegir SYNX LAB', href: '#respaldo' },
        { label: 'Mentorías 1 a 1', to: '/mentorias' },
      ],
    },
    {
      title: 'Contacto',
      links: [{ label: 'Cotizar proyecto', href: '#contact' }],
    },
  ],
  en: [
    {
      title: 'Services',
      links: [
        { label: 'Custom Software & Plant Floor', to: '/servicios/software-a-la-medida' },
        { label: 'Process Automation & AI', to: '/servicios/automatizacion-ia' },
        { label: 'Web Development & E-Commerce', to: '/servicios/desarrollo-web-ecommerce' },
        { label: '3D Catalogs & Augmented Reality', to: '/servicios/catalogos-3d-ar' },
        { label: 'IT Infrastructure & ISO 9001', to: '/servicios/infraestructura-iso-9001' },
        { label: 'Maintenance & Tech Support', to: '/servicios/mantenimiento-soporte' },
      ],
    },
    {
      title: 'Studio',
      links: [
        { label: 'Project Portfolio', href: '#projects' },
        { label: 'Engineering Team', href: '#equipo' },
        { label: 'Why Choose SYNX LAB', href: '#respaldo' },
        { label: '1-on-1 Mentoring', to: '/mentorias' },
      ],
    },
    {
      title: 'Contact',
      links: [{ label: 'Quote project', href: '#contact' }],
    },
  ],
}

export default function Footer() {
  const { language } = useAppSettings()
  const t = COPY[language] ?? COPY.es
  const columns = FOOTER_COLUMNS[language] ?? FOOTER_COLUMNS.es
  const currentYear = new Date().getFullYear()
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef(null)

  useEffect(() => () => clearTimeout(timeoutRef.current), [])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopied(true)
      clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <footer className="relative z-10 overflow-hidden border-t border-white/10 bg-[#05050b]/90 backdrop-blur-xl text-zinc-400">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Conversion strip */}
        <div className="flex flex-col gap-8 border-b border-white/10 py-12 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-xl text-balance text-2xl font-semibold tracking-tight text-white md:text-3xl">
            {t.footer.ctaQuestion}
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contact"
              onClick={navigateToHash('#contact')}
              className={`inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 font-medium text-zinc-950 transition-colors duration-200 hover:bg-zinc-200 ${FOCUS_RING}`}
            >
              {t.footer.ctaButton}
            </a>
            {CONTACT_EMAIL ? (
              <button
                type="button"
                onClick={handleCopy}
                aria-live="polite"
                className={`inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 px-6 py-3 text-zinc-300 transition-colors duration-200 hover:border-white/25 ${FOCUS_RING}`}
              >
                {copied ? (
                  <Check size={16} aria-hidden="true" />
                ) : (
                  <Copy size={16} aria-hidden="true" />
                )}
                <span>{copied ? t.footer.emailCopied : t.footer.copyEmail}</span>
              </button>
            ) : null}
          </div>
        </div>

        {/* Middle */}
        <div className="grid grid-cols-1 gap-12 py-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault()
                navigate('/')
              }}
              aria-label="SYNX LAB"
              className={`inline-flex items-center rounded-md ${FOCUS_RING}`}
            >
              <SynxLogo size={30} />
            </a>
            <p className="mt-4 max-w-sm text-pretty text-sm leading-relaxed text-zinc-400">
              {t.footer.tagline}
            </p>
            <p className="mt-3 max-w-sm text-pretty text-sm leading-relaxed text-zinc-500">
              {t.footer.base}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {WHATSAPP_NUMBERS.map((num) => (
                <li key={num.href}>
                  <a
                    href={num.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-full border border-white/10 px-3.5 py-1.5 text-xs font-medium text-zinc-400 transition-colors duration-200 hover:border-white/25 hover:text-white ${FOCUS_RING}`}
                  >
                    <MessageCircle size={13} aria-hidden="true" />
                    <span>{num.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-8">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.label}`}>
                      {link.to ? (
                        <Link
                          to={link.to}
                          className={`inline-block rounded-sm py-0.5 text-sm text-zinc-400 transition-colors duration-200 hover:text-white ${FOCUS_RING}`}
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          onClick={navigateToHash(link.href)}
                          className={`inline-block rounded-sm py-0.5 text-sm text-zinc-400 transition-colors duration-200 hover:text-white ${FOCUS_RING}`}
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col gap-5 border-t border-white/10 py-8 text-xs text-zinc-500 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {currentYear} SYNX LAB. {t.footer.rights}
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {t.footer.legal.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`rounded-sm transition-colors duration-200 hover:text-white ${FOCUS_RING}`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <VisitCounter />
        </div>
      </div>

      {/* Monumental wordmark */}
      <div aria-hidden="true" className="h-[11vw] overflow-hidden">
        <p className="select-none whitespace-nowrap bg-gradient-to-b from-white/[0.07] to-transparent bg-clip-text text-center text-[15vw] font-black leading-none tracking-tighter text-transparent">
          SYNX LAB
        </p>
      </div>
    </footer>
  )
}
