import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle, MapPin } from 'lucide-react'
import HeroTerminal from './HeroTerminal'
import NexoLogo from './NexoLogo'
import { useAppSettings } from '../context/AppSettings'
import { PRIMARY_WHATSAPP } from '../whatsapp'

const COPY = {
  es: {
    eyebrow: 'Morelos, México — Ingeniería de software B2B',
    titleStart: 'Software empresarial diseñado ',
    titleHighlight: 'para operaciones reales.',
    description:
      'NexoCore es una firma de ingeniería de software para empresas de manufactura, finanzas e infraestructura. Construimos sistemas internos, plataformas web y automatización de procesos sobre una arquitectura pensada para el negocio, no para una demo.',
    ctaPrimary: 'Solicitar cotización',
    ctaSecondary: 'Ver proyectos',
    ctaWhatsapp: 'Cotizar por WhatsApp',
    focusLabel: 'Enfoque',
    focus: ['Manufactura', 'Finanzas', 'Infraestructura', 'Automatización de procesos'],
  },
  en: {
    eyebrow: 'Morelos, Mexico — B2B software engineering',
    titleStart: 'Enterprise software built ',
    titleHighlight: 'for real operations.',
    description:
      'NexoCore is a software engineering firm for manufacturing, finance, and infrastructure companies. We build internal systems, web platforms, and process automation on an architecture designed for the business, not for a demo.',
    ctaPrimary: 'Request a quote',
    ctaSecondary: 'View projects',
    ctaWhatsapp: 'Quote via WhatsApp',
    focusLabel: 'Focus',
    focus: ['Manufacturing', 'Finance', 'Infrastructure', 'Process automation'],
  },
}

export default function Hero() {
  const { language } = useAppSettings()
  const t = COPY[language]

  return (
    <section id="top" className="relative overflow-hidden px-6 pb-24 pt-36 sm:pt-44">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
            }}
          >
            <motion.div
              variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.5 }}
              className="mb-6 flex items-center gap-3"
            >
              <NexoLogo size={36} />
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                <MapPin size={13} className="text-cyan-600 dark:text-cyan-400" />
                {t.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.55 }}
              className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl xl:text-6xl"
            >
              {t.titleStart}
              <span className="text-cyan-600 dark:text-[#00E5FF]">{t.titleHighlight}</span>
            </motion.h1>

            <motion.p
              variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.5 }}
              className="mt-6 max-w-xl text-balance text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg"
            >
              {t.description}
            </motion.p>

            <motion.div
              variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.5 }}
              className="mt-6 flex flex-wrap gap-2"
            >
              {t.focus.map((f) => (
                <span
                  key={f}
                  className="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 dark:border-white/10 dark:text-slate-400"
                >
                  {f}
                </span>
              ))}
            </motion.div>

            <motion.div
              variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.5 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center gap-2 rounded-md bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-slate-800 hover:shadow-[0_0_20px_-4px_rgba(0,229,255,0.5)] dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
              >
                {t.ctaPrimary}
                <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
              </motion.a>
              <motion.a
                href="#projects"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-6 py-3.5 text-sm font-semibold text-slate-700 transition-colors duration-200 hover:border-slate-400 dark:border-white/15 dark:text-slate-200 dark:hover:border-white/30"
              >
                {t.ctaSecondary}
              </motion.a>
              <a
                href={PRIMARY_WHATSAPP.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
              >
                <MessageCircle size={16} />
                {t.ctaWhatsapp}
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="relative w-full max-w-lg mx-auto lg:max-w-none"
          >
            <HeroTerminal />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
