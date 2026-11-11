import { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Activity,
  Terminal,
  Check,
  X,
  Search,
  Database,
  RefreshCw,
  Box,
  Cpu,
  Clock,
  Waypoints,
  ShieldAlert,
} from 'lucide-react'
import { useAppSettings } from '../../context/AppSettings'
import { cn } from '../../lib/cn'
import { SynxIsotype } from '../brand/SynxLogo'

const TABS = [
  { id: 'agents', icon: Cpu },
  { id: 'telemetry', icon: Activity },
  { id: 'workflows', icon: Terminal },
]

const AGENT_STEPS = [
  {
    type: 'reasoning',
    titleEs: 'Razonamiento autónomo',
    titleEn: 'Autonomous reasoning',
    descEs: 'Conciliando orden PO-2026-894: cruce de CFDI de ingreso contra recepción en báscula de planta.',
    descEn: 'Reconciling order PO-2026-894: cross-checking tax invoice against plant weighbridge intake.',
  },
  {
    type: 'tool',
    tool: 'erp.query_orders',
    query: 'GET /erp/v1/orders/PO-2026-894',
    latency: '142ms',
    status: 'ok',
    outputEs: 'Orden de compra consultada en el ERP: lote químico Q-89 (5,000 L), pendiente de acuse en almacén.',
    outputEn: 'ERP purchase order retrieved: chemical batch Q-89 (5,000 L), awaiting warehouse intake receipt.',
  },
  {
    type: 'tool',
    tool: 'sql.select',
    query: "SELECT lot_id, gross_liters, status FROM intake WHERE po = 'PO-2026-894'",
    latency: '24ms',
    status: 'ok',
    outputEs: 'Pesaje en báscula de recibo: 5,020 L netos registrados (+0.40% sobre orden de compra).',
    outputEn: 'Plant weighbridge readout: 5,020 L net received (+0.40% vs. purchase order).',
  },
  {
    type: 'tool',
    tool: 'vision.inspect',
    query: "ocr_stamp(cert='NOM-059-COA.pdf', seal='Química Central')",
    latency: '310ms',
    status: 'ok',
    outputEs: 'Certificado de análisis NOM-059 y sello criptográfico validados (pureza 99.8%).',
    outputEn: 'NOM-059 certificate of analysis and cryptographic seal validated (99.8% purity).',
  },
  {
    type: 'tool',
    tool: 'slack.notify',
    query: "dispatch_alert(channel='#ops-conciliacion', flag='TOLERANCE_CHECK')",
    latency: '76ms',
    status: 'ok',
    outputEs: 'Alerta enviada a #ops-conciliacion: solicitud de liberación por variación dentro de rango (+0.40%).',
    outputEn: 'Dispatched alert to #ops-conciliacion: requesting tolerance sign-off (+0.40% within threshold).',
  },
]

const INITIAL_PURPLE_SERIES = [62, 68, 64, 75, 71, 84, 79, 91, 86, 94, 88, 92]
const INITIAL_CHAMPAGNE_SERIES = [28, 32, 29, 38, 34, 42, 39, 45, 41, 48, 43, 46]

const INITIAL_SERVICES = [
  { name: 'api-gateway.edge.synx', status: 'healthy', cpu: 38 },
  { name: 'erp-connector-worker', status: 'healthy', cpu: 64 },
  { name: 'llm-orchestrator-pool', status: 'healthy', cpu: 79 },
  { name: 'postgres-primary-read', status: 'healthy', cpu: 27 },
]

const COPY = {
  es: {
    live: 'EN VIVO',
    tabs: {
      agents: 'IA y Agentes',
      telemetry: 'Monitoreo y Telemetría',
      workflows: 'Flujos y Comandos',
    },
    agents: {
      taskHeader: 'Pipeline de conciliación autónoma',
      taskContext: 'ERP corporativo • Recibo en planta • Norma NOM-059',
      stepThinking: 'Evaluando...',
      approval: {
        title: 'Autorización de tolerancia',
        badge: 'FIRMA REQUERIDA',
        thresholdText: '+0.40% · dentro del umbral permitido',
        description:
          'Variación de +20 L en lote químico Q-89 al cierre de báscula (5,020 L vs. 5,000 L en OC). ¿Autorizar ajuste de inventario y dispersión en tesorería?',
        approveBtn: 'Aprobar orden',
        rejectBtn: 'Rechazar orden',
        approvedMsg: '✓ Conciliación ejecutada en ERP (18ms)',
        rejectedMsg: 'Orden devuelta a compras para revisión',
        restartBtn: 'Reiniciar simulación',
      },
    },
    telemetry: {
      kpis: {
        throughput: 'Throughput',
        throughputSub: 'solicitudes / seg',
        latency: 'Latencia p95',
        latencySub: 'tiempo de respuesta',
        uptime: 'Disponibilidad',
        uptimeSub: 'SLA productivo 99.9%',
        alerts: 'Alertas activas',
        alertsSub: 'tasa de error 0.01%',
      },
      chartTitle: 'Tráfico transaccional y latencia en cola',
      chartSubtitle: 'Muestreo en vivo cada 1.5 s',
      legendPurple: 'Throughput (k req/s)',
      legendChampagne: 'Latencia en cola (ms)',
      servicesTitle: 'Estado de servicios críticos',
      healthy: 'operativo',
      degraded: 'degradado',
      cpuLabel: 'CPU',
    },
    workflows: {
      searchPlaceholder: 'Filtrar comando o integración (ej. ERP, Docker, LLM, Postgres)...',
      noResults: 'Sin coincidencias para',
      clearSearch: 'Limpiar filtro',
      executedNotice: '✓ Rutina ejecutada en el clúster:',
      categories: {
        infra: 'Infraestructura y cómputo',
        integrations: 'Integraciones ERP y datos',
        ai: 'Modelos e inferencia',
      },
      commands: [
        {
          id: 'connect-db',
          name: 'Conectar clúster PostgreSQL',
          desc: 'Instancia primaria con pool de conexiones pgBouncer y TLS 1.3',
          group: 'infra',
          badge: 'PostgreSQL',
          icon: Database,
        },
        {
          id: 'deploy-docker',
          name: 'Desplegar contenedor Docker',
          desc: 'Imagen inmutable con actualización progresiva sin corte de servicio',
          group: 'infra',
          badge: 'Docker',
          icon: Box,
        },
        {
          id: 'sync-erp',
          name: 'Sincronizar catálogo y pólizas ERP',
          desc: 'Replicación diferencial bidireccional con tu ERP',
          group: 'integrations',
          badge: 'ERP',
          icon: RefreshCw,
        },
        {
          id: 'schedule-workflow',
          name: 'Programar corte distribuido',
          desc: 'Ejecución cron con reintentos exponenciales y cola de fallos (DLQ)',
          group: 'integrations',
          badge: 'Cron',
          icon: Clock,
        },
        {
          id: 'invoke-llm',
          name: 'Ejecutar agente de validación',
          desc: 'Inferencia con salida estructurada JSON Schema y reglas de negocio',
          group: 'ai',
          badge: 'LLM Agent',
          icon: Cpu,
        },
      ],
      diagram: {
        title: 'Topología de integraciones activas',
        subtitle: 'Bus de eventos y telemetría bidireccional',
        centralNode: 'SYNX',
        centralSub: 'CONTROL',
      },
    },
  },
  en: {
    live: 'LIVE',
    tabs: {
      agents: 'AI & Agents',
      telemetry: 'Monitoring & Telemetry',
      workflows: 'Workflows & Command',
    },
    agents: {
      taskHeader: 'Autonomous Reconciliation Pipeline',
      taskContext: 'Corporate ERP • Plant Intake • NOM-059 Tolerance',
      stepThinking: 'Reasoning...',
      approval: {
        title: 'Tolerance authorization',
        badge: 'SIGNATURE REQUIRED',
        thresholdText: '+0.40% · within allowed threshold',
        description:
          'Volume variance of +20 L in chemical batch Q-89 at weighbridge close (5,020 L vs. 5,000 L on PO). Authorize inventory adjustment and treasury disbursement?',
        approveBtn: 'Approve order',
        rejectBtn: 'Reject order',
        approvedMsg: '✓ Reconciliation committed to ERP (18ms)',
        rejectedMsg: 'Order returned to purchasing for review',
        restartBtn: 'Restart simulation',
      },
    },
    telemetry: {
      kpis: {
        throughput: 'Throughput',
        throughputSub: 'req / second',
        latency: 'p95 Latency',
        latencySub: 'response time',
        uptime: 'Global Uptime',
        uptimeSub: '99.9% contractual SLA',
        alerts: 'Active Alerts',
        alertsSub: '0.01% error rate',
      },
      chartTitle: 'Network Traffic & Transactional Latency',
      chartSubtitle: 'Real-time sampling every 1.5s',
      legendPurple: 'Throughput (k req/s)',
      legendChampagne: 'Queue Latency (ms)',
      servicesTitle: 'Core Microservices Status',
      healthy: 'healthy',
      degraded: 'degraded',
      cpuLabel: 'CPU',
    },
    workflows: {
      searchPlaceholder: 'Search command or workflow (e.g. ERP, Docker, LLM, Postgres)...',
      noResults: 'No commands found for',
      clearSearch: 'Clear filter',
      executedNotice: '✓ Pipeline triggered successfully:',
      categories: {
        infra: 'Infrastructure & Cloud',
        integrations: 'ERP & Data Integrations',
        ai: 'Language Models & Inference',
      },
      commands: [
        {
          id: 'connect-db',
          name: 'Connect Database',
          desc: 'Primary PostgreSQL with pgBouncer pooling and TLS/SSL',
          group: 'infra',
          badge: 'PostgreSQL',
          icon: Database,
        },
        {
          id: 'deploy-docker',
          name: 'Deploy Docker Container',
          desc: 'Immutable build and zero-downtime rolling update',
          group: 'infra',
          badge: 'Docker',
          icon: Box,
        },
        {
          id: 'sync-erp',
          name: 'Sync ERP',
          desc: 'Bidirectional delta extraction with your ERP',
          group: 'integrations',
          badge: 'ERP',
          icon: RefreshCw,
        },
        {
          id: 'schedule-workflow',
          name: 'Schedule Workflow',
          desc: 'Distributed cron trigger with exponential backoff & DLQ',
          group: 'integrations',
          badge: 'Cron',
          icon: Clock,
        },
        {
          id: 'invoke-llm',
          name: 'Invoke LLM Model',
          desc: 'Streaming inference with JSON Schema guardrails',
          group: 'ai',
          badge: 'LLM Agent',
          icon: Cpu,
        },
      ],
      diagram: {
        title: 'Live Integration Topology',
        subtitle: 'Active bidirectional telemetry channel',
        centralNode: 'SYNX',
        centralSub: 'CONTROL',
      },
    },
  },
}

function generateBezierPath(data, width = 500, height = 140, minVal = 0, maxVal = 100) {
  if (!data || data.length < 2) return { path: '', area: '', lastPoint: { x: 0, y: 0 } }
  const range = maxVal - minVal || 1
  const paddingY = 16
  const usableHeight = height - paddingY * 2

  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * width
    const clampedVal = Math.max(minVal, Math.min(maxVal, val))
    const y = height - paddingY - ((clampedVal - minVal) / range) * usableHeight
    return { x, y }
  })

  let path = `M ${points[0].x.toFixed(1)},${points[0].y.toFixed(1)}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i === 0 ? 0 : i - 1]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[i + 2] || p2

    const cp1x = p1.x + (p2.x - p0.x) / 6
    const cp1y = p1.y + (p2.y - p0.y) / 6
    const cp2x = p2.x - (p3.x - p1.x) / 6
    const cp2y = p2.y - (p3.y - p1.y) / 6

    path += ` C ${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`
  }

  const area = `${path} L ${points[points.length - 1].x.toFixed(1)},${height} L ${points[0].x.toFixed(1)},${height} Z`

  return { path, area, lastPoint: points[points.length - 1] }
}

export default function AppUiShowcase({ className }) {
  const { language } = useAppSettings()
  const t = COPY[language] || COPY.es

  const [activeTab, setActiveTab] = useState('agents')
  const [reducedMotion, setReducedMotion] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const containerRef = useRef(null)
  const tabRefs = useRef([])

  // Accessibility: detect reduced motion preference
  useEffect(() => {
    if (typeof window === 'undefined') return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const handler = (e) => setReducedMotion(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  // Visibility guard: pause all dynamic loops when offscreen
  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // -------------------------------------------------------------
  // TAB 1: IA Y AGENTES
  // -------------------------------------------------------------
  const [agentStep, setAgentStep] = useState(0)
  const [approvalStatus, setApprovalStatus] = useState('pending') // 'pending' | 'approved' | 'rejected'

  // Step-by-step sequencing
  useEffect(() => {
    if (reducedMotion) {
      setAgentStep(AGENT_STEPS.length)
      return
    }

    if (!isVisible || activeTab !== 'agents' || approvalStatus !== 'pending') return

    if (agentStep < AGENT_STEPS.length) {
      const timer = setTimeout(() => {
        setAgentStep((prev) => prev + 1)
      }, 900)
      return () => clearTimeout(timer)
    }
  }, [isVisible, activeTab, agentStep, approvalStatus, reducedMotion])

  const handleApproval = useCallback((decision) => {
    setApprovalStatus(decision)
  }, [])

  const handleRestartSimulation = useCallback(() => {
    setApprovalStatus('pending')
    setAgentStep(0)
  }, [])

  const isStep0Completed = reducedMotion || agentStep > 0
  const isStep0Active = !reducedMotion && agentStep === 0

  // -------------------------------------------------------------
  // TAB 2: MONITOREO Y TELEMETRÍA
  // -------------------------------------------------------------
  const [purpleSeries, setPurpleSeries] = useState(INITIAL_PURPLE_SERIES)
  const [champagneSeries, setChampagneSeries] = useState(INITIAL_CHAMPAGNE_SERIES)
  const [kpiMetrics, setKpiMetrics] = useState({
    throughput: 14820,
    latency: 24.6,
    uptime: '99.98%',
    alerts: 0,
    errorRate: '0.01%',
  })
  const [services, setServices] = useState(INITIAL_SERVICES)

  useEffect(() => {
    if (reducedMotion || !isVisible || activeTab !== 'telemetry') return

    const interval = setInterval(() => {
      setPurpleSeries((prev) => {
        const nextVal = Math.min(98, Math.max(50, prev[prev.length - 1] + (Math.floor(Math.random() * 15) - 7)))
        return [...prev.slice(1), nextVal]
      })

      setChampagneSeries((prev) => {
        const nextVal = Math.min(60, Math.max(22, prev[prev.length - 1] + (Math.floor(Math.random() * 9) - 4)))
        return [...prev.slice(1), nextVal]
      })

      setKpiMetrics((prev) => {
        const jitterThroughput = 14800 + Math.floor(Math.random() * 180) - 90
        const jitterLatency = (24.4 + (Math.random() * 1.2 - 0.6)).toFixed(1)
        return {
          ...prev,
          throughput: jitterThroughput,
          latency: Number(jitterLatency),
        }
      })

      setServices((prev) =>
        prev.map((s) => ({
          ...s,
          cpu: Math.min(95, Math.max(18, s.cpu + (Math.floor(Math.random() * 7) - 3))),
        }))
      )
    }, 1500)

    return () => clearInterval(interval)
  }, [reducedMotion, isVisible, activeTab])

  const purpleChart = useMemo(() => generateBezierPath(purpleSeries, 500, 140, 40, 105), [purpleSeries])
  const champagneChart = useMemo(() => generateBezierPath(champagneSeries, 500, 140, 15, 65), [champagneSeries])

  // -------------------------------------------------------------
  // TAB 3: FLUJOS Y COMANDO (CMD+K)
  // -------------------------------------------------------------
  const [searchQuery, setSearchQuery] = useState('')
  const [executedNotice, setExecutedNotice] = useState(null)
  const noticeTimerRef = useRef(null)

  const filteredCommands = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return t.workflows.commands
    return t.workflows.commands.filter(
      (cmd) =>
        cmd.name.toLowerCase().includes(q) ||
        cmd.desc.toLowerCase().includes(q) ||
        cmd.badge.toLowerCase().includes(q)
    )
  }, [searchQuery, t.workflows.commands])

  const handleCommandClick = useCallback(
    (cmd) => {
      setExecutedNotice(cmd.name)
      if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current)
      noticeTimerRef.current = setTimeout(() => {
        setExecutedNotice(null)
      }, 3200)
    },
    []
  )

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current)
    }
  }, [])

  // Keyboard navigation for accessible tabs (Left/Right/Home/End)
  const handleTabKeyDown = (e, index) => {
    const total = TABS.length
    let nextIndex = index

    if (e.key === 'ArrowRight') {
      e.preventDefault()
      nextIndex = (index + 1) % total
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      nextIndex = (index - 1 + total) % total
    } else if (e.key === 'Home') {
      e.preventDefault()
      nextIndex = 0
    } else if (e.key === 'End') {
      e.preventDefault()
      nextIndex = total - 1
    } else {
      return
    }

    setActiveTab(TABS[nextIndex].id)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <div className={cn('relative w-full max-w-5xl mx-auto', className)}>
      {/* App Shell Window */}
      <div
        ref={containerRef}
        className="relative rounded-[28px] glass hairline border bg-obsidian/90 shadow-2xl shadow-synx-purple/15 overflow-hidden transition-shadow duration-500"
      >
        {/* Subtle top edge glow */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-synx-glow/50 to-transparent pointer-events-none" />

        {/* Technical Window Bar */}
        <div className="flex flex-wrap items-center justify-between gap-y-2 gap-x-3 px-4 sm:px-6 py-3.5 border-b hairline bg-surface/50 select-none">
          <div className="flex items-center gap-2.5 min-w-0">
            <SynxIsotype size={18} />
            <span className="font-mono text-[11px] tracking-[0.18em] text-silver font-semibold truncate">
              SYNX CONTROL PLANE
            </span>
            <span className="font-mono text-[11px] text-silver-muted shrink-0">
              v2.4
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 ml-auto">
            <span className="inline-flex items-center px-2 py-0.5 rounded-md border hairline bg-obsidian/50 font-mono text-[10px] tabular-nums text-silver-muted">
              CLUSTER: QRO-01 · 14ms
            </span>

            {/* LIVE indicator */}
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-champagne/10 border border-champagne/25">
              <span className="relative flex h-2 w-2">
                {!reducedMotion && isVisible && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-champagne opacity-75" />
                )}
                <span className="relative inline-flex rounded-full h-2 w-2 bg-champagne" />
              </span>
              <span className="font-mono text-[10px] font-semibold text-champagne tracking-wider">
                {t.live}
              </span>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="border-b hairline bg-surface/30 px-3 sm:px-6 pt-2 pb-2">
          <div
            role="tablist"
            aria-label="App UI showcase navigation"
            className="flex items-center gap-1 sm:gap-2 overflow-x-auto scrollbar-none py-1"
          >
            {TABS.map((tab, idx) => {
              const Icon = tab.icon
              const isSelected = activeTab === tab.id
              const label = t.tabs[tab.id]

              return (
                <button
                  key={tab.id}
                  ref={(el) => (tabRefs.current[idx] = el)}
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={cn(
                    'relative flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors shrink-0 outline-none',
                    'focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian',
                    isSelected ? 'text-white' : 'text-silver-muted hover:text-silver'
                  )}
                >
                  {/* Framer motion animated indicator */}
                  {isSelected && (
                    <motion.span
                      layoutId="activeTabBadge"
                      className="absolute inset-0 rounded-xl bg-surface-2 border border-white/10 shadow-sm"
                      transition={{ type: 'spring', duration: 0.35, bounce: 0 }}
                    />
                  )}
                  <Icon
                    size={16}
                    className={cn(
                      'relative z-10 shrink-0 transition-colors',
                      isSelected ? 'text-synx-glow' : 'text-silver-muted'
                    )}
                  />
                  <span className="relative z-10 whitespace-nowrap">{label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Tab Content Panels */}
        <div className="relative p-4 sm:p-6 md:p-8 pb-6 sm:pb-8 min-h-[520px] flex flex-col justify-start">
          <AnimatePresence mode="wait" initial={false}>
            {/* ========================================================= */}
            {/* TAB 1: IA Y AGENTES */}
            {/* ========================================================= */}
            {activeTab === 'agents' && (
              <motion.div
                key="agents"
                id="panel-agents"
                role="tabpanel"
                aria-labelledby="tab-agents"
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="w-full flex-1 flex flex-col space-y-5"
              >
                {/* Header Context */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b hairline gap-2">
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-white tracking-tight">
                      {t.agents.taskHeader}
                    </h3>
                    <p className="text-xs text-silver-muted mt-0.5 font-mono">
                      {t.agents.taskContext}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 self-start sm:self-auto px-2.5 py-1 rounded-lg bg-surface-2 border hairline text-[11px] font-mono text-champagne">
                    <Terminal size={12} className="text-champagne shrink-0" />
                    <span>Agent: synx-core-worker</span>
                  </div>
                </div>

                {/* 2-Column Layout: Left Compact Git/CI Execution Tree (60%) + Right Tolerance Authorization Card (40%) */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 lg:gap-6 items-start flex-1">
                  {/* Left Column: Execution Pipeline Tree */}
                  <div className="lg:col-span-3">
                    <div className="relative ml-2 pl-4 sm:pl-5 space-y-2.5">
                      {/* Pipeline execution connector line */}
                      <div
                        aria-hidden="true"
                        className="absolute left-0 top-0 bottom-0 w-px overflow-hidden pointer-events-none"
                        style={{ backgroundColor: 'rgba(226, 232, 240, 0.10)' }}
                      >
                        {/* Completed steps fixed gradient portion */}
                        <motion.div
                          className="absolute top-0 left-0 w-full origin-top opacity-60 pointer-events-none"
                          style={{
                            height: '100%',
                            background: 'linear-gradient(to bottom, #A855F7, #E6D5B8)',
                          }}
                          initial={false}
                          animate={{
                            scaleY: reducedMotion
                              ? 1
                              : Math.min(1, Math.max(0, agentStep / AGENT_STEPS.length)),
                          }}
                          transition={
                            reducedMotion
                              ? { duration: 0 }
                              : { duration: 0.45, ease: 'easeOut' }
                          }
                        />

                        {/* Traveling light pulse */}
                        {!reducedMotion && isVisible && (
                          <motion.div
                            className="absolute left-0 top-0 w-full h-[40%] pointer-events-none"
                            style={{
                              background:
                                'linear-gradient(to bottom, transparent, #A855F7 40%, #E6D5B8 70%, transparent)',
                            }}
                            animate={{ y: ['-100%', '250%'] }}
                            transition={{
                              duration: 2.4,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                          />
                        )}
                      </div>

                      {/* Step 0: Autonomous Reasoning */}
                      {(reducedMotion || agentStep >= 0) && (
                        <motion.div
                          initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.22, ease: 'easeOut' }}
                          className="relative p-3 rounded-xl bg-surface/70 border hairline"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute -left-[21px] sm:-left-[25px] top-4 h-2.5 w-2.5 flex items-center justify-center pointer-events-none"
                          >
                            <motion.span
                              className="h-2.5 w-2.5 rounded-full ring-4 ring-obsidian"
                              style={{
                                backgroundColor: isStep0Completed ? '#E6D5B8' : '#A855F7',
                              }}
                              animate={
                                isStep0Active && isVisible
                                  ? { scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }
                                  : { scale: 1, opacity: 1 }
                              }
                              transition={
                                isStep0Active && isVisible
                                  ? { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }
                                  : { duration: 0.2 }
                              }
                            />
                          </span>
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <Waypoints size={15} className="text-synx-glow shrink-0" />
                              <span className="text-xs font-semibold text-white truncate">
                                {language === 'en' ? AGENT_STEPS[0].titleEn : AGENT_STEPS[0].titleEs}
                              </span>
                            </div>

                            {!reducedMotion && agentStep === 0 ? (
                              <span className="inline-flex items-center gap-1.5 px-1.5 py-0.5 rounded border hairline bg-transparent font-mono text-[10px] text-silver-muted shrink-0">
                                <span className="h-1.5 w-1.5 rounded-full bg-champagne animate-pulse" />
                                <span>{t.agents.stepThinking}</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded border hairline bg-transparent font-mono text-[10px] text-silver-muted shrink-0">
                                <Check size={12} className="text-champagne shrink-0" />
                                <span>200 OK</span>
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-silver-muted mt-1 leading-snug truncate">
                            {language === 'en' ? AGENT_STEPS[0].descEn : AGENT_STEPS[0].descEs}
                          </p>
                        </motion.div>
                      )}

                      {/* Steps 1 to 4: Tool Calls */}
                      {AGENT_STEPS.slice(1).map((step, idx) => {
                        const stepIndex = idx + 1
                        const isVisibleStep = reducedMotion || agentStep >= stepIndex

                        if (!isVisibleStep) return null

                        const isStepCompleted = reducedMotion || agentStep > stepIndex
                        const isStepActive = !reducedMotion && agentStep === stepIndex

                        return (
                          <motion.div
                            key={step.tool}
                            initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.22, ease: 'easeOut' }}
                            className="relative px-3 py-2.5 rounded-xl bg-surface-2/60 border hairline"
                          >
                            <span
                              aria-hidden="true"
                              className="absolute -left-[20px] sm:-left-[24px] top-1/2 -translate-y-1/2 h-2 w-2 flex items-center justify-center pointer-events-none"
                            >
                              <motion.span
                                className="h-2 w-2 rounded-full ring-4 ring-obsidian"
                                style={{
                                  backgroundColor: isStepCompleted ? '#E6D5B8' : '#A855F7',
                                }}
                                animate={
                                  isStepActive && isVisible
                                    ? { scale: [1, 1.35, 1], opacity: [0.7, 1, 0.7] }
                                    : { scale: 1, opacity: 1 }
                                }
                                transition={
                                  isStepActive && isVisible
                                    ? { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }
                                    : { duration: 0.2 }
                                }
                              />
                            </span>

                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2 min-w-0">
                                <span className="px-1.5 py-0.5 rounded font-mono text-xs font-semibold bg-obsidian text-synx-glow border hairline shrink-0">
                                  {step.tool}
                                </span>
                                <span className="font-mono text-[11px] text-silver-muted truncate">
                                  {step.query}
                                </span>
                              </div>

                              <div className="flex items-center gap-2 shrink-0">
                                <span className="font-mono text-[11px] tabular-nums text-silver-muted">
                                  {step.latency}
                                </span>
                                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded border hairline bg-transparent font-mono text-[10px] text-silver-muted">
                                  <Check size={12} className="text-champagne shrink-0" />
                                  <span>200 OK</span>
                                </span>
                              </div>
                            </div>

                            <p className="text-xs text-silver truncate mt-1">
                              {language === 'en' ? step.outputEn : step.outputEs}
                            </p>
                          </motion.div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Right Column: Highlighted Tolerance Authorization Card */}
                  <div className="lg:col-span-2">
                    <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-surface-2 to-surface border border-synx-purple/30 shadow-lg relative overflow-hidden space-y-3.5">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-synx-glow/10 rounded-full blur-2xl pointer-events-none" />

                      <div className="flex items-start justify-between gap-2 relative z-10">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <ShieldAlert size={17} className="text-champagne shrink-0" />
                            <h4 className="text-sm font-semibold text-white tracking-tight">
                              {t.agents.approval.title}
                            </h4>
                          </div>
                          <span className="font-mono text-[11px] text-silver-muted block mt-1">
                            PO #2026-894 • NOM-059
                          </span>
                        </div>

                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10px] font-mono tracking-wider font-semibold uppercase bg-transparent text-champagne border hairline shrink-0">
                          {approvalStatus === 'pending' && (
                            <span className="h-1.5 w-1.5 rounded-full bg-champagne animate-pulse shrink-0" />
                          )}
                          <span>{t.agents.approval.badge}</span>
                        </span>
                      </div>

                      {/* Threshold Deviation Visual Indicator */}
                      <div className="p-3 rounded-xl bg-obsidian/70 border hairline space-y-2 relative z-10">
                        <div className="flex items-center justify-between font-mono text-[10px] tabular-nums text-silver-muted">
                          <span>-0.50%</span>
                          <span>0.00%</span>
                          <span>+0.50%</span>
                        </div>

                        <div className="relative h-2 w-full rounded-full bg-surface-2 border hairline">
                          <span
                            aria-hidden="true"
                            className="absolute left-1/2 top-0 bottom-0 w-px bg-white/25"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute left-1/2 top-0 bottom-0 w-[40%] rounded-r-full bg-gradient-to-r from-synx-purple/60 to-champagne"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute left-[90%] top-1/2 -translate-x-1/2 -translate-y-1/2 h-3.5 w-1.5 rounded-sm bg-champagne border border-obsidian shadow-[0_0_8px_rgba(230,213,184,0.8)]"
                          />
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-0.5">
                          <span className="font-mono text-[11px] tabular-nums text-champagne font-medium">
                            {t.agents.approval.thresholdText}
                          </span>
                          <span className="font-mono text-[10px] tabular-nums text-silver-muted shrink-0">
                            ±0.50%
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-silver leading-relaxed relative z-10">
                        {t.agents.approval.description}
                      </p>

                      {/* Interactive Approval Actions */}
                      <div className="pt-3 border-t hairline relative z-10" aria-live="polite">
                        <AnimatePresence mode="wait" initial={false}>
                          {approvalStatus === 'pending' ? (
                            <motion.div
                              key="pending"
                              initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
                              transition={{ duration: 0.2, ease: 'easeOut' }}
                              className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center lg:items-stretch xl:items-center gap-2.5"
                            >
                              <button
                                type="button"
                                onClick={() => handleApproval('approved')}
                                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-obsidian bg-[linear-gradient(135deg,#E2E8F0_0%,#E6D5B8_100%)] border border-white/40 shadow-[0_8px_24px_-8px_rgba(230,213,184,0.45),0_0_0_1px_rgba(168,85,247,0.15)] transition-transform active:scale-[0.96] focus-visible:ring-2 focus-visible:ring-champagne cursor-pointer"
                              >
                                <Check size={14} strokeWidth={2.2} className="shrink-0" />
                                <span>{t.agents.approval.approveBtn}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleApproval('rejected')}
                                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-silver hover:text-white glass hairline border hover:bg-white/10 transition-transform active:scale-[0.96] focus-visible:ring-2 focus-visible:ring-champagne cursor-pointer"
                              >
                                <X size={14} className="shrink-0" />
                                <span>{t.agents.approval.rejectBtn}</span>
                              </button>
                            </motion.div>
                          ) : (
                            <motion.div
                              key={approvalStatus}
                              initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
                              transition={{ duration: 0.2, ease: 'easeOut' }}
                              className="p-3 rounded-xl bg-obsidian/80 border hairline space-y-2.5"
                            >
                              <p
                                className={cn(
                                  'text-xs font-mono leading-relaxed',
                                  approvalStatus === 'approved' ? 'text-champagne' : 'text-silver'
                                )}
                              >
                                {approvalStatus === 'approved'
                                  ? t.agents.approval.approvedMsg
                                  : t.agents.approval.rejectedMsg}
                              </p>
                              <button
                                type="button"
                                onClick={handleRestartSimulation}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass hairline border text-[11px] font-mono text-silver hover:text-champagne transition-transform active:scale-[0.96] focus-visible:ring-2 focus-visible:ring-champagne cursor-pointer"
                              >
                                <RefreshCw size={12} className="shrink-0" />
                                <span>{t.agents.approval.restartBtn}</span>
                              </button>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ========================================================= */}
            {/* TAB 2: MONITOREO Y TELEMETRÍA */}
            {/* ========================================================= */}
            {activeTab === 'telemetry' && (
              <motion.div
                key="telemetry"
                id="panel-telemetry"
                role="tabpanel"
                aria-labelledby="tab-telemetry"
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="w-full flex-1 flex flex-col space-y-5"
              >
                {/* 4 KPIs Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="p-3.5 rounded-2xl bg-surface-2/60 border hairline">
                    <span className="text-xs text-silver-muted font-medium block">
                      {t.telemetry.kpis.throughput}
                    </span>
                    <div className="mt-1 flex items-baseline gap-1.5">
                      <span className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-white">
                        {kpiMetrics.throughput.toLocaleString()}
                      </span>
                      <span className="text-[11px] font-mono text-synx-glow">req/s</span>
                    </div>
                    <span className="text-[10px] text-silver-muted font-mono mt-0.5 block truncate">
                      {t.telemetry.kpis.throughputSub}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-surface-2/60 border hairline">
                    <span className="text-xs text-silver-muted font-medium block">
                      {t.telemetry.kpis.latency}
                    </span>
                    <div className="mt-1 flex items-baseline gap-1.5">
                      <span className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-champagne">
                        {kpiMetrics.latency}
                      </span>
                      <span className="text-[11px] font-mono text-champagne">ms</span>
                    </div>
                    <span className="text-[10px] text-silver-muted font-mono mt-0.5 block truncate">
                      {t.telemetry.kpis.latencySub}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-surface-2/60 border hairline">
                    <span className="text-xs text-silver-muted font-medium block">
                      {t.telemetry.kpis.uptime}
                    </span>
                    <div className="mt-1 flex items-baseline gap-1.5">
                      <span className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-silver">
                        {kpiMetrics.uptime}
                      </span>
                    </div>
                    <span className="text-[10px] text-silver-muted font-mono mt-0.5 block truncate">
                      {t.telemetry.kpis.uptimeSub}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-surface-2/60 border hairline">
                    <span className="text-xs text-silver-muted font-medium block">
                      {t.telemetry.kpis.alerts}
                    </span>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-white">
                        {kpiMetrics.alerts}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-silver-muted">
                        <Check size={12} className="text-champagne" /> 0 crit
                      </span>
                    </div>
                    <span className="text-[10px] text-silver-muted font-mono mt-0.5 block truncate">
                      {t.telemetry.kpis.alertsSub}
                    </span>
                  </div>
                </div>

                {/* Smoothed SVG Area Chart */}
                <div className="p-4 sm:p-5 rounded-2xl bg-surface/70 border hairline flex flex-col gap-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-semibold text-white tracking-tight">
                        {t.telemetry.chartTitle}
                      </h4>
                      <p className="text-[11px] text-silver-muted font-mono">
                        {t.telemetry.chartSubtitle}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs font-mono">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#A855F7]" />
                        <span className="text-silver-muted">{t.telemetry.legendPurple}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#E6D5B8]" />
                        <span className="text-silver-muted">{t.telemetry.legendChampagne}</span>
                      </div>
                    </div>
                  </div>

                  {/* SVG Chart */}
                  <div className="relative w-full h-36 sm:h-44">
                    <svg
                      viewBox="0 0 500 140"
                      preserveAspectRatio="none"
                      className="w-full h-full overflow-visible"
                    >
                      <defs>
                        <linearGradient id="purpleAreaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#A855F7" stopOpacity="0.25" />
                          <stop offset="100%" stopColor="#A855F7" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>

                      {/* Subtle horizontal grid lines */}
                      <line x1="0" y1="35" x2="500" y2="35" stroke="rgba(226,232,240,0.06)" strokeDasharray="3 3" />
                      <line x1="0" y1="70" x2="500" y2="70" stroke="rgba(226,232,240,0.06)" strokeDasharray="3 3" />
                      <line x1="0" y1="105" x2="500" y2="105" stroke="rgba(226,232,240,0.06)" strokeDasharray="3 3" />

                      {/* Series 1 Area */}
                      <path d={purpleChart.area} fill="url(#purpleAreaGrad)" />

                      {/* Series 1 Smooth Line */}
                      <path
                        d={purpleChart.path}
                        fill="none"
                        stroke="#A855F7"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />

                      {/* Series 2 Smooth Line */}
                      <path
                        d={champagneChart.path}
                        fill="none"
                        stroke="#E6D5B8"
                        strokeWidth="1.8"
                        strokeDasharray="4 3"
                        strokeLinecap="round"
                      />

                      {/* Current Point Indicator */}
                      <circle
                        cx={purpleChart.lastPoint.x}
                        cy={purpleChart.lastPoint.y}
                        r="4"
                        fill="#A855F7"
                        className="shadow"
                      />
                      <circle
                        cx={purpleChart.lastPoint.x}
                        cy={purpleChart.lastPoint.y}
                        r="8"
                        fill="#A855F7"
                        fillOpacity="0.25"
                      />
                    </svg>
                  </div>
                </div>

                {/* Microservices List */}
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-silver-muted uppercase tracking-wider block font-mono">
                    {t.telemetry.servicesTitle}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {services.map((srv) => (
                      <div
                        key={srv.name}
                        className="p-3 rounded-xl bg-surface-2/50 border hairline flex flex-col gap-2"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-mono text-silver font-medium truncate">
                            {srv.name}
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10px] font-mono uppercase tracking-wider bg-transparent text-silver-muted border hairline shrink-0">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/50" />
                            {srv.status === 'healthy' ? t.telemetry.healthy : t.telemetry.degraded}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                            <div
                              className={cn(
                                'h-full w-full rounded-full origin-left transition-transform duration-700 ease-out',
                                srv.cpu > 80
                                  ? 'bg-amber-400'
                                  : srv.cpu > 65
                                  ? 'bg-champagne'
                                  : 'bg-synx-glow'
                              )}
                              style={{ transform: `scaleX(${srv.cpu / 100})` }}
                            />
                          </div>
                          <span className="font-mono text-xs tabular-nums text-silver-muted w-9 text-right shrink-0">
                            {srv.cpu}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* ========================================================= */}
            {/* TAB 3: FLUJOS Y COMANDO (CMD+K) */}
            {/* ========================================================= */}
            {activeTab === 'workflows' && (
              <motion.div
                key="workflows"
                id="panel-workflows"
                role="tabpanel"
                aria-labelledby="tab-workflows"
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="w-full flex-1 flex flex-col space-y-4"
              >
                {/* Search Bar */}
                <div className="relative w-full">
                  <Search
                    size={16}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-silver-muted"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.workflows.searchPlaceholder}
                    aria-label={t.workflows.searchPlaceholder}
                    className="w-full pl-10 pr-14 py-2.5 rounded-xl bg-surface-2/80 border hairline text-xs sm:text-sm text-white placeholder:text-silver-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                  />
                  {searchQuery ? (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label={t.workflows.clearSearch}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-silver-muted hover:text-white p-1"
                    >
                      <X size={14} />
                    </button>
                  ) : (
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded bg-white/5 border hairline text-[10px] font-mono text-silver-muted pointer-events-none">
                      ⌘K
                    </span>
                  )}
                </div>

                {/* Execution feedback toast */}
                {executedNotice && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-2.5 rounded-xl bg-surface-2/90 border hairline text-xs font-mono text-silver flex items-center justify-between gap-2"
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      <Check size={12} className="text-champagne shrink-0" />
                      <span>
                        {t.workflows.executedNotice} <strong className="text-white">{executedNotice}</strong>
                      </span>
                    </span>
                    <span className="px-1.5 py-0.5 rounded border hairline bg-transparent text-[10px] text-silver-muted shrink-0">
                      200 OK · 34ms
                    </span>
                  </motion.div>
                )}

                {/* Main 2-column layout: Commands List + Integration Diagram */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                  {/* Left Column: Command List */}
                  <div className="lg:col-span-7 space-y-2">
                    {filteredCommands.length > 0 ? (
                      filteredCommands.map((cmd) => {
                        const Icon = cmd.icon
                        return (
                          <button
                            key={cmd.id}
                            type="button"
                            onClick={() => handleCommandClick(cmd)}
                            className="w-full text-left p-3 rounded-xl bg-surface-2/40 hover:bg-surface-2/80 border hairline hover:border-white/20 transition-[transform,background-color,border-color] active:scale-[0.96] group flex items-center justify-between gap-3 focus-visible:ring-2 focus-visible:ring-champagne"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="p-2 rounded-lg bg-obsidian border hairline text-synx-glow group-hover:text-champagne transition-colors shrink-0">
                                <Icon size={16} />
                              </div>
                              <div className="min-w-0">
                                <div className="text-xs sm:text-sm font-semibold text-white group-hover:text-synx-glow transition-colors truncate">
                                  {cmd.name}
                                </div>
                                <div className="text-[11px] text-silver-muted truncate mt-0.5">
                                  {cmd.desc}
                                </div>
                              </div>
                            </div>

                            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-white/5 border hairline text-silver-muted shrink-0 group-hover:border-champagne/30 group-hover:text-champagne transition-colors">
                              {cmd.badge}
                            </span>
                          </button>
                        )
                      })
                    ) : (
                      <div className="p-6 rounded-2xl bg-surface/50 border hairline text-center space-y-2">
                        <p className="text-xs text-silver-muted">
                          {t.workflows.noResults} &ldquo;{searchQuery}&rdquo;
                        </p>
                        <button
                          type="button"
                          onClick={() => setSearchQuery('')}
                          className="text-xs text-synx-glow hover:underline font-mono"
                        >
                          {t.workflows.clearSearch}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Mini Integration Diagram */}
                  <div className="hidden md:flex lg:col-span-5 p-4 rounded-2xl bg-surface-2/30 border hairline flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-white tracking-tight">
                        {t.workflows.diagram.title}
                      </span>
                      <span className="flex items-center gap-1 font-mono text-[10px] text-synx-glow">
                        <span className="h-1.5 w-1.5 rounded-full bg-synx-glow animate-pulse" />
                        SYNC
                      </span>
                    </div>

                    {/* SVG Topology Canvas */}
                    <div className="relative w-full flex items-center justify-center rounded-xl bg-obsidian/70 border hairline overflow-hidden p-2">
                      <svg
                        viewBox="0 0 340 220"
                        className="w-full h-auto max-h-[420px] select-none"
                      >
                        <defs>
                          <filter id="purpleGlow" x="-30%" y="-30%" width="160%" height="160%">
                            <feGaussianBlur stdDeviation="3" result="blur" />
                            <feMerge>
                              <feMergeNode in="blur" />
                              <feMergeNode in="SourceGraphic" />
                            </feMerge>
                          </filter>
                        </defs>

                        {/* Connecting Paths between Perimeter Nodes and Center SYNX */}
                        <path
                          id="path-pg"
                          d="M 80,52 L 135,105"
                          stroke="rgba(226, 232, 240, 0.16)"
                          strokeWidth="1.5"
                          strokeDasharray="3 3"
                        />
                        <path
                          id="path-erp"
                          d="M 260,52 L 205,105"
                          stroke="rgba(226, 232, 240, 0.16)"
                          strokeWidth="1.5"
                          strokeDasharray="3 3"
                        />
                        <path
                          id="path-docker"
                          d="M 80,168 L 135,122"
                          stroke="rgba(226, 232, 240, 0.16)"
                          strokeWidth="1.5"
                          strokeDasharray="3 3"
                        />
                        <path
                          id="path-llm"
                          d="M 260,168 L 205,122"
                          stroke="rgba(226, 232, 240, 0.16)"
                          strokeWidth="1.5"
                          strokeDasharray="3 3"
                        />
                        <path
                          id="path-webhooks"
                          d="M 170,34 L 170,90"
                          stroke="rgba(226, 232, 240, 0.16)"
                          strokeWidth="1.5"
                          strokeDasharray="3 3"
                        />

                        {/* Animated traveling light dots along paths */}
                        {!reducedMotion && isVisible && (
                          <>
                            <circle r="3" fill="#A855F7" filter="url(#purpleGlow)">
                              <animateMotion dur="2.4s" repeatCount="indefinite" path="M 80,52 L 135,105" />
                            </circle>
                            <circle r="3" fill="#E6D5B8" filter="url(#purpleGlow)">
                              <animateMotion dur="2.8s" repeatCount="indefinite" path="M 260,52 L 205,105" />
                            </circle>
                            <circle r="3" fill="#A855F7" filter="url(#purpleGlow)">
                              <animateMotion dur="3.1s" repeatCount="indefinite" path="M 80,168 L 135,122" />
                            </circle>
                            <circle r="3" fill="#E6D5B8" filter="url(#purpleGlow)">
                              <animateMotion dur="2.2s" repeatCount="indefinite" path="M 260,168 L 205,122" />
                            </circle>
                            <circle r="3" fill="#A855F7" filter="url(#purpleGlow)">
                              <animateMotion dur="2.6s" repeatCount="indefinite" path="M 170,34 L 170,90" />
                            </circle>
                          </>
                        )}

                        {/* Perimeter Node 1: PostgreSQL */}
                        <g>
                          <rect x="15" y="34" width="86" height="34" rx="8" fill="#161329" stroke="rgba(226, 232, 240, 0.12)" />
                          <circle cx="27" cy="51" r="3" fill="#E6D5B8" />
                          <text x="59" y="47" textAnchor="middle" fill="#E2E8F0" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">PostgreSQL</text>
                          <text x="59" y="58" textAnchor="middle" fill="#94A3B8" fontSize="7.5" fontFamily="JetBrains Mono, monospace">pgBouncer</text>
                        </g>

                        {/* Perimeter Node 2: ERP */}
                        <g>
                          <rect x="239" y="34" width="86" height="34" rx="8" fill="#161329" stroke="rgba(226, 232, 240, 0.12)" />
                          <circle cx="251" cy="51" r="3" fill="#E6D5B8" />
                          <text x="283" y="47" textAnchor="middle" fill="#E2E8F0" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">ERP</text>
                          <text x="283" y="58" textAnchor="middle" fill="#94A3B8" fontSize="7.5" fontFamily="JetBrains Mono, monospace">Core</text>
                        </g>

                        {/* Perimeter Node 3: Docker */}
                        <g>
                          <rect x="15" y="152" width="86" height="34" rx="8" fill="#161329" stroke="rgba(226, 232, 240, 0.12)" />
                          <circle cx="27" cy="169" r="3" fill="#E6D5B8" />
                          <text x="59" y="165" textAnchor="middle" fill="#E2E8F0" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">Docker</text>
                          <text x="59" y="176" textAnchor="middle" fill="#94A3B8" fontSize="7.5" fontFamily="JetBrains Mono, monospace">Cluster k8s</text>
                        </g>

                        {/* Perimeter Node 4: LLM Engine */}
                        <g>
                          <rect x="239" y="152" width="86" height="34" rx="8" fill="#161329" stroke="rgba(226, 232, 240, 0.12)" />
                          <circle cx="251" cy="169" r="3" fill="#A855F7" />
                          <text x="283" y="165" textAnchor="middle" fill="#E2E8F0" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">LLM Engine</text>
                          <text x="283" y="176" textAnchor="middle" fill="#94A3B8" fontSize="7.5" fontFamily="JetBrains Mono, monospace">Claude/GPT</text>
                        </g>

                        {/* Perimeter Node 5: Webhooks Top */}
                        <g>
                          <rect x="122" y="10" width="96" height="26" rx="6" fill="#161329" stroke="rgba(226, 232, 240, 0.12)" />
                          <circle cx="134" cy="23" r="2.5" fill="#E6D5B8" />
                          <text x="174" y="26" textAnchor="middle" fill="#E2E8F0" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">Webhooks / Bus</text>
                        </g>

                        {/* Central SYNX Core Node */}
                        <g>
                          <rect
                            x="125"
                            y="90"
                            width="90"
                            height="44"
                            rx="12"
                            fill="#0F0D1C"
                            stroke="#7C3AED"
                            strokeWidth="1.5"
                          />
                          <text
                            x="170"
                            y="111"
                            textAnchor="middle"
                            fill="#FFFFFF"
                            fontSize="12.5"
                            fontWeight="700"
                            fontFamily="Space Grotesk, sans-serif"
                            letterSpacing="0.08em"
                          >
                            {t.workflows.diagram.centralNode}
                          </text>
                          <text
                            x="170"
                            y="124"
                            textAnchor="middle"
                            fill="#E6D5B8"
                            fontSize="7.5"
                            fontWeight="600"
                            fontFamily="JetBrains Mono, monospace"
                            letterSpacing="0.16em"
                          >
                            {t.workflows.diagram.centralSub}
                          </text>
                        </g>
                      </svg>
                    </div>

                    <p className="text-[11px] text-silver-muted font-mono text-center">
                      {t.workflows.diagram.subtitle}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
