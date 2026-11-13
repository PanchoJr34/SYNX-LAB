
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Code2, X } from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'
import SpotlightCard from './reactbits/SpotlightCard'

const PROJECTS = [
  {
    id: 'crm-amdo',
    title: 'CRM de Mantenimiento & Producción',
    titleEn: 'Maintenance & Production CRM',
    client: 'Grupo AMDOSA — planta de envases farmacéuticos',
    clientEn: 'Grupo AMDOSA — pharmaceutical packaging plant',
    images: [
      '/images/projects/crm-mantenimiento-dashboard.png',
      '/images/projects/crm-listado-sla.png',
      '/images/projects/crm-qr-scan.png',
      '/images/projects/crm-control-maquinas.png',
    ],
    problem:
      'Las averías de maquinaria se reportaban por radio o papel, con demoras de hasta 35 minutos antes de que un técnico atendiera la máquina. No existía trazabilidad electrónica para auditorías bajo NOM-059-SSA1.',
    problemEn:
      'Equipment breakdowns were reported via radio or handwritten logs, causing up to 35-minute delays before a technician reached the machine. There was no electronic audit trail for NOM-059-SSA1 compliance.',
    solution:
      'Plataforma multiplataforma (Web, Windows con Tauri/Rust y Android con Capacitor) con Firestore en tiempo real: escaneo de QR por cámara, semáforo de SLA con alarma a los 5 minutos, catálogo de fallas con solución sugerida y firma digital de Calidad.',
    solutionEn:
      'Cross-platform system (Web, Windows via Tauri/Rust, Android via Capacitor) with real-time Firestore: camera QR scanning, 5-minute SLA traffic-light alarm, preloaded fault catalog with suggested fixes, and QA digital sign-off.',
    impact: 'Reducción del 68% en tiempo de respuesta técnica (MTTR). 100% de trazabilidad electrónica para auditorías NOM-059-SSA1.',
    impactEn: '68% reduction in Mean Time to Repair (MTTR). 100% electronic traceability for NOM-059-SSA1 audits.',
    stack: ['Tauri (Rust)', 'Capacitor', 'Firebase Firestore', 'Chart.js', 'QR / Barcode'],
  },
  {
    id: 'web-amdo',
    title: 'Portal Corporativo & Panel de RH',
    titleEn: 'Corporate Portal & HR Dashboard',
    client: 'Grupo AMDOSA',
    clientEn: 'Grupo AMDOSA',
    images: ['/images/projects/amdo-web-preview.png', '/images/projects/amdo-sistemas-log.png'],
    problem:
      'La empresa necesitaba renovar su presencia digital ante clientes farmacéuticos, digitalizar la captación de talento y publicar alertas sanitarias oficiales de COFEPRIS sin depender de redacción manual.',
    problemEn:
      'The company needed to modernize its digital presence for pharmaceutical clients, streamline hiring, and publish official COFEPRIS sanitary alerts without manual editorial work.',
    solution:
      'Portal corporativo en React + Vite + Tailwind con datos en tiempo real en Firestore, panel de RH con autenticación y carga de imágenes a Firebase Storage, y un agente automatizado que publica alertas sanitarias de COFEPRIS.',
    solutionEn:
      'Corporate portal built with React + Vite + Tailwind, real-time Firestore data, an authenticated HR admin panel with Firebase Storage uploads, and an automated agent publishing COFEPRIS sanitary alerts.',
    impact: 'Incremento del 140% en prospectos y CVs calificados recibidos. Seguridad reforzada con CSP, HSTS y honeypots anti-spam.',
    impactEn: '140% increase in inbound leads and qualified CVs received. Hardened with CSP, HSTS, and anti-spam honeypots.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Firebase', 'Apache / .htaccess'],
  },
  {
    id: 'checklist-amdo',
    title: 'Checklist de Producto Terminado',
    titleEn: 'Finished Goods Checklist System',
    client: 'Grupo AMDOSA',
    clientEn: 'Grupo AMDOSA',
    images: ['/images/projects/checklist-pt-scan.png', '/images/projects/checklist-pt-modes.png'],
    problem:
      'El llenado de hojas de inspección de tarimas (Formato FOR-GC-056-00) era 100% manual, provocando errores de conteo de cajas y riesgo en auditorías ISO 9001:2015.',
    problemEn:
      'Pallet inspection sheets (Form FOR-GC-056-00) were 100% handwritten, causing box-count errors and ISO 9001:2015 audit risk.',
    solution:
      'Aplicación multiplataforma (Windows y Android) con lectores de código de barras Bluetooth, base de datos local SQLite (sql.js) para operar sin internet en planta y sincronización automática a Firebase.',
    solutionEn:
      'Multiplatform app (Windows and Android) with Bluetooth barcode scanners, offline-first local SQLite (sql.js) storage for plant dead zones, and automatic sync to Firebase.',
    impact: 'Eliminación del 100% del papel en inspección de producto terminado. Cero discrepancias de conteo por tarima.',
    impactEn: '100% paper elimination in finished-goods inspection. Zero box-count discrepancies per pallet.',
    stack: ['Electron', 'Capacitor', 'SQLite (sql.js)', 'Firebase', 'Bluetooth API'],
  },
  {
    id: 'sicae',
    title: 'SICAE — Plataforma Contra el Acoso Escolar',
    titleEn: 'SICAE — Anti-Bullying Platform',
    client: 'Proyecto de titulación — UPEMOR',
    clientEn: 'Bachelor thesis project — UPEMOR',
    images: [
      '/images/projects/sicae-login.jpg',
      '/images/projects/sicae-inteligencia.jpg',
      '/images/projects/sicae-bitacora.png',
      '/images/projects/sicae-usuarios.jpg',
    ],
    problem:
      'Más del 70% de las víctimas de acoso escolar temen denunciar por miedo a represalias. Las instituciones no contaban con un canal anónimo para dar seguimiento a los casos.',
    problemEn:
      'Over 70% of school bullying victims fear reporting due to retaliation. Institutions lacked a truly anonymous channel to follow up on cases.',
    solution:
      'Plataforma Full-Stack en Laravel + React con canal de denuncia bidireccional anónimo, centro de inteligencia con analítica de incidencias y banco de encuestas psicopedagógicas.',
    solutionEn:
      'Full-Stack platform in Laravel + React with a two-way anonymous reporting channel, an intelligence center with incident analytics, and a psychopedagogical survey engine.',
    impact: 'Desplegado como proyecto de titulación en UPEMOR. 100% de anonimato protegido para los denunciantes.',
    impactEn: 'Deployed as a graduation thesis project at UPEMOR. 100% anonymity protection for reporters.',
    stack: ['React', 'Laravel', 'MySQL', 'Chart.js'],
    repoUrl: 'https://github.com/PanchoJr34',
  },
  {
    id: 'mcs',
    title: 'Mexico Contemporary Studios',
    titleEn: 'Mexico Contemporary Studios',
    client: 'Estudio de diseño digital — proyecto personal',
    clientEn: 'Digital design studio — personal project',
    images: ['/images/projects/mcs-preview.png'],
    problem:
      'El estudio necesitaba un sitio insignia capaz de reflejar su liderazgo en diseño digital y soportar tráfico masivo con latencias mínimas.',
    problemEn:
      'The studio needed a flagship site reflecting its digital design leadership while handling massive traffic with minimal latency.',
    solution:
      'Frontend con View Transitions API para navegación cinematográfica, espacio de color OKLCH y CSS Container Queries, desplegado en el edge de Cloudflare Pages.',
    solutionEn:
      'Frontend using the View Transitions API for cinematic navigation, OKLCH color space, and CSS Container Queries, deployed on the Cloudflare Pages edge.',
    impact: 'Más de 10M de visitas totales y 50K+ miembros activos, con 100/100 en Google Lighthouse.',
    impactEn: '10M+ total visits and 50K+ active members, with a 100/100 Google Lighthouse score.',
    stack: ['View Transitions API', 'OKLCH', 'Container Queries', 'Cloudflare Pages'],
    demoUrl: 'https://mexico-contemporary-studios.pages.dev',
    repoUrl: 'https://github.com/PanchoJr34/Mexico-Contemporary-Studios',
  },
  {
    id: 'integralco',
    title: 'IntegralCO',
    titleEn: 'IntegralCO',
    client: 'Mobiliario y diseño arquitectónico',
    clientEn: 'Furniture & architectural design',
    images: ['/images/projects/integralco-preview.png'],
    problem:
      'La empresa comercializaba mobiliario corporativo con catálogos impresos estáticos, dificultando la cotización ágil de proyectos.',
    problemEn:
      'The company sold corporate furniture via static print catalogs, slowing down project quoting.',
    solution:
      'Portal web con estética glassmorphic, navbar flotante interactivo, filtrado dinámico de catálogo y módulo de cotización directa.',
    solutionEn:
      'Web portal with a glassmorphic aesthetic, interactive floating navbar, dynamic catalog filtering, and a direct quotation module.',
    impact: 'Reducción del 50% en el tiempo de generación de cotizaciones.',
    impactEn: '50% reduction in quotation turnaround time.',
    stack: ['JavaScript', 'Cloudflare Pages', 'Responsive CSS'],
    demoUrl: 'https://integralco.pages.dev',
    repoUrl: 'https://github.com/PanchoJr34/IntegralCO',
  },

  {
    id: 'ferreteria-calandria',
    title: 'Sistema de Gestión — Ferretería La Calandria',
    titleEn: 'Management System — La Calandria Hardware Store',
    client: 'Desarrollo freelance',
    clientEn: 'Freelance development',
    images: [
      '/images/projects/ferreteria-dashboard.png',
      '/images/projects/ferreteria-inventario.png',
      '/images/projects/ferreteria-reportes.png',
      '/images/projects/ferreteria-respaldos.png',
    ],
    problem:
      'La ferretería necesitaba centralizar la administración de productos, inventario, ventas y movimientos para llevar un mejor control de sus operaciones diarias.',
    problemEn:
      'The hardware store needed to centralize product, inventory, sales, and stock movement management to improve control over daily operations.',
    solution:
      'Sistema web desarrollado de manera independiente para administrar productos, registrar movimientos de inventario, gestionar usuarios y proveedores, y controlar pagos a proveedores.',
    solutionEn:
      'Independently developed web system to manage products, record inventory movements, manage users and suppliers, and track supplier payments.',
    impact:
      'Implementado y actualmente utilizado en la ferretería para apoyar la administración y el seguimiento de sus operaciones.',
    impactEn:
      'Implemented and currently used by the hardware store to support daily management and operational tracking.',
    stack: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'Select2'],
    repoUrl: 'https://github.com/GabrielpBSow/ferreteria-la-calandria',
  },

  {
    id: 'edutrivia',
    title: 'Edutrivia — Plataforma Educativa',
    titleEn: 'Edutrivia — Educational Platform',
    client: 'Proyecto académico — UPEMOR',
    clientEn: 'Academic project — UPEMOR',
    images: [
      '/images/projects/edutrivia-landing.png',
      '/images/projects/edutrivia-tablero.png',
      '/images/projects/edutrivia-memoria.png',
      '/images/projects/edutrivia-ahorcado.png',
    ],
    problem:
      'Se identificó una falta de interés y participación en asignaturas con gran cantidad de información, lo que podía generar distracciones y dificultar el aprovechamiento de las clases.',
    problemEn:
      'A lack of interest and participation was identified in subjects involving large amounts of information, which could lead to distractions and hinder classroom learning.',
    solution:
      'Aplicación web desarrollada con PHP y JavaScript que reúne juegos educativos con puntuación: tablero de preguntas por categorías, memoria de parejas, carrera de preguntas con vidas y ahorcado temático de programación.',
    solutionEn:
      'Web application built with PHP and JavaScript featuring educational games with scoring: a category-based question board, matching pairs, a question race with lives, and programming-themed hangman.',
    impact:
      'Plataforma funcional desarrollada como proyecto académico, incorporando dinámicas de juego para presentar y reforzar contenidos educativos.',
    impactEn:
      'Functional platform developed as an academic project, incorporating game mechanics to present and reinforce educational content.',
    stack: ['PHP', 'JavaScript', 'HTML', 'CSS'],
    repoUrl: 'https://github.com/GabrielpBSow/Edutrivia',
  },

  {
    id: 'verano-cientifico',
    title: 'Verano Científico — Plataforma de Investigación',
    titleEn: 'Verano Científico — Research Summer Platform',
    client: 'Proyecto de tesis — UPEMOR',
    clientEn: 'Thesis project — UPEMOR',
    images: [
      '/images/projects/verano-portada.png',
      '/images/projects/verano-proceso.png',
      '/images/projects/verano-panel.png',
    ],
    problem:
      'La plataforma del Verano Internacional de Investigación en Ciencia y Tecnología del TecNM/CENIDET estaba desarrollada en PHP puro, lo que dificultaba su mantenimiento y planteaba retos de seguridad y escalabilidad ante el crecimiento de alumnos y proyectos.',
    problemEn:
      'The TecNM/CENIDET International Research Summer platform was built with plain PHP, making maintenance difficult and raising security and scalability challenges as the number of students and projects grew.',
    solution:
      'Migración de la plataforma a Laravel, Vue 3 e Inertia.js, incorporando validaciones, gestión de sesiones y consultas parametrizadas, además de un portal público, directorio de integrantes y panel de administración.',
    solutionEn:
      'Platform migration to Laravel, Vue 3, and Inertia.js, incorporating validation, session management, and parameterized queries, along with a public portal, members directory, and administration dashboard.',
    impact:
      'Proyecto de tesis enfocado en modernizar la arquitectura del sistema y facilitar su mantenimiento, seguridad y crecimiento.',
    impactEn:
      'Thesis project focused on modernizing the system architecture and improving its maintainability, security, and scalability.',
    stack: ['Laravel', 'Vue.js 3', 'Inertia.js', 'Tailwind CSS', 'MySQL', 'Vite'],
  },

]

const LABELS = {
  es: {
    heading: 'Proyectos',
    subheading: 'Proyectos reales de distintos equipos y etapas: sistemas en operación, trabajos freelance y desarrollos académicos y personales.',
    problem: 'Problema',
    solution: 'Solución',
    impact: 'Impacto',
    demo: 'Ver demo',
    repo: 'Ver código',
    zoom: 'Clic para ampliar',
  },
  en: {
    heading: 'Projects',
    subheading: 'Real projects from different teams and stages: production systems, freelance work, and academic and personal developments.',
    problem: 'Problem',
    solution: 'Solution',
    impact: 'Impact',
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
        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border hairline bg-surface/80 text-silver transition-colors hover:bg-surface-2 hover:text-champagne"
      >
        <X size={20} />
      </button>
      <motion.img
        initial={{ scale: 0.96 }}
        animate={{ scale: 1 }}
        src={src}
        alt={alt}
        onClick={(e) => e.stopPropagation()}
        className="max-h-full max-w-full rounded-2xl border hairline object-contain shadow-2xl shadow-obsidian"
      />
    </motion.div>
  )
}

function ProjectCard({ project, t, lang }) {
  const [active, setActive] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  return (
    <motion.article
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="h-full"
    >
      <SpotlightCard className="flex h-full flex-col rounded-2xl border hairline bg-surface hover:border-champagne/40">
        <div className="flex h-full flex-col">
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={t.zoom}
            className="group/img relative block aspect-video w-full overflow-hidden bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          >
            <img
              src={project.images[active]}
              alt={`${lang === 'es' ? project.title : project.titleEn} — captura ${active + 1}`}
              loading="lazy"
              decoding="async"
              width={1024}
              height={576}
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/img:scale-105"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-obsidian/50 font-mono text-xs font-semibold text-champagne opacity-0 backdrop-blur-[2px] transition-opacity duration-200 group-hover/img:opacity-100">
              {t.zoom}
            </span>
          </button>

          {project.images.length > 1 && (
            <div className="flex gap-1.5 overflow-x-auto border-b hairline bg-surface-2/60 p-2">
              {project.images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`${lang === 'es' ? 'Ver captura' : 'View screenshot'} ${i + 1}`}
                  aria-pressed={active === i}
                  className={`h-12 w-16 shrink-0 overflow-hidden rounded-md border transition-colors ${
                    active === i
                      ? 'border-champagne ring-1 ring-champagne/40'
                      : 'border-transparent opacity-50 hover:opacity-100'
                  }`}
                >
                  <img src={src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
                </button>
              ))}
            </div>
          )}

          <div className="flex flex-1 flex-col p-6 sm:p-8">
            <h3 className="font-display text-lg font-bold text-silver">
              {lang === 'es' ? project.title : project.titleEn}
            </h3>
            <p className="mt-1 font-mono text-xs font-medium uppercase tracking-wider text-champagne-deep">
              {lang === 'es' ? project.client : project.clientEn}
            </p>

            <div className="mt-5 flex-1 space-y-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-silver-muted">{t.problem}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-silver-muted">
                  {lang === 'es' ? project.problem : project.problemEn}
                </p>
              </div>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-synx-glow">{t.solution}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-silver-muted">
                  {lang === 'es' ? project.solution : project.solutionEn}
                </p>
              </div>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-champagne">{t.impact}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-silver">
                  {lang === 'es' ? project.impact : project.impactEn}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t hairline pt-5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border hairline bg-surface-2 px-2.5 py-1 font-mono text-xs font-medium text-silver-muted"
                >
                  {tech}
                </span>
              ))}
            </div>

            {(project.demoUrl || project.repoUrl) && (
              <div className="mt-5 flex flex-wrap gap-4 border-t hairline pt-5">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-champagne transition-colors hover:text-champagne-deep"
                  >
                    <ExternalLink size={14} />
                    {t.demo}
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-silver-muted transition-colors hover:text-silver"
                  >
                    <Code2 size={14} />
                    {t.repo}
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </SpotlightCard>

      {createPortal(
        <AnimatePresence>
          {lightboxOpen && (
            <Lightbox
              src={project.images[active]}
              alt={lang === 'es' ? project.title : project.titleEn}
              onClose={() => setLightboxOpen(false)}
            />
          )}
        </AnimatePresence>,
        document.body
      )}
    </motion.article>
  )
}

export default function Projects() {
  const { language } = useAppSettings()
  const t = LABELS[language]

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
        className="mb-14 max-w-2xl"
      >
        <h2 className="font-display text-3xl font-bold tracking-tight text-silver sm:text-4xl">
          {t.heading}
        </h2>
        <p className="mt-3 text-silver-muted">{t.subheading}</p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} t={t} lang={language} />
        ))}
      </div>
    </section>
  )
}
