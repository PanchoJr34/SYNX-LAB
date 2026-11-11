import { useState, useId } from 'react'
import {
  Gamepad2,
  ShieldCheck,
  Sparkles,
  Layers,
  Box,
  Check,
  SlidersHorizontal,
} from 'lucide-react'
import { useAppSettings } from '../../context/AppSettings'
import SpotlightCard from '../reactbits/SpotlightCard'
import RenderBuildCanvas from '../reactbits/RenderBuildCanvas'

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

const COPY = {
  es: {
    eyebrow: 'Laboratorio 3D y Simulación',
    heading: 'Simulación interactiva, videojuegos y render 3D',
    subheading:
      'Desde la estructura del mallado hasta el cálculo de iluminación. Desarrollamos modelos tridimensionales para videojuegos, simuladores técnicos y visualización en tiempo real.',
    simulator: {
      title: 'Simulador de construcción de render',
      badge: 'Interactivo en tiempo real',
      tablistLabel: 'Fases de construcción de render',
      sliderLabel: 'Progreso de construcción de render',
      phases: [
        {
          id: 'cad-wireframe',
          name: 'Fase 1: Malla CAD y Topología',
          shortName: '1. Malla CAD',
          caption:
            'Modelado poligonal y topología limpia. Trazamos aristas, vértices y cotas dimensionales para garantizar mallas ligeras y sin defectos geométricos antes de animar o exportar.',
          tools: ['CAD', 'AutoCAD', 'SolidWorks', 'Topología limpia'],
          telemetry: [
            { label: 'Vértices', value: '1,428' },
            { label: 'Polígonos', value: '2,856 tris' },
            { label: 'Escala', value: '1:1 métrica' },
          ],
        },
        {
          id: 'solid-physics',
          name: 'Fase 2: Geometría Sólida y Física',
          shortName: '2. Sólido y Física',
          caption:
            'Cuerpos rígidos, colisiones y respuesta física en tiempo real. Asignamos masa, centro de gravedad y cajas de colisión para mecánicas jugables en motores interactivos.',
          tools: ['Unity', 'Roblox Studio', 'Lua', 'Física de colisión'],
          telemetry: [
            { label: 'Masa', value: '4.2 kg' },
            { label: 'Restitución', value: '0.42' },
            { label: 'Gravedad', value: '-9.81 m/s²' },
          ],
        },
        {
          id: 'pbr-render',
          name: 'Fase 3: Iluminación y Shaders PBR',
          shortName: '3. Render Final',
          caption:
            'Cálculo de iluminación física y materiales PBR. Calibramos reflejos especulares, luz de recorte en tonos champagne y violeta, y oclusión ambiental con calidad de render comercial.',
          tools: ['Blender', 'Cycles', 'Shaders GLSL', 'Fresnel PBR'],
          telemetry: [
            { label: 'Muestreo', value: '256 SPP' },
            { label: 'Motor', value: 'Cycles y GLSL' },
            { label: 'Color', value: 'Espacio sRGB' },
          ],
        },
      ],
      sliderStart: 'Topología CAD',
      sliderMid: 'Física y sólidos',
      sliderEnd: 'Render PBR',
    },
    cards: [
      {
        id: 'game-dev',
        icon: Gamepad2,
        title: 'Desarrollo de videojuegos',
        subtitle: 'Roblox Studio con Lua y Unity en C#',
        description:
          'Programamos mecánicas de juego, interfaces dinámicas y sistemas multijugador para Roblox Studio y Unity. Diseñamos economías virtuales balanceadas, inventarios y servidores optimizados para mantener tasas altas de retención de jugadores.',
        items: [
          'Guiones en Lua y C# con arquitectura modular',
          'Sistemas de inventario, misiones y progresión',
          'Optimización de mallas y niveles para dispositivos móviles',
          'Integración de efectos de sonido y retroalimentación táctil',
        ],
        tags: ['Roblox Studio', 'Lua', 'Unity', 'C#'],
      },
      {
        id: 'qa-testing',
        icon: ShieldCheck,
        title: 'Testing técnico y aseguramiento de calidad',
        subtitle: 'Pruebas funcionales, regresión y estrés',
        description:
          'Auditamos código, física y rendimiento antes de cada publicación. Ejecutamos suites de regresión automatizada, pruebas de carga concurrente y revisiones de compatibilidad de hardware para evitar caídas críticas en producción.',
        items: [
          'Pruebas de estrés y latencia en servidores con usuarios simultáneos',
          'Matrices de compatibilidad para navegadores, iOS y Android',
          'Registro detallado de incidencias y reportes de telemetría',
          'Verificación de seguridad en transacciones y almacenamiento',
        ],
        tags: ['Pruebas funcionales', 'Carga y estrés', 'Regresión', 'Telemetría'],
      },
      {
        id: 'interactive-invites',
        icon: Sparkles,
        title: 'Invitaciones digitales interactivas',
        subtitle: 'Experiencias web personalizadas para eventos',
        description:
          'Diseñamos invitaciones web interactivas para bodas, celebraciones privadas y congresos empresariales. Incluyen confirmación de asistencia en tiempo real, mapas interactivos, cronogramas de actividades y cuenta regresiva.',
        items: [
          'Confirmación de asistencia directa con enlace a WhatsApp y base de datos',
          'Ubicación con mapa interactivo y botones de Waze y Google Maps',
          'Cuenta regresiva en tiempo real y descarga de fecha al calendario',
          'Galería de fotos y mesa de regalos con datos bancarios seguros',
        ],
        tags: ['Confirmación en línea', 'Mapa interactivo', 'Cuenta regresiva', 'Móvil'],
      },
    ],
  },
  en: {
    eyebrow: '3D Lab & Simulation',
    heading: 'Interactive simulation, game mechanics, and 3D rendering',
    subheading:
      'From wireframe topology to lighting shaders. We engineer 3D assets for games, technical simulators, and real-time interactive visualization.',
    simulator: {
      title: 'Render construction simulator',
      badge: 'Real-time interactive',
      tablistLabel: 'Render construction phases',
      sliderLabel: 'Render construction progress',
      phases: [
        {
          id: 'cad-wireframe',
          name: 'Phase 1: CAD Wireframe & Topology',
          shortName: '1. CAD Wireframe',
          caption:
            'Polygonal modeling and clean topology. We map edges, vertices, and dimensional tolerances to ensure clean, lightweight geometry before animation or export.',
          tools: ['CAD', 'AutoCAD', 'SolidWorks', 'Clean topology'],
          telemetry: [
            { label: 'Vertices', value: '1,428' },
            { label: 'Polygons', value: '2,856 tris' },
            { label: 'Scale', value: '1:1 Metric' },
          ],
        },
        {
          id: 'solid-physics',
          name: 'Phase 2: Solid Geometry & Physics',
          shortName: '2. Solid & Physics',
          caption:
            'Rigid bodies, collisions, and real-time physical simulation. We configure mass, center of gravity, and collision hulls for responsive mechanics in game engines.',
          tools: ['Unity', 'Roblox Studio', 'Lua', 'Collision physics'],
          telemetry: [
            { label: 'Mass', value: '4.2 kg' },
            { label: 'Restitution', value: '0.42' },
            { label: 'Gravity', value: '-9.81 m/s²' },
          ],
        },
        {
          id: 'pbr-render',
          name: 'Phase 3: Lighting & PBR Shaders',
          shortName: '3. Final Render',
          caption:
            'Physical lighting calculations and PBR materials. We balance specular highlights, champagne and purple rim lighting, and ambient occlusion for commercial-grade presentation.',
          tools: ['Blender', 'Cycles', 'GLSL Shaders', 'PBR Fresnel'],
          telemetry: [
            { label: 'Samples', value: '256 SPP' },
            { label: 'Engine', value: 'Cycles & GLSL' },
            { label: 'Color', value: 'sRGB Space' },
          ],
        },
      ],
      sliderStart: 'CAD Topology',
      sliderMid: 'Physics & solids',
      sliderEnd: 'PBR Render',
    },
    cards: [
      {
        id: 'game-dev',
        icon: Gamepad2,
        title: 'Game development',
        subtitle: 'Roblox Studio with Lua & Unity in C#',
        description:
          'We script game mechanics, responsive user interfaces, and multiplayer systems for Roblox Studio and Unity. We design balanced virtual economies, progression loops, and optimized servers to maintain player retention.',
        items: [
          'Modular scripting in Lua and C#',
          'Inventory, quest, and progression architectures',
          'Geometry and level optimization for mobile devices',
          'Sound effects and tactile feedback integration',
        ],
        tags: ['Roblox Studio', 'Lua', 'Unity', 'C#'],
      },
      {
        id: 'qa-testing',
        icon: ShieldCheck,
        title: 'Technical QA & quality assurance',
        subtitle: 'Functional testing, regression suites, and load testing',
        description:
          'We audit source code, physics stability, and server performance before every release. We run automated regression suites, concurrent stress tests, and hardware matrices to prevent downtime in production.',
        items: [
          'Concurrent user load and latency stress testing on live servers',
          'Compatibility test matrices across web browsers, iOS, and Android',
          'Detailed incident tracking and telemetry reports',
          'Transaction validation and secure client-side storage',
        ],
        tags: ['Functional tests', 'Load testing', 'Regression', 'Telemetry'],
      },
      {
        id: 'interactive-invites',
        icon: Sparkles,
        title: 'Interactive digital invitations',
        subtitle: 'Custom web experiences for private and corporate events',
        description:
          'We design interactive web invitations for weddings, milestone celebrations, and corporate summits. Each includes real-time RSVP tracking, interactive venue maps, event schedules, and live countdown timers.',
        items: [
          'Direct RSVP with instant confirmation via WhatsApp and secure database',
          'Interactive map integration with one-tap Waze and Google Maps navigation',
          'Live countdown timer and one-click add to Google Calendar or Apple iCal',
          'Curated photo gallery and gift registry with verified bank details',
        ],
        tags: ['Online RSVP', 'Interactive map', 'Live countdown', 'Mobile-first'],
      },
    ],
  },
}

export default function Lab3D() {
  const { language = 'es' } = useAppSettings()
  const t = COPY[language] || COPY.es

  const [progress, setProgress] = useState(0)
  const sliderId = useId()

  // Derive active phase index from slider progress (0, 1, or 2)
  const activePhaseIndex = progress < 34 ? 0 : progress < 67 ? 1 : 2
  const currentPhaseData = t.simulator.phases[activePhaseIndex]

  const handleSelectPhase = (index) => {
    if (index === 0) setProgress(0)
    else if (index === 1) setProgress(50)
    else if (index === 2) setProgress(100)
  }

  const phaseIcons = [Layers, Box, Sparkles]

  return (
    <section
      id="lab"
      aria-labelledby="lab-heading"
      className="relative py-24 sm:py-32 overflow-hidden bg-obsidian text-silver"
    >
      {/* Background ambient lighting accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-synx-purple/10 blur-[130px] rounded-full"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-10 w-[500px] h-[350px] bg-champagne/5 blur-[120px] rounded-full"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-champagne mb-3">
            {t.eyebrow}
          </p>
          <h2
            id="lab-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-silver [text-wrap:balance]"
          >
            {renderSplitHeading(t.heading)}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-silver-muted leading-relaxed [text-wrap:pretty]">
            {t.subheading}
          </p>
        </div>

        {/* Big Interactive Render Construction Simulator */}
        <div className="mb-20 sm:mb-24 rounded-3xl border hairline bg-surface/75 p-4 sm:p-7 shadow-2xl backdrop-blur-xl">
          {/* Simulator Top Control Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-champagne shadow-[0_0_10px_rgba(230,213,184,0.7)]" />
              <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-silver">
                {t.simulator.title}
              </h3>
              <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-synx-purple/15 border hairline font-mono text-[11px] text-synx-glow">
                {t.simulator.badge}
              </span>
            </div>

            {/* Segmented Control (Tabs) */}
            <div
              role="tablist"
              aria-label={t.simulator.tablistLabel}
              className="w-full sm:w-auto inline-flex p-1 rounded-2xl bg-obsidian/85 border hairline backdrop-blur-md gap-1"
            >
              {t.simulator.phases.map((phaseData, idx) => {
                const isSelected = activePhaseIndex === idx
                const PhaseIcon = phaseIcons[idx]
                return (
                  <button
                    key={phaseData.id}
                    role="tab"
                    id={`tab-${phaseData.id}`}
                    aria-selected={isSelected}
                    aria-controls="simulator-view-panel"
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => handleSelectPhase(idx)}
                    className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-mono transition-colors duration-200 active:scale-[0.96] ${
                      isSelected
                        ? 'bg-synx-purple/25 text-champagne border border-champagne/40 shadow-[0_0_14px_rgba(168,85,247,0.3)]'
                        : 'text-silver-muted hover:text-silver hover:bg-surface-2/60 border border-transparent'
                    }`}
                  >
                    <PhaseIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" strokeWidth={1.75} />
                    <span className="font-medium whitespace-nowrap">{phaseData.shortName}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* WebGL 3D Canvas Container */}
          <div
            id="simulator-view-panel"
            role="tabpanel"
            aria-labelledby={`tab-${currentPhaseData.id}`}
            className="relative"
          >
            <RenderBuildCanvas
              progress={progress}
              phase={activePhaseIndex}
              language={language}
            />
          </div>

          {/* Interactive Range Slider */}
          <div className="mt-6 pt-5 border-t hairline">
            <div className="w-full max-w-2xl mx-auto flex flex-col gap-2.5">
              <div className="flex items-center justify-between text-xs font-mono text-silver-muted">
                <span className="flex items-center gap-2">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-champagne" />
                  <label htmlFor={sliderId} className="cursor-pointer text-silver font-medium">
                    {t.simulator.sliderLabel}
                  </label>
                </span>
                <span className="font-mono font-semibold text-champagne tabular-nums text-sm">
                  {progress}%
                </span>
              </div>

              <input
                id={sliderId}
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={(e) => setProgress(Number(e.target.value))}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
                aria-valuetext={currentPhaseData.name}
                className="w-full h-2.5 rounded-lg appearance-none cursor-pointer bg-surface-2 accent-[#a855f7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
              />

              <div className="flex justify-between text-[11px] font-mono text-silver-muted px-1">
                <button
                  type="button"
                  onClick={() => setProgress(0)}
                  className="hover:text-champagne transition-colors active:scale-[0.96]"
                >
                  0% {t.simulator.sliderStart}
                </button>
                <button
                  type="button"
                  onClick={() => setProgress(50)}
                  className="hover:text-champagne transition-colors active:scale-[0.96]"
                >
                  50% {t.simulator.sliderMid}
                </button>
                <button
                  type="button"
                  onClick={() => setProgress(100)}
                  className="hover:text-champagne transition-colors active:scale-[0.96]"
                >
                  100% {t.simulator.sliderEnd}
                </button>
              </div>
            </div>
          </div>

          {/* Phase Caption, Tool Badges & Telemetry */}
          <div className="mt-6 pt-6 border-t hairline grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 items-center">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="font-mono text-xs uppercase tracking-wider font-semibold text-champagne">
                  {currentPhaseData.name}
                </span>
              </div>
              <p className="text-sm sm:text-base text-silver-muted leading-relaxed max-w-3xl [text-wrap:pretty]">
                {currentPhaseData.caption}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center gap-3">
              {/* Tool Badges */}
              <div className="flex flex-wrap items-center gap-2">
                {currentPhaseData.tools.map((tool) => (
                  <span
                    key={tool}
                    className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-mono bg-obsidian/85 border hairline text-silver shadow-sm"
                  >
                    <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-champagne" />
                    {tool}
                  </span>
                ))}
              </div>

              {/* Telemetry Chips */}
              <div className="flex items-center gap-2 font-mono text-xs text-silver-muted bg-surface-2/60 px-3 py-1.5 rounded-lg border hairline">
                {currentPhaseData.telemetry.map((tel, idx) => (
                  <span key={tel.label} className="inline-flex items-center gap-1">
                    {idx > 0 && <span className="text-silver-muted/30">|</span>}
                    <span className="text-silver-muted/70">{tel.label}:</span>
                    <span className="text-champagne tabular-nums font-semibold">{tel.value}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Screen reader live announcement */}
          <div role="status" aria-live="polite" className="sr-only">
            {currentPhaseData.name}: {currentPhaseData.caption}
          </div>
        </div>

        {/* Compact Cards: Videojuegos, Testing/QA, Invitaciones */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {t.cards.map((card) => {
            const Icon = card.icon
            return (
              <SpotlightCard
                key={card.id}
                className="p-6 sm:p-7 flex flex-col justify-between bg-surface/80 border hairline hover:border-champagne/30 transition-colors"
              >
                <div>
                  <div className="inline-flex p-3 rounded-2xl bg-synx-purple/15 border hairline text-champagne mb-5">
                    <Icon className="h-6 w-6 text-champagne" strokeWidth={1.75} />
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-silver mb-1 [text-wrap:balance]">
                    {card.title}
                  </h3>
                  <p className="font-mono text-xs text-synx-glow font-medium mb-4">
                    {card.subtitle}
                  </p>

                  <p className="text-sm text-silver-muted leading-relaxed mb-6 [text-wrap:pretty]">
                    {card.description}
                  </p>

                  <ul className="space-y-2.5 mb-6" aria-label={card.title}>
                    {card.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs text-silver leading-snug">
                        <Check className="h-4 w-4 text-champagne shrink-0 mt-0.5" strokeWidth={2} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t hairline flex flex-wrap gap-1.5">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full bg-obsidian/75 border hairline text-[11px] font-mono text-silver-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
