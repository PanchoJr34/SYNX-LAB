import { motion } from 'framer-motion'
import { ServerCog, Printer, Router, ShieldCheck } from 'lucide-react'
import { useAppSettings } from '../../context/AppSettings'

const TAGS = [
  'Enterprise Hardware',
  'Plotters & Printers',
  '24/7 Server Monitoring',
  'Preventative Maintenance',
]

const DEVICES = [
  { label: 'Server Rack A1', icon: ServerCog, health: 96 },
  { label: 'HP DesignJet Plotter', icon: Printer, health: 88 },
  { label: 'Core Network Switch', icon: Router, health: 99 },
]

const COPY = {
  es: {
    title: 'Infraestructura TI',
    description:
      'Servicios preventivos y correctivos de infraestructura para servidores, redes corporativas, impresoras de gran formato, plotters y entornos de TI críticos.',
    liveOps: 'Centro de Operaciones en Vivo',
    online: 'En línea',
  },
  en: {
    title: 'IT Infrastructure',
    description:
      'Preventive and corrective infrastructure services for servers, corporate networks, large-format printers, plotters, and critical IT environments.',
    liveOps: 'Live Operations Center',
    online: 'Online',
  },
}

export default function ITInfraCard() {
  const { language } = useAppSettings()
  const t = COPY[language]

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-600 ring-1 ring-emerald-400/25 dark:text-emerald-300">
        <ServerCog size={20} strokeWidth={1.75} />
      </div>
      <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{t.title}</h3>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {t.description}
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        {TAGS.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
          >
            {tag}
          </span>
        ))}
      </div>

      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="mt-8 rounded-2xl border border-slate-800 bg-slate-950 p-4 dark:border-white/10 dark:bg-black/40"
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
            <ShieldCheck size={13} className="text-emerald-400" />
            {t.liveOps}
          </span>
          <motion.span
            animate={{ opacity: [1, 0.35, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[9px] font-medium text-emerald-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> {t.online}
          </motion.span>
        </div>

        <div className="space-y-3">
          {DEVICES.map((d, i) => {
            const Icon = d.icon
            return (
              <div key={d.label} className="flex items-center gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/5 text-slate-300 ring-1 ring-white/10">
                  <Icon size={13} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex items-center justify-between text-[10px]">
                    <span className="truncate text-slate-300">{d.label}</span>
                    <span className="font-stat text-slate-500">{d.health}%</span>
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${d.health}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: 0.15 + i * 0.12 }}
                      className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                    />
                  </div>
                </div>
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
              </div>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}
