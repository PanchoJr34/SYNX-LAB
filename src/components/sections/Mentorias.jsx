import { motion, useReducedMotion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { useAppSettings } from '../../context/AppSettings'
import { PRIMARY_WHATSAPP } from '../../whatsapp'

const EASE = [0.23, 1, 0.32, 1]

const COPY = {
  es: {
    eyebrow: 'Mentorías 1 a 1',
    heading: 'Mentorías directas para estudiantes y desarrolladores',
    body: 'Sesiones prácticas con un ingeniero en activo para resolver dudas reales de código, estructurar tu proyecto de titulación o llevar una idea propia a producción.',
    tracks: [
      {
        title: 'Tesis y titulación',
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
      { title: 'Platícanos tu caso', text: 'Por WhatsApp: qué lenguaje usas, en qué te atoraste y para cuándo necesitas entregar.' },
      { title: 'Revisión previa', text: 'Revisamos tu repositorio o requerimientos para llegar a la sesión con un plan claro.' },
      { title: 'Sesión 1 a 1 por Meet', text: 'Pantalla compartida y código abierto, paso a paso. Se graba para que la consultes después.' },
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
      { title: 'Tell us your case', text: 'On WhatsApp: your stack, where you got stuck and your deadline.' },
      { title: 'Prior review', text: 'We look at your repository or requirements so the session starts with a clear plan.' },
      { title: '1-on-1 on Google Meet', text: 'Screen sharing and open code, step by step. Recorded so you can review it later.' },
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
    initial: reduce ? false : { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: reduce ? 0 : 0.45, ease: EASE, delay },
  })

  return (
    <section
      id="mentorias"
      aria-labelledby="mentorias-heading"
      className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32"
    >
      <motion.div {...reveal()} className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400">{t.eyebrow}</p>
        <h2
          id="mentorias-heading"
          className="mt-3 font-display text-3xl font-semibold tracking-tight text-zinc-100 [text-wrap:balance] sm:text-4xl"
        >
          {t.heading}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-zinc-400 [text-wrap:pretty] sm:text-lg">{t.body}</p>
      </motion.div>

      <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
        {t.tracks.map((track, i) => (
          <motion.article key={track.title} {...reveal(0.05 * i)} className="border-t border-white/10 pt-6">
            <h3 className="text-lg font-semibold tracking-tight text-zinc-100">{track.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400 [text-wrap:pretty]">{track.text}</p>
            <ul className="mt-5 space-y-2.5">
              {track.points.map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>

      <motion.div {...reveal(0.1)} className="mt-20 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h3 className="text-sm font-semibold text-zinc-100">{t.stepsTitle}</h3>
          <div className="mt-6 flex flex-col items-start gap-3">
            <a
              href={PRIMARY_WHATSAPP.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-medium text-zinc-950 transition-[background-color,transform] duration-150 ease-out hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian active:scale-[0.97]"
            >
              <MessageCircle size={16} aria-hidden="true" />
              {t.cta}
            </a>
            <p className="text-xs text-zinc-500">{t.note}</p>
          </div>
        </div>
        <ol className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
          {t.steps.map((step, i) => (
            <li key={step.title}>
              <p className="text-sm tabular-nums text-zinc-500">{String(i + 1).padStart(2, '0')}</p>
              <p className="mt-2 text-base font-medium text-zinc-100">{step.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-zinc-400">{step.text}</p>
            </li>
          ))}
        </ol>
      </motion.div>
    </section>
  )
}
