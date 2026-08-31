import { motion } from 'framer-motion'
import { Smartphone, Bell, TrendingUp, Wifi, Globe2 } from 'lucide-react'
import { useAppSettings } from '../../context/AppSettings'

const TAGS = ['Swift', 'Kotlin', 'React Native', 'Global Reach']

const COPY = {
  es: {
    title: 'Ingeniería Móvil',
    description:
      'Aplicaciones nativas y multiplataforma para iOS y Android, diseñadas en torno al rendimiento, la usabilidad y la escalabilidad a largo plazo.',
  },
  en: {
    title: 'Mobile Engineering',
    description:
      'Native and cross-platform applications for iOS and Android, designed around performance, usability, and long-term scalability.',
  },
}

export default function MobileDevCard() {
  const { language } = useAppSettings()
  const t = COPY[language]

  return (
    <div className="group relative flex flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] sm:flex-row sm:items-center sm:gap-10">
      <div className="flex-1">
        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-600 ring-1 ring-cyan-400/25 dark:text-cyan-300">
          <Smartphone size={20} strokeWidth={1.75} />
        </div>
        <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{t.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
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
      </div>

      <div className="relative mx-auto mt-10 w-[230px] shrink-0 py-4 sm:mt-0 sm:w-[250px]">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative"
        >
          <div className="animate-breathe absolute -inset-6 -z-10 rounded-full bg-cyan-400/25 blur-2xl" />

          <div className="relative rounded-[2.4rem] border border-white/10 bg-slate-900 p-2 shadow-2xl shadow-cyan-500/10 ring-1 ring-white/10">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/5 bg-gradient-to-b from-slate-950 to-black">
              <div className="absolute left-1/2 top-2 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-black" />

              <div className="px-4 pb-5 pt-8">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-[9px] uppercase tracking-wider text-slate-500">
                      NexoCore App
                    </p>
                    <p className="text-xs font-semibold text-white">Dashboard</p>
                  </div>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-slate-300">
                    <Bell size={11} />
                  </span>
                </div>

                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                  className="mb-3 rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-3"
                >
                  <div className="flex items-center gap-1.5 text-cyan-300">
                    <TrendingUp size={12} />
                    <span className="text-[10px] font-medium">Growth +24%</span>
                  </div>
                  <div className="mt-2 flex h-6 items-end gap-0.5">
                    {[30, 50, 40, 65, 55, 80, 70].map((h, i) => (
                      <span
                        key={i}
                        style={{ height: `${h}%` }}
                        className="w-full rounded-sm bg-gradient-to-t from-cyan-400 to-emerald-400"
                      />
                    ))}
                  </div>
                </motion.div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.03] px-2.5 py-2">
                    <span className="flex items-center gap-1.5 text-[10px] text-slate-300">
                      <Wifi size={11} className="text-emerald-400" />
                      Sync status
                    </span>
                    <span className="text-[9px] text-emerald-400">Live</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.03] px-2.5 py-2">
                    <span className="flex items-center gap-1.5 text-[10px] text-slate-300">
                      <Globe2 size={11} className="text-cyan-300" />
                      Regions
                    </span>
                    <span className="font-stat text-[9px] text-slate-400">18</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
