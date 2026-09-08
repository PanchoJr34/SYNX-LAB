import { motion } from 'framer-motion'
import { LayoutTemplate, Plug, Database, Cloud, Building2 } from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'

const ICONS = [LayoutTemplate, Plug, Database, Cloud, Building2]

const COPY = {
  es: {
    heading: 'No entregamos solo interfaces. Diseñamos sistemas.',
    subheading: 'Cada proyecto se construye como una arquitectura completa, no como una página aislada.',
    layers: [
      { title: 'Aplicación', text: 'La interfaz que usan tus equipos y clientes todos los días.' },
      { title: 'APIs', text: 'La capa que conecta tus sistemas entre sí y con terceros.' },
      { title: 'Datos', text: 'Bases de datos estructuradas, consistentes y con respaldo.' },
      { title: 'Servicios Cloud', text: 'Infraestructura sobre Firebase / GCP que escala con el negocio.' },
      { title: 'Operación Empresarial', text: 'El sistema sostiene la operación real, no solo una demo.' },
    ],
  },
  en: {
    heading: "We don't just ship interfaces. We design systems.",
    subheading: 'Every project is built as a complete architecture, not an isolated page.',
    layers: [
      { title: 'Application', text: 'The interface your teams and customers use every day.' },
      { title: 'APIs', text: 'The layer connecting your systems to each other and to third parties.' },
      { title: 'Data', text: 'Structured, consistent databases with backups.' },
      { title: 'Cloud Services', text: 'Infrastructure on Firebase / GCP that scales with the business.' },
      { title: 'Enterprise Operation', text: 'The system supports real operations, not just a demo.' },
    ],
  },
}

export default function ArchitectureStack() {
  const { language } = useAppSettings()
  const t = COPY[language]

  return (
    <section className="relative mx-auto max-w-4xl px-6 py-24">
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

      <div className="relative">
        <div className="absolute left-6 top-6 bottom-6 hidden w-px bg-gradient-to-b from-cyan-400/40 via-slate-200 to-transparent dark:via-white/10 sm:block" />

        <div className="space-y-4">
          {t.layers.map((layer, i) => {
            const Icon = ICONS[i]
            return (
              <motion.div
                key={layer.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ x: 4 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="relative flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 transition-colors duration-200 hover:border-cyan-500/40 dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-cyan-400/30 sm:ml-2"
              >
                <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-cyan-600 dark:bg-cyan-400/10 dark:text-cyan-300">
                  <Icon size={20} strokeWidth={2} />
                </span>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900 dark:text-white">
                    {layer.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{layer.text}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
