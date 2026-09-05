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
    <section id="top" className="relative overflow-hidden px-6 pb-28 pt-40 sm:pt-48 lg:pt-56">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/2 -z-10 -translate-x-1/2 w-full max-w-7xl h-[500px] opacity-40 dark:opacity-20 pointer-events-none">
        <div 
          className="absolute top-0 left-1/4 w-96 h-96 rounded-full mix-blend-multiply animate-float"
          style={{ backgroundImage: 'radial-gradient(circle at center, rgba(34,211,238,1) 0%, transparent 70%)', willChange: 'transform' }}
        ></div>
        <div 
          className="absolute top-0 right-1/4 w-96 h-96 rounded-full mix-blend-multiply animate-float" 
          style={{ animationDelay: '2s', backgroundImage: 'radial-gradient(circle at center, rgba(59,130,246,1) 0%, transparent 70%)', willChange: 'transform' }}
        ></div>
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/60 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-slate-700 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 shadow-sm"
          >
            <Compass size={14} className="text-cyan-600 dark:text-cyan-400" />
            {t.eyebrow}
          </motion.span>
          
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.15, delayChildren: 0.1 },
                },
              }}
              className="relative z-10"
            >
              <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="flex flex-col items-center gap-4 lg:flex-row lg:items-center lg:gap-6 mb-6">
                <div className="hidden lg:block shrink-0">
                  <Logo3D size={96} />
                </div>
                <h1 className="text-5xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-6xl xl:text-7xl">
                  {t.titleStart}
                  <span className="block mt-2 bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent dark:from-cyan-400 dark:to-blue-500">
                    {t.titleHighlight}
                  </span>
                  <span className="block mt-2 text-4xl sm:text-5xl text-slate-600 dark:text-slate-400 font-medium">
                    {t.titleEnd}
                  </span>
                </h1>
              </motion.div>

              <motion.p variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="mx-auto mt-6 max-w-xl text-balance text-lg text-slate-600 dark:text-slate-300 lg:mx-0">
                {t.description}
              </motion.p>
              <motion.p variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="mx-auto mt-4 max-w-xl text-balance text-base leading-relaxed text-slate-500 dark:text-slate-400 lg:mx-0">
                {t.descriptionExtra}
              </motion.p>

              <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row lg:justify-start">
                <a
                  href="#contact"
                  className="group relative inline-flex items-center gap-3 rounded-full bg-slate-900 px-8 py-4 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-slate-800 hover:scale-105 hover:shadow-cyan-500/25 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
                >
                  {t.ctaPrimary}
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-transparent px-8 py-4 text-sm font-semibold text-slate-700 transition-colors duration-300 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:bg-slate-800/50"
                >
                  {t.ctaSecondary}
                </a>
              </motion.div>

              <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="mt-14 grid grid-cols-3 gap-6 border-t border-slate-200/60 pt-8 dark:border-slate-800/60">
                {t.stats.map((s) => (
                  <div key={s.label} className="text-center lg:text-left">
                    <p className="font-stat text-3xl font-bold text-slate-900 dark:text-white">{s.value}</p>
                    <p className="mt-2 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">{s.label}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative w-full max-w-lg mx-auto lg:max-w-none"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-blue-500/10 rounded-[2rem] blur-2xl transform rotate-3 scale-105"></div>
              <div className="relative glass rounded-[2rem] p-2 shadow-2xl">
                <HeroTerminal />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
