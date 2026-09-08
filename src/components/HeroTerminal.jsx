import { motion } from 'framer-motion'
import { FileCode2, FolderOpen, Terminal, Settings2, FileJson2 } from 'lucide-react'

const FILES = [
  { name: 'deploy.sh', icon: Terminal, active: true },
  { name: 'docker-compose.yml', icon: FileJson2, active: false },
  { name: 'ansible/deploy.yml', icon: FileCode2, active: false },
  { name: 'nginx.conf', icon: Settings2, active: false },
]

const LINES = [
  { code: <><span className="text-emerald-400">user@nexocore-prod</span><span className="text-slate-500">:~ (main)$</span> <span className="text-slate-200">git pull origin main</span></> },
  { code: <span className="text-slate-500">Already up to date.</span> },
  { code: <span className="text-slate-600"> </span> },
  { code: <><span className="text-emerald-400">user@nexocore-prod</span><span className="text-slate-500">:~ (main)$</span> <span className="text-slate-200">docker-compose up -d --build</span></> },
  { code: <span className="text-slate-500"><span className="text-cyan-300">[+]</span> Building 12.4s (14/14) FINISHED</span> },
  { code: <span className="text-slate-500">Container nexocore_api_1 <span className="text-emerald-400">Started</span></span> },
  { code: <span className="text-slate-600"> </span> },
  { code: <><span className="text-emerald-400">user@nexocore-prod</span><span className="text-slate-500">:~ (main)$</span> <span className="text-slate-200">kubectl get nodes -o wide</span></> },
  { code: <span className="text-slate-500">node-prod-01&nbsp;&nbsp;<span className="text-emerald-400">Ready</span>&nbsp;&nbsp;control-plane&nbsp;&nbsp;v1.29.2</span> },
  { code: <span className="text-slate-500">node-prod-02&nbsp;&nbsp;<span className="text-emerald-400">Ready</span>&nbsp;&nbsp;worker&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;v1.29.2</span> },
  { code: <span className="text-slate-600"> </span> },
  { code: <><span className="text-emerald-400">user@nexocore-prod</span><span className="text-slate-500">:~ (main)$</span> <span className="text-slate-200">netstat -tulpn | grep LISTEN</span></> },
  { code: <span className="text-slate-500">tcp&nbsp;&nbsp;0.0.0.0:443&nbsp;&nbsp;<span className="text-cyan-300">nginx</span></span> },
  { code: <span className="text-slate-500">tcp&nbsp;&nbsp;0.0.0.0:5432&nbsp;<span className="text-cyan-300">postgres</span></span> },
  {
    code: (
      <span className="flex items-center gap-1.5 font-semibold text-emerald-400">
        DEPLOYMENT STATUS: SUCCESSFUL
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="h-3 w-1.5 bg-emerald-400"
        />
      </span>
    ),
  },
]

export default function HeroTerminal() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: [0, -10, 0] }}
      transition={{
        opacity: { duration: 0.7, delay: 0.15 },
        y: { duration: 7.5, repeat: Infinity, ease: 'easeInOut', delay: 0.15 },
      }}
      className="relative z-10 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0a0e17] shadow-2xl shadow-black/60"
    >
      {/* Window chrome + tabs */}
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.03] px-3 pt-2.5">
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-red-400/70" />
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-amber-400/70" />
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400/70" />

        <div className="ml-3 flex gap-0.5 overflow-x-auto">
          {FILES.map((f) => {
            const Icon = f.icon
            return (
              <div
                key={f.name}
                className={`flex shrink-0 items-center gap-1.5 rounded-t-lg border-t border-x px-3 py-1.5 text-[10px] ${
                  f.active
                    ? 'border-white/10 bg-[#0a0e17] text-slate-200'
                    : 'border-transparent text-slate-500'
                }`}
              >
                <Icon size={10} className={f.active ? 'text-cyan-300' : 'text-slate-500'} />
                {f.name}
                {f.active && (
                  <span className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-cyan-400 to-emerald-400" />
                )}
              </div>
            )
          })}
        </div>

        <div className="ml-auto hidden items-center gap-3 pb-2 pr-1 sm:flex">
          {['git', 'build', 'api'].map((label, i) => (
            <span key={label} className="flex items-center gap-1 font-mono text-[8px] uppercase tracking-wide text-slate-500">
              <motion.span
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                className="h-1.5 w-1.5 rounded-full bg-emerald-400"
              />
              {label}
            </span>
          ))}
        </div>
      </div>

      <div className="flex">
        {/* File sidebar */}
        <div className="hidden w-32 shrink-0 border-r border-white/5 bg-black/30 p-3 sm:block">
          <div className="mb-2 flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-wide text-slate-500">
            <FolderOpen size={11} className="text-cyan-300" />
            nexocore/
          </div>
          <ul className="space-y-1.5 pl-1">
            {FILES.map((f) => {
              const Icon = f.icon
              return (
                <li
                  key={f.name}
                  className={`flex items-center gap-1.5 truncate text-[9px] ${
                    f.active ? 'text-slate-200' : 'text-slate-600'
                  }`}
                >
                  <Icon size={9} className="shrink-0" />
                  <span className="truncate">{f.name}</span>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Code / terminal body with line numbers */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.045, delayChildren: 0.3 } } }}
          className="flex-1 overflow-x-auto p-4 font-mono text-[10.5px] leading-relaxed sm:text-[11px]"
        >
          {LINES.map((line, i) => (
            <motion.div
              key={i}
              variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
              className="flex gap-3"
            >
              <span className="w-4 shrink-0 select-none text-right text-slate-700">{i + 1}</span>
              <p className="whitespace-nowrap">{line.code}</p>
            </motion.div>
          ))}
          <motion.span
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1, repeat: Infinity, repeatDelay: 0.2 }}
            className="ml-7 mt-1 inline-block h-3 w-1.5 bg-cyan-400/80"
          />
        </motion.div>
      </div>
    </motion.div>
  )
}
