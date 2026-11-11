import { useState, useEffect, useCallback } from 'react'
import {
  FileText,
  MessageSquare,
  AlertTriangle,
  Bot,
  Database,
  CheckCircle2,
  Sparkles,
  RefreshCw,
} from 'lucide-react'
import { cn } from '../../lib/cn'

const SIMULATION_EVENTS = [
  {
    id: 'whatsapp-alert',
    label: 'WhatsApp de planta',
    icon: MessageSquare,
    badgeColor: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    inputTitle: 'Mensaje entrante del operador',
    inputText: '"Se rompió la banda de la Selladora 02 en nave B. Hay paro de línea."',
    agentThinking: 'Clasificando falla y consultando catálogo de técnicos disponibles...',
    extracted: {
      activo: 'Selladora-02 (Nave B)',
      tipo_falla: 'Mecánica / Banda rota',
      prioridad: 'ALTA',
      sla_limite: '5 minutos',
    },
    actionDone: 'Ticket #4182 generado en Firestore y técnico asignado por radio.',
  },
  {
    id: 'pdf-invoice',
    label: 'Factura en PDF',
    icon: FileText,
    badgeColor: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
    inputTitle: 'Documento PDF recibido en correo',
    inputText: 'Factura_F-9021_Empaques_Industriales.pdf (2 páginas, 4 partidas)',
    agentThinking: 'Extrayendo RFC, importes desglosados y validando contra orden de compra...',
    extracted: {
      proveedor: 'Empaques de Morelos S.A.',
      rfc: 'EMO180422-9J1',
      total: '$42,850.00 MXN',
      conciliado: '100% con OC-842',
    },
    actionDone: 'Póliza contable registrada en ERP y archivo respaldado en Google Drive.',
  },
  {
    id: 'iot-sensor',
    label: 'Sensor IoT / SCADA',
    icon: AlertTriangle,
    badgeColor: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
    inputTitle: 'Lectura de telemetría fuera de rango',
    inputText: 'Sensor_Presion_B04: 1.8 bar (rango normal: 3.8 - 4.5 bar)',
    agentThinking: 'Verificando histórico de presiones y correlación con válvula V-12...',
    extracted: {
      linea: 'Línea de envasado 01',
      anomalia: 'Caída de presión 55%',
      causa_probable: 'Válvula de purga abierta',
      protocolo: 'NOM-059 Registro 14',
    },
    actionDone: 'Aviso de seguridad enviado a pantalla de supervisión en planta.',
  },
]

export default function AiWorkflowSimulation({ className = '' }) {
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [stage, setStage] = useState('done') // 'ingest' -> 'processing' -> 'done'
  const [autoPlay, setAutoPlay] = useState(true)

  const currentEvent = SIMULATION_EVENTS[selectedIdx]
  const Icon = currentEvent.icon

  const triggerSimulation = useCallback((nextIdx) => {
    setSelectedIdx(nextIdx)
    setStage('ingest')
    setTimeout(() => {
      setStage('processing')
      setTimeout(() => {
        setStage('done')
      }, 1200)
    }, 800)
  }, [])

  // Auto-cycle through events unless the user interacts
  useEffect(() => {
    if (!autoPlay) return undefined
    const interval = setInterval(() => {
      triggerSimulation((selectedIdx + 1) % SIMULATION_EVENTS.length)
    }, 7000)
    return () => clearInterval(interval)
  }, [autoPlay, selectedIdx, triggerSimulation])

  const handleSelect = (idx) => {
    setAutoPlay(false)
    triggerSimulation(idx)
  }

  return (
    <div
      className={cn(
        'w-full rounded-2xl border hairline bg-obsidian/85 p-3.5 sm:p-4 overflow-hidden flex flex-col justify-between gap-3 text-left',
        className
      )}
    >
      {/* 1. Selector de eventos para probar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b hairline pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-champagne animate-pulse" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-silver-muted font-semibold">
            Simulador de Agente
          </span>
        </div>

        <div className="flex items-center gap-1">
          {SIMULATION_EVENTS.map((ev, idx) => {
            const isCur = selectedIdx === idx
            return (
              <button
                key={ev.id}
                type="button"
                onClick={() => handleSelect(idx)}
                className={cn(
                  'rounded-lg px-2 py-1 text-[10px] font-mono transition-all duration-200 cursor-pointer active:scale-95',
                  isCur
                    ? 'border border-champagne/50 bg-champagne/15 text-champagne font-semibold shadow-sm'
                    : 'border hairline bg-surface/60 text-silver-muted hover:text-silver hover:bg-surface'
                )}
              >
                {ev.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* 2. Visual Pipeline Nodes */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 items-center py-1">
        {/* Node A: Entrada */}
        <div
          className={cn(
            'rounded-xl border p-2.5 transition-all duration-300',
            stage === 'ingest'
              ? 'border-champagne bg-champagne/10 shadow-[0_0_16px_rgba(230,213,184,0.25)]'
              : 'border-white/10 bg-surface/80'
          )}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="font-mono text-[9px] uppercase tracking-wider text-silver-muted">
              Paso 1 · Ingesta
            </span>
            <Icon size={13} className="text-champagne shrink-0" />
          </div>
          <p className="font-mono text-[10px] text-silver truncate font-medium">
            {currentEvent.inputTitle}
          </p>
        </div>

        {/* Node B: Agente LLM */}
        <div
          className={cn(
            'rounded-xl border p-2.5 transition-all duration-300',
            stage === 'processing'
              ? 'border-synx-glow bg-synx-purple/20 shadow-[0_0_18px_rgba(168,85,247,0.35)]'
              : 'border-white/10 bg-surface/80'
          )}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="font-mono text-[9px] uppercase tracking-wider text-silver-muted">
              Paso 2 · Agente IA
            </span>
            <Bot
              size={14}
              className={cn(
                'shrink-0',
                stage === 'processing' ? 'text-synx-glow animate-spin' : 'text-silver-muted'
              )}
            />
          </div>
          <p className="font-mono text-[10px] text-silver truncate font-medium">
            {stage === 'processing' ? 'Extrayendo entidades...' : 'Extracción validada'}
          </p>
        </div>

        {/* Node C: Acción en ERP / Base de datos */}
        <div
          className={cn(
            'rounded-xl border p-2.5 transition-all duration-300',
            stage === 'done'
              ? 'border-emerald-500/50 bg-emerald-500/10 shadow-[0_0_16px_rgba(16,185,129,0.2)]'
              : 'border-white/10 bg-surface/80'
          )}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="font-mono text-[9px] uppercase tracking-wider text-silver-muted">
              Paso 3 · Acción
            </span>
            <Database size={13} className="text-emerald-400 shrink-0" />
          </div>
          <p className="font-mono text-[10px] text-emerald-400 truncate font-semibold">
            {stage === 'done' ? 'Ejecutado sin fricción' : 'En espera...'}
          </p>
        </div>
      </div>

      {/* 3. Panel de datos estructurados resultantes */}
      <div className="rounded-xl border hairline bg-surface/90 p-3 space-y-2">
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="text-silver-muted">Datos estructurados en tiempo real</span>
          <span className="text-emerald-400 flex items-center gap-1 font-semibold">
            <CheckCircle2 size={12} />
            99.9% Precisión
          </span>
        </div>

        {/* Data pills */}
        <div className="grid grid-cols-2 gap-1.5 pt-1">
          {Object.entries(currentEvent.extracted).map(([key, val]) => (
            <div
              key={key}
              className="rounded-lg border hairline bg-obsidian/70 px-2 py-1 flex items-center justify-between gap-1 text-[10px]"
            >
              <span className="font-mono text-silver-muted capitalize">{key.replace('_', ' ')}:</span>
              <span className="font-mono text-silver font-semibold truncate text-right">{val}</span>
            </div>
          ))}
        </div>

        {/* Action result banner */}
        <div className="mt-2 pt-2 border-t hairline flex items-start gap-2 text-[11px] text-silver">
          <Sparkles size={14} className="text-champagne shrink-0 mt-0.5" />
          <span className="text-silver-muted leading-relaxed font-sans">
            <strong className="text-silver font-semibold">Resultado automático: </strong>
            {currentEvent.actionDone}
          </span>
        </div>
      </div>

      {/* 4. Trigger footer */}
      <div className="flex items-center justify-between pt-1 font-mono text-[10px] text-silver-muted/80">
        <span className="truncate max-w-[200px] text-silver-muted">
          Entrada: {currentEvent.inputText}
        </span>
        <button
          type="button"
          onClick={() => triggerSimulation((selectedIdx + 1) % SIMULATION_EVENTS.length)}
          className="inline-flex items-center gap-1 text-champagne hover:text-white transition-colors cursor-pointer"
        >
          <RefreshCw size={11} className={stage === 'processing' ? 'animate-spin' : ''} />
          <span>Probar otro</span>
        </button>
      </div>
    </div>
  )
}
