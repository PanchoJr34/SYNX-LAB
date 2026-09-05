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
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                type: 'spring',
                stiffness: 100,
                damping: 20,
                delay: i * 0.15,
              }}
              className="group relative flex flex-col items-center overflow-hidden rounded-2xl border border-slate-200/60 bg-white/50 p-7 text-center shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-500/10 dark:border-slate-700/50 dark:bg-slate-800/50 dark:hover:border-cyan-400/30 lg:items-start lg:text-left"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-cyan-400/10 blur-xl transition-all duration-500 group-hover:bg-cyan-400/20"></div>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/15 to-blue-500/15 text-cyan-600 ring-1 ring-inset ring-cyan-400/20 transition-transform duration-300 group-hover:scale-110 dark:text-cyan-300">
                <Icon size={20} strokeWidth={2} />
              </div>
              <span className="font-stat mb-2 text-xs font-bold text-cyan-600 dark:text-cyan-400">
                0{i + 1}
              </span>
              <h3 className="mb-2 text-base font-bold tracking-tight text-slate-900 dark:text-white">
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
