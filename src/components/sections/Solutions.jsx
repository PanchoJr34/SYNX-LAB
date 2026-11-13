import { useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ShieldCheck, Check } from 'lucide-react'
import { COPY } from '../../content/synx'
import { useAppSettings } from '../../context/AppSettings'
import SpotlightCard from '../reactbits/SpotlightCard'
import IPhoneAppDemo from '../reactbits/IPhoneAppDemo'
import CloudInteractiveConsole from '../reactbits/CloudInteractiveConsole'
import { cn } from '../../lib/cn'

function renderSplitHeading(text) {
  const words = (text || '').trim().split(/\s+/)
  if (words.length <= 2) {
    return <span className="text-synx-metallic">{text}</span>
  }
  const splitIndex = Math.floor(words.length / 2)
  const firstHalf = words.slice(0, splitIndex).join(' ')
  const secondHalf = words.slice(splitIndex).join(' ')

  return (
    <>
      <span>{firstHalf} </span>
      <span className="text-synx-metallic">{secondHalf}</span>
    </>
  )
}

const BENTO_LAYOUT = [
  { span: 'lg:col-span-3', minHeight: 'min-h-[460px]' },
  { span: 'lg:col-span-3', minHeight: 'min-h-[460px]' },
  { span: 'lg:col-span-3', minHeight: 'min-h-[460px]' },
  { span: 'lg:col-span-3', minHeight: 'min-h-[460px]' },
  { span: 'lg:col-span-3', minHeight: 'min-h-[460px]' },
  { span: 'lg:col-span-3', minHeight: 'min-h-[460px]' },
  { span: 'lg:col-span-6', minHeight: 'min-h-[300px]' },
]

/**
 * Contenedor multimedia versátil para las tarjetas:
 * Presentación limpia sin marcos de ventana falsos de SO ni adornos genéricos de IA.
 */
function MediaPreviewContainer({
  imageSrc,
  videoSrc,
  caption,
  alt = '',
  badge = 'Producción',
  children,
  className = '',
}) {
  const [hasError, setHasError] = useState(false)

  return (
    <div
      className={cn(
        'group/media relative w-full rounded-2xl border hairline bg-obsidian/80 overflow-hidden transition-all duration-300 shadow-lg shadow-black/40',
        className
      )}
    >
      {/* Barra superior sobria y profesional: sin botones falsos de macOS ni etiquetas inventadas */}
      {(caption || badge) && (
        <div className="flex items-center justify-between border-b hairline bg-surface/60 backdrop-blur-md px-3.5 py-2">
          <div className="flex items-center gap-2 min-w-0">
            {caption && (
              <span className="text-xs font-medium text-silver/85 truncate">
                {caption}
              </span>
            )}
          </div>
          {badge && (
            <span className="text-[10px] text-champagne bg-champagne/10 border border-champagne/20 px-2 py-0.5 rounded-md font-medium shrink-0">
              {badge}
            </span>
          )}
        </div>
      )}

      {/* Área de contenido visual */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-obsidian/90 flex items-center justify-center">
        {videoSrc ? (
          <video
            src={videoSrc}
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover object-top"
          />
        ) : imageSrc && !hasError ? (
          <img
            src={imageSrc}
            alt={alt || caption}
            onError={() => setHasError(true)}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/media:scale-105"
          />
        ) : (
          children
        )}
      </div>
    </div>
  )
}

/* 1. Preview visual para Sistemas Empresariales (ERP / CRM): Video y captura integrados sin clics */
function ErpPreviewVisual() {
  return (
    <div className="space-y-3">
      {/* Video en producción 1500x450 (10:3) */}
      <div className="relative aspect-[16/8] sm:aspect-[21/9] w-full overflow-hidden rounded-xl border hairline bg-black shadow-inner flex items-center justify-center">
        <video
          src="/videos/sistemas.webm"
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-contain"
        />
      </div>

      {/* Captura del panel de operaciones ERP */}
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border hairline bg-obsidian shadow-lg flex items-center justify-center">
        <img
          src="/images/projects/panel-operaciones-erp.jpg"
          alt="Panel de control de operaciones integradas ERP"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      </div>
    </div>
  )
}

/* 2. Preview visual para IA, Agentes y Automatización: Video y diagrama integrados sin clics */
function AiAgentsPreviewVisual() {
  return (
    <div className="space-y-3">
      {/* Video de bots y automatización 1500x450 (10:3) */}
      <div className="relative aspect-[16/8] sm:aspect-[21/9] w-full overflow-hidden rounded-xl border hairline bg-black shadow-inner flex items-center justify-center">
        <video
          src="/videos/bots-whatsapp.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-contain"
        />
      </div>

      {/* Diagrama de integraciones y flujos inteligentes */}
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border hairline bg-obsidian shadow-lg flex items-center justify-center">
        <img
          src="/images/projects/agentes-ia-integraciones.jpg"
          alt="Flujo de trabajo inteligente e integraciones"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      </div>
    </div>
  )
}

/* 3. Preview visual para Plataformas Industriales y Cumplimiento NOM */
function ScadaPreviewVisual() {
  return (
    <MediaPreviewContainer
      imageSrc="/images/projects/checklist-pt-scan.png"
      caption="Trazabilidad y validación de planta"
      badge="Cumplimiento NOM-059"
      alt="Sistema de monitoreo industrial y cumplimiento NOM"
    >
      <div className="p-4 w-full h-full flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs">
          <span className="text-silver">Línea de producción 01</span>
          <span className="text-champagne font-medium">Operativa</span>
        </div>
        <div className="h-10 w-full rounded bg-surface/80 border hairline" />
      </div>
    </MediaPreviewContainer>
  )
}

/* 4. Preview visual para Arquitectura Cloud e Integraciones (AWS, Azure, GCP, Firebase, Power BI) */
function CloudPreviewVisual() {
  return <CloudInteractiveConsole />
}

/* 5. Tarjeta de Desarrollo Web y Móvil (Integra el iPhone interactivo) */
function MobileWebCardVisual({ active }) {
  return (
    <div className="w-full flex justify-center py-2">
      <IPhoneAppDemo active={active} className="w-full max-w-[270px]" />
    </div>
  )
}

/* 6. Preview para Infraestructura TI y Seguridad en Sitio (Morelos) */
function OnsiteInfraPreviewVisual() {
  const nodes = [
    { label: 'Cámaras IP / CCTV', status: 'Grabación local y remota' },
    { label: 'Cableado Cat 6A', status: 'Certificación 10G' },
    { label: 'Servidor / Rack', status: 'Respaldo eléctrico UPS' },
    { label: 'Redes locales VLAN', status: 'Segmentación segura' },
  ]

  return (
    <div
      aria-hidden="true"
      className="relative w-full rounded-2xl border hairline bg-obsidian/75 p-3.5 overflow-hidden space-y-2.5"
    >
      <div className="flex items-center justify-between pb-2 border-b hairline text-[11px]">
        <span className="text-silver-muted">Instalación y soporte</span>
        <span className="text-champagne font-medium">Exclusivo Morelos</span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {nodes.map((node, idx) => (
          <div
            key={idx}
            className="rounded-xl border hairline bg-surface/80 p-2.5 flex flex-col justify-between gap-1"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-xs font-semibold text-silver truncate">
                {node.label}
              </span>
            </div>
            <span className="text-[10px] text-silver-muted">
              {node.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function PillarCardVisual({ id, active }) {
  switch (id) {
    case 'enterprise-systems':
      return <ErpPreviewVisual />
    case 'ai-agents-automation':
      return <AiAgentsPreviewVisual />
    case 'industrial-iot-scada':
      return <ScadaPreviewVisual />
    case 'cloud-architecture':
      return <CloudPreviewVisual />
    case 'mobile-web-engineering':
      return <MobileWebCardVisual active={active} />
    case 'onsite-infrastructure':
    case 'qa-testing':
      return <QaTestingPreviewVisual active={active} />
    default:
      return <OnsiteInfraPreviewVisual />
  }
}

function QaTestingPreviewVisual({ active }) {
  const { language = 'es' } = useAppSettings()
  const es = language !== 'en'

  const checks = es
    ? [
        { name: 'Integridad transaccional y SQL', detail: 'Validación ACID, bloqueos y rollbacks' },
        { name: 'Pruebas de carga y estrés en APIs', detail: 'Concurrencia simultánea en flujos críticos' },
        { name: 'Regresión E2E y permisos por rol', detail: 'Control de accesos y bitácoras auditables' },
        { name: 'Resiliencia offline y sincronización', detail: 'Colas locales hacia nube sin pérdida de datos' },
      ]
    : [
        { name: 'Transactional & SQL integrity', detail: 'ACID consistency, lock contention, rollbacks' },
        { name: 'API load & concurrency stress', detail: 'Peak traffic resilience on critical endpoints' },
        { name: 'E2E regression & RBAC security', detail: 'Role permissions and immutable audit trails' },
        { name: 'Offline queue & cloud sync checks', detail: 'Local SQLite persistence through drops' },
      ]

  return (
    <MediaPreviewContainer
      caption={es ? 'Matriz de verificación pre-producción' : 'Pre-release QA verification suite'}
      badge={es ? 'Auditoría QA' : 'QA Audit'}
    >
      <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {checks.map((item, idx) => (
          <div
            key={item.name}
            className="rounded-xl border border-white/[0.08] bg-surface/65 p-3.5 transition-colors hover:border-synx-purple/35"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-synx-purple-light"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-silver leading-snug">
                    {item.name}
                  </p>
                  <p className="mt-1 text-[11px] text-silver-muted leading-snug">
                    {item.detail}
                  </p>
                </div>
              </div>
              <span
                className={cn(
                  'inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-300',
                  active
                    ? 'border-emerald-400/35 bg-emerald-400/15 text-emerald-300'
                    : 'border-white/15 bg-white/5 text-zinc-400'
                )}
                style={{ transitionDelay: `${idx * 90}ms` }}
                aria-hidden="true"
              >
                <Check className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </MediaPreviewContainer>
  )
}

export function Solutions() {
  const { language } = useAppSettings()
  const t = (COPY[language] || COPY.es).solutions
  const shouldReduceMotion = useReducedMotion()
  const gridRef = useRef(null)
  const isInView = useInView(gridRef, { margin: '80px' })
  const activeVisuals = isInView && !shouldReduceMotion

  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="relative py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
          className="max-w-3xl mb-14 sm:mb-16"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400">
            {t.eyebrow}
          </p>
          <h2
            id="solutions-heading"
            className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-tight text-silver [text-wrap:balance]"
          >
            {renderSplitHeading(t.heading)}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-silver-muted max-w-2xl [text-wrap:pretty] leading-relaxed">
            {t.subheading}
          </p>
        </motion.div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5"
        >
          {t.cards.map((card, index) => {
            const layout = BENTO_LAYOUT[index] || BENTO_LAYOUT[0]
            const cardInner = (
              <SpotlightCard
                as="article"
                className={cn(
                  'h-full p-6 sm:p-8 flex flex-col justify-between',
                  layout.minHeight
                )}
              >
                <div
                  className={cn(
                    'flex h-full justify-between gap-6',
                    card.id === 'qa-testing'
                      ? 'flex-col lg:flex-row lg:items-center lg:gap-10'
                      : 'flex-col'
                  )}
                >
                  <div className={card.id === 'qa-testing' ? 'lg:w-[42%]' : undefined}>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="text-xs font-semibold tabular-nums text-zinc-400">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-silver [text-wrap:balance]">
                      {card.title}
                    </h3>

                    <p className="mt-2.5 text-sm sm:text-base text-silver-muted leading-relaxed [text-wrap:pretty]">
                      {card.description}
                    </p>
                  </div>

                  <div className={card.id === 'qa-testing' ? 'lg:w-[58%]' : undefined}>
                    <PillarCardVisual id={card.id} active={activeVisuals} />
                  </div>
                </div>
              </SpotlightCard>
            )

            return (
              <motion.div
                key={card.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.06,
                  ease: [0.23, 1, 0.32, 1],
                }}
                className={cn('h-full', layout.span)}
              >
                {cardInner}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Solutions
