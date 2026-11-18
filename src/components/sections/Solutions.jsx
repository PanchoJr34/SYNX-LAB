import { motion } from 'framer-motion'
import {
  ArrowRight,
  Bot,
  Box,
  Check,
  Code2,
  Globe,
  LifeBuoy,
  Network,
} from 'lucide-react'
import { useAppSettings } from '../../context/AppSettings'
import { navigate } from '../../router'
import SpotlightCard from '../reactbits/SpotlightCard'
import SmartImage from '../reactbits/SmartImage'
import FloatingShape from '../reactbits/FloatingShape'

const SERVICE_ICONS = [Code2, Bot, Globe, Box, Network, LifeBuoy]

const COPY = {
  es: {
    eyebrow: 'Líneas de negocio',
    headingStart: 'Soluciones de ingeniería para ',
    headingHighlight: 'resolver tu operación',
    subheading:
      'Desde la automatización de tu ERP y sistemas en planta hasta tiendas en línea, catálogos 3D e infraestructura física.',
    ctaLabel: 'Explorar servicio',
    cards: [
      {
        id: 'servicio-software-planta',
        code: '01',
        to: '/servicios/software-a-la-medida',
        image: '/images/services/srv-software.webp',
        title: 'Software a la Medida y Sistemas en Planta',
        description:
          'Construimos plataformas adaptadas a la operación diaria de tu planta u oficina, sin licencias por usuario.',
        checks: [
          'CRMs de mantenimiento y control de producción',
          'Portales internos de RRHH y evaluaciones',
          'Lectura QR, escáneres 1D/2D e impresoras Zebra',
        ],
      },
      {
        id: 'servicio-automatizacion-ia',
        code: '02',
        to: '/servicios/automatizacion-ia',
        image: '/images/services/srv-ia.webp',
        title: 'Automatización de Procesos e IA Aplicada',
        description:
          'Eliminamos la captura manual conectando tus sistemas actuales con robots en Python y agentes de IA.',
        checks: [
          'Extracción automática de tu ERP a reportes diarios',
          'Agentes de IA entrenados con tus documentos',
          'Clasificación automática de correos y cotizaciones',
        ],
      },
      {
        id: 'servicio-desarrollo-web',
        code: '03',
        to: '/servicios/desarrollo-web-ecommerce',
        image: '/images/services/srv-ecommerce.webp',
        title: 'Desarrollo Web y Tiendas en Línea',
        description:
          'Sitios corporativos y tiendas en línea veloces, listas para cobrar, facturar y posicionar en Google.',
        checks: [
          'Diseño rápido optimizado para móvil y SEO',
          'Pagos con Stripe, Mercado Pago, SPEI y OXXO',
          'Facturación automática CFDI 4.0 e inventario',
        ],
      },
      {
        id: 'servicio-catalogos-3d',
        code: '04',
        to: '/servicios/catalogos-3d-ar',
        image: '/images/services/srv-3d.webp',
        title: 'Catálogos 3D y Realidad Aumentada',
        description:
          'Muestra tus productos a escala real desde el navegador del celular sin instalar aplicaciones.',
        checks: [
          'Catálogos web con Realidad Aumentada (WebAR)',
          'Simuladores interactivos en Unity y Roblox',
          'Modelado 3D industrial desde planos CAD',
        ],
      },
      {
        id: 'servicio-infraestructura-ti',
        code: '05',
        to: '/servicios/infraestructura-iso-9001',
        image: '/images/services/srv-infra.webp',
        title: 'Infraestructura TI, Redes e ISO 9001',
        description:
          'Conectamos el software con los equipos físicos de tu planta y documentamos tus procesos normativos.',
        checks: [
          'SITE, cableado estructurado, switches y CCTV',
          'Manuales operativos y PNOs para ISO 9001',
          'Bitácoras digitales auditables bajo NOM-059',
        ],
      },
      {
        id: 'servicio-mantenimiento-soporte',
        code: '06',
        to: '/servicios/mantenimiento-soporte',
        image: '/images/services/srv-soporte.webp',
        title: 'Mantenimiento, Soporte y Capacitación',
        description:
          'Cuidamos la estabilidad de tus servidores, bases de datos y capacitamos a tu equipo.',
        checks: [
          'Pólizas preventivas, respaldos y seguridad cloud',
          'Optimización de bases de datos MySQL y SQL',
          'Capacitación grabada y soporte técnico directo',
        ],
      },
    ],
  },
  en: {
    eyebrow: 'Business lines',
    headingStart: 'Engineering solutions to ',
    headingHighlight: 'run your operation',
    subheading:
      'From ERP automation and shop-floor platforms to e-commerce stores, 3D/WebAR catalogs, and physical IT infrastructure.',
    ctaLabel: 'Explore service',
    cards: [
      {
        id: 'servicio-software-planta',
        code: '01',
        to: '/servicios/software-a-la-medida',
        image: '/images/services/srv-software.webp',
        title: 'Custom Software & Plant Systems',
        description:
          'We build platforms tailored to your daily plant or office operation with zero per-seat fees.',
        checks: [
          'Maintenance CRMs and production control',
          'Internal HR portals and staff evaluations',
          'QR codes, 1D/2D scanners, and Zebra printers',
        ],
      },
      {
        id: 'servicio-automatizacion-ia',
        code: '02',
        to: '/servicios/automatizacion-ia',
        image: '/images/services/srv-ia.webp',
        title: 'Process Automation & Applied AI',
        description:
          'We eliminate manual data entry by connecting your existing systems with Python bots and AI agents.',
        checks: [
          'Automated ERP extraction into daily reports',
          'AI agents trained on your company docs',
          'Automated email and quote classification',
        ],
      },
      {
        id: 'servicio-desarrollo-web',
        code: '03',
        to: '/servicios/desarrollo-web-ecommerce',
        image: '/images/services/srv-ecommerce.webp',
        title: 'Corporate Web & Online Stores',
        description:
          'High-speed corporate sites and online stores ready to accept payments, invoice, and rank on Google.',
        checks: [
          'Fast mobile design optimized for technical SEO',
          'Stripe, Mercado Pago, SPEI, and OXXO payments',
          'Automated CFDI 4.0 invoicing and inventory',
        ],
      },
      {
        id: 'servicio-catalogos-3d',
        code: '04',
        to: '/servicios/catalogos-3d-ar',
        image: '/images/services/srv-3d.webp',
        title: '3D Catalogs & Augmented Reality',
        description:
          'Showcase your products at true scale on any mobile browser with zero app installs.',
        checks: [
          'Full-scale Augmented Reality (WebAR) catalogs',
          'Interactive training simulators in Unity / Roblox',
          'Precision industrial 3D modeling from CAD',
        ],
      },
      {
        id: 'servicio-infraestructura-ti',
        code: '05',
        to: '/servicios/infraestructura-iso-9001',
        image: '/images/services/srv-infra.webp',
        title: 'IT Infrastructure, Networks & ISO 9001',
        description:
          'We bridge your software with physical hardware and document your compliance procedures.',
        checks: [
          'Server rooms (SITE), cabling, switches & CCTV',
          'Standard Operating Procedures for ISO 9001',
          'Audit-ready digital logs for NOM-059',
        ],
      },
      {
        id: 'servicio-mantenimiento-soporte',
        code: '06',
        to: '/servicios/mantenimiento-soporte',
        image: '/images/services/srv-soporte.webp',
        title: 'Maintenance, Support & Training',
        description:
          'We keep your servers and databases running smoothly and train your staff to master them.',
        checks: [
          'Preventive retainers, backups & cloud security',
          'MySQL and SQL database query optimization',
          'Recorded staff training and direct tech support',
        ],
      },
    ],
  },
}

export function Solutions() {
  const { language } = useAppSettings()
  const t = COPY[language] ?? COPY.es

  const handleOpenService = (to) => (e) => {
    e.preventDefault()
    navigate(to)
  }

  return (
    <section
      id="servicios"
      aria-labelledby="solutions-heading"
      className="relative overflow-hidden py-20 md:py-24"
    >
      <div id="solutions" className="absolute -top-24" aria-hidden="true" />

      <FloatingShape
        src="/images/shapes/shape-1.webp"
        variant="sphere"
        className="left-4 top-24"
        delay="-1.5s"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <p
          aria-hidden="true"
          className="text-[7vw] md:text-[5.5rem] font-black uppercase tracking-tight text-white/[0.03] select-none pointer-events-none -mb-6 md:-mb-9 leading-none"
        >
          {language === 'en' ? 'SERVICES' : 'SERVICIOS'}
        </p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
            {t.eyebrow}
          </p>
          <h2
            id="solutions-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance md:text-5xl leading-[1.12]"
          >
            {t.headingStart}
            <span className="bg-gradient-to-br from-white via-zinc-100 to-indigo-300 bg-clip-text text-transparent">
              {t.headingHighlight}
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-400 leading-relaxed">
            {t.subheading}
          </p>
        </motion.div>

        {/* Cuadrícula 3x2 de las 6 líneas de negocio conectadas a sus páginas individuales */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.cards.map((card, i) => {
            const Icon = SERVICE_ICONS[i] || Code2
            return (
              <motion.div
                key={card.id}
                id={card.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: (i % 3) * 0.06,
                  ease: 'easeOut',
                }}
                className="scroll-mt-28 h-full"
              >
                <SpotlightCard
                  spotlightColor="rgba(99, 102, 241, 0.18)"
                  onClick={() => navigate(card.to)}
                  className="flex h-full flex-col justify-between p-7 md:p-8 cursor-pointer"
                >
                  <div>
                    <div className="relative mb-6 flex h-40 w-full items-center justify-center overflow-hidden rounded-lg bg-zinc-900/40 border border-white/[0.06]">
                      <div className="h-full w-full transition-transform duration-300 ease-out group-hover:-translate-y-1">
                        <SmartImage
                          src={card.image}
                          alt={card.title}
                          icon={Icon}
                          label={card.code}
                          imgClassName="h-full w-full object-cover object-center"
                        />
                      </div>
                      <span className="pointer-events-none absolute right-2.5 top-2.5 rounded-md border border-white/10 bg-black/70 px-2 py-0.5 font-mono text-[11px] font-semibold text-zinc-300 backdrop-blur-sm">
                        {card.code}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-white leading-snug">
                      {card.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      {card.description}
                    </p>

                    <ul className="mt-5 space-y-3 border-t border-white/[0.08] pt-5">
                      {card.checks.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-zinc-300 leading-snug"
                        >
                          <Check
                            size={15}
                            strokeWidth={2.2}
                            className="mt-0.5 shrink-0 text-indigo-400"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-4 border-t border-white/[0.06]">
                    <a
                      href={card.to}
                      onClick={(e) => {
                        e.stopPropagation()
                        handleOpenService(card.to)(e)
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-400 transition-colors group-hover:text-indigo-300 group/link"
                    >
                      <span>{t.ctaLabel}</span>
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </SpotlightCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Solutions
