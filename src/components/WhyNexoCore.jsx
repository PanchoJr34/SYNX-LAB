import { motion } from 'framer-motion'
import { Blocks, Factory, Layers3, Globe } from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'

const ICONS = [Blocks, Factory, Layers3, Globe]

const COPY = {
  es: {
    heading: 'Diferente por Diseño. Ingeniería para lo que Sigue.',
    pillars: [
      { title: 'Diseñado, no de plantilla', text: 'Cada sistema se diseña alrededor de la operación real del cliente.' },
      { title: 'Mentalidad industrial', text: 'Construido en torno a disponibilidad, seguridad, resiliencia y mantenibilidad.' },
      { title: 'Capacidad full-stack', text: 'Software, infraestructura, cloud, automatización, datos y visualización avanzada bajo un mismo socio.' },
      { title: 'Estándares globales', text: 'Ingeniería morelense con prácticas tecnológicas internacionales.' },
    ],
  },
  en: {
    heading: 'Built Different. Engineered for What Comes Next.',
    pillars: [
      { title: 'Engineered, not template-based', text: "Every system is designed around the client's actual operation." },
      { title: 'Industrial mindset', text: 'Built around uptime, security, resilience, and maintainability.' },
      { title: 'Full-stack capability', text: 'Software, infrastructure, cloud, automation, data, and advanced visualization under one partner.' },
      { title: 'Global standards', text: 'Morelos engineering with international technology practices.' },
    ],
  },
}

export default function WhyNexoCore() {
  const { language } = useAppSettings()
  const t = COPY[language]

  return (
    <section className="relative mx-auto max-w-6xl px-6 py-24">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className="mx-auto mb-14 max-w-2xl text-center text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
      >
        {t.heading}
      </motion.h2>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {t.pillars.map((p, i) => {
          const Icon = ICONS[i]
          return (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                type: 'spring',
                stiffness: 100,
                damping: 20,
                delay: i * 0.15,
              }}
              className="group relative overflow-hidden rounded-[2rem] border border-slate-200/60 bg-white/50 p-7 shadow-sm backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-500/10 dark:border-slate-700/50 dark:bg-slate-800/50 dark:hover:border-cyan-400/30"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-cyan-400/10 blur-xl transition-all duration-500 group-hover:bg-cyan-400/20"></div>
              <span className="font-stat text-xs font-bold text-cyan-600 dark:text-cyan-400">
                0{i + 1}
              </span>
              <div className="my-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/15 to-blue-500/15 text-cyan-600 ring-1 ring-inset ring-cyan-400/20 transition-transform duration-300 group-hover:scale-110 dark:text-cyan-300">
                <Icon size={20} strokeWidth={2} />
              </div>
              <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-slate-900 dark:text-white">
                {p.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{p.text}</p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
