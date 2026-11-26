import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { X, ArrowUpRight, ArrowRight, Check, Layers } from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'
import SmartImage from './reactbits/SmartImage'
import SpotlightCard from './reactbits/SpotlightCard'
import MultiDeviceMockup from './reactbits/MultiDeviceMockup'
import FloatingShape from './reactbits/FloatingShape'
import AutoProjectShowcase from './reactbits/AutoProjectShowcase'

// Proyectos reales del estudio con capturas reales. No agregar proyectos ni renders inventados.
import { PROJECTS } from '../content/projects'

const LABELS = {
  es: {
    eyebrow: 'Proyectos',
    headingStart: 'Sistemas que ya ',
    headingHighlight: 'están trabajando',
    subheading: 'Lo que hemos construido para plantas, comercios y escuelas.',
    viewDetails: 'Ver el proyecto',
    visitSite: 'Visitar sitio',
    showGrid: `Ver los ${PROJECTS.length} proyectos en cuadrícula`,
    showCarousel: 'Volver al carrusel',
    category: 'Categoría',
    stack: 'Herramientas',
    fullDetails: 'Ver todos los detalles',
    visitProject: 'Visitar proyecto',
    prev: 'Anterior',
    next: 'Siguiente',
    carousel: 'Carrusel de proyectos. Usa las flechas izquierda y derecha para cambiar de proyecto.',
    goTo: 'Ir a',
    roleDescription: 'carrusel',
    modalAbout: 'De qué trata',
    modalImplemented: 'Qué hicimos',
    modalStack: 'Herramientas que usamos',
    modalQuoteCta: 'Cotiza algo parecido',
    closeModal: 'Cerrar ventana',
  },
  en: {
    eyebrow: 'Projects',
    headingStart: 'Systems ',
    headingHighlight: 'already at work',
    subheading: 'What we have built for plants, shops and schools.',
    viewDetails: 'See the project',
    visitSite: 'Visit site',
    showGrid: `View all ${PROJECTS.length} projects in a grid`,
    showCarousel: 'Back to carousel',
    category: 'Category',
    stack: 'Tools',
    fullDetails: 'See all the details',
    visitProject: 'Visit project',
    prev: 'Previous',
    next: 'Next',
    carousel: 'Project carousel. Use the left and right arrow keys to change project.',
    goTo: 'Go to',
    roleDescription: 'carousel',
    modalAbout: 'What it is about',
    modalImplemented: 'What we built',
    modalStack: 'Tools we used',
    modalQuoteCta: 'Quote something similar',
    closeModal: 'Close',
  },
}

function ProjectDetailModal({ project, t, lang, onClose }) {
  const [activeImg, setActiveImg] = useState(0)
  const es = lang === 'es'
  const category = es ? project.categoryEs : project.categoryEn
  const client = es ? project.clientEs : project.clientEn
  const title = es ? project.title : project.titleEn
  const summary = es ? project.summary : project.summaryEn
  const features = es ? project.featuresEs : project.featuresEn
  const images = project.images || []

  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const trigger = document.activeElement
    closeRef.current?.focus()
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onCloseRef.current()
        return
      }
      if (e.key !== 'Tab' || !dialogRef.current) return
      const focusables = Array.from(
        dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      )
      if (focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const current = document.activeElement
      if (!dialogRef.current.contains(current)) {
        e.preventDefault()
        first.focus()
      } else if (e.shiftKey && current === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && current === last) {
        e.preventDefault()
        first.focus()
      }
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus()
    }
  }, [])

  const handleQuoteSimilar = (e) => {
    e.preventDefault()
    onClose()
    requestAnimationFrame(() => {
      const contactEl = document.getElementById('contact')
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
        window.history.pushState(null, '', '#contact')
      }
    })
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      ref={dialogRef}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6 md:p-10 overflow-y-auto overscroll-contain"
    >
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
        className="relative my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#0d0d14] shadow-[0_28px_90px_rgba(0,0,0,0.92)] max-h-[90dvh] flex flex-col"
      >
        {/* Botón cerrar */}
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.closeModal}
          className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/80 text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white cursor-pointer"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="overflow-y-auto overscroll-contain">
          {/* Imagen grande del proyecto arriba */}
          <div className="relative aspect-[16/9] w-full bg-zinc-950 border-b border-white/10">
            <SmartImage
              key={images[activeImg] || project.fallbackImage}
              src={images[activeImg] || project.fallbackImage}
              fallbackSrc={project.fallbackImage || ''}
              alt={title}
              icon={Layers}
              label={title}
              imgClassName="h-full w-full object-contain p-2 sm:p-4"
            />

            {images.length > 1 && (
              <div className="absolute bottom-3 left-3 flex gap-1.5 rounded-lg border border-white/15 bg-black/85 p-1.5 backdrop-blur-md">
                {images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActiveImg(i)}
                    aria-label={`${title} ${i + 1}`}
                    aria-current={activeImg === i ? 'true' : undefined}
                    className={`h-11 w-14 overflow-hidden rounded transition-all cursor-pointer ${
                      activeImg === i
                        ? 'ring-2 ring-indigo-400 opacity-100'
                        : 'opacity-50 hover:opacity-100'
                    }`}
                  >
                    <SmartImage
                      src={src}
                      fallbackSrc={project.fallbackImage || ''}
                      alt=""
                      imgClassName="h-full w-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Cuerpo del Modal */}
          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-indigo-400">{category}</span>
                <span className="text-zinc-600">·</span>
                <span className="text-zinc-400">{client}</span>
              </div>
              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white"
              >
                {title}
              </h3>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400">
                {t.modalAbout}
              </h4>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-zinc-200">
                {summary}
              </p>
            </div>

            {features && features.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400">
                  {t.modalImplemented}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {features.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                    >
                      <Check
                        size={16}
                        strokeWidth={2.3}
                        className="mt-0.5 shrink-0 text-indigo-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400">
                {t.modalStack}
              </h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-lg border border-white/10 bg-zinc-900 px-3 py-1 text-xs font-medium text-zinc-200"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            {/* Pie del Modal: Cotizar proyecto similar + Visitar sitio si aplica */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <a
                href="#contact"
                onClick={handleQuoteSimilar}
                className="group inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
              >
                <span>{t.modalQuoteCta}</span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
                >
                  <span>{t.visitSite}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>,
    document.body
  )
}

const STAGE_GRADIENTS = [
  'from-[#eef0ff] via-[#e0e5ff] to-[#c7d2fe]',
  'from-[#f3e8ff] via-[#e9d5ff] to-[#c4b5fd]',
  'from-[#e0f2fe] via-[#dbeafe] to-[#bfdbfe]',
  'from-[#eef0ff] via-[#e2e8f0] to-[#cbd5e1]',
  'from-[#ecfdf5] via-[#d1fae5] to-[#a7f3d0]',
  'from-[#eef2ff] via-[#e0e7ff] to-[#a5b4fc]',
]

function ProjectCard({ project, idx = 0, t, lang, onSelect }) {
  const es = lang === 'es'
  const category = es ? project.categoryEs : project.categoryEn
  const title = es ? project.title : project.titleEn
  const summary = es ? project.summary : project.summaryEn
  const stageGradient = STAGE_GRADIENTS[idx % STAGE_GRADIENTS.length]

  return (
    <SpotlightCard
      as="article"
      onClick={() => onSelect(project)}
      className="h-full bg-[#11111a] border border-white/10 shadow-[0_12px_36px_rgba(0,0,0,0.5)] cursor-pointer"
    >
      <div className="flex h-full flex-col">
        {/* Escenario Multi-Dispositivo (Monitor + Laptop / Smartphone sobre fondo limpio de estudio) */}
        <div className="relative w-full overflow-hidden rounded-t-2xl border-b border-white/10">
          <MultiDeviceMockup
            primarySrc={project.images[0]}
            secondarySrc={project.images[1] || project.images[0]}
            fallbackSrc={project.fallbackImage || ''}
            alt={title}
            badge={category}
            stageGradient={stageGradient}
          />
        </div>

        {/* Parte inferior centrada y limpia estilo sourcecode.mx (fondo #11111a) */}
        <div className="flex flex-1 flex-col items-center justify-between bg-[#11111a] p-6 sm:p-7 text-center">
          <div className="flex flex-col items-center">
            <h3 className="font-display text-xl font-bold text-white">
              {title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
              {summary}
            </p>

            <ul className="mt-4 flex flex-wrap justify-center gap-1.5">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-zinc-300"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 border-t border-white/[0.08] pt-4 w-full">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onSelect(project)
              }}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-indigo-400 transition-colors hover:text-indigo-300 cursor-pointer sm:min-h-0"
            >
              <span>{t.viewDetails}</span>
              <ArrowRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </button>

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex min-h-[44px] items-center gap-1 text-xs font-medium text-zinc-400 transition-colors hover:text-white sm:min-h-0"
              >
                <span>{t.visitSite}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </SpotlightCard>
  )
}

export default function Projects({ showAllDefault = false }) {
  const { language } = useAppSettings()
  const [showGrid, setShowGrid] = useState(showAllDefault)
  const [activeProject, setActiveProject] = useState(null)
  const t = LABELS[language] ?? LABELS.es

  return (
    <section id="projects" className="relative overflow-hidden py-20 md:py-24">
      <div id="proyectos" className="absolute -top-24" aria-hidden="true" />

      <FloatingShape
        variant="star"
        className="right-5 top-20"
        delay="-2.5s"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="hidden">
          <p
            aria-hidden="true"
            className="-mb-3 select-none pointer-events-none whitespace-nowrap text-[clamp(2.5rem,6vw,4.75rem)] font-black uppercase leading-none tracking-tight text-white/[0.03] md:-mb-5"
          >
            {language === 'en' ? 'Projects' : 'Proyectos'}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance md:text-5xl leading-[1.12]">
            {t.headingStart}
            <span className="bg-gradient-to-br from-white via-zinc-100 to-indigo-300 bg-clip-text text-transparent">
              {t.headingHighlight}
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
            {t.subheading}
          </p>
        </motion.div>

        {showGrid ? (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.35,
                  delay: (idx % 3) * 0.06,
                  ease: 'easeOut',
                }}
                className="h-full"
              >
                <ProjectCard
                  project={project}
                  idx={idx}
                  t={t}
                  lang={language}
                  onSelect={setActiveProject}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <AutoProjectShowcase projects={PROJECTS} language={language} onSelect={setActiveProject} />
        )}

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowGrid((prev) => !prev)}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg px-4 py-2 text-xs font-medium text-zinc-400 underline-offset-4 transition-colors hover:text-white hover:underline sm:text-sm"
          >
            {showGrid ? t.showCarousel : t.showGrid}
          </button>
        </div>
      </div>

      {activeProject && (
        <ProjectDetailModal
          project={activeProject}
          t={t}
          lang={language}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  )
}
