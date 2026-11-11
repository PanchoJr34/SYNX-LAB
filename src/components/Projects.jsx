import { useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Code2, X } from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'
import SpotlightCard from './reactbits/SpotlightCard'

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
    problem:
      'Las averías de maquinaria se reportaban por radio o en papel, lo que generaba demoras de hasta 35 minutos para atender una falla. Además, la planta no tenía registros electrónicos para responder a auditorías bajo la norma NOM-059-SSA1.',
    problemEn:
      'Machine breakdowns were reported over two-way radio or on paper slips, causing delays of up to 35 minutes before a technician arrived. The plant also lacked electronic logs to answer NOM-059-SSA1 regulatory audits.',
    solution:
      'Sistema con acceso en web, Windows y Android sincronizado con Firestore. Incluye escaneo de códigos QR en cada máquina, alerta visual de tiempo de atención a los 5 minutos, catálogo de soluciones frecuentes y firma digital para el área de Calidad.',
    solutionEn:
      'Cross-platform application for web, Windows, and Android backed by Firestore. Features machine QR scanning, a 5-minute response timer with visual alerts, a preloaded troubleshooting guide, and digital sign-offs for QA.',
    impact: 'El tiempo de respuesta técnica disminuyó un 68% y la planta obtuvo trazabilidad electrónica completa para auditorías NOM-059-SSA1.',
    impactEn: 'Technical response time dropped by 68%, giving the plant complete electronic traceability for NOM-059-SSA1 audits.',
    stack: ['Tauri (Rust)', 'Capacitor', 'Firebase Firestore', 'Chart.js', 'QR / Barcode'],
  },
  {
    id: 'web-amdo',
    title: 'Portal corporativo y panel de recursos humanos',
    titleEn: 'Corporate portal and HR panel',
    client: 'Grupo AMDOSA',
    clientEn: 'Grupo AMDOSA',
    images: ['/images/projects/amdo-web-preview.png', '/images/projects/amdo-sistemas-log.png'],
    problem:
      'La empresa requería renovar su sitio web frente a laboratorios farmacéuticos, recibir postulaciones laborales directamente y publicar alertas oficiales de COFEPRIS sin redactarlas a mano.',
    problemEn:
      'The company needed to update its website for pharmaceutical clients, receive job applications directly, and publish official COFEPRIS regulatory notices without manual drafting.',
    solution:
      'Sitio web en React con base de datos en Firestore, panel privado para que Recursos Humanos gestione vacantes y un agente que publica de forma automática las alertas de COFEPRIS.',
    solutionEn:
      'Fast React website backed by Firestore, an authenticated private portal for HR to post openings, and an automated agent that syncs COFEPRIS alerts directly.',
    impact: 'La recepción de prospectos y currículums calificados aumentó un 140%. El sitio cuenta con protección contra spam y cabeceras de seguridad activas.',
    impactEn: 'Qualified leads and job applications grew by 140%. The site includes anti-spam safeguards and strict security headers.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Firebase', 'Apache / .htaccess'],
  },
  {
    id: 'checklist-amdo',
    title: 'Control de inspección para producto terminado',
    titleEn: 'Finished goods inspection system',
    client: 'Grupo AMDOSA',
    clientEn: 'Grupo AMDOSA',
    images: ['/images/projects/checklist-pt-scan.png', '/images/projects/checklist-pt-modes.png'],
    problem:
      'Las hojas de inspección de tarimas (formato FOR-GC-056-00) se llenaban a mano. Esto causaba errores al contar cajas y generaba observaciones durante auditorías bajo ISO 9001:2015.',
    problemEn:
      'Pallet inspection sheets (form FOR-GC-056-00) were filled out by hand, creating box-count discrepancies and audit risks under ISO 9001:2015.',
    solution:
      'Aplicación para Windows y Android conectada a lectores de código de barras Bluetooth. Guarda los registros en una base de datos local para trabajar sin conexión en zonas muertas de planta y los sincroniza a Firebase al reconectarse.',
    solutionEn:
      'Application for Windows and Android paired with Bluetooth barcode scanners. It saves data to a local database during plant signal drops and automatically uploads to Firebase when reconnected.',
    impact: 'Se eliminó por completo el uso de papel en la inspección de tarimas y se redujeron a cero las discrepancias en el conteo de cajas.',
    impactEn: 'Paper sheets were completely eliminated from pallet inspections, bringing box-count discrepancies down to zero.',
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
    problem:
      'La mayoría de estudiantes afectados por acoso escolar no denuncian por temor a represalias, y las instituciones educativas carecen de canales anónimos para dar seguimiento puntual a cada situación.',
    problemEn:
      'Most students experiencing school harassment do not report it due to fear of retaliation, and schools lack private channels to track reports securely.',
    solution:
      'Plataforma web con canal de comunicación anónimo de dos vías, panel de seguimiento de casos con gráficas de incidencias y encuestas psicopedagógicas periódicas.',
    solutionEn:
      'Web platform with a two-way anonymous reporting system, incident tracking dashboards, and scheduled psychological survey tools.',
    impact: 'Aprobado como proyecto de titulación en UPEMOR, protegiendo la identidad de cada reporte registrado.',
    impactEn: 'Completed and defended as an engineering thesis project at UPEMOR, maintaining strict reporter anonymity.',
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
    problem:
      'El proyecto requería una interfaz web que cargara de inmediato, ofreciera transiciones fluidas entre secciones y mantuviera tiempos de respuesta estables bajo visitas constantes.',
    problemEn:
      'The project needed a fast web interface with smooth transitions between pages that could handle consistent traffic without slowing down.',
    solution:
      'Frontend desarrollado con la API de View Transitions, colorimetría moderna OKLCH y componentes adaptables con Container Queries, alojado en Cloudflare Pages.',
    solutionEn:
      'Frontend built with the View Transitions API, OKLCH color profiles, and adaptive components using Container Queries, hosted on Cloudflare Pages.',
    impact: 'Más de 10 millones de visitas registradas, comunidad activa y calificación de 100 sobre 100 en Google Lighthouse.',
    impactEn: 'Over 10 million total visits recorded, an active user community, and a 100 out of 100 performance score on Google Lighthouse.',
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
    problem:
      'La empresa mostraba su mobiliario únicamente en catálogos impresos en papel, lo que volvía lenta la selección de modelos y la entrega de cotizaciones a clientes.',
    problemEn:
      'The business presented its furniture through printed catalogs, which slowed down product selection and quote delivery for clients.',
    solution:
      'Catálogo digital interactivo con buscador por categoría de producto, ficha técnica descargable y botón directo para solicitar presupuesto por WhatsApp.',
    solutionEn:
      'Interactive digital catalog with category filters, downloadable product specs, and direct WhatsApp quote requests.',
    impact: 'El tiempo necesario para armar y enviar una cotización a clientes se redujo a la mitad.',
    impactEn: 'The time required to compile and send quotes to clients was cut in half.',
    stack: ['JavaScript', 'Cloudflare Pages', 'Responsive CSS'],
    demoUrl: 'https://integralco.pages.dev',
    repoUrl: 'https://github.com/PanchoJr34/IntegralCO',
  },
]

const LABELS = {
  es: {
    heading: 'Proyectos',
    subheading: 'Sistemas con código propio funcionando en empresas y proyectos entregados.',
    problem: 'Problema',
    solution: 'Solución',
    impact: 'Impacto',
    demo: 'Ver demo',
    repo: 'Ver código',
    zoom: 'Ampliar captura',
  },
  en: {
    heading: 'Projects',
    subheading: 'Custom systems operating in production environments and delivered client projects.',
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
              alt={`${lang === 'es' ? project.title : project.titleEn}, captura ${active + 1}`}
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

      {typeof document !== 'undefined' && lightboxOpen && createPortal(
        <AnimatePresence>
          <Lightbox
            src={project.images[active]}
            alt={lang === 'es' ? project.title : project.titleEn}
            onClose={() => setLightboxOpen(false)}
          />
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
