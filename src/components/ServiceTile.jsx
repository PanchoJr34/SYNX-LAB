import { motion } from 'framer-motion'
import { CheckCircle2, ShieldCheck } from 'lucide-react'

function BarsVisual() {
  const bars = [40, 65, 50, 80, 60]
  return (
    <div className="mt-4 flex h-8 items-end gap-1 opacity-70">
      {bars.map((h, i) => (
        <span
          key={i}
          style={{ height: `${h}%` }}
          className="w-full rounded-sm bg-gradient-to-t from-cyan-400/60 to-emerald-400/60"
        />
      ))}
    </div>
  )
}

function ChecklistVisual({ items }) {
  return (
    <ul className="mt-4 space-y-1.5">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-1.5 text-[10px] text-slate-400">
          <CheckCircle2 size={11} className="shrink-0 text-emerald-400" />
          {item}
        </li>
      ))}
    </ul>
  )
}

function NodesVisual() {
  const nodes = [
    [10, 20], [10, 50], [50, 35], [90, 15], [90, 55],
  ]
  const edges = [[0, 2], [1, 2], [2, 3], [2, 4]]
  return (
    <svg viewBox="0 0 100 60" className="mt-4 h-10 w-full opacity-70">
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke="rgba(34,211,238,0.4)"
          strokeWidth="1"
        />
      ))}
      {nodes.map((n, i) => (
        <circle key={i} cx={n[0]} cy={n[1]} r="3" fill="#34d399" />
      ))}
    </svg>
  )
}

function LinesVisual() {
  return (
    <div className="mt-4 space-y-1.5">
      {[100, 80, 60].map((w, i) => (
        <div key={i} className="h-1.5 rounded-full bg-slate-200 dark:bg-white/10" style={{ width: `${w}%` }} />
      ))}
    </div>
  )
}

function MetricsVisual({ items }) {
  return (
    <div className="mt-4 grid grid-cols-2 gap-1.5 font-mono text-[9px]">
      {items.map(([label, value]) => (
        <div
          key={label}
          className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 dark:border-white/5 dark:bg-black/20"
        >
          <p className="text-slate-500">{label}</p>
          <p className="mt-0.5 text-emerald-600 dark:text-emerald-400">{value}</p>
        </div>
      ))}
    </div>
  )
}

function LayersVisual({ items }) {
  return (
    <div className="mt-4 flex flex-col items-center gap-0">
      {items.map((label, i) => (
        <div key={label} className="flex w-full flex-col items-center">
          <div className="w-full rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-center text-[9px] font-medium text-slate-600 dark:border-white/5 dark:bg-black/20 dark:text-slate-400">
            {label}
          </div>
          {i < items.length - 1 && <div className="h-2 w-px bg-cyan-400/40" />}
        </div>
      ))}
    </div>
  )
}

function CompliancePanel({ title, items }) {
  return (
    <div className="mt-3 rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-3">
      <div className="mb-2 flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
        <ShieldCheck size={11} />
        {title}
      </div>
      <ul className="space-y-1">
        {items.map(([label, status]) => (
          <li key={label} className="flex items-center justify-between font-mono text-[9px]">
            <span className="flex items-center gap-1 text-slate-500">
              <CheckCircle2 size={10} className="shrink-0 text-emerald-500 dark:text-emerald-400" />
              {label}
            </span>
            <span className="text-emerald-600 dark:text-emerald-400">{status}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

const VISUALS = {
  bars: BarsVisual,
  nodes: NodesVisual,
  lines: LinesVisual,
}

export default function ServiceTile({
  title,
  description,
  icon: Icon,
  visual,
  checklist,
  metrics,
  layers,
  compliance,
  className = '',
  delay = 0,
}) {
  const Visual = visual ? VISUALS[visual] : null

  return (
    <motion.article
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        type: 'spring',
        stiffness: 100,
        damping: 20,
        delay,
      }}
      className={`group relative flex flex-col overflow-hidden rounded-[2rem] border border-slate-200/60 bg-white/50 p-7 shadow-sm backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-500/10 dark:border-slate-700/50 dark:bg-slate-800/50 dark:hover:border-cyan-400/30 ${className}`}
    >
      <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-cyan-400/10 blur-2xl transition-all duration-500 group-hover:bg-cyan-400/20"></div>
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/15 to-emerald-500/15 text-cyan-600 ring-1 ring-inset ring-cyan-400/20 transition-transform duration-300 group-hover:scale-110 dark:text-cyan-300">
        <Icon size={20} strokeWidth={2} />
      </div>
      <h3 className="text-base font-bold tracking-tight text-slate-900 dark:text-white">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{description}</p>
      {checklist ? (
        <ChecklistVisual items={checklist} />
      ) : metrics ? (
        <MetricsVisual items={metrics} />
      ) : layers ? (
        <LayersVisual items={layers} />
      ) : Visual ? (
        <Visual />
      ) : null}
      {compliance ? <CompliancePanel title={compliance.title} items={compliance.items} /> : null}
    </motion.article>
  )
}
