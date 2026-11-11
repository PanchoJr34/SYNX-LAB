import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  GraduationCap,
  BookOpen,
  Rocket,
  CheckCircle2,
  Calendar,
  MessageCircle,
  Code2,
  FileText,
  Sparkles,
  ArrowRight,
} from 'lucide-react'
import { useAppSettings } from '../../context/AppSettings'
import SpotlightCard from '../reactbits/SpotlightCard'
import { PRIMARY_WHATSAPP } from '../../whatsapp'
import { cn } from '../../lib/cn'

const COPY = {
  es: {
    eyebrow: 'Acompañamiento Técnico 1 a 1',
    heading: 'Mentorías directas para estudiantes y desarrolladores',
    subheading:
      'Sin intermediarios ni teoría de relleno. Sesiones prácticas con un ingeniero en activo para resolver dudas reales de código, estructurar proyectos de titulación o llevar tu idea a producción.',
    tabs: [
      {
        id: 'capstone',
        title: 'Tesis y Titulación',
        shortTitle: 'Tesis / Capstone',
        icon: GraduationCap,
        tagline: 'Para quienes preparan su defensa o proyecto integrador de titulación',
        description:
          'Te ayudamos a que tu proyecto no se quede en un prototipo a medias. Revisamos la arquitectura de software, corregimos fallas críticas de base de datos o lógica y te preparamos para responder con solidez técnica frente al sínodo.',
        points: [
          'Definición y validación de arquitectura (frontend, backend, base de datos)',
          'Revisión profunda y refactorización de código antes de la entrega final',
          'Elaboración y revisión de diagramas técnicos (UML, arquitectura física, flujos)',
          'Simulacro de preguntas difíciles y preparación técnica para tu defensa',
        ],
        badge: 'Enfoque profesional',
      },
      {
        id: 'escolar',
        title: 'Proyectos Escolares',
        shortTitle: 'Universidad y Escuela',
        icon: BookOpen,
        tagline: 'Para destrabar entregas difíciles de programación y bases de datos',
        description:
          'Si te atoraste con un bug que no encuentras, una conexión a base de datos que falla o una tecnología nueva que el profe pidió de un día para otro, nos sentamos en pantalla compartida y lo resolvemos entendiendo el porqué.',
        points: [
          'Debug en vivo paso a paso: nada de "te hago la tarea", aprendes a solucionarlo',
          'Bases de datos: normalización, consultas SQL complejas o setup de Firestore/Mongo',
          'Desarrollo web y móvil: React, Node, Python, Laravel, Android o APIs REST',
          'Buenas prácticas: estructura limpia de carpetas y control de versiones con Git',
        ],
        badge: 'Práctico y directo',
      },
      {
        id: 'mvp',
        title: 'Proyectos Personales y MVPs',
        shortTitle: 'MVPs e Ideas Propias',
        icon: Rocket,
        tagline: 'Para quienes quieren construir y lanzar su propia plataforma',
        description:
          '¿Tienes una idea de SaaS, app móvil o herramienta web y no sabes por dónde arrancar? Diseñamos contigo una versión mínima viable real, elegimos el stack correcto sin sobrecostos y te acompañamos hasta el despliegue.',
        points: [
          'Selección realista del stack tecnológico para no gastar de más al inicio',
          'Modelo de datos escalable y diseño de API pensado a futuro',
          'Acompañamiento en despliegue en la nube (Firebase, GCP, Vercel, VPS)',
          'Estrategia de desarrollo por fases para que lances en semanas, no en meses',
        ],
        badge: 'De idea a producción',
      },
    ],
    formatTitle: '¿Cómo funciona una sesión de mentoría?',
    formats: [
      {
        step: '01',
        title: 'Platícanos tu caso',
        desc: 'Nos mandas un mensaje por WhatsApp con los detalles: qué lenguaje usas, en qué te atoraste o para qué fecha necesitas entregar.',
      },
      {
        step: '02',
        title: 'Revisión previa',
        desc: 'Revisamos tu repo o requerimientos para no perder tiempo al inicio y llegar a la sesión con un plan claro.',
      },
      {
        step: '03',
        title: 'Sesión 1 a 1 por Meet',
        desc: 'Pantalla compartida en vivo, código abierto y explicación paso a paso. Se graba para que la consultes cuando quieras.',
      },
    ],
    ctaText: 'Platicar mi proyecto por WhatsApp',
    disclaimer: 'Horarios flexibles de tarde y fines de semana para adaptarnos a tus clases.',
  },
  en: {
    eyebrow: '1-on-1 Technical Mentorship',
    heading: 'Direct engineering mentorship for students and creators',
    subheading:
      'No fluff, no corporate intermediaries. Practical screen-sharing sessions with an active software engineer to debug code, structure capstone projects, or take your personal MVP to production.',
    tabs: [
      {
        id: 'capstone',
        title: 'Thesis & Capstone Projects',
        shortTitle: 'Thesis / Capstone',
        icon: GraduationCap,
        tagline: 'For students preparing graduation defenses and senior capstones',
        description:
          'We make sure your graduation project is solid engineering, not a brittle prototype. We review architecture, refactor critical code, and help you prepare for technical scrutiny from evaluation committees.',
        points: [
          'Architecture definition & validation (frontend, backend, databases)',
          'Deep code review and bug cleanup before final submission',
          'Architecture diagrams and technical documentation review',
          'Defense mockups and technical question preparation',
        ],
        badge: 'Professional Grade',
      },
      {
        id: 'escolar',
        title: 'University & College Projects',
        shortTitle: 'College Projects',
        icon: BookOpen,
        tagline: 'To unblock complex programming, database, and web assignments',
        description:
          'Stuck with a stubborn bug, an API connection issue, or a framework your professor assigned overnight? We open the code together, debug step by step, and explain why things work.',
        points: [
          'Live interactive debugging: you understand the solution and learn the reasoning',
          'Databases: schema normalization, SQL optimization, or cloud setups',
          'Web and mobile stacks: React, Node, Python, Laravel, Android, REST APIs',
          'Good engineering habits: clean file structure and Git best practices',
        ],
        badge: 'Hands-on',
      },
      {
        id: 'mvp',
        title: 'Personal Projects & MVPs',
        shortTitle: 'MVPs & Startups',
        icon: Rocket,
        tagline: 'For creators building and shipping their own products',
        description:
          'Have an idea for a web app, SaaS, or mobile platform? We help you architect a realistic MVP, pick the right cost-effective cloud stack, and guide you through to live deployment.',
        points: [
          'Pragmatic tech stack selection to avoid over-engineering and cloud costs',
          'Scalable database design and clean API boundaries',
          'Hands-on deployment guidance (Firebase, GCP, Vercel, VPS)',
          'Phased delivery roadmap so you ship in weeks rather than months',
        ],
        badge: 'Idea to Production',
      },
    ],
    formatTitle: 'How mentorship works',
    formats: [
      {
        step: '01',
        title: 'Tell us your goal',
        desc: 'Send us a WhatsApp message explaining what you are building, your tech stack, and your target deadline.',
      },
      {
        step: '02',
        title: 'Prior review',
        desc: 'We inspect your repo or assignment brief in advance so every minute of the session is high-impact.',
      },
      {
        step: '03',
        title: '1-on-1 Google Meet',
        desc: 'Live screen sharing, collaborative coding, and clear explanations. Recorded so you can review anytime.',
      },
    ],
    ctaText: 'Discuss your project on WhatsApp',
    disclaimer: 'Flexible afternoon and weekend slots to fit around your university schedule.',
  },
}

export default function Mentorias() {
  const { language } = useAppSettings()
  const t = COPY[language] || COPY.es
  const shouldReduceMotion = useReducedMotion()
  const [activeTabId, setActiveTabId] = useState('capstone')

  const currentTab = t.tabs.find((tab) => tab.id === activeTabId) || t.tabs[0]
  const TabIcon = currentTab.icon

  return (
    <section
      id="mentorias"
      aria-labelledby="mentorias-heading"
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
          className="max-w-3xl mb-12 sm:mb-16"
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-champagne">
            {t.eyebrow}
          </p>
          <h2
            id="mentorias-heading"
            className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-tight text-silver [text-wrap:balance]"
          >
            <span>{t.heading.split(' ').slice(0, 3).join(' ')} </span>
            <span className="text-synx-metallic">{t.heading.split(' ').slice(3).join(' ')}</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-silver-muted max-w-2xl [text-wrap:pretty] leading-relaxed">
            {t.subheading}
          </p>
        </motion.div>

        {/* Tab selector buttons */}
        <div className="flex flex-wrap gap-2.5 mb-8" role="tablist" aria-label={t.eyebrow}>
          {t.tabs.map((tab) => {
            const Icon = tab.icon
            const isSelected = tab.id === activeTabId
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActiveTabId(tab.id)}
                className={cn(
                  'group inline-flex items-center gap-2.5 rounded-full px-5 py-3 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer active:scale-95',
                  isSelected
                    ? 'bg-synx-champagne text-obsidian shadow-[0_8px_24px_-4px_rgba(230,213,184,0.4)]'
                    : 'glass hairline border text-silver hover:border-champagne/40 hover:bg-surface/80'
                )}
              >
                <Icon
                  size={16}
                  className={isSelected ? 'text-obsidian' : 'text-champagne transition-transform group-hover:scale-110'}
                />
                <span>{tab.shortTitle}</span>
              </button>
            )
          })}
        </div>

        {/* Active tab content spotlight */}
        <motion.div
          key={activeTabId}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
          id={`panel-${currentTab.id}`}
          role="tabpanel"
          className="mb-14"
        >
          <SpotlightCard className="p-6 sm:p-10 rounded-3xl bg-surface/90 border hairline">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left column: Overview */}
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border hairline bg-obsidian/80 px-3.5 py-1 text-xs font-mono text-champagne">
                  <Sparkles size={13} className="text-champagne" />
                  <span>{currentTab.badge}</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-synx-glow/30 bg-synx-purple/15 text-champagne shadow-[0_0_24px_-6px_rgba(168,85,247,0.5)]">
                    <TabIcon size={24} />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-silver">
                      {currentTab.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-silver-muted mt-0.5">
                      {currentTab.tagline}
                    </p>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-silver-muted leading-relaxed [text-wrap:pretty]">
                  {currentTab.description}
                </p>

                <div className="pt-3">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-champagne mb-3.5">
                    ¿Qué incluye el acompañamiento?
                  </h4>
                  <ul className="space-y-2.5">
                    {currentTab.points.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-silver">
                        <CheckCircle2
                          size={16}
                          className="text-emerald-400 shrink-0 mt-0.5"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right column: Action card */}
              <div className="lg:col-span-5 rounded-2xl border hairline bg-obsidian/75 p-6 sm:p-7 flex flex-col justify-between h-full space-y-6">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b hairline">
                    <span className="font-mono text-xs uppercase tracking-wider text-silver-muted">
                      Modalidad
                    </span>
                    <span className="font-mono text-xs text-champagne font-semibold">
                      Online · 1 a 1 en vivo
                    </span>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div className="flex items-center gap-3 text-xs text-silver-muted">
                      <Code2 size={16} className="text-synx-glow shrink-0" />
                      <span>Revisión de código fuente en directo</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-silver-muted">
                      <FileText size={16} className="text-synx-glow shrink-0" />
                      <span>Recomendaciones técnicas por escrito</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-silver-muted">
                      <Calendar size={16} className="text-synx-glow shrink-0" />
                      <span>{t.disclaimer}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <a
                    href={PRIMARY_WHATSAPP.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-synx-champagne group flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-xs sm:text-sm font-semibold text-obsidian shadow-[0_10px_28px_-6px_rgba(230,213,184,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-6px_rgba(230,213,184,0.5)] active:scale-95"
                  >
                    <MessageCircle size={17} className="text-obsidian" />
                    <span>{t.ctaText}</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </a>
                  <p className="text-center font-mono text-[11px] text-silver-muted/80">
                    Respuesta rápida para revisar agenda y temario
                  </p>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Process steps */}
        <div className="mt-12 pt-8 border-t hairline">
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-champagne mb-6">
            {t.formatTitle}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {t.formats.map((fmt) => (
              <div
                key={fmt.step}
                className="rounded-2xl border hairline bg-surface/60 p-5 sm:p-6 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-champagne bg-obsidian px-2.5 py-1 rounded-md border hairline">
                    Paso {fmt.step}
                  </span>
                </div>
                <h4 className="font-display text-base font-bold text-silver">
                  {fmt.title}
                </h4>
                <p className="text-xs sm:text-sm text-silver-muted leading-relaxed">
                  {fmt.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
