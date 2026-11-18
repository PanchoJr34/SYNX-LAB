import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  Activity,
  ArrowRight,
  Award,
  BarChart3,
  BellRing,
  Bot,
  Boxes,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  CreditCard,
  Cpu,
  Database,
  FileCheck2,
  FileSpreadsheet,
  Gamepad2,
  Globe,
  GraduationCap,
  KeyRound,
  Layers,
  Network,
  Package,
  PhoneCall,
  Printer,
  QrCode,
  Receipt,
  Rotate3d,
  ScanText,
  SearchCheck,
  Server,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Smartphone,
  Sparkles,
  Truck,
  Users,
  Webhook,
  Wrench,
} from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'
import { navigate } from '../router'
import { PRIMARY_WHATSAPP } from '../whatsapp'
import { SERVICE_PAGES } from '../content/servicePages'
import SpotlightCard from '../components/reactbits/SpotlightCard'
import SmartImage from '../components/reactbits/SmartImage'
import FloatingShape from '../components/reactbits/FloatingShape'
import DecisionGuide from '../components/sections/DecisionGuide'
import Lab3D from '../components/sections/Lab3D'
import CallToAction from '../components/CallToAction'

const ICON_MAP = {
  Activity,
  Award,
  BarChart3,
  BellRing,
  Bot,
  Boxes,
  ClipboardCheck,
  CreditCard,
  Cpu,
  Database,
  FileCheck2,
  FileSpreadsheet,
  Gamepad2,
  Globe,
  GraduationCap,
  KeyRound,
  Layers,
  Network,
  Package,
  PhoneCall,
  Printer,
  QrCode,
  Receipt,
  Rotate3d,
  ScanText,
  SearchCheck,
  Server,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Smartphone,
  Sparkles,
  Truck,
  Users,
  Webhook,
  Wrench,
}

const LEFT_FACTOR_ICONS = [Layers, Webhook, Database, ShieldCheck]
const RIGHT_TRUST_ICONS = [Server, Award, KeyRound, Users]

const PROCESS_ICONS = [
  '/images/process/step-1-diagnostico.webp',
  '/images/process/step-2-propuesta.webp',
  '/images/process/step-3-diseno.webp',
  '/images/process/step-4-desarrollo.webp',
  '/images/process/step-5-lanzamiento.webp',
]

function WhatsAppSvg({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.031 2.01c-5.518 0-9.998 4.48-9.998 9.998 0 1.763.459 3.485 1.332 5.003L2 22l5.122-1.343a9.957 9.957 0 0 0 4.907 1.29h.004c5.518 0 9.998-4.48 9.998-9.998a9.96 9.96 0 0 0-2.927-7.071 9.96 9.96 0 0 0-7.073-2.868Zm0 18.299h-.003a8.28 8.28 0 0 1-4.221-1.155l-.303-.18-3.14.823.838-3.06-.197-.314a8.277 8.277 0 0 1-1.273-4.415c0-4.576 3.723-8.299 8.302-8.299a8.248 8.248 0 0 1 5.87 2.432 8.25 8.25 0 0 1 2.429 5.869c0 4.577-3.723 8.299-8.302 8.299Zm4.554-6.215c-.25-.125-1.477-.729-1.706-.812-.229-.084-.396-.125-.562.125-.167.25-.646.812-.791.979-.146.166-.292.187-.542.062-.25-.125-1.055-.389-2.01-1.24a7.526 7.526 0 0 1-1.39-1.727c-.146-.25-.016-.385.109-.51.112-.112.25-.291.375-.437.125-.146.166-.25.25-.416.083-.167.041-.313-.021-.438-.063-.125-.562-1.354-.771-1.853-.203-.487-.409-.421-.562-.429l-.479-.008c-.167 0-.437.062-.666.312-.229.25-.875.854-.875 2.083 0 1.228.895 2.415 1.02 2.582.125.166 1.762 2.69 4.269 3.772.596.257 1.062.411 1.425.526.599.19 1.144.163 1.575.099.481-.072 1.478-.604 1.687-1.187.208-.583.208-1.083.145-1.187-.062-.104-.229-.167-.479-.292Z" />
    </svg>
  )
}

function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="h-px w-full max-w-6xl mx-auto bg-gradient-to-r from-transparent via-white/10 to-transparent"
    />
  )
}

function Watermark({ children }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative -mb-4 overflow-hidden select-none md:-mb-7"
    >
      <p className="whitespace-nowrap text-[clamp(2.5rem,6vw,4.75rem)] font-black uppercase leading-none tracking-tight text-white/[0.03]">
        {children}
      </p>
    </div>
  )
}

function HeroQuickQuoteCard({ serviceName, whatsappHref, isEn }) {
  const formId = useId()
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    details: '',
  })
  const [sent, setSent] = useState(false)

  const handleChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const clean = (v) => (v || '').replace(/[<>]/g, '').trim()
    const msg = [
      `Hola SYNX LAB, quiero cotizar: ${serviceName}`,
      `• Nombre: ${clean(form.name)}`,
      `• Empresa: ${clean(form.company) || 'Por definir'}`,
      `• Email: ${clean(form.email)}`,
      `• Teléfono: ${clean(form.phone)}`,
      '',
      `Detalles:`,
      clean(form.details),
    ].join('\n')

    window.open(
      `${PRIMARY_WHATSAPP.href}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    )
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <div className="rounded-2xl bg-[#eef0ff] text-zinc-900 p-6 md:p-8 shadow-[0_25px_70px_rgba(0,0,0,0.65)] border border-indigo-200">
      <h2 className="font-display text-lg sm:text-xl font-extrabold uppercase tracking-tight text-[#23226b]">
        {isEn ? 'QUOTE YOUR PROJECT TODAY!' : '¡COTIZA TU PROYECTO HOY!'}
      </h2>
      <p className="mt-1 text-xs text-zinc-600">
        {isEn
          ? `Direct engineering quote for: ${serviceName}`
          : `Atención directa de ingeniería para: ${serviceName}`}
      </p>

      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <div>
          <input
            id={`${formId}-name`}
            type="text"
            required
            placeholder={isEn ? 'Full Name *' : 'Nombre Completo *'}
            value={form.name}
            onChange={handleChange('name')}
            className="w-full rounded-lg border border-indigo-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none focus:border-[#5856d6] focus:ring-2 focus:ring-[#5856d6]/20"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            id={`${formId}-email`}
            type="email"
            required
            placeholder="Email *"
            value={form.email}
            onChange={handleChange('email')}
            className="w-full rounded-lg border border-indigo-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none focus:border-[#5856d6] focus:ring-2 focus:ring-[#5856d6]/20"
          />
          <input
            id={`${formId}-phone`}
            type="tel"
            required
            placeholder={isEn ? 'Phone / WhatsApp *' : 'Teléfono *'}
            value={form.phone}
            onChange={handleChange('phone')}
            className="w-full rounded-lg border border-indigo-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none focus:border-[#5856d6] focus:ring-2 focus:ring-[#5856d6]/20"
          />
        </div>

        <div>
          <input
            id={`${formId}-company`}
            type="text"
            placeholder={isEn ? 'Company Name' : 'Nombre de Empresa'}
            value={form.company}
            onChange={handleChange('company')}
            className="w-full rounded-lg border border-indigo-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none focus:border-[#5856d6] focus:ring-2 focus:ring-[#5856d6]/20"
          />
        </div>

        <div>
          <textarea
            id={`${formId}-details`}
            required
            rows={2}
            placeholder={
              isEn
                ? 'Tell us what you need...'
                : 'Cuéntanos qué necesitas implementar...'
            }
            value={form.details}
            onChange={handleChange('details')}
            className="w-full resize-none rounded-lg border border-indigo-200 bg-white p-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none focus:border-[#5856d6] focus:ring-2 focus:ring-[#5856d6]/20"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-[#5856d6] hover:bg-[#4745c4] py-3 px-5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
        >
          {sent ? (
            <>
              <CheckCircle2 size={16} />
              <span>{isEn ? 'OPENED IN WHATSAPP' : 'LISTO EN WHATSAPP'}</span>
            </>
          ) : (
            <>
              <span>{isEn ? 'SEND MESSAGE' : 'ENVIAR MENSAJE'}</span>
              <ArrowRight size={15} />
            </>
          )}
        </button>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 py-2.5 px-4 text-xs sm:text-sm font-semibold text-white transition-colors"
        >
          <WhatsAppSvg className="h-4 w-4" />
          <span>
            {isEn ? 'Contact us via WhatsApp' : 'Contáctanos vía WhatsApp'}
          </span>
        </a>
      </form>
    </div>
  )
}

export default function ServicePage({ path }) {
  const { language } = useAppSettings()
  const isEn = language === 'en'
  const shouldReduceMotion = useReducedMotion()
  const [openFaq, setOpenFaq] = useState(0)

  const service =
    SERVICE_PAGES[path] ?? SERVICE_PAGES['/servicios/software-a-la-medida']
  const t = service[language] ?? service.es

  const whatsappHref = `${PRIMARY_WHATSAPP.href}?text=${encodeURIComponent(
    t.whatsappText
  )}`

  const scrollToForm = (e) => {
    e.preventDefault()
    document
      .getElementById('contact')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const allServiceRoutes = Object.entries(SERVICE_PAGES).filter(
    ([routePath]) => routePath !== path
  )

  const whySynxItems = isEn
    ? [
        {
          title: 'Software + Hardware',
          text: 'We build cloud apps and also install your network, SITE, and scanners.',
        },
        {
          title: 'Built for Mexico',
          text: 'We master CFDI 4.0, NOM-059 / ISO 9001 audits, and plant operations.',
        },
        {
          title: 'Yours, no rent',
          text: 'We hand over source code, credentials, and manuals. Zero lock-in.',
        },
        {
          title: 'Engineer-to-client',
          text: 'No sales middlemen; you talk directly with the people writing the code.',
        },
      ]
    : [
        {
          title: 'Software + Fierros',
          text: 'Programamos la nube y también instalamos tu red, SITE y escáneres.',
        },
        {
          title: 'Hecho para México',
          text: 'Dominamos CFDI 4.0, auditorías NOM-059 / ISO 9001 y operación en planta.',
        },
        {
          title: 'Tuyo, sin rentas',
          text: 'Te entregamos código fuente, accesos y manuales. Cero amarres.',
        },
        {
          title: 'Trato de ingeniero a cliente',
          text: 'Sin vendedores intermediarios; hablas con quien escribe el código.',
        },
      ]

  return (
    <div className="pt-24 sm:pt-28">
      {/* 1. HERO DIVIDIDO EN 2 COLUMNAS (60% Izquierda + 40% Tarjeta de Cotización Rápida #eef0ff a la derecha) */}
      <section className="relative py-12 md:py-16 overflow-hidden">
        <FloatingShape
          src="/images/shapes/shape-1.webp"
          variant="sphere"
          className="left-4 top-20"
          delay="0s"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-zinc-400"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault()
                navigate('/')
              }}
              className="hover:text-white transition-colors"
            >
              {isEn ? 'Home' : 'Inicio'}
            </a>
            <ChevronRight size={13} className="text-zinc-600" />
            <a
              href="/servicios"
              onClick={(e) => {
                e.preventDefault()
                navigate('/servicios')
              }}
              className="hover:text-white transition-colors"
            >
              {isEn ? 'Services' : 'Servicios'}
            </a>
            <ChevronRight size={13} className="text-zinc-600" />
            <span className="text-indigo-300 font-semibold">
              {t.breadcrumbName}
            </span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Columna Izquierda (60% / 7 cols): Título, párrafo, 2 insignias de respaldo + botones */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="lg:col-span-7"
            >
              <p className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-indigo-300">
                {t.eyebrow}
              </p>

              <h1 className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1] text-balance">
                {t.titleStart}
                <span className="bg-gradient-to-br from-white via-zinc-100 to-indigo-300 bg-clip-text text-transparent">
                  {t.titleHighlight}
                </span>
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-zinc-300 max-w-2xl">
                {t.description}
              </p>

              {/* 2 Insignias de Respaldo + Miniatura 3D del Servicio */}
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 backdrop-blur-md">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#5856d6]/25 text-indigo-300">
                    <Award size={19} />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-white">
                      {isEn
                        ? '1st Place ANFEI Innovation'
                        : '1er Lugar Innovación ANFEI'}
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      {isEn
                        ? 'Award-winning Mexican engineering'
                        : 'Ingeniería mexicana premiada'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 backdrop-blur-md">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#5856d6]/25 text-indigo-300">
                    <ShieldCheck size={19} />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-white">
                      {isEn
                        ? 'ISO 9001 / NOM-059 Ready'
                        : 'Cumplimiento ISO 9001 / NOM-059'}
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      {isEn
                        ? 'You own it · CFDI 4.0 Invoicing'
                        : 'Es tuyo · Facturación CFDI 4.0'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#contact"
                  onClick={scrollToForm}
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#5856d6] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_-8px_rgba(88,86,214,0.65)] transition-all hover:bg-[#4745c4]"
                >
                  <span>{isEn ? 'Quote now' : 'Cotizar ahora'}</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-5 py-3.5 text-sm font-semibold text-emerald-300 transition-colors hover:border-emerald-400/60 hover:bg-emerald-500/20 hover:text-white"
                >
                  <WhatsAppSvg className="h-4 w-4 text-emerald-400" />
                  <span>
                    {isEn ? 'Message us on WhatsApp' : 'Escríbenos por WhatsApp'}
                  </span>
                </a>
              </div>

              <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#11111a] shadow-[0_12px_40px_rgba(0,0,0,0.5)]">
                <div className="relative aspect-[16/8] w-full">
                  <SmartImage
                    src={service.image}
                    alt={t.breadcrumbName}
                    imgClassName="h-full w-full object-cover"
                  />
                </div>
              </div>
            </motion.div>

            {/* Columna Derecha (40% / 5 cols): Tarjeta de Cotización Rápida de Alto Contraste (#eef0ff) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.08, ease: 'easeOut' }}
              className="lg:col-span-5"
            >
              <HeroQuickQuoteCard
                serviceName={t.breadcrumbName}
                whatsappHref={whatsappHref}
                isEn={isEn}
              />
            </motion.div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 2. SECCIÓN "¿QUÉ INCLUYE ESTE SERVICIO?" (Grid de 6 tarjetas con foto/imagen arriba + título + texto corto, estilo 01:00) */}
      <section className="relative py-20 md:py-24 overflow-hidden">
        <FloatingShape
          src="/images/shapes/shape-2.webp"
          variant="star"
          className="right-5 top-24"
          delay="-2.5s"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <Watermark>{isEn ? 'DELIVERABLES' : 'QUÉ INCLUYE'}</Watermark>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="max-w-3xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
              {t.includesEyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-5xl leading-[1.12] text-balance">
              {t.includesTitle}
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-400">
              {t.includesSubtitle}
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {t.includes.map((item, i) => {
              const Icon = ICON_MAP[item.icon] || Layers
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.35,
                    delay: (i % 3) * 0.06,
                    ease: 'easeOut',
                  }}
                  className="h-full"
                >
                  <SpotlightCard className="h-full rounded-2xl bg-[#11111a] border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)] overflow-hidden">
                    <div className="flex h-full flex-col p-6">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-300">
                        <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-white text-balance">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400 line-clamp-2">
                        {item.text}
                      </p>
                    </div>
                  </SpotlightCard>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 3. SECCIÓN ESPECIALIZADA SEGÚN EL SERVICIO */}
      {service.specialType === 'software-planta' && (
        <>
          <section className="relative py-20 md:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
                    {isEn ? 'ON THE PLANT FLOOR' : 'EN EL PISO DE PLANTA'}
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-4xl leading-[1.12] text-balance">
                    {isEn
                      ? 'Scan the machine, report the stop, close the order'
                      : 'Escaneas la máquina, reportas el paro y cierras la orden'}
                  </h2>
                  <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-300">
                    {isEn
                      ? 'The operator points the phone at the QR on the machine and the system already knows which one it is. No app to install and no paper to chase later. Maintenance gets the alert right away and you see the response time.'
                      : 'El operador apunta el celular al QR de la máquina y el sistema ya sabe cuál es. No instala nada ni persigue hojas de papel después. Mantenimiento recibe el aviso al momento y tú ves cuánto tardó la atención.'}
                  </p>
                </div>
                <div className="lg:col-span-6">
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#11111a] shadow-[0_12px_40px_rgba(0,0,0,0.6)]">
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <SmartImage
                        src="/images/photos/planta-qr.webp"
                        fallbackSrc="/images/services/srv-software.webp"
                        alt={isEn ? 'Operator scanning a machine QR code on the plant floor' : 'Operador escaneando el QR de una máquina en planta'}
                        imgClassName="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <SectionDivider />
          <section className="relative py-20 md:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
                  {t.hardwareBlock.eyebrow}
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-4xl leading-[1.12] text-balance">
                  {t.hardwareBlock.title}
                </h2>
                <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-400">
                  {t.hardwareBlock.subtitle}
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {t.hardwareBlock.items.map((hw) => (
                  <SpotlightCard
                    key={hw.title}
                    className="h-full rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-6 md:p-7"
                  >
                    <h3 className="font-display text-lg font-semibold text-white">
                      {hw.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                      {hw.text}
                    </p>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </section>
          <SectionDivider />
        </>
      )}

      {service.specialType === 'automatizacion-ia' && (
        <>
          <section className="relative py-20 md:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
                    {isEn ? 'AI IN OPERATIONS' : 'IA EN OPERACIONES'}
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-5xl leading-[1.12] text-balance">
                    {isEn
                      ? 'Where AI actually saves your team time'
                      : 'Dónde sí te ahorra tiempo la IA'}
                  </h2>
                  <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-300">
                    {isEn
                      ? 'We build bots and private agents connected to your ERP, your databases, and your internal manuals. Your team stops retyping data and gets answers to everyday questions in seconds.'
                      : 'Hacemos robots y agentes privados conectados a tu ERP, tus bases de datos y tus manuales internos. Tu equipo deja de capturar lo mismo dos veces y resuelve dudas del día a día en segundos.'}
                  </p>
                  <ul className="mt-6 space-y-3.5 text-sm sm:text-base text-zinc-200">
                    <li className="flex items-start gap-3">
                      <Check size={18} strokeWidth={2.3} className="mt-1 shrink-0 text-indigo-400" />
                      <span>{isEn ? 'Bots that pull data from your ERP on a schedule' : 'Robots que sacan datos de tu ERP a la hora que les toca'}</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check size={18} strokeWidth={2.3} className="mt-1 shrink-0 text-indigo-400" />
                      <span>{isEn ? 'Private agents: your data is not used to train models' : 'Agentes privados: tus datos no se usan para entrenar modelos'}</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check size={18} strokeWidth={2.3} className="mt-1 shrink-0 text-indigo-400" />
                      <span>{isEn ? 'A daily summary sent to your email or WhatsApp' : 'Un resumen diario a tu correo o WhatsApp'}</span>
                    </li>
                  </ul>
                </div>
                <div className="lg:col-span-6">
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#11111a] shadow-[0_12px_40px_rgba(0,0,0,0.6)]">
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <SmartImage
                        src="/images/photos/ia-dashboard.webp"
                        fallbackSrc="/images/services/srv-ia.webp"
                        alt="IA en Operaciones · SYNX LAB"
                        imgClassName="h-full w-full object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11111a] via-transparent to-transparent" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <SectionDivider />
          {t.erpBlock && (
            <>
              <section className="relative py-20 md:py-24">
                <div className="mx-auto max-w-6xl px-4 sm:px-6">
                  <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                    <div className="order-2 lg:order-1 lg:col-span-6">
                      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#11111a] shadow-[0_12px_40px_rgba(0,0,0,0.6)]">
                        <div className="relative aspect-[16/10] w-full overflow-hidden">
                          <SmartImage
                            src="/images/projects/proy-erp-bot.webp"
                            fallbackSrc="/images/services/srv-ia.webp"
                            alt={t.erpBlock.imageAlt}
                            imgClassName="h-full w-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="order-1 lg:order-2 lg:col-span-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
                        {t.erpBlock.eyebrow}
                      </p>
                      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-4xl leading-[1.12] text-balance">
                        {t.erpBlock.title}
                      </h2>
                      <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-300">
                        {t.erpBlock.text}
                      </p>
                      <ul className="mt-6 space-y-3.5 text-sm sm:text-base text-zinc-200">
                        {t.erpBlock.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-3">
                            <Check size={18} strokeWidth={2.3} className="mt-1 shrink-0 text-indigo-400" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </section>
              <SectionDivider />
            </>
          )}
          <DecisionGuide />
          <SectionDivider />
        </>
      )}

      {service.specialType === 'ecommerce-web' && (
        <>
          <section className="relative py-20 md:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              {/* Presentación Visual Multi-Dispositivo */}
              <div className="mb-14 overflow-hidden rounded-2xl border border-white/10 bg-[#11111a] shadow-2xl">
                <div className="relative aspect-[21/9] sm:aspect-[16/7] w-full overflow-hidden">
                  <SmartImage
                    src="/images/mockups/trio-devices.webp"
                    fallbackSrc="/images/services/srv-ecommerce.webp"
                    alt={isEn ? 'Multi-device web & e-commerce platform' : 'Plataforma web y e-commerce multi-dispositivo'}
                    imgClassName="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11111a] via-transparent to-transparent" />
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="max-w-3xl"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
                  {t.ecommerceComparison.eyebrow}
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-5xl leading-[1.12] text-balance">
                  {t.ecommerceComparison.title}
                </h2>
                <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-400">
                  {t.ecommerceComparison.subtitle}
                </p>
              </motion.div>

              <div className="mt-10 rounded-2xl bg-white/[0.02] border border-white/10 overflow-hidden backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/15 bg-white/[0.02]">
                        <th className="py-4 px-6 font-medium text-zinc-400">
                          {t.ecommerceComparison.columns[0]}
                        </th>
                        <th className="py-4 px-6 font-semibold text-white">
                          {t.ecommerceComparison.columns[1]}
                        </th>
                        <th className="py-4 px-6 font-semibold text-white">
                          {t.ecommerceComparison.columns[2]}
                        </th>
                        <th className="py-4 px-6 font-semibold text-indigo-200 bg-indigo-500/[0.12] border-l border-indigo-500/20">
                          {t.ecommerceComparison.columns[3]}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {t.ecommerceComparison.rows.map((row) => (
                        <tr
                          key={row.criterion}
                          className="border-b border-white/10 last:border-b-0 hover:bg-white/[0.04] transition-colors"
                        >
                          <td className="py-4 px-6 font-medium text-zinc-300">
                            {row.criterion}
                          </td>
                          <td className="py-4 px-6 text-zinc-400">{row.col1}</td>
                          <td className="py-4 px-6 text-zinc-400">{row.col2}</td>
                          <td className="py-4 px-6 font-semibold text-white bg-indigo-500/[0.08] border-l border-indigo-500/15">
                            {row.col3}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mt-16">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
                  {t.mexicoIntegrations.eyebrow}
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                  {t.mexicoIntegrations.title}
                </h3>

                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {t.mexicoIntegrations.items.map((item) => (
                    <SpotlightCard
                      key={item.title}
                      className="h-full rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-6 md:p-7"
                    >
                      <span className="inline-block rounded-md border border-indigo-500/30 bg-indigo-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-indigo-300">
                        {item.badge}
                      </span>
                      <h4 className="mt-4 font-display text-lg font-semibold text-white">
                        {item.title}
                      </h4>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                        {item.text}
                      </p>
                    </SpotlightCard>
                  ))}
                </div>
              </div>

              {/* Bloque: Velocidad Móvil y SEO Técnico */}
              <div className="mt-16">
                <div className="max-w-3xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
                    {isEn ? 'PERFORMANCE & VISIBILITY' : 'RENDIMIENTO Y VISIBILIDAD'}
                  </p>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                    {isEn ? 'Mobile Speed & Technical SEO' : 'Velocidad Móvil y SEO Técnico'}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-300">
                    {isEn
                      ? 'Every millisecond counts. We optimize Core Web Vitals, JSON-LD structured data, responsive images, and edge CDN delivery for near-instant mobile load times and top Google rankings.'
                      : 'Cada milisegundo cuenta. Optimizamos Core Web Vitals, datos estructurados JSON-LD, imágenes adaptativas y entrega en CDN para que tu tienda cargue al instante y domine en Google.'}
                  </p>
                  <ul className="mt-5 space-y-3 text-sm sm:text-base text-zinc-200">
                    <li className="flex items-start gap-3">
                      <Check size={18} strokeWidth={2.3} className="mt-1 shrink-0 text-indigo-400" />
                      <span>{isEn ? 'Lighthouse score 95+ on Mobile & Desktop' : 'Puntuación Lighthouse 95+ en Móvil y Escritorio'}</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check size={18} strokeWidth={2.3} className="mt-1 shrink-0 text-indigo-400" />
                      <span>{isEn ? 'Full Schema.org Product, Offer & Breadcrumbs' : 'Schema.org completo de Producto, Ofertas y Rutas'}</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check size={18} strokeWidth={2.3} className="mt-1 shrink-0 text-indigo-400" />
                      <span>{isEn ? 'Edge CDN delivery on Cloudflare' : 'Despliegue distribuido en el borde sobre Cloudflare'}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
          <SectionDivider />
        </>
      )}

      {service.specialType === 'catalogos-3d' && (
        <>
          <Lab3D />
          <SectionDivider />
        </>
      )}

      {service.specialType === 'infraestructura-iso' && (
        <>
          <section className="relative py-20 md:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
                  {t.infraPillars.eyebrow}
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-5xl leading-[1.12] text-balance">
                  {t.infraPillars.title}
                </h2>
              </div>

              {/* Fotografía de SITE y Redes Certificadas */}
              <div className="mt-8 mb-10 overflow-hidden rounded-2xl border border-white/10 bg-[#11111a] shadow-2xl">
                <div className="relative aspect-[21/9] sm:aspect-[16/7] w-full overflow-hidden">
                  <SmartImage
                    src="/images/photos/site-redes.webp"
                    fallbackSrc="/images/services/srv-infra.webp"
                    alt={isEn ? 'Server Room SITE & ISO 9001 Networks' : 'SITE de Servidores y Redes Certificadas ISO 9001'}
                    imgClassName="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11111a] via-transparent to-transparent" />
                </div>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
                <SpotlightCard className="rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-7 md:p-8">
                  <h3 className="font-display text-2xl font-bold text-white">
                    {t.infraPillars.leftTitle}
                  </h3>
                  <ul className="mt-6 space-y-3.5">
                    {t.infraPillars.leftItems.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-zinc-200"
                      >
                        <Check
                          size={18}
                          strokeWidth={2.3}
                          className="mt-1 shrink-0 text-indigo-400"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>

                <SpotlightCard className="rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-7 md:p-8">
                  <h3 className="font-display text-2xl font-bold text-white">
                    {t.infraPillars.rightTitle}
                  </h3>
                  <ul className="mt-6 space-y-3.5">
                    {t.infraPillars.rightItems.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-zinc-200"
                      >
                        <Check
                          size={18}
                          strokeWidth={2.3}
                          className="mt-1 shrink-0 text-indigo-400"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </div>
            </div>
          </section>
          <SectionDivider />
        </>
      )}

      {service.specialType === 'mantenimiento-soporte' && (
        <>
          <section className="relative py-20 md:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
                  {t.supportModalities.eyebrow}
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-5xl leading-[1.12] text-balance">
                  {t.supportModalities.title}
                </h2>
              </div>

              {t.monitorBlock && (
                <div className="mt-10 mb-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
                      {t.monitorBlock.eyebrow}
                    </p>
                    <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white text-balance">
                      {t.monitorBlock.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-zinc-300">
                      {t.monitorBlock.text}
                    </p>
                    <ul className="mt-5 space-y-3 text-sm sm:text-base text-zinc-200">
                      {t.monitorBlock.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3">
                          <Check size={18} strokeWidth={2.3} className="mt-1 shrink-0 text-indigo-400" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="lg:col-span-6">
                    <SmartImage
                      src="/images/subpages/soporte-db.webp"
                      fallbackSrc="/images/services/srv-soporte.webp"
                      alt={t.monitorBlock.imageAlt}
                      imgClassName="aspect-[16/10] w-full rounded-2xl border border-white/10 object-cover shadow-2xl"
                    />
                  </div>
                </div>
              )}

              <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
                {t.supportModalities.cards.map((card) => (
                  <SpotlightCard
                    key={card.title}
                    className="rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-7 md:p-8"
                  >
                    <span className="inline-block rounded-md border border-indigo-500/30 bg-indigo-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-indigo-300">
                      {card.badge}
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-bold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-zinc-300">
                      {card.text}
                    </p>
                    <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
                      {card.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-3 text-sm sm:text-base text-zinc-200"
                        >
                          <Check
                            size={17}
                            strokeWidth={2.3}
                            className="mt-1 shrink-0 text-indigo-400"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </section>
          <SectionDivider />
        </>
      )}

      {/* 4. PROCESO EN 5 PASOS GRANDES NUMERADOS (1 a 5 con número gigante degradado azul-violeta como en 01:12) */}
      <section className="relative py-20 md:py-24 overflow-hidden">
        <FloatingShape
          src="/images/shapes/shape-3.webp"
          variant="hex"
          className="left-5 top-28"
          delay="-3s"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <Watermark>{isEn ? 'PROCESS' : 'PROCESO'}</Watermark>

          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
              {isEn ? 'HOW WE WORK' : 'CÓMO TRABAJAMOS'}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-5xl leading-[1.12] text-balance">
              {isEn
                ? 'From idea to a running solution in 5 steps'
                : 'De la idea a la solución funcionando en 5 pasos'}
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-400">
              {isEn
                ? 'No bureaucracy or surprise charges. You always talk directly with the engineers building your project.'
                : 'Sin burocracia ni cobros sorpresa. Hablas siempre directo con los ingenieros que construyen tu proyecto.'}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
            {t.steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: i * 0.06,
                  ease: 'easeOut',
                }}
                className="h-full"
              >
                <SpotlightCard className="group h-full rounded-2xl bg-[#11111a] border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)] p-6 sm:p-7">
                  <div className="flex h-full flex-col justify-start">
                    <img
                      src={PROCESS_ICONS[i]}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-24 w-24 mx-auto mb-4 object-contain mix-blend-lighten transition-transform duration-300 group-hover:-translate-y-1"
                      style={{
                        maskImage: 'radial-gradient(circle, black 58%, transparent 100%)',
                        WebkitMaskImage: 'radial-gradient(circle, black 58%, transparent 100%)',
                      }}
                    />

                    <span className="font-mono text-xs font-bold tracking-widest text-indigo-400">
                      {step.number}
                    </span>

                    <h3 className="mt-2 font-display text-lg font-bold text-white leading-snug">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      {step.description}
                    </p>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>

          {/* 5. SECCIÓN "¿CUÁNTO CUESTA?" + "POR QUÉ TRABAJAR CON SYNX LAB" (en tarjetas con icono arriba como en 01:02) */}
          <div className="mt-20">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {isEn
                ? 'What determines the cost of this service?'
                : '¿De qué depende el costo de este servicio?'}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-zinc-400">
              {isEn
                ? "We don't make up prices out of thin air. We quote based on these 4 factors:"
                : 'No inventamos precios al aire. Cotizamos según estos 4 puntos:'}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {t.costFactors.map((f, idx) => {
                const Icon = LEFT_FACTOR_ICONS[idx] || Layers
                return (
                  <SpotlightCard
                    key={f.label}
                    className="h-full rounded-2xl bg-[#11111a] border border-white/10 p-6"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#5856d6]/20 border border-indigo-500/30 text-indigo-300">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <h4 className="mt-4 font-display text-base font-bold text-white">
                      {f.label}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      {f.text}
                    </p>
                  </SpotlightCard>
                )
              })}
            </div>
          </div>

          <div className="mt-16">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {isEn ? 'Why work with SYNX LAB' : 'Por qué trabajar con SYNX LAB'}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-zinc-400">
              {isEn
                ? 'What makes us different from a traditional agency:'
                : 'Lo que nos hace diferentes a una agencia tradicional:'}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {whySynxItems.map((d, idx) => {
                const Icon = RIGHT_TRUST_ICONS[idx] || Server
                return (
                  <SpotlightCard
                    key={d.title}
                    className="h-full rounded-2xl bg-[#11111a] border border-white/10 p-6"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#5856d6]/20 border border-indigo-500/30 text-indigo-300">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <h4 className="mt-4 font-display text-base font-bold text-white">
                      {d.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      {d.text}
                    </p>
                  </SpotlightCard>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 6. PREGUNTAS FRECUENTES DEL SERVICIO (Acordeón estilo 01:28) */}
      <section className="relative py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
              {isEn ? 'FREQUENTLY ASKED QUESTIONS' : 'PREGUNTAS FRECUENTES'}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-4xl leading-[1.12]">
              {isEn
                ? `Common questions about ${t.breadcrumbName}`
                : `Dudas frecuentes sobre ${t.breadcrumbName}`}
            </h2>
          </div>

          <div className="mt-10 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#11111a] shadow-[0_8px_32px_rgba(0,0,0,0.45)] overflow-hidden">
            {t.faqs.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={item.q}
                  className="transition-colors hover:bg-white/[0.02]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-medium text-white">
                      {item.q}
                    </span>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className={`shrink-0 text-zinc-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-indigo-400' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-sm sm:text-base leading-relaxed text-zinc-300">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 7. EXPLORAR OTRAS LÍNEAS DE NEGOCIO */}
      <section className="relative py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-400">
            {isEn
              ? 'EXPLORE OTHER SERVICES'
              : 'EXPLORAR OTROS SERVICIOS DE SYNX LAB'}
          </p>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {allServiceRoutes.map(([routePath, srv]) => {
              const label = (srv[language] ?? srv.es).breadcrumbName
              return (
                <a
                  key={routePath}
                  href={routePath}
                  onClick={(e) => {
                    e.preventDefault()
                    navigate(routePath)
                  }}
                  className="group flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#11111a] px-4 py-3 text-xs sm:text-sm font-medium text-zinc-300 transition-all hover:border-indigo-500/40 hover:bg-white/[0.06] hover:text-white"
                >
                  <span>{label}</span>
                  <ArrowRight
                    size={14}
                    className="shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-300"
                  />
                </a>
              )
            })}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 8. SECCIÓN DE CONTACTO FINAL DE ALTO CONTRASTE PRE-SELECCIONADA */}
      <CallToAction defaultNeedIndex={service.defaultNeedIndex} />
    </div>
  )
}
