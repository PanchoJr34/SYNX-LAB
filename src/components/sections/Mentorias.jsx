import { motion, useReducedMotion } from 'framer-motion'
import { GraduationCap, Laptop, Rocket, MessageCircle, ArrowRight, Check } from 'lucide-react'
import { useAppSettings } from '../../context/AppSettings'
import { PRIMARY_WHATSAPP } from '../../whatsapp'
import BlurText from '../reactbits/BlurText'
import SpotlightCard from '../reactbits/SpotlightCard'

const EASE = [0.23, 1, 0.32, 1]

const TRACK_ICONS = [GraduationCap, Laptop, Rocket]

const COPY = {
  es: {
    eyebrow: 'Mentorías 1 a 1',
    heading: 'Mentorías directas para estudiantes y desarrolladores',
    body: 'Sesiones prácticas con un ingeniero en activo para resolver dudas reales de código, estructurar tu proyecto de titulación o llevar una idea propia a producción.',
    tracks: [
      {
        title: 'Tesis y titulación',
        tag: 'Ingeniería y Universidad',
        text: 'Para que tu proyecto no se quede en un prototipo a medias y llegues con solidez técnica a la defensa frente al sínodo.',
        points: [
          'Definición y validación de arquitectura: frontend, backend y base de datos',
          'Revisión y refactorización del código antes de la entrega final',
          'Diagramas técnicos: UML, arquitectura física y flujos',
          'Simulacro de preguntas difíciles para preparar tu defensa',
        ],
      },
      {
        title: 'Proyectos escolares',
        tag: 'Materias y Laboratorios',
        text: 'Si te atoraste con un bug, una conexión a base de datos o una tecnología que pidieron de un día para otro, lo resolvemos juntos en pantalla compartida.',
        points: [
          'Debug en vivo paso a paso: aprendes a solucionarlo, no te hacemos la tarea',
          'Bases de datos: normalización, consultas SQL complejas, Firestore o Mongo',
          'Web y móvil: React, Node, Python, Laravel, Android y APIs REST',
          'Buenas prácticas: estructura de carpetas y control de versiones con Git',
        ],
      },
      {
        title: 'Proyectos personales y MVPs',
        tag: 'Emprendimiento y Software',
        text: 'Si tienes una idea de SaaS, app móvil o herramienta web, diseñamos contigo una primera versión real y te acompañamos hasta el despliegue.',
        points: [
          'Elección realista del stack para no gastar de más al inicio',
          'Modelo de datos y diseño de API pensados para crecer',
          'Despliegue en Firebase, GCP, Vercel o VPS',
          'Plan por fases para lanzar en semanas, no en meses',
        ],
      },
    ],
    stepsTitle: 'Cómo funciona una sesión',
    steps: [
      { num: '01', title: 'Platícanos tu caso', text: 'Por WhatsApp: qué lenguaje usas, en qué te atoraste y para cuándo necesitas entregar.' },
      { num: '02', title: 'Revisión previa', text: 'Revisamos tu repositorio o requerimientos para llegar a la sesión con un plan claro.' },
      { num: '03', title: 'Sesión 1 a 1 por Meet', text: 'Pantalla compartida y código abierto, paso a paso. Se graba para que la consultes después.' },
    ],
    note: 'Horarios de tarde y fines de semana para adaptarnos a tus clases.',
    cta: 'Platicar mi proyecto por WhatsApp',
  },
  en: {
    eyebrow: '1-on-1 mentoring',
    heading: 'Direct mentoring for students and developers',
    body: 'Hands-on sessions with a working engineer to solve real code problems, structure your capstone project or take your own idea to production.',
    tracks: [
      {
        title: 'Thesis and capstone',
        tag: 'Engineering & Capstone',
        text: 'So your project is solid engineering, not a half-finished prototype, and you reach your defense ready for technical questions.',
        points: [
          'Architecture definition and review: frontend, backend and database',
          'Code review and refactoring before final submission',
          'Technical diagrams: UML, physical architecture and flows',
          'Mock defense with the hard questions committees ask',
        ],
      },
      {
        title: 'School projects',
        tag: 'Courses & Labs',
        text: 'Stuck on a bug, a database connection or a framework assigned overnight? We fix it together over screen share.',
        points: [
          'Live step-by-step debugging: you learn to solve it, we don’t do it for you',
          'Databases: normalization, complex SQL queries, Firestore or Mongo',
          'Web and mobile: React, Node, Python, Laravel, Android and REST APIs',
          'Good habits: clean folder structure and version control with Git',
        ],
      },
      {
        title: 'Personal projects and MVPs',
        tag: 'Side Projects & SaaS',
        text: 'Have an idea for a SaaS, mobile app or web tool? We design a real first version with you and stay with you through deployment.',
        points: [
          'A realistic stack choice so you don’t overspend early',
          'Data model and API design built to grow',
          'Deployment on Firebase, GCP, Vercel or a VPS',
          'A phased plan to launch in weeks, not months',
        ],
      },
    ],
    stepsTitle: 'How a session works',
    steps: [
      { num: '01', title: 'Tell us your case', text: 'On WhatsApp: your stack, where you got stuck and your deadline.' },
      { num: '02', title: 'Prior review', text: 'We look at your repository or requirements so the session starts with a clear plan.' },
      { num: '03', title: '1-on-1 on Google Meet', text: 'Screen sharing and open code, step by step. Recorded so you can review it later.' },
    ],
    note: 'Afternoon and weekend slots to fit around your classes.',
    cta: 'Discuss your project on WhatsApp',
  },
}

export default function Mentorias() {
  const { language } = useAppSettings()
  const t = COPY[language] || COPY.es
  const reduce = useReducedMotion()

  const reveal = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: reduce ? 0 : 0.45, ease: EASE, delay },
  })

  return (
    <section
      id="mentorias"
      aria-labelledby="mentorias-heading"
      className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32"
    >
      {/* Header */}
      <motion.div {...reveal()} className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400">
          {t.eyebrow}
        </p>

        <div className="mt-4">
          <BlurText
            as="h2"
            cinematic
            text={t.heading}
            highlight={language === 'en' ? 'students and developers' : 'estudiantes y desarrolladores'}
            highlightClassName="text-white"
            blur={12}
            offsetY={14}
            duration={0.9}
            className="font-display text-3xl font-semibold tracking-tight text-white text-balance sm:text-4xl md:text-5xl leading-[1.08]"
          />
        </div>

        <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
          {t.body}
        </p>
      </motion.div>

      {/* 3 Tracks with SpotlightCard from React Bits */}
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {t.tracks.map((track, i) => {
          const Icon = TRACK_ICONS[i] ?? GraduationCap

          return (
            <motion.div key={track.title} {...reveal(0.08 * i)} className="h-full">
              <SpotlightCard
                className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-zinc-950/60 p-6 sm:p-7 backdrop-blur-xl transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-white/20"
                spotlightColor="radial-gradient(circle 320px at var(--x, -999px) var(--y, -999px), rgba(168, 85, 247, 0.14) 0%, rgba(230, 213, 184, 0.06) 40%, transparent 80%)"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300">
                      <Icon size={20} strokeWidth={1.8} />
                    </div>
                    <span className="text-xs font-mono text-zinc-400">{track.tag}</span>
                  </div>

                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-white">
                    {track.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {track.text}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5">
                  {track.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-zinc-300">
                      <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </motion.div>
          )
        })}
      </div>

      {/* Steps & CTA */}
      <motion.div
        {...reveal(0.1)}
        className="mt-16 rounded-2xl border border-white/10 bg-zinc-950/50 p-6 sm:p-8 backdrop-blur-xl"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <h3 className="text-base font-semibold text-white">{t.stepsTitle}</h3>
            <p className="mt-1 text-xs text-zinc-400">{t.note}</p>

            <div className="mt-5">
              <a
                href={PRIMARY_WHATSAPP.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition-[background-color,transform] duration-150 hover:bg-zinc-200 active:scale-95"
              >
                <MessageCircle size={16} />
                <span>{t.cta}</span>
              </a>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-3 lg:col-span-8 border-t border-white/10 pt-6 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
            {t.steps.map((step) => (
              <div key={step.title} className="relative">
                <span className="font-mono text-xs font-semibold text-zinc-400">{step.num}</span>
                <p className="mt-1.5 text-sm font-semibold text-white">{step.title}</p>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-zinc-400">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
