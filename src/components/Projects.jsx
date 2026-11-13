import { useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ExternalLink, Code2, X, ArrowUpRight } from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'

const CATEGORIES = [
  { id: 'all', labelEs: 'Todos', labelEn: 'All' },
  { id: 'industrial', labelEs: 'Manufactura y Sistemas', labelEn: 'Manufacturing & Systems' },
  { id: 'web', labelEs: 'Plataformas Web', labelEn: 'Web Platforms' },
  { id: 'ia', labelEs: 'Herramientas y Agentes', labelEn: 'Tools & Agents' },
]

const PROJECTS = [
  {
    id: 'web-amdo',
    category: 'web',
    title: 'Grupo AMDO: portal corporativo y catálogo farmacéutico',
    titleEn: 'Grupo AMDO: corporate portal and pharmaceutical catalog',
    client: 'Grupo AMDOSA (Planta de envases farmacéuticos)',
    clientEn: 'Grupo AMDOSA (Pharmaceutical packaging plant)',
    images: ['/images/projects/amdo-portal-actual.png'],
    summary:
      'Portal web corporativo y catálogo de envases y tapas para la industria farmacéutica. Incluye catálogo interactivo por material (PEAD / PEBD), panel de Recursos Humanos para vacantes y sincronización de comunicados oficiales.',
    summaryEn:
      'Corporate web portal and pharmaceutical packaging catalog. Features material filtering, HR job openings dashboard, and official regulatory notices synchronization.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Firebase Firestore', 'ISO 9001:2015'],
    demoUrl: 'https://grupoamdo.com/',
    repoUrl: 'https://github.com/PanchoJr34/AMDO.git',
  },
  {
    id: 'cydamdo',
    category: 'web',
    title: 'CYDAMDO: soluciones tecnológicas y equipamiento',
    titleEn: 'CYDAMDO: IT solutions and enterprise equipment',
    client: 'Comercializadora y Distribuidora AMDO',
    clientEn: 'AMDO Trading and Distribution',
    images: ['/images/projects/cydamdo-portal-actual.png'],
    summary:
      'Plataforma comercial y catálogo para CYDAMDO. Distribución y arrendamiento de multifuncionales Ricoh, equipo de cómputo corporativo Dell y Lenovo, pólizas de mantenimiento y cotizador directo.',
    summaryEn:
      'Commercial platform and catalog for CYDAMDO. Distribution and leasing of Ricoh multifunction units, Dell and Lenovo enterprise PCs, support agreements, and quote system.',
    stack: ['HTML5', 'CSS3', 'JavaScript ES6+', 'Hosting Neubox', 'WhatsApp Direct'],
    demoUrl: 'https://cydamdo.com/',
    repoUrl: 'https://github.com/PanchoJr34/CYDAMDO.git',
  },
  {
    id: 'crm-amdo',
    category: 'industrial',
    title: 'CRM de mantenimiento y producción en planta',
    titleEn: 'Manufacturing plant maintenance and production CRM',
    client: 'Grupo AMDOSA, planta de envases farmacéuticos',
    clientEn: 'Grupo AMDOSA, pharmaceutical packaging plant',
    images: [
      '/images/projects/crm-mantenimiento-dashboard.png',
      '/images/projects/crm-listado-sla.png',
      '/images/projects/crm-qr-scan.png',
      '/images/projects/crm-control-maquinas.png',
    ],
    summary:
      'Sistema de mantenimiento para planta de manufactura. Códigos QR en cada máquina para levantar reportes, semáforo SLA de 5 minutos para atención técnica y firma digital de Calidad para liberar el equipo. El tiempo de respuesta bajó 68%.',
    summaryEn:
      'Maintenance system for manufacturing floor. Machine QR codes trigger work orders with 5-minute SLA timers and digital quality sign-offs. Response time dropped 68%.',
    stack: ['Tauri (Rust)', 'Capacitor', 'Firebase Firestore', 'Chart.js', 'QR / Barcode'],
  },
  {
    id: 'checklist-amdo',
    category: 'industrial',
    title: 'Control de inspección para producto terminado (Tarimas)',
    titleEn: 'Finished goods inspection system (Pallets)',
    client: 'Grupo AMDOSA',
    clientEn: 'Grupo AMDOSA',
    images: ['/images/projects/checklist-pt-scan.png', '/images/projects/checklist-pt-modes.png'],
    summary:
      'Aplicación que reemplazó las hojas en papel de inspección de tarimas (formato FOR-GC-056-00). Conexión a lectores de código de barras Bluetooth, almacenamiento local sin conexión y sincronización automática con Firebase al reconectar.',
    summaryEn:
      'App that replaced paper inspection forms. Pairs with Bluetooth barcode scanners, stores offline locally when Wi-Fi drops, and syncs automatically with Firebase.',
    stack: ['Electron', 'Capacitor', 'SQLite', 'Firebase', 'Bluetooth Barcode API'],
  },
  {
    id: 'cuadrilla-ia',
    category: 'ia',
    title: 'Cuadrilla: herramienta multiagente para desarrollo web',
    titleEn: 'Cuadrilla: multi-agent tool for web development',
    client: 'Proyecto open-source (PanchoJr34)',
    clientEn: 'Open-source project (PanchoJr34)',
    images: ['/images/projects/cuadrilla-hero.svg'],
    summary:
      'Plugin para orquestación de agentes en desarrollo web y mantenimiento de software. Conecta modelos especializados vía protocolo MCP con aislamiento de código en git worktrees.',
    summaryEn:
      'Multi-agent orchestration plugin for web engineering. Coordinates specialized assistants via MCP protocol with git worktree isolation.',
    stack: ['Protocolo MCP', 'Multiagente', 'Node.js', 'Git Worktrees', 'Shell Scripts'],
    repoUrl: 'https://github.com/PanchoJr34/Cuadrilla-IA-S.git',
  },
  {
    id: 'ferreteria-calandria',
    category: 'industrial',
    title: 'Ferretería La Calandria: gestión comercial e inventarios',
    titleEn: 'La Calandria: retail inventory and store management',
    client: 'Desarrollo para comercio minorista',
    clientEn: 'Development for retail store',
    images: [
      '/images/projects/ferreteria-dashboard.png',
      '/images/projects/ferreteria-inventario.png',
      '/images/projects/ferreteria-reportes.png',
      '/images/projects/ferreteria-respaldos.png',
    ],
    summary:
      'Sistema de administración comercial para centralizar catálogo de productos, control de stock, movimientos de inventario, proveedores y corte de caja.',
    summaryEn:
      'Retail management system to centralize product catalog, stock tracking, inventory movements, suppliers, and daily register closures.',
    stack: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
    repoUrl: 'https://github.com/GabrielpBSow/ferreteria-la-calandria',
  },
  {
    id: 'verano-cientifico',
    category: 'web',
    title: 'Verano Científico: plataforma de investigación académica',
    titleEn: 'Verano Científico: academic research platform',
    client: 'Proyecto para TecNM / CENIDET en UPEMOR',
    clientEn: 'Project for TecNM / CENIDET at UPEMOR',
    images: [
      '/images/projects/verano-portada.png',
      '/images/projects/verano-proceso.png',
      '/images/projects/verano-panel.png',
    ],
    summary:
      'Plataforma del Verano Internacional de Investigación: portal público con directorio de integrantes, gestión de sesiones y panel administrativo con control de acceso.',
    summaryEn:
      'Platform for the International Research Summer: public directory, session scheduling, and secure administration panel.',
    stack: ['Laravel', 'Vue 3', 'Inertia.js', 'Tailwind CSS', 'MySQL'],
  },
  {
    id: 'sicae',
    category: 'web',
    title: 'SICAE: plataforma para atención de acoso escolar',
    titleEn: 'SICAE: school bullying prevention platform',
    client: 'Proyecto de titulación en UPEMOR',
    clientEn: 'Engineering thesis project at UPEMOR',
    images: [
      '/images/projects/sicae-login.jpg',
      '/images/projects/sicae-inteligencia.jpg',
      '/images/projects/sicae-bitacora.png',
      '/images/projects/sicae-usuarios.jpg',
    ],
    summary:
      'Plataforma web para dar seguimiento a casos de acoso escolar con reportes anónimos, mensajería bidireccional y panel de seguimiento psicopedagógico.',
    summaryEn:
      'Web platform for tracking school bullying cases with anonymous reporting, messaging, and counseling dashboard.',
    stack: ['React', 'Laravel', 'MySQL', 'Chart.js'],
    repoUrl: 'https://github.com/PanchoJr34',
  },
  {
    id: 'edutrivia',
    category: 'web',
    title: 'Edutrivia: plataforma interactiva de aprendizaje gamificado',
    titleEn: 'Edutrivia: gamified interactive learning platform',
    client: 'Proyecto de innovación educativa en UPEMOR',
    clientEn: 'Educational innovation project at UPEMOR',
    images: [
      '/images/projects/edutrivia-landing.png',
      '/images/projects/edutrivia-tablero.png',
      '/images/projects/edutrivia-memoria.png',
      '/images/projects/edutrivia-ahorcado.png',
    ],
    summary:
      'Plataforma web de aprendizaje interactivo con puntuación en tiempo real, tableros por categorías y dinámicas de memoria técnica.',
    summaryEn:
      'Interactive learning web platform with real-time scoring, category boards, and memory games.',
    stack: ['PHP', 'JavaScript', 'HTML5', 'CSS3'],
    repoUrl: 'https://github.com/GabrielpBSow/Edutrivia',
  },
  {
    id: 'mcs',
    category: 'web',
    title: 'Mexico Contemporary Studios',
    titleEn: 'Mexico Contemporary Studios',
    client: 'Estudio de diseño digital (proyecto personal)',
    clientEn: 'Digital design studio (personal project)',
    images: ['/images/projects/mcs-preview.png'],
    summary:
      'Frontend para estudio de diseño digital, optimizado para carga instantánea y transiciones fluidas en Cloudflare Pages.',
    summaryEn:
      'Frontend for a digital design studio, built for instant load times and smooth transitions on Cloudflare Pages.',
    stack: ['View Transitions API', 'OKLCH', 'Cloudflare Pages'],
    demoUrl: 'https://mexico-contemporary-studios.pages.dev',
    repoUrl: 'https://github.com/PanchoJr34/Mexico-Contemporary-Studios',
  },
  {
    id: 'integralco',
    category: 'web',
    title: 'IntegralCO: catálogo digital de mobiliario',
    titleEn: 'IntegralCO: digital furniture catalog',
    client: 'Distribuidora de mobiliario corporativo',
    clientEn: 'Corporate furniture distributor',
    images: ['/images/projects/integralco-preview.png'],
    summary:
      'Catálogo digital para distribuidora de mobiliario comercial con fichas técnicas descargables y solicitud de presupuestos por WhatsApp.',
    summaryEn:
      'Digital catalog for commercial furniture with spec sheets and direct WhatsApp quotes.',
    stack: ['JavaScript', 'Cloudflare Pages', 'Responsive CSS'],
    demoUrl: 'https://integralco.pages.dev',
    repoUrl: 'https://github.com/PanchoJr34/IntegralCO',
  },
]

const LABELS = {
  es: {
    eyebrow: 'Proyectos',
    heading: 'Sistemas en producción y proyectos entregados',
    subheading: 'Plataformas web, herramientas internas y sistemas industriales con código propio.',
    demo: 'Visitar sitio',
    repo: 'Ver código',
    zoom: 'Ampliar captura',
  },
  en: {
    eyebrow: 'Projects',
    heading: 'Production systems and delivered work',
    subheading: 'Web platforms, internal tools, and industrial systems with proprietary code.',
    demo: 'Visit live site',
    repo: 'View code',
    zoom: 'Click to enlarge',
  },
}

function Lightbox({ src, alt, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian/95 p-4 backdrop-blur-md sm:p-10"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar"
        className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-zinc-900/80 text-zinc-300 transition-[background-color,color] duration-150 hover:bg-zinc-800 hover:text-white"
      >
        <X size={20} />
      </button>
      <motion.img
        initial={{ scale: 0.96 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.96 }}
        transition={{ duration: 0.2 }}
        src={src}
        alt={alt}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85vh] max-w-[92vw] rounded-xl border border-white/10 object-contain shadow-2xl shadow-black/80"
      />
    </motion.div>
  )
}

function ProjectCard({ project, t, lang }) {
  const [active, setActive] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const es = lang === 'es'
  const title = es ? project.title : project.titleEn
  const client = es ? project.client : project.clientEn
  const summary = es ? project.summary : project.summaryEn

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/40 transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-white/20 hover:bg-zinc-900/40">
      {/* Media gallery with interactive zoom preview */}
      <div className="relative overflow-hidden bg-zinc-950">
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={t.zoom}
          className="relative block aspect-[16/10] w-full overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
        >
          <img
            key={project.images[active]}
            src={project.images[active]}
            alt={`${title}, captura ${active + 1}`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        </button>

        {/* Thumbnail switcher if multiple images */}
        {project.images.length > 1 && (
          <div className="absolute bottom-2 left-2 flex gap-1.5 rounded-lg bg-black/75 p-1 backdrop-blur-sm border border-white/10 z-10">
            {project.images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setActive(i)
                }}
                aria-label={`${es ? 'Ver captura' : 'View screenshot'} ${i + 1}`}
                aria-pressed={active === i}
                className={`h-7 w-11 overflow-hidden rounded transition-opacity ${
                  active === i ? 'ring-1 ring-white opacity-100' : 'opacity-40 hover:opacity-100'
                }`}
              >
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <p className="text-xs text-zinc-400">
            {client}
          </p>

          <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-white group-hover:text-zinc-100">
            {title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
            {summary}
          </p>
        </div>

        {/* Stack & Action Links */}
        <div className="mt-5 border-t border-white/[0.08] pt-4">
          <ul className="flex flex-wrap gap-1.5" aria-label="Tecnologías usadas">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded bg-white/[0.05] px-2 py-0.5 text-xs text-zinc-300"
              >
                {tech}
              </li>
            ))}
          </ul>

          {(project.demoUrl || project.repoUrl) && (
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/10 hover:border-white/20 active:scale-95"
                >
                  <span>{t.demo}</span>
                  <ArrowUpRight size={13} className="text-zinc-400" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:border-white/20 hover:text-white active:scale-95"
                >
                  <Code2 size={13} />
                  <span>{t.repo}</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {lightboxOpen &&
        createPortal(
          <Lightbox
            src={project.images[active]}
            alt={`${title}, captura ${active + 1}`}
            onClose={() => setLightboxOpen(false)}
          />,
          document.body
        )}
    </article>
  )
}

export default function Projects() {
  const { language } = useAppSettings()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const reduce = useReducedMotion()
  const t = LABELS[language] ?? LABELS.es

  const filteredProjects =
    selectedCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory)

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header: sober, clean, no pills, no dots */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400">
            {t.eyebrow}
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white text-balance md:text-5xl">
            {t.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
            {t.subheading}
          </p>

          {/* Simple category text tabs */}
          <div className="mt-6 flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id
              const label = language === 'en' ? cat.labelEn : cat.labelEs

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'bg-white/10 text-white'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.03]'
                  }`}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="h-full"
              >
                <ProjectCard project={project} t={t} lang={language} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
