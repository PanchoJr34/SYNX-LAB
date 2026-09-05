import {
  Atom,
  Layers,
  FileCode2,
  Hexagon,
  BrainCircuit,
  Flame,
  Database,
  FileJson,
  Cloud,
  CloudCog,
  Box,
  Boxes,
  Gauge,
  Wifi,
  Gamepad2,
  Shapes,
} from 'lucide-react'

const TECHS = [
  { name: 'React', icon: Atom, color: 'text-sky-400' },
  { name: 'Next.js', icon: Layers, color: 'text-slate-300' },
  { name: 'TypeScript', icon: FileCode2, color: 'text-blue-400' },
  { name: 'Node.js', icon: Hexagon, color: 'text-emerald-400' },
  { name: 'Python', icon: BrainCircuit, color: 'text-amber-400' },
  { name: 'Laravel', icon: Flame, color: 'text-red-400' },
  { name: 'PostgreSQL', icon: Database, color: 'text-cyan-400' },
  { name: 'MongoDB', icon: FileJson, color: 'text-emerald-300' },
  { name: 'AWS', icon: Cloud, color: 'text-orange-400' },
  { name: 'GCP', icon: CloudCog, color: 'text-blue-400' },
  { name: 'Docker', icon: Box, color: 'text-blue-300' },
  { name: 'Kubernetes', icon: Boxes, color: 'text-violet-400' },
  { name: 'SCADA', icon: Gauge, color: 'text-amber-300' },
  { name: 'IoT', icon: Wifi, color: 'text-emerald-400' },
  { name: 'Unity', icon: Gamepad2, color: 'text-slate-300' },
  { name: 'Blender', icon: Shapes, color: 'text-orange-300' },
]

function TechBadge({ tech }) {
  const Icon = tech.icon
  return (
    <div className="group flex shrink-0 items-center gap-3 rounded-2xl border border-slate-200/60 bg-white/40 px-6 py-3 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/10 dark:border-slate-700/50 dark:bg-slate-800/40">
      <div className={`rounded-xl bg-white p-2 shadow-sm dark:bg-slate-800 ${tech.color} transition-transform duration-300 group-hover:scale-110`}>
        <Icon size={18} strokeWidth={2} />
      </div>
      <span className="font-display text-sm font-semibold tracking-wide text-slate-700 dark:text-slate-300">{tech.name}</span>
    </div>
  )
}

export default function TechStack() {
  const items = [...TECHS, ...TECHS]

  return (
    <section className="relative overflow-hidden border-y border-slate-200/50 bg-slate-50/50 py-12 dark:border-slate-800/50 dark:bg-slate-900/50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,229,255,0.03)_0%,transparent_100%)]"></div>
      <div className="mask-fade relative z-10 mx-auto max-w-7xl px-4">
        <div className="animate-marquee flex w-max gap-6">
          {items.map((tech, i) => (
            <TechBadge key={`${tech.name}-${i}`} tech={tech} />
          ))}
        </div>
      </div>

      <style>{`
        .mask-fade {
          -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
          mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
        }
      `}</style>
    </section>
  )
}
