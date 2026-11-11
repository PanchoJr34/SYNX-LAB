import { useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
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
            <span className="h-1.5 w-1.5 rounded-full bg-champagne/80 shrink-0" />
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

/* 1. Preview visual para Sistemas Empresariales (ERP / CRM): Video en producción + Vista de panel */
function ErpPreviewVisual() {
  const [activeTab, setActiveTab] = useState('video')

  return (
    <div className="space-y-2.5">
      {/* Selector de vista: el video siempre presente por defecto */}
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-1 bg-obsidian/90 p-0.5 rounded-lg border hairline">
          <button
            type="button"
            onClick={() => setActiveTab('video')}
            className={cn(
              'px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer',
              activeTab === 'video'
                ? 'bg-surface text-silver border hairline shadow-sm font-semibold'
                : 'text-silver-muted hover:text-silver'
            )}
          >
            Video del sistema
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('panel')}
            className={cn(
              'px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer',
              activeTab === 'panel'
                ? 'bg-surface text-silver border hairline shadow-sm font-semibold'
                : 'text-silver-muted hover:text-silver'
            )}
          >
            Captura del panel
          </button>
        </div>
      </div>

      {/* Contenido: Video nativo o imagen del panel con altura cómoda y sin recorte */}
      {activeTab === 'video' ? (
        <div className="relative aspect-[16/9] sm:aspect-[16/8] min-h-[220px] sm:min-h-[250px] w-full overflow-hidden rounded-xl border hairline bg-black shadow-inner flex items-center justify-center">
          <video
            src="/videos/sistemas.webm"
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-contain"
          />
        </div>
      ) : (
        <div className="relative aspect-[16/9] sm:aspect-[16/8] min-h-[220px] sm:min-h-[250px] w-full overflow-hidden rounded-xl border hairline bg-obsidian shadow-lg flex items-center justify-center">
          <img
            src="/images/projects/panel-operaciones-erp.jpg"
            alt="Panel de control de operaciones integradas ERP"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </div>
      )}
    </div>
  )
}

/* 2. Preview visual para IA, Agentes y Automatización: Video de WhatsApp y bots + Mapa de integraciones */
function AiAgentsPreviewVisual() {
  const [activeTab, setActiveTab] = useState('video')

  return (
    <div className="space-y-2.5">
      {/* Selector de vista: el video siempre presente por defecto sin quitarlo */}
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-1 bg-obsidian/90 p-0.5 rounded-lg border hairline">
          <button
            type="button"
            onClick={() => setActiveTab('video')}
            className={cn(
              'px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer',
              activeTab === 'video'
                ? 'bg-surface text-silver border hairline shadow-sm font-semibold'
                : 'text-silver-muted hover:text-silver'
            )}
          >
            Video en acción
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('diagram')}
            className={cn(
              'px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer',
              activeTab === 'diagram'
                ? 'bg-surface text-silver border hairline shadow-sm font-semibold'
                : 'text-silver-muted hover:text-silver'
            )}
          >
            Mapa de integraciones
          </button>
        </div>
      </div>

      {/* Contenido: Video nativo o diagrama de integraciones */}
      {activeTab === 'video' ? (
        <div className="relative aspect-[16/9] sm:aspect-[16/8] min-h-[220px] sm:min-h-[250px] w-full overflow-hidden rounded-xl border hairline bg-black shadow-inner flex items-center justify-center">
          <video
            src="/videos/bots-whatsapp.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-contain"
          />
        </div>
      ) : (
        <div className="relative aspect-[16/9] sm:aspect-[16/8] min-h-[220px] sm:min-h-[250px] w-full overflow-hidden rounded-xl border hairline bg-obsidian shadow-lg flex items-center justify-center">
          <img
            src="/images/projects/agentes-ia-integraciones.jpg"
            alt="Flujo de trabajo inteligente e integraciones con WhatsApp, Correos y Bases de Datos"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </div>
      )}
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
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-silver">Línea de producción 01</span>
          <span className="text-emerald-400">Normal</span>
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
    { label: 'Cámaras IP / CCTV', status: 'Grabación activa' },
    { label: 'Cableado Cat 6A', status: 'Certificado 10G' },
    { label: 'Servidor / Rack', status: 'Respaldo UPS' },
    { label: 'Redes locales VLAN', status: 'Segmentación segura' },
  ]

  return (
    <div
      aria-hidden="true"
      className="relative w-full rounded-2xl border hairline bg-obsidian/75 p-3.5 overflow-hidden space-y-2.5"
    >
      <div className="flex items-center justify-between pb-2 border-b hairline text-[11px] font-mono">
        <span className="text-silver-muted">Cobertura física</span>
        <span className="text-champagne font-semibold">Exclusivo Morelos</span>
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
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
            </div>
            <span className="font-mono text-[10px] text-silver-muted">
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
    default:
      return <OnsiteInfraPreviewVisual />
  }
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
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
          className="max-w-3xl mb-14 sm:mb-16"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-champagne">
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
                <div className="flex flex-col h-full justify-between gap-6">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="font-mono text-xs font-semibold text-champagne bg-obsidian px-2.5 py-1 rounded-md border hairline">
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

                  <div>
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
