import { useCallback, useEffect, useRef, useState } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Download,
  Layers,
  Maximize2,
  QrCode,
  RotateCcw,
  ShieldCheck,
  Wrench,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import PlantFloorTwinCanvas from '../reactbits/PlantFloorTwinCanvas'
import { STATION_META, STATION_ORDER } from '../reactbits/plantTwin3d'

const INITIAL_STAGES = {
  'st-01': 'operational',
  'st-02': 'operational',
  'st-03': 'operational',
  'st-04': 'operational',
}

const INITIAL_LOGS = {
  es: [
    {
      folio: 'OT-2026-0411',
      station: 'ST-01',
      action: 'Folio NOM-059 liberado · Prensa CNC 04',
      time: '08:14',
    },
    {
      folio: 'OT-2026-0412',
      station: 'ST-04',
      action: 'Doble escaneo conciliado en Andén',
      time: '09:02',
    },
  ],
  en: [
    {
      folio: 'OT-2026-0411',
      station: 'ST-01',
      action: 'NOM-059 folio cleared · CNC Press 04',
      time: '08:14',
    },
    {
      folio: 'OT-2026-0412',
      station: 'ST-04',
      action: 'Dual-scan reconciled at Shipping Dock',
      time: '09:02',
    },
  ],
}

const STAGE_TO_STEP = {
  reported: 0,
  assigned: 1,
  repairing: 2,
  audited: 3,
}

const STEP_TO_STAGE = ['reported', 'assigned', 'repairing', 'audited']

function nowHHMM() {
  const d = new Date()
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

export default function PlantTwinConsole({
  language = 'es',
  externalStepTrigger = null,
  onStageSync,
}) {
  const isEn = language === 'en'
  const [selectedId, setSelectedId] = useState('st-02')
  const [stationStages, setStationStages] = useState(INITIAL_STAGES)
  const [viewMode, setViewMode] = useState('solid')
  const [focusSelected, setFocusSelected] = useState(false)
  const [zoomScale, setZoomScale] = useState(1)
  const [cameraResetKey, setCameraResetKey] = useState(0)
  const [logs, setLogs] = useState(() => INITIAL_LOGS[language] ?? INITIAL_LOGS.es)
  const folioCounterRef = useRef(413)
  const prevLanguageRef = useRef(language)
  const lastTriggerSeqRef = useRef(0)
  const selectedIdRef = useRef(selectedId)

  useEffect(() => {
    selectedIdRef.current = selectedId
  }, [selectedId])

  useEffect(() => {
    if (prevLanguageRef.current !== language) {
      prevLanguageRef.current = language
      setLogs(INITIAL_LOGS[language] ?? INITIAL_LOGS.es)
    }
  }, [language])

  const appendLog = useCallback((stationCode, text) => {
    const num = String(folioCounterRef.current++).padStart(4, '0')
    setLogs((prev) => [
      { folio: `OT-2026-${num}`, station: stationCode, action: text, time: nowHHMM() },
      ...prev.slice(0, 9),
    ])
  }, [])

  // Allow Showcase timeline steps (0..3) to drive the active machine once per trigger
  useEffect(() => {
    if (!externalStepTrigger || externalStepTrigger.seq === lastTriggerSeqRef.current) return
    lastTriggerSeqRef.current = externalStepTrigger.seq
    const currentId = selectedIdRef.current
    const targetStage = STEP_TO_STAGE[externalStepTrigger.step]
    if (!targetStage) return
    setStationStages((prev) => ({ ...prev, [currentId]: targetStage }))
    setFocusSelected(true)
    setZoomScale(1.24)
    const meta = STATION_META[currentId]
    const labelMap = isEn
      ? {
          reported: `QR scanned · Stoppage reported on ${meta.names.en}`,
          assigned: `Technician dispatched to ${meta.code}`,
          repairing: `Repair logged: ${meta.sampleFix.en}`,
          audited: `NOM-059 / ISO 9001 audit folio sealed`,
        }
      : {
          reported: `QR escaneado · Paro reportado en ${meta.names.es}`,
          assigned: `Técnico asignado en ruta hacia ${meta.code}`,
          repairing: `Reparación registrada: ${meta.sampleFix.es}`,
          audited: `Folio cerrado y firmado para NOM-059`,
        }
    appendLog(meta.code, labelMap[targetStage])
  }, [externalStepTrigger, isEn, appendLog])

  const handleSelectStation = useCallback(
    (id) => {
      setSelectedId(id)
      const st = stationStages[id] ?? 'operational'
      if (onStageSync && STAGE_TO_STEP[st] !== undefined) {
        onStageSync(STAGE_TO_STEP[st])
      }
    },
    [stationStages, onStageSync],
  )

  const handleAdvanceStation = () => {
    const current = stationStages[selectedId] ?? 'operational'
    const meta = STATION_META[selectedId]
    let next = 'reported'
    let logMsg = ''

    if (current === 'operational') {
      next = 'reported'
      logMsg = isEn ? `QR fault opened: ${meta.sampleFault.en}` : `Falla por QR: ${meta.sampleFault.es}`
    } else if (current === 'reported') {
      next = 'assigned'
      logMsg = isEn ? `Technician route active toward ${meta.code}` : `Técnico despachado hacia ${meta.code}`
    } else if (current === 'assigned') {
      next = 'repairing'
      logMsg = isEn ? `Fix documented: ${meta.sampleFix.en}` : `Diagnóstico y ajuste: ${meta.sampleFix.es}`
    } else if (current === 'repairing') {
      next = 'audited'
      logMsg = isEn ? `Electronic sign-off · Unit released for QA` : `Firma electrónica · Estación liberada NOM-059`
    } else {
      next = 'operational'
      logMsg = isEn ? `Production cycle resumed on ${meta.code}` : `Ciclo nominal reanudado en ${meta.code}`
    }

    setStationStages((prev) => ({ ...prev, [selectedId]: next }))
    appendLog(meta.code, logMsg)
    if (onStageSync && STAGE_TO_STEP[next] !== undefined) {
      onStageSync(STAGE_TO_STEP[next])
    }
  }

  const handleResetPlant = () => {
    setStationStages(INITIAL_STAGES)
    setFocusSelected(false)
    setZoomScale(1)
    setCameraResetKey((k) => k + 1)
    if (onStageSync) onStageSync(null)
    appendLog('PLANTA', isEn ? 'All workcells reset to nominal operation' : 'Estaciones restablecidas a operación nominal')
  }

  const handleExportCsv = () => {
    const header = isEn ? 'Folio,Station,Action,Timestamp\n' : 'Folio,Estacion,Accion,Hora\n'
    const rows = logs
      .map((l) => `"${l.folio}","${l.station}","${l.action.replace(/"/g, '""')}","${l.time}"`)
      .join('\n')
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'synx-lab-bitacora-planta.csv'
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  const copy = isEn
    ? {
        stageShort: {
          operational: 'RUN',
          reported: 'STOP',
          assigned: 'TECH',
          repairing: 'FIX',
          audited: 'QA OK',
        },
        stageLong: {
          operational: 'Nominal operation',
          reported: 'Stoppage reported via QR',
          assigned: 'Technician en route',
          repairing: 'Repair & logging',
          audited: 'Audit folio sealed',
        },
        simTag: 'Interactive digital twin simulation · Click any 3D machine',
        solidBtn: '3D Plant',
        scadaBtn: 'SCADA Layers',
        overviewBtn: 'Plant Overview',
        focusBtn: 'Focus Unit',
        resetPlant: 'Reset Plant',
        dragHint: 'Drag 360° to orbit · Click any 3D station to inspect & run workflow',
        nextAction: {
          operational: '1. Scan QR & Report Stoppage',
          reported: '2. Dispatch Available Technician',
          assigned: '3. Document Root Cause & Repair',
          repairing: '4. Seal NOM-059 / ISO Audit Folio',
          audited: 'Resume Nominal Operation',
        },
        faultContext: 'Active failure scenario:',
        nominalContext: 'All actuators running at nominal cycle speed.',
        logTitle: 'Session Folio Log',
        exportCsv: 'Export .CSV',
      }
    : {
        stageShort: {
          operational: 'OK',
          reported: 'PARO',
          assigned: 'RUTA',
          repairing: 'REPAR',
          audited: 'NOM-059',
        },
        stageLong: {
          operational: 'Operación nominal',
          reported: 'Paro reportado por QR',
          assigned: 'Técnico en camino',
          repairing: 'Reparación documentada',
          audited: 'Folio listo para auditoría',
        },
        simTag: 'Simulación interactiva · Haz clic sobre cualquier equipo 3D',
        solidBtn: 'Planta 3D',
        scadaBtn: 'Capas SCADA',
        overviewBtn: 'Vista general',
        focusBtn: 'Enfocar equipo',
        resetPlant: 'Restablecer',
        dragHint: 'Arrastra 360° para orbitar · Clic en un equipo 3D para operar el flujo',
        nextAction: {
          operational: '1. Escanear QR y reportar paro',
          reported: '2. Asignar técnico disponible',
          assigned: '3. Documentar causa y reparar',
          repairing: '4. Firmar y liberar folio NOM-059',
          audited: 'Reanudar operación nominal',
        },
        faultContext: 'Escenario de falla simulado:',
        nominalContext: 'Actuadores y sensores operando en ciclo continuo.',
        logTitle: 'Bitácora generada en sesión',
        exportCsv: 'Exportar .CSV',
      }

  const activeMeta = STATION_META[selectedId]
  const activeStage = stationStages[selectedId] ?? 'operational'

  const stageColorBadge = {
    operational: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    reported: 'border-amber-500/35 bg-amber-500/12 text-amber-300',
    assigned: 'border-sky-500/35 bg-sky-500/12 text-sky-300',
    repairing: 'border-indigo-500/35 bg-indigo-500/15 text-indigo-200',
    audited: 'border-violet-400/35 bg-violet-500/15 text-violet-200',
  }[activeStage]

  const ActionIcon = {
    operational: QrCode,
    reported: Wrench,
    assigned: Cpu,
    repairing: ShieldCheck,
    audited: CheckCircle2,
  }[activeStage]

  return (
    <div className="mt-14 overflow-hidden rounded-3xl border border-white/10 bg-[#08070f] shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
      {/* Top control strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-white/[0.02] px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Estaciones de planta">
          {STATION_ORDER.map((id) => {
            const m = STATION_META[id]
            const st = stationStages[id] ?? 'operational'
            const active = id === selectedId
            const swatch =
              st === 'reported'
                ? 'bg-amber-400'
                : st === 'assigned'
                  ? 'bg-sky-400'
                  : st === 'repairing'
                    ? 'bg-indigo-400'
                    : st === 'audited'
                      ? 'bg-violet-300'
                      : 'bg-emerald-400'
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectStation(id)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-2.5 py-1.5 font-mono text-xs transition-colors sm:min-h-0 ${
                  active
                    ? 'border-indigo-400/50 bg-indigo-500/15 text-white'
                    : 'border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                }`}
              >
                <span className={`h-2 w-2 rounded-sm ${swatch}`} aria-hidden="true" />
                <span>{m.code}</span>
              </button>
            )
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-white/10 bg-black/40 p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('solid')}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors sm:min-h-0 ${
                viewMode === 'solid' ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.solidBtn}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('scada')}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors sm:min-h-0 ${
                viewMode === 'scada' ? 'bg-indigo-600 text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.scadaBtn}
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              const nextFocus = !focusSelected
              setFocusSelected(nextFocus)
              setZoomScale(nextFocus ? 1.28 : 1)
            }}
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors sm:min-h-0 ${
              focusSelected
                ? 'border-indigo-400/45 bg-indigo-500/15 text-indigo-200'
                : 'border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25 hover:text-white'
            }`}
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            {focusSelected ? copy.overviewBtn : copy.focusBtn}
          </button>

          <div className="inline-flex items-center rounded-lg border border-white/10 bg-white/[0.03]">
            <button
              type="button"
              aria-label="Zoom out"
              onClick={() => setZoomScale((z) => Math.max(0.82, +(z - 0.14).toFixed(2)))}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 py-1.5 text-zinc-300 transition-colors hover:text-white sm:min-h-0 sm:min-w-0"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span className="border-x border-white/10 px-2 font-mono text-xs tabular-nums text-zinc-300">
              {Math.round(zoomScale * 100)}%
            </span>
            <button
              type="button"
              aria-label="Zoom in"
              onClick={() => setZoomScale((z) => Math.min(1.65, +(z + 0.14).toFixed(2)))}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 py-1.5 text-zinc-300 transition-colors hover:text-white sm:min-h-0 sm:min-w-0"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleResetPlant}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white sm:min-h-0 sm:min-w-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{copy.resetPlant}</span>
          </button>
        </div>
      </div>

      {/* Main 3D Canvas + Live Operations Panel */}
      <div className="grid lg:grid-cols-12">
        {/* 3D Interactive Plant Bay */}
        <div className="relative h-[370px] border-b border-white/[0.08] sm:h-[430px] lg:col-span-8 lg:border-b-0 lg:border-r">
          <PlantFloorTwinCanvas
            selectedId={selectedId}
            stationStages={stationStages}
            viewMode={viewMode}
            zoomScale={zoomScale}
            cameraResetKey={cameraResetKey}
            focusSelected={focusSelected}
            onSelectStation={handleSelectStation}
            stageLabels={copy.stageShort}
          />

          <div className="pointer-events-none absolute inset-x-4 bottom-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
            <span className="rounded-md border border-white/10 bg-black/70 px-2.5 py-1 backdrop-blur-sm">
              {copy.dragHint}
            </span>
            <span className="rounded-md border border-white/10 bg-black/70 px-2.5 py-1 font-mono text-zinc-400 backdrop-blur-sm">
              {copy.simTag}
            </span>
          </div>
        </div>

        {/* Functional Workflow & Folio Log Panel */}
        <div className="flex flex-col justify-between bg-[#0a0912] p-5 sm:p-6 lg:col-span-4">
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono text-xs text-indigo-300">
                  {activeMeta.code} · {activeMeta.zones[language] ?? activeMeta.zones.es}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold text-white">
                  {activeMeta.names[language] ?? activeMeta.names.es}
                </h3>
              </div>
              <span className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-xs ${stageColorBadge}`}>
                {copy.stageShort[activeStage]}
              </span>
            </div>

            <p className="mt-2 text-xs text-zinc-400">{copy.stageLong[activeStage]}</p>

            {/* Dynamic Incident / Execution Box */}
            <div className="mt-4 rounded-xl border border-white/[0.08] bg-white/[0.025] p-3.5 text-xs">
              {activeStage === 'operational' ? (
                <p className="leading-relaxed text-zinc-300">{copy.nominalContext}</p>
              ) : (
                <div className="space-y-1.5">
                  <p className="flex items-center gap-1.5 font-medium text-amber-300">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{copy.faultContext}</span>
                  </p>
                  <p className="text-zinc-200">{activeMeta.sampleFault[language] ?? activeMeta.sampleFault.es}</p>
                  {(activeStage === 'repairing' || activeStage === 'audited') && (
                    <p className="border-t border-white/[0.06] pt-1.5 text-emerald-300">
                      {activeMeta.sampleFix[language] ?? activeMeta.sampleFix.es}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Interactive Workflow Trigger */}
            <button
              type="button"
              onClick={handleAdvanceStation}
              className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              <ActionIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copy.nextAction[activeStage]}</span>
            </button>
          </div>

          {/* Live Exportable Session Audit Log */}
          <div className="mt-6 border-t border-white/[0.08] pt-4">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-zinc-400">
                {copy.logTitle}
              </span>
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-xs text-zinc-300 transition-colors hover:border-indigo-400/40 hover:text-white sm:min-h-0"
              >
                <Download className="h-3 w-3" aria-hidden="true" />
                {copy.exportCsv}
              </button>
            </div>

            <ul className="max-h-36 space-y-2 overflow-y-auto pr-1 text-xs">
              {logs.map((entry) => (
                <li
                  key={`${entry.folio}-${entry.time}`}
                  className="rounded-lg border border-white/[0.06] bg-black/35 px-3 py-2"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="text-indigo-300">
                      {entry.folio} · {entry.station}
                    </span>
                    <span className="text-zinc-500 tabular-nums">{entry.time}</span>
                  </div>
                  <p className="mt-0.5 text-zinc-300">{entry.action}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
