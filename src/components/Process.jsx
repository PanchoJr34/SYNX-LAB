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
        <div className="pointer-events-none absolute left-0 right-0 top-6 hidden lg:block">
          <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent dark:via-white/10" />
          <div className="absolute inset-0 flex items-center justify-around">
            {t.steps.map((step, i) => (
              <motion.span
                key={step.title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: [0.3, 1, 0.3] }}
                viewport={{ once: true }}
                transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.3 }}
                className="h-1.5 w-1.5 rounded-full bg-cyan-400"
              />
            ))}
          </div>
        </div>
        {t.steps.map((step, i) => {
          const Icon = ICONS[i]
          return (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group relative flex flex-col items-center rounded-xl border border-slate-200 bg-white p-7 text-center transition-colors duration-200 hover:border-cyan-500/40 hover:shadow-[0_0_0_1px_rgba(0,229,255,0.15)] dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-cyan-400/30 lg:items-start lg:text-left"
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-cyan-50 text-cyan-600 dark:bg-cyan-400/10 dark:text-cyan-300">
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
