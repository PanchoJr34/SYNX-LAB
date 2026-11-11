import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  FileSpreadsheet,
  QrCode,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  SlidersHorizontal,
  FileText,
  AlertTriangle,
  Play,
  RotateCcw,
} from 'lucide-react'
import { useAppSettings } from '../../context/AppSettings'
import { cn } from '../../lib/cn'
import { navigateToHash } from '../../router'

export function Showcase() {
  const { language } = useAppSettings()
  const isEn = language === 'en'
  const shouldReduceMotion = useReducedMotion()

  // Slider state: 0 = 100% After, 100 = 100% Before. Default 50 (half and half)
  const [sliderPos, setSliderPos] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const [mobileTab, setMobileTab] = useState('before') // 'before' | 'after' for mobile tabs
  const [isSectionVisible, setIsSectionVisible] = useState(false)
  const [timelineVisible, setTimelineVisible] = useState(false)

  // Animated downtime counter for the "Before" desk scene (runs from 00:00 to 35:00)
  const [downtimeMinutes, setDowntimeMinutes] = useState(35)
  const [downtimeSeconds, setDowntimeSeconds] = useState(0)

  const sectionRef = useRef(null)
  const sliderContainerRef = useRef(null)
  const videoRef = useRef(null)
  const timelineRef = useRef(null)

  // Observer to load and play video only when in view
  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsSectionVisible(true)
          if (videoRef.current) {
            videoRef.current.preload = 'metadata'
            videoRef.current.play().catch(() => {})
          }
        }
      },
      { rootMargin: '200px 0px', threshold: 0.1 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Timeline entry animation observer (fires once)
  useEffect(() => {
    const el = timelineRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimelineVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Timer loop for "Before" downtime counter
  useEffect(() => {
    if (shouldReduceMotion) return
    let current = 0
    const target = 35 * 60 // 35 minutes in seconds
    const interval = setInterval(() => {
      current += 15
      if (current >= target) {
        current = target
        clearInterval(interval)
      }
      setDowntimeMinutes(Math.floor(current / 60))
      setDowntimeSeconds(current % 60)
    }, 40)

    return () => clearInterval(interval)
  }, [shouldReduceMotion])

  // Mouse & Touch slider drag handlers
  const handlePointerDown = (e) => {
    e.preventDefault()
    setIsDragging(true)
    updateSliderFromPointer(e.clientX)
    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', handlePointerUp)
  }

  const handlePointerMove = (e) => {
    updateSliderFromPointer(e.clientX)
  }

  const handlePointerUp = () => {
    setIsDragging(false)
    window.removeEventListener('pointermove', handlePointerMove)
    window.removeEventListener('pointerup', handlePointerUp)
  }

  const updateSliderFromPointer = useCallback((clientX) => {
    if (!sliderContainerRef.current) return
    const rect = sliderContainerRef.current.getBoundingClientRect()
    const offsetX = clientX - rect.left
    const percentage = Math.min(100, Math.max(0, (offsetX / rect.width) * 100))
    // sliderPos represents the reveal divider: left side is Before (0 to sliderPos), right is After
    setSliderPos(percentage)
  }, [])

  // Keyboard controls for accessible slider
  const handleSliderKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setSliderPos((prev) => Math.max(0, prev - 5))
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      setSliderPos((prev) => Math.min(100, prev + 5))
    } else if (e.key === 'Home') {
      e.preventDefault()
      setSliderPos(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      setSliderPos(100)
    }
  }

  // Impact metrics data
  // TODO: Confirmar si 35 min es el tiempo máximo o promedio previo a la implementación del sistema
  // TODO: Confirmar si los tiempos de respuesta para auditorías NOM-059 se medían en días antes del software
  // TODO: Confirmar el 100% de tickets con firma electrónica en la planta
  const METRICS = [
    {
      value: '35 min → 5 min',
      label: isEn
        ? 'Maximum time to attend a breakdown (SLA)'
        : 'Tiempo máximo para atender una falla (SLA)',
    },
    {
      value: isEn ? 'Days → minutes' : 'Días → minutos',
      label: isEn
        ? 'To deliver audit evidence (NOM-059)'
        : 'Para entregar evidencia en una auditoría',
    },
    {
      value: '0 → 100%',
      label: isEn
        ? 'Breakdowns registered with folio, timestamp and signature'
        : 'Fallas registradas con folio, hora y firma',
    },
  ]

  // Timeline 5-step single failure flow
  const TIMELINE_STEPS = [
    {
      step: '01',
      time: '14:38',
      title: isEn ? 'Operator scans QR & reports' : 'Operador escanea QR y reporta',
      desc: isEn
        ? 'Incident opened in under 15 seconds from machine barcode.'
        : 'Ticket levantado en segundos desde el código pegado en la máquina.',
    },
    {
      step: '02',
      time: '14:38',
      title: isEn ? 'Maintenance receives ticket' : 'Mantenimiento recibe el ticket',
      desc: isEn
        ? 'Audio alert triggers; 5-min SLA countdown begins.'
        : 'Alerta sonora en taller y arranca el semáforo SLA de 5 minutos.',
    },
    {
      step: '03',
      time: '14:41',
      title: isEn ? 'Technician assigned' : 'Técnico asignado',
      desc: isEn
        ? 'Shift mechanic acknowledges and departs with fault catalog.'
        : 'Mecánico de guardia acepta ticket con historial previo de la máquina.',
    },
    {
      step: '04',
      time: '15:01',
      title: isEn ? 'Equipment released' : 'Equipo liberado',
      desc: isEn
        ? 'Seal lubricated, part replaced, test run completed.'
        : 'Sello reemplazado, prueba de inyección completada y línea activa.',
    },
    {
      step: '05',
      time: '15:06',
      title: isEn ? 'Quality signs digital log' : 'Calidad firma la bitácora',
      desc: isEn
        ? 'Electronic signature closed for NOM-059 audit trail.'
        : 'Firma digital de conformidad cerrada, lista para auditoría sanitaria.',
    },
  ]

  const formattedDowntime = `${String(downtimeMinutes).padStart(2, '0')}:${String(
    downtimeSeconds
  ).padStart(2, '0')}`

  return (
    <section
      ref={sectionRef}
      id="showcase"
      aria-labelledby="showcase-heading"
      className="relative py-20 sm:py-28 lg:py-32 overflow-hidden bg-obsidian text-silver"
    >
      {/* Background ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-full max-w-6xl h-[600px] rounded-full opacity-40 blur-[140px]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(124, 58, 237, 0.22) 0%, rgba(242, 228, 196, 0.08) 50%, transparent 75%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ========================================================= */}
        {/* 1. ENCABEZADO */}
        {/* ========================================================= */}
        <div className="mx-auto max-w-3xl text-center mb-12 sm:mb-16">
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#F2E4C4]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F2E4C4] animate-pulse" />
            <span>{isEn ? 'ENGINEERING CASE STUDY' : 'CASO DE INGENIERÍA'}</span>
          </p>

          <h2
            id="showcase-heading"
            className="mt-4 font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-silver [text-wrap:balance]"
          >
            {isEn
              ? 'From paper logs to real-time plant control'
              : 'Del reporte en papel al control en tiempo real'}
          </h2>

          <p className="mt-5 mx-auto text-base sm:text-lg text-silver-muted max-w-2xl leading-relaxed [text-wrap:pretty]">
            {isEn
              ? 'How we digitized shop floor maintenance: replacing radio chatter and handwritten notes with a live 5-minute SLA alarm and digital audit trails.'
              : 'Cómo digitalizamos el mantenimiento en una planta de manufactura: de radios y notas en papel a un sistema con semáforo SLA de 5 minutos y trazabilidad electrónica.'}
          </p>
        </div>

        {/* ========================================================= */}
        {/* 2. TRES CIFRAS DE IMPACTO */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14 sm:mb-20">
          {METRICS.map((metric, i) => (
            <div
              key={i}
              className="relative rounded-2xl bg-surface border hairline p-6 sm:p-7 flex flex-col justify-between hover:border-champagne/35 transition-colors shadow-lg"
            >
              <div className="font-display text-4xl sm:text-5xl font-bold text-[#F2E4C4] tracking-tight tabular-nums">
                {metric.value}
              </div>
              <p className="mt-3 text-sm sm:text-[15px] font-medium text-silver-muted leading-snug">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        {/* ========================================================= */}
        {/* 3. COMPARADOR ANTES / DESPUÉS (PIEZA CENTRAL) */}
        {/* ========================================================= */}
        <div className="relative mb-20 sm:mb-28">
          {/* Controls Bar: Top Selector Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-silver-muted">
                {isEn ? 'Comparison Mode:' : 'Modo comparador:'}
              </span>
              <span className="text-xs font-mono text-[#F2E4C4]">
                {sliderPos < 25
                  ? isEn
                    ? '100% Live System'
                    : '100% Sistema en planta'
                  : sliderPos > 75
                  ? isEn
                    ? '100% Manual Workflow'
                    : '100% Operación anterior'
                  : isEn
                  ? 'Side-by-side view'
                  : 'Vista lado a lado'}
              </span>
            </div>

            {/* Quick jump buttons */}
            <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-surface-2 border hairline">
              <button
                type="button"
                onClick={() => {
                  setSliderPos(100)
                  setMobileTab('before')
                }}
                className={cn(
                  'px-4 py-1.5 rounded-full text-xs font-mono font-medium transition-colors cursor-pointer',
                  (sliderPos > 50 || mobileTab === 'before')
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold'
                    : 'text-silver-muted hover:text-white'
                )}
              >
                {isEn ? 'Before: Manual' : 'Antes: Manual'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSliderPos(0)
                  setMobileTab('after')
                }}
                className={cn(
                  'px-4 py-1.5 rounded-full text-xs font-mono font-medium transition-colors cursor-pointer',
                  (sliderPos <= 50 || mobileTab === 'after')
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold'
                    : 'text-silver-muted hover:text-white'
                )}
              >
                {isEn ? 'After: System' : 'Después: Sistema'}
              </button>
            </div>
          </div>

          {/* ===================================================== */}
          {/* DESKTOP / TABLET SLIDER VIEW (>= 768px)               */}
          {/* ===================================================== */}
          <div
            ref={sliderContainerRef}
            className="hidden md:block relative w-full h-[620px] rounded-3xl overflow-hidden border hairline shadow-2xl select-none bg-[#090812]"
          >
            {/* ---------------- LADO DESPUÉS (Base layer) ---------------- */}
            <div className="absolute inset-0 w-full h-full p-8 sm:p-10 flex flex-col justify-between bg-gradient-to-br from-[#0a1118] via-[#090e17] to-[#070b12]">
              {/* Top status bar */}
              <div className="flex items-center justify-between pb-4 border-b border-emerald-500/15">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300">
                    {isEn ? 'AFTER: PLANT PLATFORM IN PRODUCTION' : 'DESPUÉS: SISTEMA EN PLANTA EN VIVO'}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono text-emerald-300 bg-emerald-950/40 border border-emerald-500/25">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  {isEn ? 'Firestore Realtime Sync' : 'Firestore en tiempo real'}
                </span>
              </div>

              {/* Main content grid: Video + 3 key bullet points */}
              <div className="grid grid-cols-12 gap-8 items-center my-auto">
                {/* Video container */}
                <div className="col-span-8 relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black aspect-[16/10]">
                  {/* TODO: Colocar el archivo final del video en /public/planta-nom059.mp4 */}
                  {/* TODO: Generar póster oficial a partir del video cuando se suministre el clip definitivo */}
                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload={isSectionVisible ? 'metadata' : 'none'}
                    poster="/planta-nom059-poster.jpg"
                    aria-label="Operador reporta una falla por QR, el técnico la atiende y Calidad firma la bitácora"
                    className="w-full h-full object-cover"
                  >
                    <source src="/planta-nom059.mp4" type="video/mp4" />
                    {/* Fallback image in case the video is not present on disk */}
                    <img
                      src="/planta-nom059-poster.jpg"
                      alt="Operador reporta una falla por QR, el técnico la atiende y Calidad firma la bitácora"
                      className="w-full h-full object-cover"
                    />
                  </video>

                  {/* Corner tag overlay */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md border border-white/10 text-[11px] font-mono text-emerald-300">
                    CRM Mantenimiento · Planta
                  </div>
                </div>

                {/* 3 bullet points */}
                <div className="col-span-4 flex flex-col justify-center space-y-5">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5 text-emerald-400">
                      <QrCode className="w-3.5 h-3.5" />
                    </div>
                    <p className="text-[15px] text-silver font-medium leading-snug">
                      {isEn
                        ? 'QR-code reporting from mobile phone, with photo & digital signature'
                        : 'Reporte por QR desde el celular, con foto y firma'}
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5 text-emerald-400">
                      <Clock className="w-3.5 h-3.5" />
                    </div>
                    <p className="text-[15px] text-silver font-medium leading-snug">
                      {isEn
                        ? 'SLA Traffic Light: green < 5 min, amber 5–15, red > 15'
                        : 'Semáforo SLA: verde < 5 min, ámbar 5–15, rojo > 15'}
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5 text-emerald-400">
                      <ShieldCheck className="w-3.5 h-3.5" />
                    </div>
                    <p className="text-[15px] text-silver font-medium leading-snug">
                      {isEn
                        ? 'Electronic log with digital signature, exportable for NOM-059 audit'
                        : 'Bitácora con firma electrónica, exportable para auditoría'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom footer bar */}
              <div className="pt-3 border-t border-emerald-500/15 flex items-center justify-between text-xs font-mono text-emerald-300/80">
                <span>✓ Tiempos de atención auditables en vivo</span>
                <span>NOM-059-SSA1 & ISO Compliance</span>
              </div>
            </div>

            {/* ---------------- LADO ANTES (Clipped layer) ---------------- */}
            <div
              className="absolute inset-y-0 left-0 overflow-hidden bg-gradient-to-br from-[#1c1412] via-[#150f0e] to-[#0d0908] border-r-2 border-[#F2E4C4]"
              style={{
                width: `${sliderPos}%`,
                willChange: 'width',
              }}
            >
              {/* Inner wrapper fixed at the full width of the container so content doesn't squeeze */}
              <div className="w-[1200px] max-w-none h-full p-8 sm:p-10 flex flex-col justify-between">
                {/* Top status bar */}
                <div className="flex items-center justify-between pb-4 border-b border-amber-500/15 w-[calc(100%-80px)]">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse shadow-[0_0_10px_rgba(244,63,94,0.8)]" />
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-300">
                      {isEn ? 'BEFORE: SHOP FLOOR REALITY' : 'ANTES: EL PROBLEMA EN PISO'}
                    </span>
                  </div>

                  {/* Downtime counter running from 00:00 to 35:00 */}
                  <div className="flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-rose-950/40 border border-rose-500/30">
                    <span className="font-mono text-xs text-rose-300 uppercase tracking-widest font-semibold">
                      {isEn ? 'DOWNTIME' : 'TIEMPO MUERTO'}
                    </span>
                    <span className="font-mono text-sm font-bold text-rose-400 tabular-nums">
                      {formattedDowntime} min
                    </span>
                  </div>
                </div>

                {/* Desk Scene: 3 overlapping and tilted physical artifacts */}
                <div className="relative h-[420px] w-full my-auto">
                  {/* Artifact A: Fake Excel Spreadsheet */}
                  <div
                    className="absolute top-2 left-6 w-[560px] rounded-2xl bg-[#14121a] border border-amber-500/20 p-5 shadow-2xl -rotate-2 transform-gpu"
                    style={{ filter: 'drop-shadow(0 15px 30px rgba(0,0,0,0.8))' }}
                  >
                    <div className="flex items-center justify-between pb-3 border-b hairline mb-3">
                      <div className="flex items-center gap-2">
                        <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                        <span className="font-mono text-xs text-silver font-semibold">
                          bitacora_mantenimiento_v2_respaldo.xlsx
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-amber-400 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-500/30">
                        Copia local · Sin sincronizar
                      </span>
                    </div>

                    <table className="w-full text-left font-mono text-xs">
                      <thead>
                        <tr className="border-b hairline text-[11px] text-silver-muted uppercase">
                          <th className="py-1.5 px-2">Falla reportada</th>
                          <th className="py-1.5 px-2">Estatus</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        <tr>
                          <td className="py-2.5 px-2 text-silver">Fuga de aceite</td>
                          <td className="py-2.5 px-2">
                            <span className="px-2 py-0.5 rounded text-[11px] bg-amber-500/10 text-amber-300 border border-amber-500/20">
                              Sin atender
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-2 text-silver-muted line-through">
                            Rebaba excesiva
                          </td>
                          <td className="py-2.5 px-2 text-zinc-500 line-through">
                            ¿Cancelado?
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-2 text-rose-300 font-semibold">
                            Paro por sobrecalentamiento
                          </td>
                          <td className="py-2.5 px-2">
                            <span className="px-2 py-0.5 rounded text-[11px] bg-rose-500/15 text-rose-400 border border-rose-500/30 font-bold">
                              Paro activo (35 min)
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Artifact B: WhatsApp Chat Bubble */}
                  <div
                    className="absolute top-28 left-[440px] w-[340px] rounded-2xl bg-[#1e242b] border border-white/15 p-4 shadow-2xl rotate-3 transform-gpu z-10"
                    style={{ filter: 'drop-shadow(0 20px 35px rgba(0,0,0,0.85))' }}
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-white/10 mb-2.5">
                      <span className="text-xs font-semibold text-emerald-400">
                        Grupo Mantenimiento y Turno
                      </span>
                      <span className="text-[10px] font-mono text-zinc-400">10:14 am</span>
                    </div>
                    <p className="text-xs sm:text-[13px] text-white leading-relaxed">
                      “¿Alguien que venga a la máquina 4? Lleva 20 minutos parada y no llega nadie.”
                    </p>
                    <div className="mt-2 text-right">
                      <span className="text-[10px] font-mono text-zinc-400">Sin respuesta formal</span>
                    </div>
                  </div>

                  {/* Artifact C: Post-it / Paper sticky note */}
                  <div
                    className="absolute bottom-4 left-24 w-[380px] rounded-xl bg-[#2e2617] border-2 border-[#d97706]/40 p-4 shadow-2xl -rotate-3 transform-gpu z-20"
                    style={{ filter: 'drop-shadow(0 15px 30px rgba(0,0,0,0.9))' }}
                  >
                    <div className="flex items-center justify-between pb-1.5 border-b border-amber-600/30 mb-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-amber-300 font-bold">
                        NOTA EN PAPEL // TABLERO DE MÁQUINA
                      </span>
                      <span className="text-[10px] font-mono text-amber-400">Sin folio</span>
                    </div>
                    <p className="font-sans text-xs sm:text-[13px] font-medium text-amber-100 italic leading-snug">
                      “Máquina 4 tirando rebaba desde las 10 am. No mover hasta que venga mantenimiento.”
                    </p>
                    <div className="mt-2 text-[10px] font-mono text-amber-400/70">
                      Sin firma de entrega · Sin trazabilidad para auditoría
                    </div>
                  </div>
                </div>

                {/* Bottom footer bar */}
                <div className="pt-3 border-t border-amber-500/15 text-xs font-mono text-amber-400/80 w-[calc(100%-80px)]">
                  ⚠ Tiempos muertos no registrados, hojas perdidas y carpetas físicas sin conciliar
                </div>
              </div>
            </div>

            {/* Slider Divider Handle with ARIA attributes */}
            <div
              role="slider"
              tabIndex={0}
              aria-label={
                isEn
                  ? 'Before and After comparison slider. Use left and right arrow keys.'
                  : 'Control deslizante antes y después. Usa las flechas izquierda y derecha.'
              }
              aria-valuenow={Math.round(sliderPos)}
              aria-valuemin={0}
              aria-valuemax={100}
              onKeyDown={handleSliderKeyDown}
              onPointerDown={handlePointerDown}
              className="absolute top-0 bottom-0 z-30 flex items-center justify-center cursor-ew-resize group/handle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2E4C4]"
              style={{
                left: `calc(${sliderPos}% - 22px)`,
                width: '44px',
              }}
            >
              {/* Handle Knob */}
              <div className="relative flex items-center justify-center w-11 h-11 rounded-full bg-[#F2E4C4] text-obsidian shadow-[0_0_24px_rgba(242,228,196,0.6)] border-2 border-obsidian transition-transform group-hover/handle:scale-110 active:scale-95">
                <SlidersHorizontal className="w-5 h-5 text-obsidian" strokeWidth={2.5} />
              </div>
            </div>
          </div>

          {/* ===================================================== */}
          {/* MOBILE VIEW (< 768px): TWO DEDICATED TABS            */}
          {/* ===================================================== */}
          <div className="block md:hidden">
            {mobileTab === 'before' ? (
              /* Mobile BEFORE card */
              <div className="rounded-2xl bg-gradient-to-b from-[#181210] to-[#0c0908] border border-amber-500/30 p-5 shadow-xl space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-amber-500/20">
                  <span className="font-mono text-xs font-bold text-amber-300 uppercase">
                    ANTES: OPERACIÓN MANUAL
                  </span>
                  <div className="px-2.5 py-1 rounded-full bg-rose-950/60 border border-rose-500/30 text-[11px] font-mono text-rose-300 font-bold">
                    35 min tiempo muerto
                  </div>
                </div>

                {/* Mobile Excel snippet */}
                <div className="rounded-xl bg-[#121018] border hairline p-3.5">
                  <div className="flex items-center gap-2 mb-2 font-mono text-xs font-semibold text-silver">
                    <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                    <span className="truncate">bitacora_mantenimiento_v2.xlsx</span>
                  </div>
                  <div className="space-y-1.5 font-mono text-xs">
                    <div className="flex justify-between p-1.5 rounded bg-white/[0.03]">
                      <span className="text-silver">Fuga de aceite</span>
                      <span className="text-amber-400">Sin atender</span>
                    </div>
                    <div className="flex justify-between p-1.5 rounded bg-white/[0.03] text-zinc-500 line-through">
                      <span>Rebaba excesiva</span>
                      <span>¿Cancelado?</span>
                    </div>
                    <div className="flex justify-between p-1.5 rounded bg-rose-500/10 border border-rose-500/20 text-rose-300 font-bold">
                      <span>Paro sobrecalentamiento</span>
                      <span>Paro activo</span>
                    </div>
                  </div>
                </div>

                {/* Mobile Chat */}
                <div className="rounded-xl bg-[#1c2229] border border-white/10 p-3.5">
                  <div className="text-[11px] font-mono text-zinc-400 mb-1">
                    WhatsApp Turno · 10:14 am
                  </div>
                  <p className="text-xs text-white leading-relaxed">
                    “¿Alguien que venga a la máquina 4? Lleva 20 minutos parada y no llega nadie.”
                  </p>
                </div>

                {/* Mobile Post-it note */}
                <div className="rounded-xl bg-[#2b2314] border border-amber-500/40 p-3.5">
                  <div className="text-[10px] font-mono text-amber-400 font-semibold mb-1">
                    Nota en papel en tablero
                  </div>
                  <p className="text-xs text-amber-100 italic">
                    “Máquina 4 tirando rebaba desde las 10 am. No mover hasta que venga mantenimiento.”
                  </p>
                  <span className="text-[10px] font-mono text-amber-400/60 block mt-1">
                    Sin folio ni hora de entrega
                  </span>
                </div>
              </div>
            ) : (
              /* Mobile AFTER card */
              <div className="rounded-2xl bg-gradient-to-b from-[#0b131a] to-[#060a0f] border border-emerald-500/30 p-5 shadow-xl space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-emerald-500/20">
                  <span className="font-mono text-xs font-bold text-emerald-300 uppercase">
                    DESPUÉS: SISTEMA EN PLANTA
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-[11px] font-mono text-emerald-300">
                    SLA &lt; 5 min
                  </span>
                </div>

                {/* Mobile video / poster */}
                <div className="rounded-xl overflow-hidden border border-white/10 aspect-[16/10] bg-black">
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload={isSectionVisible ? 'metadata' : 'none'}
                    poster="/planta-nom059-poster.jpg"
                    aria-label="Operador reporta una falla por QR, el técnico la atiende y Calidad firma la bitácora"
                    className="w-full h-full object-cover"
                  >
                    <source src="/planta-nom059.mp4" type="video/mp4" />
                    <img
                      src="/planta-nom059-poster.jpg"
                      alt="Operador reporta una falla por QR, el técnico la atiende y Calidad firma la bitácora"
                      className="w-full h-full object-cover"
                    />
                  </video>
                </div>

                {/* Mobile 3 points */}
                <div className="space-y-3 pt-1">
                  <div className="flex items-start gap-2.5 text-xs text-silver">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>Reporte por QR desde el celular, con foto y firma</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-silver">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>Semáforo SLA: verde &lt; 5 min, ámbar 5–15, rojo &gt; 15</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-silver">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>Bitácora con firma electrónica, exportable para auditoría</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ========================================================= */}
        {/* 4. "CÓMO FUNCIONA AHORA": LÍNEA DE TIEMPO HORIZONTAL     */}
        {/* ========================================================= */}
        <div ref={timelineRef} className="mb-20 sm:mb-28">
          <div className="text-center max-w-xl mx-auto mb-12 sm:mb-16">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F2E4C4]">
              {isEn ? 'THE NEW WORKFLOW' : 'CÓMO FUNCIONA AHORA'}
            </p>
            <h3 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-silver">
              {isEn ? 'Timeline of a single resolved breakdown' : 'Línea de tiempo de una sola falla'}
            </h3>
            <p className="mt-2 text-sm text-silver-muted">
              {isEn
                ? 'From QR scan on machine to Quality closure in 28 minutes.'
                : 'Desde el escaneo del código QR en máquina hasta el cierre de Calidad en 28 minutos.'}
            </p>
          </div>

          {/* Timeline steps container: Horizontal on desktop, Vertical on mobile */}
          <div className="relative">
            {/* Connecting line (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-7 left-12 right-12 h-0.5 bg-gradient-to-r from-emerald-500/40 via-champagne/40 to-emerald-500/40 z-0"
            />

            {/* Connecting line (Mobile vertical) */}
            <div
              aria-hidden="true"
              className="block lg:hidden absolute top-6 bottom-6 left-6 w-0.5 bg-gradient-to-b from-emerald-500/40 via-champagne/40 to-emerald-500/40 z-0"
            />

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-4 relative z-10">
              {TIMELINE_STEPS.map((step, index) => {
                const delayMs = shouldReduceMotion ? 0 : index * 0.12

                return (
                  <motion.div
                    key={step.step}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                    animate={
                      timelineVisible
                        ? { opacity: 1, y: 0 }
                        : shouldReduceMotion
                        ? { opacity: 1 }
                        : {}
                    }
                    transition={{
                      duration: 0.5,
                      delay: delayMs,
                      ease: [0.23, 1, 0.32, 1],
                    }}
                    className="relative flex flex-row lg:flex-col items-start gap-4 lg:gap-3 p-4 sm:p-5 rounded-2xl bg-surface border hairline hover:border-champagne/30 transition-colors"
                  >
                    {/* Timestamp & Step Badge */}
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="w-9 h-9 rounded-full bg-[#181628] border-2 border-[#F2E4C4] text-[#F2E4C4] font-mono text-xs font-bold flex items-center justify-center shadow-md">
                        {step.step}
                      </div>
                      <span className="font-mono text-xs font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                        {step.time}
                      </span>
                    </div>

                    {/* Step Title & Desc */}
                    <div className="min-w-0">
                      <h4 className="text-sm sm:text-[15px] font-semibold text-silver leading-snug">
                        {step.title}
                      </h4>
                      <p className="mt-1 text-xs text-silver-muted leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* 5. CIERRE: TARJETA "SOLUCIÓN EN PRODUCCIÓN"                */}
        {/* ========================================================= */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="rounded-3xl bg-gradient-to-b from-surface-2 to-surface border hairline p-8 sm:p-12 shadow-2xl relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(168,85,247,0.12),transparent_70%)]"
            />

            <span className="relative z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono text-[#F2E4C4] bg-[#F2E4C4]/10 border border-[#F2E4C4]/25 mb-4">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>{isEn ? 'PRODUCTION VERIFIED' : 'SOLUCIÓN EN PRODUCCIÓN'}</span>
            </span>

            <h3 className="relative z-10 font-display text-2xl sm:text-3xl font-bold text-silver">
              {isEn
                ? 'Ready to eliminate paper logs in your plant?'
                : '¿Listo para eliminar los reportes en papel en tu planta?'}
            </h3>

            <p className="relative z-10 mt-3 text-sm sm:text-base text-silver-muted max-w-lg mx-auto leading-relaxed">
              {isEn
                ? 'We build custom industrial systems that connect floor operators, technicians and quality auditors in real time.'
                : 'Construimos sistemas industriales a la medida que conectan operadores en piso, técnicos y auditores de calidad en tiempo real.'}
            </p>

            <div className="relative z-10 mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href="#proyectos"
                onClick={navigateToHash('#proyectos')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold bg-[#F2E4C4] text-obsidian shadow-[0_10px_25px_-5px_rgba(242,228,196,0.35)] hover:brightness-105 active:scale-[0.97] transition-all cursor-pointer"
              >
                <span>{isEn ? 'View live solutions in production' : 'Ver solución en producción'}</span>
                <ArrowRight size={16} strokeWidth={2} />
              </a>

              <a
                href="#contact"
                onClick={navigateToHash('#contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-medium glass border hairline text-silver hover:border-champagne/40 hover:text-champagne transition-colors cursor-pointer"
              >
                {isEn ? 'Talk with an engineer' : 'Hablar con un ingeniero'}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Showcase
