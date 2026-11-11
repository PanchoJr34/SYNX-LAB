import { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Bot,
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
  Sparkles,
  ShieldAlert,
} from 'lucide-react'
import { useAppSettings } from '../../context/AppSettings'
import { cn } from '../../lib/cn'

const TABS = [
  { id: 'agents', icon: Bot },
  { id: 'telemetry', icon: Activity },
  { id: 'workflows', icon: Terminal },
]

const AGENT_STEPS = [
  {
    type: 'reasoning',
    titleEs: 'Razonamiento Autónomo',
    titleEn: 'Autonomous Reasoning',
    descEs: 'Analizando orden PO-2026-894 y cotejando factura fiscal vs. inventario en almacén...',
    descEn: 'Analyzing purchase order PO-2026-894 and cross-referencing tax invoice vs. warehouse inventory...',
  },
  {
    type: 'tool',
    tool: 'erp.query_orders',
    query: 'GET /sap/s4/orders/PO-2026-894',
    latency: '142ms',
    status: 'ok',
    outputEs: 'Orden de compra recuperada del ERP: Lote químico Q-89 (5,000 L). Esperando confirmación de entrega física.',
    outputEn: 'ERP purchase order retrieved: Chemical batch Q-89 (5,000 L). Awaiting physical intake confirmation.',
  },
  {
    type: 'tool',
    tool: 'sql.select',
    query: "SELECT lot_id, gross_liters, status FROM intake WHERE po = 'PO-2026-894'",
    latency: '24ms',
    status: 'ok',
    outputEs: 'Lectura de báscula en planta: 5,020 L recibidos (+0.40% vs. orden de compra).',
    outputEn: 'Plant weighbridge readout: 5,020 L received (+0.40% vs. purchase order).',
  },
  {
    type: 'tool',
    tool: 'vision.inspect',
    query: "ocr_stamp(cert='NOM-059-COA.pdf', seal='Química Central')",
    latency: '310ms',
    status: 'ok',
    outputEs: 'Sello digital y firma criptográfica validados. Certificado de pureza 99.8% verificado.',
    outputEn: 'Cryptographic seal and signature validated. Certificate of analysis 99.8% confirmed.',
  },
  {
    type: 'tool',
    tool: 'slack.notify',
    query: "dispatch_alert(channel='#ops-conciliacion', flag='TOLERANCE_CHECK')",
    latency: '76ms',
    status: 'ok',
    outputEs: 'Notificación enviada a mesa de control: Solicitando aprobación de tolerancia (+0.4%).',
    outputEn: 'Dispatched notification to control desk: Requesting tolerance sign-off (+0.4%).',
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
    windowTitle: 'synx://control-plane',
    live: 'EN VIVO',
    footnote: 'Simulación ilustrativa de los tableros que construimos.',
    tabs: {
      agents: 'IA y Agentes',
      telemetry: 'Monitoreo y Telemetría',
      workflows: 'Flujos y Comando',
    },
    agents: {
      taskHeader: 'Pipeline de Conciliación Autónoma',
      taskContext: 'ERP corporativo • Recepción de Planta • Tolerancia NOM-059',
      stepThinking: 'Pensando...',
      approval: {
        title: 'Aprobación requerida',
        badge: 'Humano en el ciclo',
        description: 'Discrepancia menor detectada (+0.4% en volumen de lote químico Q-89 vs. orden de compra). ¿Autorizar conciliación y dispersión en tesorería?',
        approveBtn: 'Aprobar orden',
        rejectBtn: 'Rechazar orden',
        approvedMsg: '✓ Orden PO-2026-894 autorizada. Asiento contable aplicado y enviado a tesorería. Reiniciando ciclo...',
        rejectedMsg: '✕ Orden PO-2026-894 rechazada. Lote transferido a cuarentena para auditoría manual. Reiniciando ciclo...',
      },
    },
    telemetry: {
      kpis: {
        throughput: 'Throughput',
        throughputSub: 'req / segundo',
        latency: 'Latencia p95',
        latencySub: 'tiempo de respuesta',
        uptime: 'Uptime Global',
        uptimeSub: 'SLA contractual 99.9%',
        alerts: 'Alertas Activas',
        alertsSub: 'tasa de error 0.01%',
      },
      chartTitle: 'Tráfico de Red y Latencia Transaccional',
      chartSubtitle: 'Muestreo en tiempo real cada 1.5s',
      legendPurple: 'Throughput (k req/s)',
      legendChampagne: 'Latencia de Cola (ms)',
      servicesTitle: 'Estado de Microservicios Core',
      healthy: 'operativo',
      degraded: 'degradado',
      cpuLabel: 'CPU',
    },
    workflows: {
      searchPlaceholder: 'Buscar comando o flujo (ej. ERP, Docker, LLM, Postgres)...',
      noResults: 'No se encontraron comandos para',
      clearSearch: 'Limpiar filtro',
      executedNotice: '✓ Pipeline disparado con éxito:',
      categories: {
        infra: 'Infraestructura y Nube',
        integrations: 'Integraciones ERP y Datos',
        ai: 'Modelos de Lenguaje e Inferencia',
      },
      commands: [
        {
          id: 'connect-db',
          name: 'Conectar base de datos',
          desc: 'PostgreSQL primario con pool de conexiones pgBouncer y SSL',
          group: 'infra',
          badge: 'PostgreSQL',
          icon: Database,
        },
        {
          id: 'deploy-docker',
          name: 'Desplegar contenedor Docker',
          desc: 'Build inmutable y despliegue rolling a clúster de producción',
          group: 'infra',
          badge: 'Docker',
          icon: Box,
        },
        {
          id: 'sync-erp',
          name: 'Sincronizar ERP',
          desc: 'Extracción delta bidireccional con tu ERP',
          group: 'integrations',
          badge: 'ERP',
          icon: RefreshCw,
        },
        {
          id: 'schedule-workflow',
          name: 'Programar workflow',
          desc: 'Disparador cron distribuido con reintentos y cola Dead-Letter',
          group: 'integrations',
          badge: 'Cron',
          icon: Clock,
        },
        {
          id: 'invoke-llm',
          name: 'Invocar modelo LLM',
          desc: 'Inferencia streaming con validación JSON Schema y guardrails',
          group: 'ai',
          badge: 'LLM Agent',
          icon: Cpu,
        },
      ],
      diagram: {
        title: 'Topología de Integraciones en Vivo',
        subtitle: 'Canal de telemetría bidireccional activo',
        centralNode: 'SYNX',
        centralSub: 'CONTROL',
      },
    },
  },
  en: {
    windowTitle: 'synx://control-plane',
    live: 'LIVE',
    footnote: 'Illustrative simulation of the dashboards we build.',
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
        title: 'Approval required',
        badge: 'Human-in-the-loop',
        description: 'Minor discrepancy detected (+0.4% in chemical batch Q-89 volume vs. purchase order). Authorize reconciliation and vendor disbursement?',
        approveBtn: 'Approve order',
        rejectBtn: 'Reject order',
        approvedMsg: '✓ Order PO-2026-894 authorized. Ledger entry recorded and dispatched to treasury. Resetting cycle...',
        rejectedMsg: '✕ Order PO-2026-894 rejected. Batch moved to quarantine for manual review. Resetting cycle...',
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
  const resetTimerRef = useRef(null)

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
      }, 1300)
      return () => clearTimeout(timer)
    }
  }, [isVisible, activeTab, agentStep, approvalStatus, reducedMotion])

  const handleApproval = useCallback((decision) => {
    setApprovalStatus(decision)
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current)
    resetTimerRef.current = setTimeout(() => {
      setApprovalStatus('pending')
      setAgentStep(0)
    }, 3800)
  }, [])

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current)
    }
  }, [])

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

        {/* Top Window Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b hairline bg-surface/50 select-none">
          <div className="flex items-center gap-3">
            {/* macOS-style chrome dots */}
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-rose-500/80 border border-rose-400/40" />
              <span className="h-3 w-3 rounded-full bg-amber-500/80 border border-amber-400/40" />
              <span className="h-3 w-3 rounded-full bg-emerald-500/80 border border-emerald-400/40" />
            </div>

            {/* Window Title */}
            <span className="font-mono text-xs text-silver-muted tracking-wider hidden sm:inline-block">
              {t.windowTitle}
            </span>
          </div>

          {/* Center Title on mobile */}
          <span className="font-mono text-xs text-silver-muted tracking-wider sm:hidden">
            {t.windowTitle}
          </span>

          {/* LIVE indicator */}
          <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25">
            <span className="relative flex h-2 w-2">
              {!reducedMotion && isVisible && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              )}
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="font-mono text-[10px] font-semibold text-emerald-400 tracking-wider">
              {t.live}
            </span>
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

        {/* Tab Content Panels (Fixed stable min-height to prevent layout jump) */}
        <div className="p-4 sm:p-6 md:p-8 min-h-[520px] sm:min-h-[540px] md:min-h-[560px] flex flex-col justify-start">
          <AnimatePresence mode="wait">
            {/* ========================================================= */}
            {/* TAB 1: IA Y AGENTES */}
            {/* ========================================================= */}
            {activeTab === 'agents' && (
              <motion.div
                key="agents"
                id="panel-agents"
                role="tabpanel"
                aria-labelledby="tab-agents"
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="w-full flex-1 flex flex-col space-y-4"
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
                    <Sparkles size={12} className="text-champagne" />
                    <span>Agent: synx-core-worker</span>
                  </div>
                </div>

                {/* Agent Feed Steps */}
                <div className="space-y-2.5 flex-1">
                  {/* Step 0: Reasoning */}
                  {(reducedMotion || agentStep >= 0) && (
                    <motion.div
                      initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="p-3.5 rounded-xl bg-surface/70 border hairline flex items-start gap-3"
                    >
                      <div className="p-1.5 rounded-lg bg-synx-purple/15 text-synx-glow mt-0.5 shrink-0">
                        <Bot size={16} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-white">
                            {language === 'en' ? AGENT_STEPS[0].titleEn : AGENT_STEPS[0].titleEs}
                          </span>
                          {!reducedMotion && agentStep === 0 && (
                            <span className="flex items-center gap-1 font-mono text-[10px] text-synx-glow">
                              <span className="h-1.5 w-1.5 rounded-full bg-synx-glow animate-pulse" />
                              {t.agents.stepThinking}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-silver-muted mt-1 leading-relaxed">
                          {language === 'en' ? AGENT_STEPS[0].descEn : AGENT_STEPS[0].descEs}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {/* Steps 1 to 4: Tool Calls */}
                  {AGENT_STEPS.slice(1).map((step, idx) => {
                    const stepIndex = idx + 1
                    const isVisibleStep = reducedMotion || agentStep >= stepIndex

                    if (!isVisibleStep) return null

                    return (
                      <motion.div
                        key={step.tool}
                        initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25 }}
                        className="p-3.5 rounded-xl bg-surface-2/60 border hairline flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                      >
                        <div className="flex items-start sm:items-center gap-3 min-w-0">
                          <span className="px-2 py-0.5 rounded font-mono text-xs font-semibold bg-obsidian text-synx-glow border hairline shrink-0">
                            {step.tool}
                          </span>
                          <p className="text-xs text-silver truncate">
                            {language === 'en' ? step.outputEn : step.outputEs}
                          </p>
                        </div>

                        <div className="flex items-center gap-3 shrink-0 self-end sm:self-auto">
                          <span className="font-mono text-[11px] tabular-nums text-silver-muted">
                            {step.latency}
                          </span>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            <Check size={11} />
                            {step.status}
                          </span>
                        </div>
                      </motion.div>
                    )
                  })}

                  {/* Step 5: Approval Required Card */}
                  {(reducedMotion || agentStep >= AGENT_STEPS.length) && (
                    <motion.div
                      initial={reducedMotion ? false : { opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                      className="p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-surface-2 to-surface border border-synx-purple/30 shadow-lg relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 w-32 h-32 bg-synx-glow/10 rounded-full blur-2xl pointer-events-none" />

                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <ShieldAlert size={18} className="text-champagne shrink-0" />
                          <h4 className="text-sm font-semibold text-white tracking-tight">
                            {t.agents.approval.title}
                          </h4>
                        </div>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono tracking-wider font-semibold uppercase bg-champagne/15 text-champagne border border-champagne/30">
                          {t.agents.approval.badge}
                        </span>
                      </div>

                      <p className="text-xs text-silver mt-2 leading-relaxed">
                        {t.agents.approval.description}
                      </p>

                      {/* Interactive Approval Actions */}
                      <div className="mt-4 pt-3 border-t hairline flex flex-wrap items-center justify-between gap-3">
                        {approvalStatus === 'pending' ? (
                          <div className="flex items-center gap-3 w-full sm:w-auto">
                            <button
                              type="button"
                              onClick={() => handleApproval('approved')}
                              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-synx-purple hover:bg-synx-purple/90 border border-synx-glow/30 shadow-sm transition-transform active:scale-[0.96] focus-visible:ring-2 focus-visible:ring-champagne"
                            >
                              <Check size={14} />
                              {t.agents.approval.approveBtn}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleApproval('rejected')}
                              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-silver-muted hover:text-white bg-white/5 hover:bg-white/10 border hairline transition-transform active:scale-[0.96] focus-visible:ring-2 focus-visible:ring-champagne"
                            >
                              <X size={14} />
                              {t.agents.approval.rejectBtn}
                            </button>
                          </div>
                        ) : (
                          <motion.div
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={cn(
                              'w-full p-2.5 rounded-xl border text-xs font-mono flex items-center gap-2',
                              approvalStatus === 'approved'
                                ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                                : 'bg-rose-500/10 text-rose-300 border-rose-500/30'
                            )}
                          >
                            <span>
                              {approvalStatus === 'approved'
                                ? t.agents.approval.approvedMsg
                                : t.agents.approval.rejectedMsg}
                            </span>
                          </motion.div>
                        )}

                        <span className="font-mono text-[11px] text-silver-muted hidden sm:inline-block">
                          PO #2026-894 • NOM-059
                        </span>
                      </div>
                    </motion.div>
                  )}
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
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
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
                      <span className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-emerald-400">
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
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400">
                        <Check size={10} /> 0 crit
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

                    <div className="flex items-center gap-4 text-xs font-mono">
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
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            {srv.status === 'healthy' ? t.telemetry.healthy : t.telemetry.degraded}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                            <div
                              className={cn(
                                'h-full rounded-full transition-[width] duration-700 ease-out',
                                srv.cpu > 80
                                  ? 'bg-amber-400'
                                  : srv.cpu > 65
                                  ? 'bg-champagne'
                                  : 'bg-synx-glow'
                              )}
                              style={{ width: `${srv.cpu}%` }}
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
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="w-full flex-1 flex flex-col space-y-4"
              >
                {/* Search Bar */}
                <div className="relative">
                  <Search
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-silver-muted pointer-events-none"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.workflows.searchPlaceholder}
                    aria-label={t.workflows.searchPlaceholder}
                    className="w-full pl-10 pr-12 py-2.5 rounded-xl bg-surface-2/80 border hairline text-xs sm:text-sm text-white placeholder:text-silver-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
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
                    <span className="absolute right-3.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded bg-white/5 border hairline text-[10px] font-mono text-silver-muted pointer-events-none">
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
                    className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs font-mono text-emerald-300 flex items-center justify-between gap-2"
                  >
                    <span>
                      {t.workflows.executedNotice} <strong>{executedNotice}</strong>
                    </span>
                    <span className="text-[10px] text-emerald-400/80">[OK 200 • 34ms]</span>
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
                            className="w-full text-left p-3 rounded-xl bg-surface-2/40 hover:bg-surface-2/80 border hairline hover:border-white/20 transition-all active:scale-[0.98] group flex items-center justify-between gap-3 focus-visible:ring-2 focus-visible:ring-champagne"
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
                  <div className="lg:col-span-5 p-4 rounded-2xl bg-surface-2/30 border hairline flex flex-col gap-3">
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
                    <div className="relative w-full aspect-[340/220] flex items-center justify-center rounded-xl bg-obsidian/70 border hairline overflow-hidden p-2">
                      <svg
                        viewBox="0 0 340 220"
                        className="w-full h-full select-none"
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
                          <circle cx="27" cy="51" r="3" fill="#10B981" />
                          <text x="59" y="47" textAnchor="middle" fill="#E2E8F0" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">PostgreSQL</text>
                          <text x="59" y="58" textAnchor="middle" fill="#94A3B8" fontSize="7.5" fontFamily="JetBrains Mono, monospace">pgBouncer</text>
                        </g>

                        
                        <g>
                          <rect x="239" y="34" width="86" height="34" rx="8" fill="#161329" stroke="rgba(226, 232, 240, 0.12)" />
                          <circle cx="251" cy="51" r="3" fill="#10B981" />
                          <text x="283" y="47" textAnchor="middle" fill="#E2E8F0" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">ERP</text>
                          <text x="283" y="58" textAnchor="middle" fill="#94A3B8" fontSize="7.5" fontFamily="JetBrains Mono, monospace">S/4HANA</text>
                        </g>

                        {/* Perimeter Node 3: Docker */}
                        <g>
                          <rect x="15" y="152" width="86" height="34" rx="8" fill="#161329" stroke="rgba(226, 232, 240, 0.12)" />
                          <circle cx="27" cy="169" r="3" fill="#10B981" />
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

      {/* Honest Footnote */}
      <p className="mt-3 text-center text-xs text-silver-muted tracking-wide font-sans">
        {t.footnote}
      </p>
    </div>
  )
}
