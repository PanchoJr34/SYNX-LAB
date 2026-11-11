import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { COPY } from '../../content/synx'
import { useAppSettings } from '../../context/AppSettings'
import SpotlightCard from '../reactbits/SpotlightCard'
import CipherText from '../reactbits/CipherText'
import TiltedCard from '../reactbits/TiltedCard'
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
  { span: 'lg:col-span-4', minHeight: 'min-h-[340px] sm:min-h-[360px]', tilted: true },
  { span: 'lg:col-span-2', minHeight: 'min-h-[340px] sm:min-h-[360px]', tilted: false },
  { span: 'lg:col-span-2', minHeight: 'min-h-[330px] sm:min-h-[350px]', tilted: false },
  { span: 'lg:col-span-4', minHeight: 'min-h-[330px] sm:min-h-[350px]', tilted: true },
  { span: 'lg:col-span-3', minHeight: 'min-h-[320px] sm:min-h-[340px]', tilted: false },
  { span: 'lg:col-span-3', minHeight: 'min-h-[320px] sm:min-h-[340px]', tilted: false },
]

function ErpModulesVisual({ active }) {
  const modules = [
    { code: 'ERP.CORE', meta: 'SYNC // 99.9%', highlight: true },
    { code: 'CRM.PIPE', meta: 'B2B // LIVE', highlight: false },
    { code: 'INV.LOT', meta: 'STOCK // OK', highlight: false },
    { code: 'FIN.LDGR', meta: 'AUDIT // TX', highlight: true },
    { code: 'HR.PORTAL', meta: 'RBAC // SSO', highlight: false },
    { code: 'BI.QUERY', meta: '14ms // SQL', highlight: false },
  ]

  return (
    <div
      aria-hidden="true"
      className="relative w-full rounded-2xl border hairline bg-obsidian/70 p-3.5 overflow-hidden"
    >
      <div className="grid grid-cols-3 gap-2">
        {modules.map((mod, idx) => (
          <motion.div
            key={mod.code}
            animate={
              active
                ? {
                    opacity: [0.55, 1, 0.55],
                    scale: [0.985, 1, 0.985],
                  }
                : { opacity: 0.85, scale: 1 }
            }
            transition={{
              duration: 3.2,
              repeat: active ? Infinity : 0,
              delay: idx * 0.35,
              ease: 'easeInOut',
            }}
            className={cn(
              'rounded-xl border px-2.5 py-2 flex flex-col justify-between gap-1.5',
              mod.highlight
                ? 'border-synx-glow/40 bg-synx-purple/10'
                : 'hairline bg-surface/80'
            )}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="font-mono text-[10px] font-semibold tracking-wider text-silver truncate">
                {mod.code}
              </span>
              <span
                className={cn(
                  'h-1.5 w-1.5 rounded-full shrink-0',
                  mod.highlight ? 'bg-champagne' : 'bg-synx-glow'
                )}
              />
            </div>
            <span className="font-mono text-[9px] text-silver-muted truncate">
              {mod.meta}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function AiAgentNodesVisual({ active }) {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-28 rounded-2xl border hairline bg-obsidian/70 px-3 py-2 flex items-center justify-center overflow-hidden"
    >
      <svg viewBox="0 0 240 88" className="w-full h-full overflow-visible">
        <defs>
          <linearGradient id="synx-ai-edge" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.35" />
            <stop offset="50%" stopColor="#E6D5B8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#A855F7" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        <path
          d="M 32 22 L 116 44 M 32 66 L 116 44 M 116 44 L 204 22 M 116 44 L 204 66"
          stroke="url(#synx-ai-edge)"
          strokeWidth="1.25"
          fill="none"
          strokeDasharray="3 3"
        />

        <motion.g
          animate={
            active
              ? { x: [0, 84, 172], y: [0, 22, 0], opacity: [0, 1, 0] }
              : { x: 84, y: 22, opacity: 0.9 }
          }
          transition={{ duration: 2.8, repeat: active ? Infinity : 0, ease: 'easeInOut' }}
        >
          <circle cx="32" cy="22" r="3.5" fill="#E6D5B8" />
        </motion.g>

        <motion.g
          animate={
            active
              ? { x: [0, 84, 172], y: [0, -22, 0], opacity: [0, 1, 0] }
              : { x: 130, y: -10, opacity: 0.7 }
          }
          transition={{
            duration: 2.8,
            delay: 1.2,
            repeat: active ? Infinity : 0,
            ease: 'easeInOut',
          }}
        >
          <circle cx="32" cy="66" r="3" fill="#A855F7" />
        </motion.g>

        <g transform="translate(32, 22)">
          <circle r="10" fill="#0F0D1C" stroke="rgba(226,232,240,0.22)" strokeWidth="1" />
          <circle r="3" fill="#94A3B8" />
        </g>
        <g transform="translate(32, 66)">
          <circle r="10" fill="#0F0D1C" stroke="rgba(226,232,240,0.22)" strokeWidth="1" />
          <circle r="3" fill="#94A3B8" />
        </g>

        <g transform="translate(116, 44)">
          <motion.circle
            r="19"
            fill="rgba(124,58,237,0.16)"
            animate={active ? { scale: [0.92, 1.12, 0.92], opacity: [0.4, 0.85, 0.4] } : { scale: 1, opacity: 0.6 }}
            transition={{ duration: 2.4, repeat: active ? Infinity : 0, ease: 'easeInOut' }}
          />
          <circle r="14" fill="#0F0D1C" stroke="#A855F7" strokeWidth="1.25" />
          <text
            textAnchor="middle"
            dy="3"
            fill="#E6D5B8"
            className="font-mono text-[7px] font-semibold tracking-wider"
          >
            LLM
          </text>
        </g>

        <g transform="translate(204, 22)">
          <rect
            x="-16"
            y="-9"
            width="32"
            height="18"
            rx="5"
            fill="#0F0D1C"
            stroke="rgba(230,213,184,0.45)"
            strokeWidth="1"
          />
          <text textAnchor="middle" dy="2.5" fill="#E2E8F0" className="font-mono text-[6.5px]">
            API
          </text>
        </g>
        <g transform="translate(204, 66)">
          <rect
            x="-16"
            y="-9"
            width="32"
            height="18"
            rx="5"
            fill="#0F0D1C"
            stroke="rgba(168,85,247,0.45)"
            strokeWidth="1"
          />
          <text textAnchor="middle" dy="2.5" fill="#E2E8F0" className="font-mono text-[6.5px]">
            OPS
          </text>
        </g>
      </svg>
    </div>
  )
}

function ScadaTelemetryVisual({ active }) {
  const bars = [0.45, 0.68, 0.56, 0.82, 0.74, 0.9, 0.64, 0.78, 0.86, 0.6, 0.72, 0.84]

  return (
    <div
      aria-hidden="true"
      className="relative w-full h-28 rounded-2xl border hairline bg-obsidian/70 p-3.5 flex flex-col justify-between overflow-hidden"
    >
      <div className="flex items-center justify-between text-[10px] font-mono">
        <span className="text-silver-muted">NOM-059 // PLC</span>
        <span className="text-champagne">99.98% OK</span>
      </div>

      <div className="relative flex items-end justify-between gap-1.5 h-14 pt-2">
        <div className="pointer-events-none absolute inset-x-0 top-2 border-t border-dashed border-champagne/40" />
        {bars.map((level, i) => (
          <motion.span
            key={i}
            style={{ transformOrigin: 'bottom' }}
            animate={
              active
                ? {
                    scaleY: [level, Math.min(1, level + 0.16), Math.max(0.3, level - 0.12), level],
                    opacity: [0.7, 1, 0.75, 0.7],
                  }
                : { scaleY: level, opacity: 0.85 }
            }
            transition={{
              duration: 2.4 + (i % 3) * 0.35,
              repeat: active ? Infinity : 0,
              delay: i * 0.08,
              ease: 'easeInOut',
            }}
            className={cn(
              'flex-1 h-full rounded-t-sm',
              i % 4 === 0
                ? 'bg-gradient-to-t from-synx-purple/40 to-champagne'
                : 'bg-gradient-to-t from-synx-purple/30 to-synx-glow/80'
            )}
          />
        ))}
      </div>
    </div>
  )
}

function CloudStackVisual({ active }) {
  const layers = [
    { label: 'EDGE // API GATEWAY', badge: 'TLS 1.3', accent: 'border-champagne/35' },
    { label: 'CLOUD RUN // WORKERS', badge: 'AUTO-SCALE', accent: 'border-synx-glow/40' },
    { label: 'FIRESTORE & POSTGRES', badge: 'MULTI-REGION', accent: 'hairline' },
  ]

  return (
    <div
      aria-hidden="true"
      className="relative w-full rounded-2xl border hairline bg-obsidian/70 p-3.5 overflow-hidden"
    >
      <div className="flex flex-col gap-2">
        {layers.map((layer, idx) => (
          <motion.div
            key={layer.label}
            animate={
              active
                ? { opacity: [0.72, 1, 0.72], x: [0, 2, 0] }
                : { opacity: 0.9, x: 0 }
            }
            transition={{
              duration: 3,
              delay: idx * 0.4,
              repeat: active ? Infinity : 0,
              ease: 'easeInOut',
            }}
            className={cn(
              'flex items-center justify-between rounded-xl border bg-surface/80 px-3 py-2',
              layer.accent
            )}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="h-2 w-2 rounded-full bg-synx-glow shrink-0" />
              <span className="font-mono text-[10px] font-semibold tracking-wider text-silver truncate">
                {layer.label}
              </span>
            </div>
            <span className="font-mono text-[9px] text-champagne shrink-0 ml-2">
              {layer.badge}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function WebMobileVisual({ active }) {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-28 rounded-2xl border hairline bg-obsidian/70 p-3.5 flex items-center justify-between gap-3 overflow-hidden"
    >
      {/* Browser shell */}
      <div className="flex-1 h-full rounded-xl border hairline bg-surface/80 p-2.5 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-silver-muted/50" />
            <span className="h-1.5 w-1.5 rounded-full bg-silver-muted/50" />
            <span className="h-1.5 w-1.5 rounded-full bg-silver-muted/50" />
          </div>
          <span className="font-mono text-[8px] text-silver-muted">PWA // VITE</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 my-auto">
          <div className="col-span-2 h-6 rounded bg-obsidian/80 border hairline p-1 flex items-center">
            <motion.div
              style={{ transformOrigin: 'left' }}
              animate={active ? { scaleX: [0.65, 1, 0.65] } : { scaleX: 0.85 }}
              transition={{ duration: 2.8, repeat: active ? Infinity : 0, ease: 'easeInOut' }}
              className="h-1.5 w-full rounded-full bg-synx-glow/60"
            />
          </div>
          <div className="h-6 rounded bg-synx-purple/20 border border-synx-glow/30" />
        </div>
        <div className="flex items-center justify-between text-[8px] font-mono text-champagne">
          <span>OFFLINE-FIRST</span>
          <span>60 FPS</span>
        </div>
      </div>

      {/* Mobile device frame */}
      <motion.div
        animate={active ? { y: [0, -2, 0] } : { y: 0 }}
        transition={{ duration: 3, repeat: active ? Infinity : 0, ease: 'easeInOut' }}
        className="w-16 h-full rounded-xl border border-champagne/40 bg-surface p-2 flex flex-col justify-between shrink-0"
      >
        <div className="mx-auto h-1 w-5 rounded-full bg-silver-muted/40" />
        <div className="space-y-1 my-auto">
          <div className="h-2 w-full rounded-sm bg-synx-purple/30" />
          <div className="h-2 w-3/4 rounded-sm bg-champagne/30" />
        </div>
        <div className="flex items-center justify-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span className="font-mono text-[7px] text-silver">SYNC</span>
        </div>
      </motion.div>
    </div>
  )
}

function OnsiteInfraVisual({ active }) {
  const nodes = [
    { id: 'CAM-01', status: 'REC' },
    { id: 'CAM-02', status: 'REC' },
    { id: 'NVR-CORE', status: 'RAID' },
    { id: 'VLAN-10', status: '10GbE' },
    { id: 'RACK-A1', status: 'UPS' },
    { id: 'SITE-MOR', status: '24/7' },
  ]

  return (
    <div
      aria-hidden="true"
      className="relative w-full h-28 rounded-2xl border hairline bg-obsidian/70 p-3 flex flex-col justify-between overflow-hidden"
    >
      <div className="grid grid-cols-3 gap-1.5 h-full">
        {nodes.map((node, idx) => (
          <div
            key={node.id}
            className="rounded-lg border hairline bg-surface/75 px-2 py-1.5 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between gap-1">
              <span className="font-mono text-[8.5px] text-silver font-medium truncate">
                {node.id}
              </span>
              <motion.span
                animate={
                  active
                    ? { opacity: [0.35, 1, 0.35] }
                    : { opacity: 0.9 }
                }
                transition={{
                  duration: 2,
                  delay: idx * 0.25,
                  repeat: active ? Infinity : 0,
                  ease: 'easeInOut',
                }}
                className="h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0"
              />
            </div>
            <span className="font-mono text-[8px] text-champagne">{node.status}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function PillarMicroVisual({ id, active }) {
  switch (id) {
    case 'enterprise-systems':
      return <ErpModulesVisual active={active} />
    case 'ai-agents-automation':
      return <AiAgentNodesVisual active={active} />
    case 'industrial-iot-scada':
      return <ScadaTelemetryVisual active={active} />
    case 'cloud-architecture':
      return <CloudStackVisual active={active} />
    case 'mobile-web-engineering':
      return <WebMobileVisual active={active} />
    case 'onsite-infrastructure':
    default:
      return <OnsiteInfraVisual active={active} />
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
                      <CipherText
                        text={card.cipher}
                        trigger="both"
                        className="font-mono text-champagne text-xs tracking-wider"
                      />
                      <span
                        aria-hidden="true"
                        className="font-mono text-[11px] text-silver-muted/60"
                      >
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

                  <div className="space-y-4">
                    <PillarMicroVisual id={card.id} active={activeVisuals} />

                    <ul
                      aria-label={card.title}
                      className="flex flex-wrap gap-2 pt-1"
                    >
                      {card.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border hairline bg-obsidian/60 px-3 py-1 font-mono text-[11px] text-silver"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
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
                {layout.tilted ? (
                  <TiltedCard maxTilt={5} scaleOnHover={1.01} className="h-full">
                    {cardInner}
                  </TiltedCard>
                ) : (
                  cardInner
                )}
              </motion.div>
            )
          })}
        </div>

        {/* Complementary services strip */}
        {t.moreServices && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="mt-8 rounded-3xl border hairline bg-surface/60 p-6 sm:p-8"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b hairline">
              <h3 className="font-mono text-xs uppercase tracking-[0.22em] text-champagne">
                {t.moreServices.title}
              </h3>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {t.moreServices.items.map((item) => (
                <div
                  key={item.id}
                  title={item.description}
                  className="group inline-flex flex-wrap items-center gap-2 rounded-full border hairline bg-obsidian/70 px-4 py-2 text-xs transition-colors duration-200 hover:border-champagne/40"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-champagne shrink-0"
                  />
                  <span className="font-display font-semibold text-silver">
                    {item.title}
                  </span>
                  {item.tags && item.tags.length > 0 && (
                    <span className="font-mono text-[11px] text-silver-muted">
                      · {item.tags.join(' / ')}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default Solutions
