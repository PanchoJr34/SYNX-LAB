import { MapPin, MessageCircle } from 'lucide-react'
import SynxLogo from './brand/SynxLogo'
import VisitCounter from './VisitCounter'
import { COPY } from '../content/synx'
import { useAppSettings } from '../context/AppSettings'
import { Link, navigateToHash } from '../router'
import { WHATSAPP_NUMBERS } from '../whatsapp'

export default function Footer() {
  const { language } = useAppSettings()
  const t = COPY[language] ?? COPY.es
  const currentYear = new Date().getFullYear()

  return (
    <footer className="hairline relative border-t bg-obsidian/70 text-silver">
      <div
        aria-hidden="true"
        className="bg-synx-ribbon pointer-events-none absolute inset-x-0 -top-px h-px opacity-35"
      />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="#top"
              onClick={navigateToHash('#top')}
              className="inline-flex items-center rounded-md"
            >
              <SynxLogo size={34} />
            </a>

            <p className="mt-4 max-w-sm text-pretty text-sm leading-relaxed text-silver-muted">
              {t.footer.tagline}
            </p>

            <div className="mt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-silver-muted">
                {t.whatsappLabel}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                {WHATSAPP_NUMBERS.map((num) => (
                  <a
                    key={num.href}
                    href={num.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hairline inline-flex items-center gap-2 rounded-full border bg-surface/60 px-3.5 py-1.5 text-xs font-medium text-silver-muted transition-colors duration-200 hover:border-champagne/40 hover:text-silver"
                  >
                    <MessageCircle size={13} aria-hidden="true" className="text-champagne" />
                    <span>{num.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-7">
            {t.footer.columns.map((column) => (
              <div key={column.title}>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-champagne">
                  {column.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.label}`}>
                      <a
                        href={link.href}
                        onClick={navigateToHash(link.href)}
                        className="inline-block py-0.5 text-sm text-silver-muted transition-colors duration-200 hover:text-silver"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="hairline mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 text-xs text-silver-muted lg:flex-row">
          <p className="text-center lg:text-left">
            © {currentYear} SYNX LAB. {t.footer.rights}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {t.footer.legal.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="transition-colors duration-200 hover:text-silver"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <VisitCounter />
            <span className="inline-flex items-center gap-1.5 text-silver-muted">
              <MapPin size={13} aria-hidden="true" className="text-champagne" />
              <span>{t.footer.location}</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
