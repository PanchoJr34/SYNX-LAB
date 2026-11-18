import { useState } from 'react'
import { Gamepad2, Layers, Box, Sun, Check } from 'lucide-react'
import { useAppSettings } from '../../context/AppSettings'
import SpotlightCard from '../reactbits/SpotlightCard'
import RenderBuildCanvas from '../reactbits/RenderBuildCanvas'
import SmartImage from '../reactbits/SmartImage'

const CARD_IMAGES = {
  simulators: '/images/subpages/sim-3d.webp',
  webar: '/images/subpages/ar-muebles.webp',
  'industrial-3d': '/images/services/srv-3d.webp',
}

const COPY = {
  es: {
    eyebrow: 'Laboratorio 3D e Ingeniería Espacial',
    heading: 'Modelos interactivos y Realidad Aumentada para web e industria',
    subheading:
      'Construimos simuladores operativos, catálogos en WebAR y visualización 3D de activos industriales que corren directo en el navegador o en motores gráficos.',
    viewer: {
      title: 'Visor 3D interactivo en tiempo real',
      subtitle:
        'Ensamblajes mecánicos proyectados en vivo sobre Canvas HTML5. Cambia de modelo, gira libremente los 360° y alterna entre topología, normales/colisión y acabado metálico PBR.',
      tablistLabel: 'Modos de visualización 3D',
      modelTablistLabel: 'Seleccionar modelo 3D',
      engineNote: 'Motor de proyección 3D en tiempo real · 60 FPS · Sin plugins externos',
      models: [
        { id: 'robot-arm', label: '01 · Brazo Robótico 6-DOF' },
        { id: 'lidar-drone', label: '02 · Dron Autónomo LiDAR' },
        { id: 'turbine', label: '03 · Turbina Axial CNC' },
      ],
      modes: [
        {
          id: 'wireframe',
          label: '1. Malla & Topología (Wireframe)',
          description:
            'Geometría estructural pura con aristas ocultas atenuadas y nodos clave visibles para validar retopología y presupuesto poligonal.',
        },
        {
          id: 'physics',
          label: '2. Físicas & Colisiones (Normals / Bounds)',
          description:
            'Sombreado de normales por cara, caja envolvente 3D (Bounding Box) y ejes locales XYZ sincronizados para configurar colisiones y rig.',
        },
        {
          id: 'pbr',
          label: '3. Sombreado PBR & Producción',
          description:
            'Iluminación direccional multicapa, reflejos especulares metálicos y materiales listos para catálogos WebAR, Three.js o Unity.',
        },
      ],
    },
    cards: [
      {
        id: 'simulators',
        num: '01',
        title: 'Simuladores y Mundos en Unity y Roblox (+16M visitas)',
        subtitle: 'Unity & Roblox Studio · Caso real: Mexico Contemporary Studios',
        description:
          'Desarrollamos videojuegos desde cero, simuladores de capacitación y entornos 3D multijugador de alto rendimiento (más de 16 millones de visitas acumuladas con Mexico Contemporary Studios).',
        bullets: [
          'Programación de mecánicas, sistemas de juego e interfaces desde cero',
          'Física vehicular, colisiones y optimización de FPS, memoria y red',
          'Simuladores técnicos de capacitación en Unity (C#) y Roblox Studio (Luau)',
        ],
        stack: ['Unity (C#)', 'Roblox Studio (Luau)', '+16M Visitas'],
        icon: 'gamepad',
      },
      {
        id: 'webar',
        num: '02',
        title: 'Realidad Aumentada (WebAR) y Catálogos 3D Interactivos',
        subtitle: 'Visualización de productos a escala real desde el navegador',
        description:
          'Catálogos 3D interactivos y visualización en el espacio físico del comprador sin obligarlo a descargar aplicaciones nativas, tal como implementamos en el catálogo de mobiliario de IntegralCo.',
        bullets: [
          'Lanzamiento directo en iOS Quick Look (USDZ) y Android Scene Viewer',
          'Compresión .GLB con Draco para carga rápida desde red móvil',
          'Integración directa en e-commerce, configuradores y cotizadores B2B',
        ],
        stack: ['WebAR / WebXR', 'Three.js', '.GLB / .USDZ + Draco'],
        icon: 'box',
      },
      {
        id: 'industrial-3d',
        num: '03',
        title: 'Modelado 3D Industrial y Visualización de Activos',
        subtitle: 'Desde el plano CAD hasta el modelo listo para web o motor gráfico',
        description:
          'Convertimos planos técnicos, maquinaria y líneas de producto en modelos tridimensionales optimizados con materiales PBR realistas para presentaciones comerciales o plataformas digitales.',
        bullets: [
          'Modelado hard-surface de precisión en Blender a partir de CAD o fotos',
          'Retopología limpia y horneado (bake) de mapas PBR completos',
          'Exportación validada para Three.js, WebGL, React Three Fiber y Unity',
        ],
        stack: ['Blender', 'Bake PBR', 'CAD a WebGL / Unity'],
        icon: 'layers',
      },
    ],
  },
  en: {
    eyebrow: '3D Lab & Spatial Engineering',
    heading: 'Interactive 3D models and Augmented Reality for web and industry',
    subheading:
      'We engineer operational simulators, WebAR product catalogs, and industrial 3D visualizations running directly in the browser or real-time engines.',
    viewer: {
      title: 'Real-time interactive 3D viewer',
      subtitle:
        'Precision 3D assemblies projected live on HTML5 Canvas. Switch models, drag freely 360°, and toggle wireframe topology, normals/bounds, and PBR metallic shading.',
      tablistLabel: '3D visualization modes',
      modelTablistLabel: 'Select 3D model',
      engineNote: 'Real-time 3D projection engine · 60 FPS · Zero external plugins',
      models: [
        { id: 'robot-arm', label: '01 · 6-DOF Robotic Arm' },
        { id: 'lidar-drone', label: '02 · Autonomous LiDAR Drone' },
        { id: 'turbine', label: '03 · CNC Axial Turbine' },
      ],
      modes: [
        {
          id: 'wireframe',
          label: '1. Mesh & Topology (Wireframe)',
          description:
            'Pure structural geometry with dashed back-face lines and key vertex markers to validate retopology and polygon budgets.',
        },
        {
          id: 'physics',
          label: '2. Physics & Collisions (Normals / Bounds)',
          description:
            'Per-face RGB normal shading, rotating 3D bounding box, and synchronized XYZ origin axes built for collision hulls and rigging.',
        },
        {
          id: 'pbr',
          label: '3. PBR Shading & Production',
          description:
            'Directional studio lighting, metallic specular highlights, and production-ready shaders prepared for WebAR catalogs or Unity.',
        },
      ],
    },
    cards: [
      {
        id: 'simulators',
        num: '01',
        title: 'Game Development from Scratch & Technical Simulators',
        subtitle: 'Unity & Roblox Studio · Custom mechanics, physics, and interactive worlds',
        description:
          'We build complete video games from scratch, operational simulators, and multiplayer 3D worlds engineered for high performance and scalability—from core mechanics to release.',
        bullets: [
          'End-to-end programming of game mechanics, core systems, and UI from scratch',
          'Vehicle physics, collision tuning, FPS, memory, and netcode optimization',
          'Technical training simulators and 3D environments in Unity & Roblox Studio',
        ],
        stack: ['Unity (C#)', 'Roblox Studio (Luau)', 'Physics & Netcode'],
        icon: 'gamepad',
      },
      {
        id: 'webar',
        num: '02',
        title: 'Augmented Reality (WebAR) & Interactive 3D Catalogs',
        subtitle: 'Inspect true-scale products directly from any mobile browser',
        description:
          'Real-time 3D product configurators and true-scale room placement without forcing users to install standalone apps, as deployed for the IntegralCo furniture catalog.',
        bullets: [
          'Instant AR launch via iOS Quick Look (USDZ) and Android Scene Viewer',
          'Draco-compressed .GLB assets for fast mobile loading',
          'Direct integration into e-commerce storefronts and B2B quoting',
        ],
        stack: ['WebAR / WebXR', 'Three.js', '.GLB / .USDZ + Draco'],
        icon: 'box',
      },
      {
        id: 'industrial-3d',
        num: '03',
        title: 'Industrial 3D Modeling & Asset Visualization',
        subtitle: 'From CAD schematics to browser- or engine-ready production meshes',
        description:
          'We turn engineering schematics, plant equipment, and commercial product lines into clean, PBR-textured 3D models built for executive demos and interactive portals.',
        bullets: [
          'Precision hard-surface modeling in Blender from CAD or reference specs',
          'Clean retopology and full PBR normal, roughness, and metallic baking',
          'Validated export pipelines for Three.js, WebGL, and Unity',
        ],
        stack: ['Blender', 'PBR Baking', 'CAD to WebGL / Unity'],
        icon: 'layers',
      },
    ],
  },
}

const CARD_ICONS = {
  gamepad: Gamepad2,
  box: Box,
  layers: Layers,
}

export default function Lab3D() {
  const { language = 'es' } = useAppSettings()
  const t = COPY[language] || COPY.es
  const [activeMode, setActiveMode] = useState(2)
  const [activeModel, setActiveModel] = useState('robot-arm')

  const currentMode = t.viewer.modes[activeMode] || t.viewer.modes[0]
  const modeIcons = [Layers, Box, Sun]

  return (
    <section
      id="lab"
      aria-labelledby="lab3d-heading"
      className="relative py-20 md:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Editorial Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
            {t.eyebrow}
          </p>
          <h2
            id="lab3d-heading"
            className="mt-3 font-display text-3xl md:text-5xl font-bold tracking-tight text-white leading-[1.12] text-balance"
          >
            {t.heading}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-400 leading-relaxed">
            {t.subheading}
          </p>
        </div>

        {/* Real-Time Interactive 3D Viewer Stage */}
        <div className="mb-14 rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-7 shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-xl">
          <div className="flex flex-col gap-5 mb-5">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-silver">
                  {t.viewer.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-silver-muted max-w-2xl leading-relaxed">
                  {t.viewer.subtitle}
                </p>
              </div>
            </div>

            {/* Model Switcher + Visualization Mode Controls */}
            <div className="flex flex-col gap-3">
              {/* 3D Model Selector */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 shrink-0">
                  {t.viewer.modelTablistLabel}:
                </span>
                <div
                  role="radiogroup"
                  aria-label={t.viewer.modelTablistLabel}
                  className="flex flex-col sm:flex-row sm:flex-wrap gap-1.5 rounded-2xl border hairline bg-obsidian/80 p-1.5 self-start w-full sm:w-auto"
                >
                  {t.viewer.models.map((item) => {
                    const isSelected = activeModel === item.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setActiveModel(item.id)}
                        className={`rounded-xl px-3.5 py-2 text-xs font-mono font-medium transition-all sm:whitespace-nowrap ${
                          isSelected
                            ? 'border border-synx-champagne/40 bg-synx-champagne/15 text-synx-champagne shadow-inner'
                            : 'border border-transparent text-zinc-400 hover:text-silver hover:bg-white/[0.04]'
                        }`}
                      >
                        {item.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Instant 3-Mode Visualization Selector */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 shrink-0">
                  {t.viewer.tablistLabel}:
                </span>
                <div
                  role="tablist"
                  aria-label={t.viewer.tablistLabel}
                  className="flex flex-col sm:flex-row sm:flex-wrap gap-1.5 rounded-2xl border hairline bg-obsidian/80 p-1.5 self-start w-full sm:w-auto"
                >
                  {t.viewer.modes.map((mode, index) => {
                    const Icon = modeIcons[index] || Box
                    const isSelected = activeMode === index
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveMode(index)}
                        className={`flex items-center justify-center sm:justify-start gap-2 rounded-xl px-4 py-2 text-xs font-medium transition-all sm:whitespace-nowrap ${
                          isSelected
                            ? 'bg-synx-purple text-white shadow-lg shadow-synx-purple/25'
                            : 'text-silver-muted hover:text-silver hover:bg-white/[0.04]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{mode.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Interactive 360° 3D Viewport */}
          <div className="relative w-full h-[360px] sm:h-[440px] lg:h-[480px] rounded-2xl border hairline bg-obsidian overflow-hidden">
            <RenderBuildCanvas
              mode={activeMode}
              modelId={activeModel}
              language={language}
            />
          </div>

          {/* Concise active mode explanation + technical runtime note */}
          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t hairline pt-4">
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-3xl">
              {currentMode.description}
            </p>
            <p className="shrink-0 font-mono text-[11px] text-zinc-400">
              {t.viewer.engineNote}
            </p>
          </div>
        </div>

        {/* 3 Specialized B2B 3D Service Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {t.cards.map((card) => {
            const Icon = CARD_ICONS[card.icon] || Box
            return (
              <SpotlightCard
                key={card.id}
                as="article"
                className="flex h-full flex-col justify-between p-6 sm:p-8"
              >
                <div>
                  <div className="relative mb-5 h-44 w-full overflow-hidden rounded-xl border border-white/10 bg-zinc-950">
                    <SmartImage
                      src={CARD_IMAGES[card.id] || '/images/services/srv-3d.webp'}
                      fallbackSrc="/images/services/srv-3d.webp"
                      alt={card.title}
                      imgClassName="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11111a] via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-3 rounded-md border border-white/20 bg-black/75 px-2 py-0.5 font-mono text-[11px] font-semibold text-white backdrop-blur-md">
                      {card.num}
                    </span>
                    <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-xl border hairline bg-black/70 text-synx-champagne backdrop-blur-md">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-bold tracking-tight text-silver [text-wrap:balance]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium text-synx-champagne">
                    {card.subtitle}
                  </p>

                  <p className="mt-4 text-sm text-silver-muted leading-relaxed">
                    {card.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {card.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300 leading-relaxed"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-synx-purple-light"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t hairline pt-4">
                  <ul className="flex flex-wrap gap-1.5">
                    {card.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] font-mono text-zinc-300"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
