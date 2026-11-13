import { useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ExternalLink, Code2, X } from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'

const PROJECTS = [
  {
    id: 'crm-amdo',
    title: 'CRM de mantenimiento y producción',
    titleEn: 'Maintenance and production CRM',
    client: 'Grupo AMDOSA, planta de envases farmacéuticos',
    clientEn: 'Grupo AMDOSA, pharmaceutical packaging plant',
    images: [
      '/images/projects/crm-mantenimiento-dashboard.png',
      '/images/projects/crm-listado-sla.png',
      '/images/projects/crm-qr-scan.png',
      '/images/projects/crm-control-maquinas.png',
    ],
    summary:
      'Sistema de mantenimiento para la planta de envases farmacéuticos de Grupo AMDOSA. Cada máquina tiene un código QR para reportar la falla, un contador marca el tiempo de atención con alerta a los 5 minutos y Calidad firma de forma digital. Funciona en web, Windows y Android sobre Firestore, y el tiempo de respuesta bajó 68%.',
    summaryEn:
      'Maintenance system for the Grupo AMDOSA pharmaceutical packaging plant. Each machine has a QR code to report a fault, a timer tracks response time with an alert at 5 minutes, and QA signs off digitally. It runs on web, Windows and Android over Firestore, and response time dropped 68%.',
    stack: ['Tauri (Rust)', 'Capacitor', 'Firebase Firestore', 'Chart.js', 'QR / Barcode'],
  },
  {
    id: 'web-amdo',
    title: 'Portal corporativo y panel de recursos humanos',
    titleEn: 'Corporate portal and HR panel',
    client: 'Grupo AMDOSA',
    clientEn: 'Grupo AMDOSA',
    images: ['/images/projects/amdo-web-preview.png', '/images/projects/amdo-sistemas-log.png'],
    summary:
      'Sitio corporativo en React con Firestore para Grupo AMDOSA. Recursos Humanos gestiona las vacantes desde un panel privado y un agente publica solo las alertas de COFEPRIS. Tiene protección contra spam y cabeceras de seguridad, y la recepción de prospectos y currículums subió 140%.',
    summaryEn:
      'Corporate site in React with Firestore for Grupo AMDOSA. HR manages job openings from a private panel and an agent publishes COFEPRIS notices on its own. It has anti-spam protection and security headers, and incoming leads and applications grew 140%.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Firebase', 'Apache / .htaccess'],
  },
  {
    id: 'checklist-amdo',
    title: 'Control de inspección para producto terminado',
    titleEn: 'Finished goods inspection system',
    client: 'Grupo AMDOSA',
    clientEn: 'Grupo AMDOSA',
    images: ['/images/projects/checklist-pt-scan.png', '/images/projects/checklist-pt-modes.png'],
    summary:
      'Aplicación de Windows y Android que reemplazó las hojas en papel de inspección de tarimas (FOR-GC-056-00). Se conecta a lectores de código de barras Bluetooth, guarda en local cuando la planta pierde señal y sincroniza con Firebase al reconectar. Ya no se usa papel y no hay diferencias en el conteo de cajas.',
    summaryEn:
      'Windows and Android app that replaced the paper pallet inspection sheets (form FOR-GC-056-00). It pairs with Bluetooth barcode scanners, saves locally when the plant loses signal and syncs to Firebase once reconnected. Paper is gone and box counts no longer disagree.',
    stack: ['Electron', 'Capacitor', 'SQLite (sql.js)', 'Firebase', 'Bluetooth API'],
  },
  {
    id: 'sicae',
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
      'Plataforma web para dar seguimiento a casos de acoso escolar, hecha como proyecto de titulación en UPEMOR. Los estudiantes reportan de forma anónima y pueden conversar en ambos sentidos con la escuela, que lleva los casos en un panel con gráficas y aplica encuestas psicopedagógicas periódicas.',
    summaryEn:
      'Web platform for tracking school bullying cases, built as an engineering thesis at UPEMOR. Students report anonymously and can talk back and forth with the school, which follows cases in a dashboard with charts and runs periodic psychological surveys.',
    stack: ['React', 'Laravel', 'MySQL', 'Chart.js'],
    repoUrl: 'https://github.com/PanchoJr34',
  },
  {
    id: 'mcs',
    title: 'Mexico Contemporary Studios',
    titleEn: 'Mexico Contemporary Studios',
    client: 'Estudio de diseño digital (proyecto personal)',
    clientEn: 'Digital design studio (personal project)',
    images: ['/images/projects/mcs-preview.png'],
    summary:
      'Frontend para un estudio de diseño digital, pensado para cargar rápido y cambiar de sección con transiciones fluidas. Usa View Transitions, colores en OKLCH y Container Queries, y está en Cloudflare Pages. Suma más de 10 millones de visitas y 100 de 100 en Lighthouse.',
    summaryEn:
      'Frontend for a digital design studio, built to load fast and move between sections with smooth transitions. It uses View Transitions, OKLCH colors and Container Queries, and is hosted on Cloudflare Pages. It has passed 10 million visits and scores 100 out of 100 on Lighthouse.',
    stack: ['View Transitions API', 'OKLCH', 'Container Queries', 'Cloudflare Pages'],
    demoUrl: 'https://mexico-contemporary-studios.pages.dev',
    repoUrl: 'https://github.com/PanchoJr34/Mexico-Contemporary-Studios',
  },
  {
    id: 'integralco',
    title: 'IntegralCO',
    titleEn: 'IntegralCO',
    client: 'Distribuidora de mobiliario corporativo y residencial',
    clientEn: 'Corporate and office furniture distributor',
    images: ['/images/projects/integralco-preview.png'],
    summary:
      'Catálogo digital para una distribuidora de mobiliario que antes mostraba todo en catálogos impresos. Se filtra por categoría, cada producto tiene ficha técnica descargable y un botón pide presupuesto por WhatsApp. Armar y enviar una cotización ahora toma la mitad del tiempo.',
    summaryEn:
      'Digital catalog for a furniture distributor that used to show everything in printed catalogs. Products filter by category, each has a downloadable spec sheet, and a button requests a quote on WhatsApp. Putting together and sending a quote now takes half the time.',
    stack: ['JavaScript', 'Cloudflare Pages', 'Responsive CSS'],
    demoUrl: 'https://integralco.pages.dev',
    repoUrl: 'https://github.com/PanchoJr34/IntegralCO',
  },
  {
    id: 'ferreteria-calandria',
    title: 'Ferretería La Calandria: sistema de gestión e inventarios',
    titleEn: 'La Calandria: inventory and store management system',
    client: 'Desarrollo freelance para ferretería comercial',
    clientEn: 'Freelance development for retail hardware store',
    images: [
      '/images/projects/ferreteria-dashboard.png',
      '/images/projects/ferreteria-inventario.png',
      '/images/projects/ferreteria-reportes.png',
      '/images/projects/ferreteria-respaldos.png',
    ],
    summary:
      'Sistema de administración comercial desarrollado para centralizar el catálogo de productos, control de stock, movimientos de inventario, proveedores y corte de caja en operaciones diarias.',
    summaryEn:
      'Retail management system built to centralize product catalog, inventory tracking, stock movements, supplier management, and daily register closures.',
    stack: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'Select2'],
    repoUrl: 'https://github.com/GabrielpBSow/ferreteria-la-calandria',
  },
  {
    id: 'edutrivia',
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
      'Plataforma web de aprendizaje lúdico con puntuación en tiempo real: incluye tableros de preguntas por categorías, dinámicas de memoria técnica, carreras de preguntas y retos temáticos de programación.',
    summaryEn:
      'Gamified web learning platform with real-time scoring: includes category question boards, technical memory matching, question races, and programming challenges.',
    stack: ['PHP', 'JavaScript', 'HTML5', 'CSS3'],
    repoUrl: 'https://github.com/GabrielpBSow/Edutrivia',
  },
  {
    id: 'verano-cientifico',
    title: 'Verano Científico: plataforma de investigación y gestión académica',
    titleEn: 'Verano Científico: research and academic platform',
    client: 'Proyecto de titulación para TecNM / CENIDET en UPEMOR',
    clientEn: 'Thesis project for TecNM / CENIDET at UPEMOR',
    images: [
      '/images/projects/verano-portada.png',
      '/images/projects/verano-proceso.png',
      '/images/projects/verano-panel.png',
    ],
    summary:
      'Modernización de la plataforma del Verano Internacional de Investigación: migración completa a Laravel, Vue 3 e Inertia.js, con portal público, directorio de integrantes, gestión de sesiones y panel administrativo seguro.',
    summaryEn:
      'Full modernization of the International Research Summer platform: migration to Laravel, Vue 3, and Inertia.js, featuring a public directory, session management, and a secure administration panel.',
    stack: ['Laravel', 'Vue 3', 'Inertia.js', 'Tailwind CSS', 'MySQL', 'Vite'],
  },
]

const LABELS = {
  es: {
    heading: 'Proyectos',
    subheading: 'Sistemas con código propio funcionando en empresas y proyectos entregados.',
    demo: 'Ver demo',
    repo: 'Ver código',
    zoom: 'Ampliar captura',
  },
  en: {
    heading: 'Projects',
    subheading: 'Custom systems operating in production environments and delivered client projects.',
    demo: 'View demo',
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
      className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian/90 p-4 backdrop-blur-md sm:p-10"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar"
        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-zinc-900/80 text-zinc-300 transition-[background-color,color,transform] duration-150 hover:bg-zinc-800 hover:text-white active:scale-[0.97]"
      >
        <X size={20} />
      </button>
      <motion.img
        initial={{ scale: 0.96 }}
        animate={{ scale: 1 }}
        src={src}
        alt={alt}
        onClick={(e) => e.stopPropagation()}
        className="max-h-full max-w-full rounded-xl border border-white/10 object-contain"
      />
    </motion.div>
  )
}

function ProjectCard({ project, t, lang }) {
  const [active, setActive] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const reduce = useReducedMotion()
  const es = lang === 'es'
  const title = es ? project.title : project.titleEn

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/40"
    >
      <button
        type="button"
        onClick={() => setLightboxOpen(true)}
        aria-label={t.zoom}
        className="relative block aspect-video w-full overflow-hidden bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-zinc-300"
      >
        <img
          src={project.images[active]}
          alt={`${title}, captura ${active + 1}`}
          loading="lazy"
          decoding="async"
          width={1024}
          height={576}
          className="h-full w-full object-cover object-top"
        />
      </button>

      {project.images.length > 1 && (
        <div className="flex gap-1.5 overflow-x-auto p-2">
          {project.images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`${es ? 'Ver captura' : 'View screenshot'} ${i + 1}`}
              aria-pressed={active === i}
              className={`h-12 w-16 shrink-0 overflow-hidden rounded-md transition-opacity duration-150 active:scale-[0.97] ${
                active === i ? 'opacity-100 ring-1 ring-zinc-300' : 'opacity-50 hover:opacity-100'
              }`}
            >
              <img src={src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold text-zinc-100">{title}</h3>
        <p className="mt-1 text-sm text-zinc-500">{es ? project.client : project.clientEn}</p>

        <p className="mt-4 flex-1 text-sm leading-relaxed text-zinc-400">
          {es ? project.summary : project.summaryEn}
        </p>

        <p className="mt-5 text-xs text-zinc-500">{project.stack.join(' · ')}</p>

        {(project.demoUrl || project.repoUrl) && (
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-100 transition-[color,transform] duration-150 hover:text-white active:scale-[0.97]"
              >
                <ExternalLink size={14} aria-hidden="true" />
                {t.demo}
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-400 transition-[color,transform] duration-150 hover:text-zinc-100 active:scale-[0.97]"
              >
                <Code2 size={14} aria-hidden="true" />
                {t.repo}
              </a>
            )}
          </div>
        )}
      </div>

      {typeof document !== 'undefined' && lightboxOpen && createPortal(
        <AnimatePresence>
          <Lightbox src={project.images[active]} alt={title} onClose={() => setLightboxOpen(false)} />
        </AnimatePresence>,
        document.body
      )}
    </motion.article>
  )
}

export default function Projects() {
  const { language } = useAppSettings()
  const t = LABELS[language]
  const reduce = useReducedMotion()

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
        className="mb-14 max-w-2xl"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400">{t.heading}</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-zinc-100 [text-wrap:balance] sm:text-4xl">
          {t.subheading}
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} t={t} lang={language} />
        ))}
      </div>
    </section>
  )
}
