import { motion } from 'framer-motion'
import { ArrowRight, Compass } from 'lucide-react'
import HeroTerminal from './HeroTerminal'
import Logo3D from './Logo3D'
import { useAppSettings } from '../context/AppSettings'

const COPY = {
  es: {
    eyebrow: 'Morelos, México — Ingeniería para el mundo',
    titleStart: 'Tecnología de ',
    titleHighlight: 'misión crítica',
    titleEnd: ', diseñada para escalar.',
    description:
      'NexoCore diseña e implementa software a la medida, sistemas industriales, infraestructura en la nube y plataformas digitales seguras para organizaciones donde la confiabilidad, la precisión y la escalabilidad no son negociables.',
    descriptionExtra:
      'Desde plantas de manufactura hasta plataformas financieras, trabajamos con equipos técnicos internos para diseñar arquitecturas que resisten auditorías, picos de demanda y años de crecimiento — no solo la demo inicial.',
    stats: [
      { value: '99.99%', label: 'Uptime garantizado' },
      { value: '9+', label: 'Años de experiencia promedio' },
      { value: '7', label: 'Industrias atendidas' },
    ],
    ctaPrimary: 'Comenzar Proyecto',
    ctaSecondary: 'Explorar Capacidades',
  },
  en: {
    eyebrow: 'Morelos, Mexico — Engineered for the world',
    titleStart: 'Mission-critical ',
    titleHighlight: 'technology',
    titleEnd: ', engineered for scale.',
    description:
      'NexoCore designs and engineers custom software, industrial systems, cloud infrastructure, and secure digital platforms for organizations where reliability, precision, and scalability are non-negotiable.',
    descriptionExtra:
      'From manufacturing plants to financial platforms, we work alongside internal technical teams to design architectures that survive audits, demand spikes, and years of growth — not just the initial demo.',
    stats: [
      { value: '99.99%', label: 'Guaranteed uptime' },
      { value: '9+', label: 'Avg. years of experience' },
      { value: '7', label: 'Industries served' },
    ],
    ctaPrimary: 'Start a Project',
    ctaSecondary: 'Explore Our Capabilities',
  },
}

export default function Hero() {
  const { language } = useAppSettings()
  const t = COPY[language]

  return (
    <section id="top" className="relative overflow-x-clip px-6 pb-28 pt-40 sm:pt-48">
      <div className="mx-auto max-w-7xl">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-4 py-1.5 text-xs font-medium uppercase tracking-wide text-slate-600 backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
        >
          <Compass size={13} className="text-cyan-500 dark:text-cyan-400" />
          {t.eyebrow}
        </motion.span>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-10 shadow-sm dark:border-white/10 dark:bg-white/5 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-xl sm:p-16"
        >
          <div className="animate-breathe pointer-events-none absolute -top-24 left-1/2 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />

          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
            <div className="text-center lg:text-left">
              <div className="flex flex-col items-center gap-2 lg:flex-row lg:items-center lg:gap-6">
                <Logo3D size={84} />
                <h1 className="text-5xl font-semibold uppercase tracking-tight text-slate-900 dark:text-white sm:text-6xl">
                  {t.titleStart}
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent dark:from-[#00E5FF] dark:to-blue-400">
                    {t.titleHighlight}
                  </span>
                  {t.titleEnd}
                </h1>
              </div>

              <p className="mx-auto mt-7 max-w-xl text-balance text-lg text-slate-600 dark:text-slate-400 lg:mx-0">
                {t.description}
              </p>
              <p className="mx-auto mt-4 max-w-xl text-balance text-base leading-relaxed text-slate-500 dark:text-slate-500 lg:mx-0">
                {t.descriptionExtra}
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00E5FF] to-blue-600 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-cyan-500/25"
                >
                  {t.ctaPrimary}
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-slate-100 px-7 py-3.5 text-sm font-semibold text-slate-700 backdrop-blur-sm transition-colors duration-300 hover:border-cyan-400/40 hover:text-cyan-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:text-cyan-300"
                >
                  {t.ctaSecondary}
                </a>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6 dark:border-white/10">
                {t.stats.map((s) => (
                  <div key={s.label} className="text-center lg:text-left">
                    <p className="font-stat text-2xl font-semibold text-slate-900 dark:text-white">{s.value}</p>
                    <p className="mt-1 text-[11px] leading-tight text-slate-500 dark:text-slate-400">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <HeroTerminal />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
