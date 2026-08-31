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
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none dark:hover:shadow-cyan-500/10"
            >
              <span className="font-stat text-xs font-semibold text-cyan-600 dark:text-[#00E5FF]">
                0{i + 1}
              </span>
              <Icon size={20} className="my-3 text-slate-700 dark:text-slate-300" strokeWidth={1.5} />
              <h3 className="mb-1.5 text-sm font-semibold uppercase tracking-wide text-slate-900 dark:text-white">
                {p.title}
              </h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{p.text}</p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
