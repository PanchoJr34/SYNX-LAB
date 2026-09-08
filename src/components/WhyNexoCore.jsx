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
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group relative rounded-xl border border-slate-200 bg-white p-7 transition-colors duration-200 hover:border-cyan-500/40 hover:shadow-[0_0_0_1px_rgba(0,229,255,0.15)] dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-cyan-400/30"
            >
              <span className="font-stat text-xs font-bold text-cyan-600 dark:text-cyan-400">
                0{i + 1}
              </span>
              <div className="my-4 flex h-11 w-11 items-center justify-center rounded-lg bg-cyan-50 text-cyan-600 dark:bg-cyan-400/10 dark:text-cyan-300">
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
