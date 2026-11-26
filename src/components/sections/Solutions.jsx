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
    eyebrow: 'Servicios',
    headingStart: 'Qué podemos construir ',
    headingHighlight: 'para tu empresa',
    subheading:
      'Trabajamos con comercios, consultorios, escuelas, servicios y fábricas. Hacemos tu página web, tu tienda en línea o el sistema que tu negocio necesita.',
    ctaLabel: 'Ver qué incluye',
    cards: [
      {
        id: 'servicio-software-planta',
        to: '/servicios/software-a-la-medida',
        image: '/images/services/srv-software.webp',
        title: 'Software a la medida',
        description:
          'Hacemos tu CRM, ERP, punto de venta o app móvil a la medida, sin pagar licencia por usuario.',
        checks: [
          'CRM y ERP pensados para cómo trabaja tu negocio',
          'Puntos de venta con control de inventario',
          'Apps móviles, códigos QR y lectores de código de barras',
        ],
      },
      {
        id: 'servicio-automatizacion-ia',
        to: '/servicios/automatizacion-ia',
        image: '/images/services/srv-ia.webp',
        title: 'Automatización con IA',
        description:
          'Conectamos las herramientas que ya usas para que dejes de capturar a mano, con programas automáticos y agentes de IA.',
        checks: [
          'Reportes automáticos desde tus sistemas o tu Excel',
          'Agentes de IA que aprenden de tus documentos',
          'Correos, cotizaciones y pedidos ordenados solos',
        ],
      },
      {
        id: 'servicio-desarrollo-web',
        to: '/servicios/desarrollo-web-ecommerce',
        image: '/images/services/srv-ecommerce.webp',
        title: 'Landing pages, sitios y tiendas en línea',
        description:
          'Hacemos landing pages, sitios web y tiendas en línea rápidos, listos para vender, facturar y aparecer en Google.',
        checks: [
          'Landing pages y sitios que cargan rápido en el celular',
          'Tiendas con pagos por Stripe, Mercado Pago, SPEI y OXXO',
          'Facturación CFDI 4.0 e inventario automáticos',
        ],
      },
      {
        id: 'servicio-catalogos-3d',
        to: '/servicios/catalogos-3d-ar',
        image: '/images/services/srv-3d.webp',
        title: 'Catálogos 3D y realidad aumentada',
        description:
          'Tus clientes ven tus productos a escala real desde el navegador del celular, sin instalar nada.',
        checks: [
          'Catálogos web con realidad aumentada (WebAR)',
          'Simuladores interactivos en Unity y Roblox',
          'Modelado 3D industrial a partir de planos CAD',
        ],
      },
      {
        id: 'servicio-infraestructura-ti',
        to: '/servicios/infraestructura-iso-9001',
        image: '/images/services/srv-infra.webp',
        title: 'Redes e ISO 9001',
        description:
          'Instalamos tu red, cableado y servidores, y documentamos tus procesos para auditorías y normas.',
        checks: [
          'Cableado, switches, cuarto de servidores y cámaras',
          'Manuales operativos y procedimientos para ISO 9001',
          'Atención en sitio en Morelos y a distancia en todo México',
        ],
      },
      {
        id: 'servicio-mantenimiento-soporte',
        to: '/servicios/mantenimiento-soporte',
        image: '/images/services/srv-soporte.webp',
        title: 'Soporte y capacitación',
        description:
          'Cuidamos tus servidores y bases de datos, resolvemos fallas y capacitamos a tu equipo.',
        checks: [
          'Pólizas preventivas, respaldos y seguridad en la nube',
          'Optimización de bases de datos MySQL y SQL',
          'Capacitación grabada y soporte técnico directo',
        ],
      },
    ],
  },
  en: {
    eyebrow: 'Services',
    headingStart: 'What we can build ',
    headingHighlight: 'for your company',
    subheading:
      'We work with shops, clinics, schools, service businesses and factories. We build your website, your online store or the system your business needs.',
    ctaLabel: "See what's included",
    cards: [
      {
        id: 'servicio-software-planta',
        to: '/servicios/software-a-la-medida',
        image: '/images/services/srv-software.webp',
        title: 'Custom software',
        description:
          'We build your CRM, ERP, point of sale or mobile app around your business, with no per-user license fees.',
        checks: [
          'CRM and ERP built around how your business works',
          'Point of sale with inventory control',
          'Mobile apps, QR codes and barcode scanners',
        ],
      },
      {
        id: 'servicio-automatizacion-ia',
        to: '/servicios/automatizacion-ia',
        image: '/images/services/srv-ia.webp',
        title: 'Automation with AI',
        description:
          'We connect the tools you already use so you stop typing data by hand, with automated scripts and AI agents.',
        checks: [
          'Automatic reports from your systems or your Excel files',
          'AI agents that learn from your documents',
          'Emails, quotes and orders sorted automatically',
        ],
      },
      {
        id: 'servicio-desarrollo-web',
        to: '/servicios/desarrollo-web-ecommerce',
        image: '/images/services/srv-ecommerce.webp',
        title: 'Landing pages, websites and online stores',
        description:
          'We build landing pages, websites and online stores that are fast and ready to sell, invoice and show up on Google.',
        checks: [
          'Landing pages and sites that load fast on phones',
          'Stores with payments by Stripe, Mercado Pago, SPEI and OXXO',
          'Automatic CFDI 4.0 invoicing and inventory',
        ],
      },
      {
        id: 'servicio-catalogos-3d',
        to: '/servicios/catalogos-3d-ar',
        image: '/images/services/srv-3d.webp',
        title: '3D catalogs and augmented reality',
        description:
          'Your customers see your products at real scale in their phone browser, with nothing to install.',
        checks: [
          'Web catalogs with augmented reality (WebAR)',
          'Interactive simulators in Unity and Roblox',
          'Industrial 3D modeling from CAD drawings',
        ],
      },
      {
        id: 'servicio-infraestructura-ti',
        to: '/servicios/infraestructura-iso-9001',
        image: '/images/services/srv-infra.webp',
        title: 'Networks and ISO 9001',
        description:
          'We set up your network, cabling and servers, and document your processes for audits and standards.',
        checks: [
          'Cabling, switches, server room and cameras',
          'Operating manuals and procedures for ISO 9001',
          'On site in Morelos and remote across all of Mexico',
        ],
      },
      {
        id: 'servicio-mantenimiento-soporte',
        to: '/servicios/mantenimiento-soporte',
        image: '/images/services/srv-soporte.webp',
        title: 'Support and training',
        description:
          'We look after your servers and databases, fix problems and train your team.',
        checks: [
          'Preventive plans, backups and cloud security',
          'MySQL and SQL database tuning',
          'Recorded training and direct tech support',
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
          className="hidden text-[7vw] md:text-[5.5rem] font-black uppercase tracking-tight text-white/[0.03] select-none pointer-events-none -mb-6 md:-mb-9 leading-none"
        >
          {language === 'en' ? 'Services' : 'Servicios'}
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
                          label={card.title}
                          imgClassName="h-full w-full object-cover object-center"
                        />
                      </div>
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
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-indigo-400 transition-colors group-hover:text-indigo-300 group/link sm:min-h-0"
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
