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
    <div className="flex shrink-0 items-center gap-2.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.04]">
      <Icon size={16} strokeWidth={1.75} className={tech.color} />
      <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{tech.name}</span>
    </div>
  )
}

export default function TechStack() {
  const items = [...TECHS, ...TECHS]

  return (
    <section className="border-y border-slate-100 bg-slate-50 py-8 dark:border-white/5 dark:bg-white/[0.015]">
      <div className="mask-fade relative overflow-hidden">
        <div className="animate-marquee flex w-max gap-4">
          {items.map((tech, i) => (
            <TechBadge key={`${tech.name}-${i}`} tech={tech} />
          ))}
        </div>
      </div>

      <style>{`
        .mask-fade {
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
      `}</style>
    </section>
  )
}
