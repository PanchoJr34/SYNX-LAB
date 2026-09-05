import { motion } from 'framer-motion'
import { GraduationCap, ShieldCheck, Globe2, Wrench } from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'
import NexoLogo from './NexoLogo'

const METRICS_ES = [
  { value: '9+', label: 'Años Prom.' },
  { value: '14', label: 'Certificaciones' },
  { value: '100%', label: 'Morelense' },
]

const METRICS_EN = [
  { value: '9+', label: 'Avg. Yrs Exp.' },
  { value: '14', label: 'Certifications' },
  { value: '100%', label: 'Morelense' },
]

const HIGHLIGHTS_ES = [
  { icon: GraduationCap, title: 'Talento formado en Morelos', text: 'Ingenieros con formación técnica local y experiencia en proyectos internacionales.' },
  { icon: ShieldCheck, title: 'Disciplina normativa', text: 'Procesos auditables desde el diseño, no como parche al final del proyecto.' },
  { icon: Globe2, title: 'Estándares globales', text: 'Las mismas prácticas de ingeniería que exige un cliente en EE.UU. o Europa.' },
  { icon: Wrench, title: 'Un solo equipo, todas las disciplinas', text: 'Software, infraestructura, automatización y diseño 3D bajo un mismo estándar de calidad.' },
]

const HIGHLIGHTS_EN = [
  { icon: GraduationCap, title: 'Talent trained in Morelos', text: 'Engineers with local technical training and hands-on international project experience.' },
  { icon: ShieldCheck, title: 'Regulatory discipline', text: 'Auditable processes from the design stage, not bolted on at the end of a project.' },
  { icon: Globe2, title: 'Global standards', text: 'The same engineering practices a client in the US or Europe would expect.' },
  { icon: Wrench, title: 'One team, every discipline', text: 'Software, infrastructure, automation, and 3D design under a single quality standard.' },
]

const COPY = {
  es: {
    heading: 'Ingeniería 100% Morelense. Calidad Global.',
    text: 'Combinamos el talento de Morelos con estándares internacionales para resolver problemas complejos: desde normatividad estricta hasta arquitecturas de misión crítica.',
    panelTitle: 'Arquitectura de Talento NexoCore',
    metrics: METRICS_ES,
    highlights: HIGHLIGHTS_ES,
  },
  en: {
    heading: 'About Us: Morelense Engineering, Global Quality.',
    text: 'NexoCore was founded in Morelos, Mexico, by a multidisciplinary team of engineers who saw the same problem repeat itself across industries: mission-critical operations forced into off-the-shelf software that was never built for them. Our mission is to close that gap — engineering systems that match the precision, scale, and regulatory reality of the operations they run.',
    panelTitle: 'NexoCore Talent Architecture',
    metrics: METRICS_EN,
    highlights: HIGHLIGHTS_EN,
  },
}

export default function About() {
  const { language } = useAppSettings()
  const t = COPY[language]

  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[2.5rem] border border-slate-200/60 bg-white/60 p-10 shadow-lg backdrop-blur-2xl dark:border-slate-700/50 dark:bg-slate-800/60 sm:p-16"
      >
        <div className="absolute -left-32 -top-32 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl" />

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
          <div>
            <div className="mb-5 flex items-center gap-4">
              <NexoLogo size={52} />
              <h2 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                {t.heading}
              </h2>
            </div>
            <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              {t.text}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {t.highlights.map((h, i) => {
              const Icon = h.icon
              return (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-600 dark:text-[#00E5FF]">
                    <Icon size={19} strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="text-base font-semibold text-slate-800 dark:text-slate-200">{h.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{h.text}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-[inset_0_2px_6px_0_rgba(0,0,0,0.04)] dark:border-white/5 dark:bg-black/30 dark:shadow-[inset_0_2px_10px_0_rgba(0,0,0,0.6)] sm:p-8">
          <p className="font-stat mb-5 text-center text-xs font-medium uppercase tracking-widest text-cyan-600 dark:text-[#00E5FF]">
            {t.panelTitle}
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mx-auto flex aspect-video w-full max-w-4xl items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black shadow-xl"
          >
            <video
              src="/haz_un_video_de_este_logo_fina.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-contain"
            />
          </motion.div>

          <div className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-3 border-t border-slate-200 pt-5 dark:border-white/5">
            {t.metrics.map((m) => (
              <div key={m.label} className="text-center">
                <p className="font-stat text-xl font-semibold text-slate-900 dark:text-white">{m.value}</p>
                <p className="mt-1 text-[9px] uppercase tracking-wide text-slate-500">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
