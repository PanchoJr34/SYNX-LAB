import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  FileText,
  LayoutDashboard,
  MessageSquare,
  Monitor,
  QrCode,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Timer,
} from 'lucide-react'
import { useAppSettings } from '../../context/AppSettings'
import { cn } from '../../lib/cn'

const COPY = {
  es: {
    eyebrow: 'Caso de ingeniería',
    heading: 'Del reporte en papel al control en tiempo real',
    subheading:
      'Cómo digitalizamos el mantenimiento en una planta de manufactura: de radios y notas en papel a un sistema con semáforo SLA de 5 minutos y trazabilidad electrónica.',
    toggle: {
      ariaLabel: 'Comparativa de operación antes y después',
      before: 'Antes: Operación manual',
      after: 'Después: Sistema en planta',
      badgeBefore: 'Proceso anterior',
      badgeAfter: 'Plataforma en vivo',
    },
    before: {
      tag: 'El problema en piso',
      title: 'Averías reportadas por radio, notas y chats dispersos',
      description:
        'En una planta de inyección y soplado con decenas de máquinas activas, cada minuto sin registrar es producción perdida y riesgo ante auditorías sanitarias e industriales.',
      spreadsheetTitle: 'bitacora_mantenimiento_v2_respaldo.xlsx',
      spreadsheetSync: 'Sin sincronización • Copia local',
      spreadsheetCols: ['Hora', 'Máquina', 'Falla reportada', 'Técnico', 'Estatus'],
      spreadsheetRows: [
        {
          time: '08:20',
          machine: 'IBM-01',
          issue: 'Fuga de aceite en pistón hidráulico',
          tech: 'Pedro G.',
          status: 'Sin atender',
          statusClass: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
        },
        {
          time: '09:05',
          machine: 'INY-04',
          issue: 'Rebaba excesiva en boquilla',
          tech: '—',
          status: '¿Cancelado?',
          statusClass: 'bg-slate-800 text-slate-400 line-through',
        },
        {
          time: '10:15',
          machine: 'IBM-04',
          issue: 'Paro por sobrecalentamiento',
          tech: 'R. Ramos',
          status: 'Paro activo (35 min)',
          statusClass: 'bg-rose-500/10 text-rose-300 border-rose-500/20',
        },
        {
          time: '11:40',
          machine: 'INY-02',
          issue: 'Cintillo roto en molde',
          tech: '—',
          status: 'Nota extraviada',
          statusClass: 'bg-slate-800/80 text-slate-400',
        },
      ],
      spreadsheetFoot: 'Múltiples hojas Excel sin conciliar entre turnos.',
      chatTitle: 'Grupo Mantenimiento y Producción',
      chatMembers: '14 participantes',
      chatMessages: [
        {
          sender: 'Operador L3',
          time: '10:14',
          text: '¿Alguien que venga a la máquina 4? Lleva 20 minutos parada y no llega nadie.',
          isSelf: false,
        },
        {
          sender: 'Mecánico Turno',
          time: '10:22',
          text: 'Ando en almacén buscando empaques, termino y me paso.',
          isSelf: true,
        },
        {
          sender: 'Supervisor',
          time: '10:39',
          text: '¿Ya quedó registrada la falla o seguimos esperando? Urge cerrar el lote.',
          isSelf: false,
        },
      ],
      chatFoot: '35 minutos transcurridos sin ticket formal ni hora estimada de llegada.',
      paperTitle: 'Bitácora manual en tablero de máquinas',
      paperText: '“Máquina 4 tirando rebaba desde las 10 am. No mover hasta que venga mantenimiento.”',
      paperSigned: 'Turno matutino — nota sin folio, sin firma y sin hora de entrega',
      painsTitle: 'Los cuellos de botella del esquema manual',
      pains: [
        {
          id: 'wait',
          title: 'Demoras de hasta 35 minutos',
          desc: 'Las averías se reportaban por radio o recados verbales. Sin un canal directo, la máquina pasaba hasta media hora parada antes de que el técnico se enterara.',
        },
        {
          id: 'trace',
          title: 'Cero trazabilidad para auditorías',
          desc: 'Hojas de inspección en papel y notas sueltas sin firma electrónica. Responder ante auditorías NOM-059-SSA1 tomaba días recopilando carpetas físicas.',
        },
        {
          id: 'catalog',
          title: 'Sin historial de soluciones previas',
          desc: 'Cada fallo se diagnosticaba desde cero según la memoria del mecánico de guardia, sin catálogo de fallas ni consulta de piezas de repuesto.',
        },
      ],
      switchPrompt: 'Ver cómo opera la plataforma real en planta',
      switchAction: 'Ver solución en producción',
    },
    after: {
      tag: 'Solución en producción',
      title: 'Plataforma en tiempo real con QR y semáforo SLA',
      description:
        'Desplegada para web, escritorio industrial con Tauri (Rust) y tabletas Android con Capacitor, conectada a Firestore en tiempo real.',
      windowTitle: 'CRM Mantenimiento — Planta de Producción',
      windowBadge: 'Firestore en tiempo real',
      tabs: [
        {
          id: 'dashboard',
          label: 'Tablero',
          badge: 'Monitoreo en vivo',
          heading: 'Tablero operativo',
          caption:
            'Monitoreo en vivo de líneas de inyección y soplado, tiempos promedio de atención y distribución de fallas.',
          image: '/images/projects/crm-mantenimiento-dashboard.png',
          alt: 'Tablero operativo del CRM de mantenimiento con indicadores en tiempo real y gráficas de fallas',
        },
        {
          id: 'maquinas',
          label: 'Máquinas',
          badge: 'Control operativo',
          heading: 'Control de maquinaria',
          caption:
            'Estatus de cada equipo asociado a su orden de producción y lote actual, con inhabilitación inmediata en caso de paro.',
          image: '/images/projects/crm-control-maquinas.png',
          alt: 'Pantalla de control y habilitación de máquinas de inyección y soplado',
        },
        {
          id: 'sla',
          label: 'SLA y Tiempos',
          badge: 'Alarma a 5 minutos',
          heading: 'Semáforo y control de tiempos SLA',
          caption:
            'Alarma visual inmediata si una falla supera los 5 minutos sin técnico asignado, registrando tiempos hasta el cierre.',
          image: '/images/projects/crm-listado-sla.png',
          alt: 'Listado de tickets con semáforo SLA y control de tiempos de atención',
        },
        {
          id: 'qr',
          label: 'Escaneo QR',
          badge: 'Reporte en sitio',
          heading: 'Escaneo de código QR en máquina',
          caption:
            'El operador escanea el código pegado al equipo físico con la cámara y levanta el ticket en segundos desde el piso de producción.',
          image: '/images/projects/crm-qr-scan.png',
          alt: 'Módulo de escaneo de código QR para levantar reportes directos en maquinaria',
        },
      ],
      resultsTitle: 'Resultados verificados en planta',
      results: [
        {
          metric: '-68%',
          label: 'Tiempo de respuesta técnica',
          detail: 'El semáforo de 5 minutos y la alarma sonora redujeron drásticamente el tiempo muerto previo a la atención.',
        },
        {
          metric: '100%',
          label: 'Trazabilidad electrónica',
          detail: 'Registro completo de operador, técnico asignado, refacciones y firma digital de Calidad para NOM-059.',
        },
        {
          metric: '3 plataformas',
          label: 'Escritorio, tableta y web',
          detail: 'Mismo sistema en Windows vía Tauri (Rust), tabletas Android en piso con Capacitor y portal web central.',
        },
      ],
    },
  },
  en: {
    eyebrow: 'Engineering case study',
    heading: 'From paper logs to real-time plant control',
    subheading:
      'How we digitized shop floor maintenance: replacing radio chatter and handwritten notes with a live 5-minute SLA alarm and digital audit trails.',
    toggle: {
      ariaLabel: 'Before and after operational comparison',
      before: 'Before: Manual workflow',
      after: 'After: Plant system',
      badgeBefore: 'Previous process',
      badgeAfter: 'Live platform',
    },
    before: {
      tag: 'Shop floor reality',
      title: 'Breakdowns reported via radio, loose notes, and chat groups',
      description:
        'In an injection and blow-molding facility running dozens of active machines, unlogged downtime halts production and creates regulatory compliance exposure.',
      spreadsheetTitle: 'breakdown_tracker_v2_backup.xlsx',
      spreadsheetSync: 'Unsynced • Local copy',
      spreadsheetCols: ['Time', 'Machine', 'Reported Fault', 'Tech', 'Status'],
      spreadsheetRows: [
        {
          time: '08:20',
          machine: 'IBM-01',
          issue: 'Hydraulic piston oil leak',
          tech: 'Pedro G.',
          status: 'Unassigned',
          statusClass: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
        },
        {
          time: '09:05',
          machine: 'INY-04',
          issue: 'Excessive nozzle burr',
          tech: '—',
          status: 'Canceled?',
          statusClass: 'bg-slate-800 text-slate-400 line-through',
        },
        {
          time: '10:15',
          machine: 'IBM-04',
          issue: 'Overheating emergency stop',
          tech: 'R. Ramos',
          status: 'Active down (35m)',
          statusClass: 'bg-rose-500/10 text-rose-300 border-rose-500/20',
        },
        {
          time: '11:40',
          machine: 'INY-02',
          issue: 'Broken mold ribbing',
          tech: '—',
          status: 'Lost note',
          statusClass: 'bg-slate-800/80 text-slate-400',
        },
      ],
      spreadsheetFoot: 'Multiple conflicting spreadsheets between morning and night shifts.',
      chatTitle: 'Maintenance & Production',
      chatMembers: '14 members',
      chatMessages: [
        {
          sender: 'Line 3 Operator',
          time: '10:14',
          text: 'Can someone check Machine 4? It has been halted for 20 minutes with no technician in sight.',
          isSelf: false,
        },
        {
          sender: 'Shift Mechanic',
          time: '10:22',
          text: 'Looking for replacement gaskets in the warehouse, will head over right after.',
          isSelf: true,
        },
        {
          sender: 'Supervisor',
          time: '10:39',
          text: 'Has this breakdown been logged anywhere? We need to keep the production run moving.',
          isSelf: false,
        },
      ],
      chatFoot: '35 minutes elapsed without an official work order or technician ETA.',
      paperTitle: 'Handwritten log on machine workstation',
      paperText: '“Machine 4 throwing plastic flash since 10 am. Do not run until maintenance signs off.”',
      paperSigned: 'Morning shift — unnumbered sticky note without timestamp or signature',
      painsTitle: 'Three systemic bottlenecks of the manual workflow',
      pains: [
        {
          id: 'wait',
          title: 'Up to 35-minute response wait',
          desc: 'Breakdowns were reported over two-way radio or verbal messages. Without direct routing, machines sat idle for up to half an hour before a technician knew.',
        },
        {
          id: 'trace',
          title: 'Zero electronic audit trail',
          desc: 'Paper inspection sheets and loose binders lacked electronic signatures, creating major compliance risk under NOM-059 and ISO standards.',
        },
        {
          id: 'catalog',
          title: 'No fault catalog or history',
          desc: 'Every breakdown was diagnosed from scratch with no reference to past solutions, troubleshooting guides, or spare parts.',
        },
      ],
      switchPrompt: 'Explore how the live production system works',
      switchAction: 'View live platform',
    },
    after: {
      tag: 'Production deployment',
      title: 'Real-time plant CRM with QR scanning and SLA timers',
      description:
        'Deployed across web, industrial Windows desktop via Tauri (Rust), and Android shop-floor tablets via Capacitor, synced live to Firestore.',
      windowTitle: 'Maintenance CRM — Production Facility',
      windowBadge: 'Live Firestore sync',
      tabs: [
        {
          id: 'dashboard',
          label: 'Dashboard',
          badge: 'Live monitoring',
          heading: 'Live operations dashboard',
          caption:
            'Real-time monitoring across injection and blow-molding lines, average response times, and failure distribution metrics.',
          image: '/images/projects/crm-mantenimiento-dashboard.png',
          alt: 'Maintenance CRM operations dashboard displaying machine status and SLA metrics',
        },
        {
          id: 'maquinas',
          label: 'Equipment',
          badge: 'Operational control',
          heading: 'Equipment operational control',
          caption:
            'Active operational status per machine, linked directly to work orders and production batches, with immediate line pausing.',
          image: '/images/projects/crm-control-maquinas.png',
          alt: 'Blow molding and injection machinery control and status screen',
        },
        {
          id: 'sla',
          label: 'SLA & Timers',
          badge: '5-min alert',
          heading: '5-minute SLA traffic-light alarm',
          caption:
            'Immediate visual warning when an incident exceeds 5 minutes without technician dispatch, recording downtime down to the second.',
          image: '/images/projects/crm-listado-sla.png',
          alt: 'Maintenance tickets list showing SLA status and resolution tracking',
        },
        {
          id: 'qr',
          label: 'QR Scanner',
          badge: 'On-site reporting',
          heading: 'Instant on-machine QR reporting',
          caption:
            'The operator scans the QR code attached to the machine using any tablet or phone camera, opening a ticket in seconds.',
          image: '/images/projects/crm-qr-scan.png',
          alt: 'Camera QR code scanner interface for opening maintenance tickets on physical machines',
        },
      ],
      resultsTitle: 'Verified plant outcomes',
      results: [
        {
          metric: '-68%',
          label: 'Technical response time (MTTR)',
          detail: 'The 5-minute SLA traffic light and automated alerts slashed idle waiting time before technician intervention.',
        },
        {
          metric: '100%',
          label: 'Electronic audit compliance',
          detail: 'Full digital audit trail logging operator, assigned technician, parts, and Quality digital sign-off.',
        },
        {
          metric: '3 platforms',
          label: 'Desktop, tablet & web',
          detail: 'Single codebase powering Windows industrial PCs (Tauri/Rust), Android shop tablets (Capacitor), and web.',
        },
      ],
    },
  },
}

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

const TAB_ICONS = {
  dashboard: LayoutDashboard,
  maquinas: SlidersHorizontal,
  sla: Timer,
  qr: QrCode,
}

const PAIN_ICONS = {
  wait: Clock,
  trace: ShieldCheck,
  catalog: SlidersHorizontal,
}

export function Showcase() {
  const { language } = useAppSettings()
  const t = COPY[language] ?? COPY.es
  const shouldReduceMotion = useReducedMotion()

  const [mode, setMode] = useState('after')
  const [activeTab, setActiveTab] = useState('dashboard')

  const handleModeKeyDown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault()
      setMode((prev) => (prev === 'before' ? 'after' : 'before'))
    }
  }

  const handleSubTabKeyDown = (e, index) => {
    const tabs = t.after.tabs
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      const nextIndex = (index + 1) % tabs.length
      setActiveTab(tabs[nextIndex].id)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      const prevIndex = (index - 1 + tabs.length) % tabs.length
      setActiveTab(tabs[prevIndex].id)
    } else if (e.key === 'Home') {
      e.preventDefault()
      setActiveTab(tabs[0].id)
    } else if (e.key === 'End') {
      e.preventDefault()
      setActiveTab(tabs[tabs.length - 1].id)
    }
  }

  const activeTabItem =
    t.after.tabs.find((tab) => tab.id === activeTab) ?? t.after.tabs[0]
  const ActiveIcon = TAB_ICONS[activeTabItem.id] ?? LayoutDashboard

  return (
    <section
      id="showcase"
      aria-labelledby="showcase-heading"
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Background ambient purple and gold blur */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-full max-w-6xl h-[520px] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(124, 58, 237, 0.20) 0%, rgba(168, 85, 247, 0.08) 40%, rgba(230, 213, 184, 0.04) 65%, transparent 75%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="mx-auto max-w-3xl text-center mb-10 sm:mb-14"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-champagne">
            {t.eyebrow}
          </p>
          <h2
            id="showcase-heading"
            className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-tight text-silver [text-wrap:balance]"
          >
            {renderSplitHeading(t.heading)}
          </h2>
          <p className="mt-4 mx-auto text-base sm:text-lg text-silver-muted max-w-2xl [text-wrap:pretty] leading-relaxed">
            {t.subheading}
          </p>

          {/* Accessible Segmented Control: Antes / Después */}
          <div className="mt-8 flex justify-center">
            <div
              role="tablist"
              aria-label={t.toggle.ariaLabel}
              onKeyDown={handleModeKeyDown}
              className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-surface-2/90 border hairline shadow-lg backdrop-blur-md"
            >
              <button
                type="button"
                role="tab"
                id="showcase-tab-before"
                aria-selected={mode === 'before'}
                aria-controls="showcase-panel-before"
                tabIndex={mode === 'before' ? 0 : -1}
                onClick={() => setMode('before')}
                className={cn(
                  'relative px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian active:scale-[0.96]',
                  mode === 'before'
                    ? 'text-silver font-semibold'
                    : 'text-silver-muted hover:text-silver'
                )}
              >
                {mode === 'before' && (
                  <motion.span
                    layoutId="showcase-main-toggle"
                    className="absolute inset-0 rounded-full bg-amber-500/15 border border-amber-400/35 shadow-sm"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 450, damping: 32 }
                    }
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <FileSpreadsheet className="w-4 h-4 text-amber-300/90" strokeWidth={1.75} />
                  <span>{t.toggle.before}</span>
                </span>
              </button>

              <button
                type="button"
                role="tab"
                id="showcase-tab-after"
                aria-selected={mode === 'after'}
                aria-controls="showcase-panel-after"
                tabIndex={mode === 'after' ? 0 : -1}
                onClick={() => setMode('after')}
                className={cn(
                  'relative px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian active:scale-[0.96]',
                  mode === 'after'
                    ? 'text-silver font-semibold'
                    : 'text-silver-muted hover:text-silver'
                )}
              >
                {mode === 'after' && (
                  <motion.span
                    layoutId="showcase-main-toggle"
                    className="absolute inset-0 rounded-full bg-synx-purple/30 border border-synx-glow/50 shadow-sm"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 450, damping: 32 }
                    }
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-champagne" strokeWidth={1.75} />
                  <span>{t.toggle.after}</span>
                </span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Dynamic Panel: Antes vs Después */}
        <AnimatePresence mode="wait">
          {mode === 'before' ? (
            <motion.div
              key="panel-before"
              role="tabpanel"
              id="showcase-panel-before"
              aria-labelledby="showcase-tab-before"
              tabIndex={0}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
              className="focus:outline-none"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Column 1: The manual artifacts (Spreadsheet + WhatsApp chat + Post-it) */}
                <div className="lg:col-span-7 flex flex-col gap-5">
                  {/* Fake Spreadsheet */}
                  <div className="rounded-3xl bg-surface border hairline p-4 sm:p-6 shadow-xl overflow-hidden">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b hairline">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                          <FileSpreadsheet className="w-4 h-4" strokeWidth={1.75} />
                        </div>
                        <span className="font-mono text-xs text-silver font-medium">
                          {t.before.spreadsheetTitle}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono text-amber-300 bg-amber-950/40 border border-amber-500/30">
                        <AlertTriangle className="w-3 h-3 text-amber-400" />
                        {t.before.spreadsheetSync}
                      </span>
                    </div>

                    <div className="mt-4 overflow-x-auto -mx-2 px-2">
                      <table className="w-full text-left border-collapse min-w-[500px]">
                        <thead>
                          <tr className="border-b hairline text-[11px] font-mono uppercase tracking-wider text-silver-muted bg-surface-2/40">
                            {t.before.spreadsheetCols.map((col) => (
                              <th key={col} className="py-2.5 px-3 font-semibold">
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 font-mono text-xs">
                          {t.before.spreadsheetRows.map((row) => (
                            <tr key={`${row.time}-${row.machine}`} className="hover:bg-white/[0.02]">
                              <td className="py-2.5 px-3 text-silver-muted tabular-nums">
                                {row.time}
                              </td>
                              <td className="py-2.5 px-3 text-silver font-medium">
                                {row.machine}
                              </td>
                              <td className="py-2.5 px-3 text-silver/90 max-w-[190px] truncate">
                                {row.issue}
                              </td>
                              <td className="py-2.5 px-3 text-silver-muted">{row.tech}</td>
                              <td className="py-2.5 px-3">
                                <span
                                  className={cn(
                                    'inline-block px-2 py-0.5 rounded text-[11px] border',
                                    row.statusClass
                                  )}
                                >
                                  {row.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="mt-3 pt-3 border-t hairline flex items-center justify-between text-[11px] font-mono text-silver-muted">
                      <span>{t.before.spreadsheetFoot}</span>
                      <span className="text-amber-300/80">35m tiempo muerto</span>
                    </div>
                  </div>

                  {/* Overlapping Bottom Grid: Chat + Paper Sticky */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Simulated WhatsApp Chat */}
                    <div className="rounded-3xl bg-surface border hairline p-4 sm:p-5 flex flex-col justify-between shadow-lg">
                      <div>
                        <div className="flex items-center gap-2.5 pb-3 border-b hairline">
                          <div className="w-7 h-7 rounded-full bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
                            <MessageSquare className="w-3.5 h-3.5" strokeWidth={1.75} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-silver truncate">
                              {t.before.chatTitle}
                            </p>
                            <p className="text-[10px] font-mono text-silver-muted">
                              {t.before.chatMembers}
                            </p>
                          </div>
                        </div>

                        <div className="mt-3.5 space-y-2.5">
                          {t.before.chatMessages.map((msg) => (
                            <div
                              key={msg.time}
                              className={cn(
                                'rounded-2xl p-2.5 text-xs leading-snug',
                                msg.isSelf
                                  ? 'bg-emerald-950/40 border border-emerald-500/30 text-emerald-100 ml-auto max-w-[90%]'
                                  : 'bg-surface-2 border hairline text-silver/90 max-w-[90%]'
                              )}
                            >
                              <div className="flex items-center justify-between gap-2 mb-1 text-[10px] font-mono text-silver-muted">
                                <span className="font-semibold text-silver/80">{msg.sender}</span>
                                <span className="tabular-nums">{msg.time}</span>
                              </div>
                              <p>{msg.text}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <p className="mt-3 pt-2.5 border-t hairline text-[11px] font-mono text-rose-300/80">
                        {t.before.chatFoot}
                      </p>
                    </div>

                    {/* Paper Sticky Note */}
                    <div className="relative rounded-3xl bg-[#1d1710] border border-amber-500/25 p-5 flex flex-col justify-between shadow-lg">
                      <div
                        className="absolute -top-2 left-1/2 -translate-x-1/2 w-16 h-3 bg-amber-200/25 border-b border-amber-300/40 backdrop-blur-xs -rotate-1 rounded-xs"
                        aria-hidden="true"
                      />
                      <div>
                        <div className="flex items-center gap-2 text-amber-300 mb-3">
                          <FileText className="w-4 h-4" strokeWidth={1.75} />
                          <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                            {t.before.paperTitle}
                          </span>
                        </div>
                        <p className="font-mono text-xs sm:text-sm text-amber-100/90 leading-relaxed italic bg-black/20 p-3 rounded-xl border border-amber-500/10">
                          {t.before.paperText}
                        </p>
                      </div>

                      <p className="mt-4 pt-3 border-t border-amber-500/20 text-[11px] font-mono text-amber-300/70">
                        {t.before.paperSigned}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Column 2: Plain-spoken Pain Points & Direct Call-to-action */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                  <div className="space-y-3.5">
                    <div className="p-1 mb-2">
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-rose-400">
                        {t.before.tag}
                      </span>
                      <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-silver">
                        {t.before.title}
                      </h3>
                      <p className="mt-2 text-sm text-silver-muted leading-relaxed">
                        {t.before.description}
                      </p>
                    </div>

                    {t.before.pains.map((pain) => {
                      const PainIcon = PAIN_ICONS[pain.id] ?? AlertTriangle
                      return (
                        <div
                          key={pain.id}
                          className="rounded-2xl bg-surface border hairline p-4 sm:p-5 transition-colors hover:border-amber-400/30"
                        >
                          <div className="flex items-start gap-3.5">
                            <div className="shrink-0 w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-400/20 flex items-center justify-center text-amber-300 mt-0.5">
                              <PainIcon className="w-4 h-4" strokeWidth={1.75} />
                            </div>
                            <div>
                              <h4 className="text-sm font-semibold text-silver">
                                {pain.title}
                              </h4>
                              <p className="mt-1 text-xs sm:text-sm text-silver-muted leading-relaxed">
                                {pain.desc}
                              </p>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  {/* Quick Switch to Después */}
                  <div className="rounded-2xl bg-surface-2/70 border border-synx-glow/30 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-lg">
                    <div>
                      <p className="text-xs font-mono text-champagne uppercase tracking-wider">
                        {t.after.tag}
                      </p>
                      <p className="text-sm font-medium text-silver mt-0.5">
                        {t.before.switchPrompt}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setMode('after')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-obsidian bg-synx-champagne shadow-md hover:brightness-105 transition-transform active:scale-[0.96] shrink-0"
                    >
                      <span>{t.before.switchAction}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="panel-after"
              role="tabpanel"
              id="showcase-panel-after"
              aria-labelledby="showcase-tab-after"
              tabIndex={0}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
              className="focus:outline-none"
            >
              {/* Framed Browser / Desktop Application Window */}
              <div className="rounded-3xl bg-surface border hairline overflow-hidden shadow-2xl shadow-purple-950/30">
                {/* Window Chrome Header */}
                <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-surface-2/95 border-b hairline">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-3 h-3 rounded-full bg-rose-500/70 inline-block shrink-0"
                      aria-hidden="true"
                    />
                    <span
                      className="w-3 h-3 rounded-full bg-amber-500/70 inline-block shrink-0"
                      aria-hidden="true"
                    />
                    <span
                      className="w-3 h-3 rounded-full bg-emerald-500/70 inline-block shrink-0"
                      aria-hidden="true"
                    />
                    <span className="ml-2 font-mono text-xs text-silver-muted truncate">
                      {t.after.windowTitle}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono text-emerald-300 bg-emerald-950/40 border border-emerald-500/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {t.after.windowBadge}
                    </span>
                  </div>
                </div>

                {/* Sub-tabs: 4 Views (Tablero, Máquinas, SLA, Escaneo QR) */}
                <div
                  role="tablist"
                  aria-label="Vistas del sistema CRM"
                  className="flex items-center gap-1.5 p-2 bg-surface-2/50 border-b hairline overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {t.after.tabs.map((tab, idx) => {
                    const Icon = TAB_ICONS[tab.id] ?? LayoutDashboard
                    const isSelected = tab.id === activeTabItem.id

                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        id={`subtab-${tab.id}`}
                        aria-selected={isSelected}
                        aria-controls={`subpanel-${tab.id}`}
                        tabIndex={isSelected ? 0 : -1}
                        onClick={() => setActiveTab(tab.id)}
                        onKeyDown={(e) => handleSubTabKeyDown(e, idx)}
                        className={cn(
                          'relative flex items-center gap-2 px-3.5 sm:px-4 py-2 min-h-[44px] rounded-xl text-xs font-medium transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne active:scale-[0.96]',
                          isSelected
                            ? 'text-silver font-semibold'
                            : 'text-silver-muted hover:text-silver hover:bg-white/[0.03]'
                        )}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="showcase-subtab-indicator"
                            className="absolute inset-0 rounded-xl bg-surface border border-synx-glow/40 shadow-sm"
                            transition={
                              shouldReduceMotion
                                ? { duration: 0 }
                                : { type: 'spring', stiffness: 450, damping: 32 }
                            }
                          />
                        )}
                        <span className="relative z-10 flex items-center gap-2">
                          <Icon
                            className={cn('w-4 h-4', isSelected ? 'text-champagne' : 'text-silver-muted')}
                            strokeWidth={1.75}
                          />
                          <span>{tab.label}</span>
                        </span>
                      </button>
                    )
                  })}
                </div>

                {/* Real Screenshot Viewport */}
                <div
                  id={`subpanel-${activeTabItem.id}`}
                  role="tabpanel"
                  aria-labelledby={`subtab-${activeTabItem.id}`}
                  tabIndex={0}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-obsidian focus:outline-none"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTabItem.id}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.99, filter: 'blur(4px)' }
                      }
                      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.99, filter: 'blur(2px)' }
                      }
                      transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                      className="relative w-full h-full"
                    >
                      <img
                        src={activeTabItem.image}
                        alt={activeTabItem.alt}
                        loading="lazy"
                        decoding="async"
                        width={1920}
                        height={1080}
                        className="w-full h-full object-cover object-top ring-1 ring-white/10"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Caption Bar for the active view */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 sm:p-5 bg-surface-2/80 border-t hairline">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="shrink-0 w-8 h-8 rounded-lg bg-synx-purple/20 border border-synx-glow/30 flex items-center justify-center text-champagne">
                      <ActiveIcon className="w-4 h-4" strokeWidth={1.75} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-silver truncate">
                        {activeTabItem.heading}
                      </p>
                      <p className="text-xs text-silver-muted line-clamp-1 sm:line-clamp-none">
                        {activeTabItem.caption}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono tracking-wide text-champagne bg-champagne/10 border border-champagne/25">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      {activeTabItem.badge}
                    </span>
                  </div>
                </div>
              </div>

              {/* Verified Results in Plant */}
              <div className="mt-8">
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-champagne text-center sm:text-left mb-4">
                  {t.after.resultsTitle}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {t.after.results.map((res) => (
                    <div
                      key={res.label}
                      className="rounded-2xl bg-surface border hairline p-5 flex flex-col justify-between hover:border-synx-glow/30 transition-colors"
                    >
                      <div>
                        <div className="font-display text-3xl sm:text-4xl font-bold text-champagne tabular-nums">
                          {res.metric}
                        </div>
                        <h4 className="mt-2 text-sm font-semibold text-silver">
                          {res.label}
                        </h4>
                        <p className="mt-1 text-xs text-silver-muted leading-relaxed">
                          {res.detail}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t hairline flex items-center gap-1.5 text-[11px] font-mono text-silver-muted">
                        <Monitor className="w-3.5 h-3.5 text-synx-glow" strokeWidth={1.75} />
                        <span>Validado en piso</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

export default Showcase
