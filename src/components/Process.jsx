import { motion } from 'framer-motion'
import { SearchCheck, Blocks, Code2, Rocket } from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'

const ICONS = [SearchCheck, Blocks, Code2, Rocket]

const COPY = {
  es: {
    heading: 'Cómo Ingeniería NexoCore',
    subheading: 'Un ciclo de vida técnico claro, de principio a fin.',
    steps: [
      { title: 'Descubrimiento', description: 'Entendemos la operación, las restricciones y los objetivos.' },
      { title: 'Arquitectura', description: 'Definimos arquitectura, integraciones, infraestructura y seguridad.' },
      { title: 'Construcción', description: 'Desarrollamos, integramos, probamos y validamos.' },
      { title: 'Despliegue y Evolución', description: 'Desplegamos el sistema y lo mejoramos de forma continua.' },
    ],
  },
  en: {
    heading: 'How We Engineer',
    subheading: 'A clear technical lifecycle, start to finish.',
    steps: [
      { title: 'Discover', description: 'Understand the operation, constraints, and objectives.' },
      { title: 'Architect', description: 'Define architecture, integrations, infrastructure, and security.' },
      { title: 'Build', description: 'Develop, integrate, test, and validate.' },
      { title: 'Deploy & Evolve', description: 'Deploy the system and continuously improve it.' },
    ],
  },
}

export default function Process() {
  const { language } = useAppSettings()
  const t = COPY[language]

  return (
    <section className="relative mx-auto max-w-6xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className="mx-auto mb-16 max-w-2xl text-center"
      >
        <h2 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {t.heading}
        </h2>
        <p className="mt-4 text-slate-600 dark:text-slate-400">{t.subheading}</p>
      </motion.div>

      <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent dark:via-white/10 lg:block" />
        {t.steps.map((step, i) => {
          const Icon = ICONS[i]
          return (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none lg:items-start lg:text-left"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-cyan-600 ring-1 ring-slate-200 dark:bg-white/5 dark:text-cyan-300 dark:ring-white/10">
                <Icon size={20} strokeWidth={1.75} />
              </div>
              <span className="font-stat mb-1 text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                0{i + 1}
              </span>
              <h3 className="mb-1.5 text-base font-semibold text-slate-900 dark:text-white">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {step.description}
              </p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
