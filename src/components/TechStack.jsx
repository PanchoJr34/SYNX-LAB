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
  { name: 'React', icon: Atom, color: 'text-sky-400', desc: 'Interfaces reactivas y componentes reutilizables.' },
  { name: 'Next.js', icon: Layers, color: 'text-slate-300', desc: 'Renderizado híbrido para apps web de alto rendimiento.' },
  { name: 'TypeScript', icon: FileCode2, color: 'text-blue-400', desc: 'Tipado estático para código mantenible a escala.' },
  { name: 'Node.js', icon: Hexagon, color: 'text-emerald-400', desc: 'Backend y APIs con un solo lenguaje end-to-end.' },
  { name: 'Python', icon: BrainCircuit, color: 'text-amber-400', desc: 'Automatización, scripts y procesamiento de datos.' },
  { name: 'Laravel', icon: Flame, color: 'text-red-400', desc: 'Backend PHP robusto para sistemas empresariales.' },
  { name: 'PostgreSQL', icon: Database, color: 'text-cyan-400', desc: 'Base de datos relacional para datos críticos.' },
  { name: 'MongoDB', icon: FileJson, color: 'text-emerald-300', desc: 'Base de datos documental para datos flexibles.' },
  { name: 'Firebase', icon: Cloud, color: 'text-amber-500', desc: 'Backend en tiempo real, auth y almacenamiento.' },
  { name: 'Google Cloud', icon: CloudCog, color: 'text-blue-400', desc: 'Infraestructura cloud escalable y funciones serverless.' },
  { name: 'Docker', icon: Box, color: 'text-blue-300', desc: 'Contenedores para despliegues consistentes.' },
  { name: 'Kubernetes', icon: Boxes, color: 'text-violet-400', desc: 'Orquestación de contenedores en producción.' },
  { name: 'SCADA', icon: Gauge, color: 'text-amber-300', desc: 'Monitoreo y control de sistemas industriales.' },
  { name: 'IoT', icon: Wifi, color: 'text-emerald-400', desc: 'Sensores y dispositivos conectados en planta.' },
  { name: 'Unity', icon: Gamepad2, color: 'text-slate-300', desc: 'Motor para experiencias 3D e interactivas.' },
  { name: 'Blender', icon: Shapes, color: 'text-orange-300', desc: 'Modelado 3D para visualización y simulación.' },
]

function TechBadge({ tech }) {
  const Icon = tech.icon
  return (
    <div className="group relative flex shrink-0 items-center gap-3 rounded-2xl border border-slate-200/60 bg-white/40 px-6 py-3 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/10 dark:border-slate-700/50 dark:bg-slate-800/40">
      <div className={`rounded-xl bg-white p-2 shadow-sm dark:bg-slate-800 ${tech.color} transition-transform duration-300 group-hover:scale-110`}>
        <Icon size={18} strokeWidth={2} />
      </div>
      <span className="font-display text-sm font-semibold tracking-wide text-slate-700 dark:text-slate-300">{tech.name}</span>

      <div className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 w-48 -translate-x-1/2 rounded-lg border border-slate-200 bg-white p-2.5 text-left text-xs leading-snug text-slate-600 opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 dark:border-white/10 dark:bg-slate-900 dark:text-slate-300">
        {tech.desc}
      </div>
    </div>
  )
}

export default function TechStack() {
  const items = [...TECHS, ...TECHS]

  return (
    <section className="relative overflow-hidden border-y border-slate-200/50 bg-slate-50/50 py-12 dark:border-slate-800/50 dark:bg-slate-900/50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,229,255,0.03)_0%,transparent_100%)]"></div>
      <div className="mask-fade relative z-10 mx-auto max-w-7xl px-4">
        <div className="animate-marquee flex w-max gap-6 hover:[animation-play-state:paused]">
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
