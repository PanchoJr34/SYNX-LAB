import { motion } from 'framer-motion'
import {
  Clock,
  Cog,
  Code2,
  Globe,
  Database,
  Users,
  Gamepad2,
  Box,
  FileText,
  ClipboardCheck,
} from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'

const TAGS_ICONS = [Cog, Code2, Globe, Database, Users, Gamepad2, Box, FileText, ClipboardCheck]

const COPY = {
  es: {
    heading: 'Cotizaciones en menos de 24 horas',
    subheading: 'Sin importar el tamaño del proyecto, te respondemos con un plan técnico claro al día siguiente.',
    tags: [
      'Automatización',
      'Desarrollo de Sistemas',
      'Web',
      'ERP',
      'CRM',
      'Videojuegos',
      'Modelado 3D',
      'Documentación Técnica',
      'Documentación para Auditorías',
    ],
  },
  en: {
    heading: 'Quotes in under 24 hours',
    subheading: 'No matter the size of the project, you get a clear technical plan back the next day.',
    tags: [
      'Automation',
      'Systems Development',
      'Web',
      'ERP',
      'CRM',
      'Game Development',
      '3D Modeling',
      'Technical Documentation',
      'Audit Documentation',
    ],
  },
}

export default function QuoteBar() {
  const { language } = useAppSettings()
  const t = COPY[language]

  return (
    <section className="relative mx-auto max-w-6xl px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-white to-cyan-50 p-8 shadow-sm dark:border-white/10 dark:from-white/[0.04] dark:to-cyan-500/[0.06] dark:shadow-none sm:p-10"
      >
        <div 
          className="animate-breathe pointer-events-none absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full" 
          style={{ backgroundImage: 'radial-gradient(circle at center, rgba(34,211,238,0.3) 0%, transparent 70%)', willChange: 'transform' }}
        />
        <div 
          className="animate-breathe-slow pointer-events-none absolute -bottom-16 -left-16 -z-10 h-64 w-64 rounded-full" 
          style={{ backgroundImage: 'radial-gradient(circle at center, rgba(52,211,153,0.3) 0%, transparent 70%)', willChange: 'transform' }}
        />

        <div className="flex flex-col items-center gap-2 text-center">
          <motion.span
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 200, damping: 12 }}
            className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-emerald-500 text-white shadow-lg shadow-cyan-500/30"
          >
            <Clock size={22} />
          </motion.span>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            {t.heading}
          </h2>
          <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">{t.subheading}</p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {t.tags.map((tag, i) => {
            const Icon = TAGS_ICONS[i]
            return (
              <motion.span
                key={tag}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.06, y: -2 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600 shadow-sm dark:border-white/10 dark:bg-black/20 dark:text-slate-300"
              >
                <Icon size={12} className="text-cyan-500 dark:text-[#00E5FF]" />
                {tag}
              </motion.span>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
