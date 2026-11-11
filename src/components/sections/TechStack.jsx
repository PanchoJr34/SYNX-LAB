import { motion, useReducedMotion } from 'framer-motion'
import {
  BadgeCheck,
  BrainCircuit,
  FileText,
  LayoutTemplate,
  Lock,
  SearchCheck,
  Server,
  ShieldCheck,
  Workflow,
} from 'lucide-react'
import { useAppSettings } from '../../context/AppSettings'
import Marquee from '../reactbits/Marquee'
import SpotlightCard from '../reactbits/SpotlightCard'
import TrueFocus from '../reactbits/TrueFocus'
import WhenVisible from '../reactbits/WhenVisible'

const MARQUEE_ROW_1 = [
  { title: 'Node.js', slug: 'nodedotjs' },
  { title: 'Python', slug: 'python' },
  { title: 'Rust', slug: 'rust' },
  { title: 'Tauri', slug: 'tauri' },
  { title: 'Electron', slug: 'electron' },
  { title: 'Tailwind CSS', slug: 'tailwindcss' },
  { title: 'Vite', slug: 'vite' },
  { title: 'React', slug: 'react' },
  { title: 'TypeScript', slug: 'typescript' },
]

const MARQUEE_ROW_2 = [
  { title: 'MySQL', slug: 'mysql' },
  { title: 'SQLite', slug: 'sqlite' },
  { title: 'Android', slug: 'android' },
  { title: 'Google Cloud', slug: 'googlecloud' },
  { title: 'Firebase', slug: 'firebase' },
  { title: 'Docker', slug: 'docker' },
  { title: 'Cloudflare', slug: 'cloudflare' },
  { title: 'Git', slug: 'git' },
  { title: 'Laravel', slug: 'laravel' },
]

const COPY = {
  es: {
    eyebrow: 'Stack y normativas',
    title: 'Stack tecnológico, infraestructura y normativas',
    description:
      'Las herramientas, lenguajes y normativas con las que construimos, desplegamos y auditamos sistemas en producción.',
    focusWords: 'Construimos Desplegamos Auditamos',
    marqueeAria: 'Tecnologías principales',
    cards: [
      {
        title: 'Backend, Runtimes y Redes',
        icon: Server,
        items: [
          { name: 'Python', slug: 'python', use: 'Automatización y pipelines' },
          { name: 'Node.js', slug: 'nodedotjs', use: 'Servicios y agentes' },
          { name: 'Laravel · PHP', slug: 'laravel', use: 'APIs REST y paneles' },
          { name: 'Tauri · Rust', slug: 'tauri', use: 'Escritorio <15 MB RAM' },
          { name: 'Electron', slug: 'electron', use: 'Apps de planta en Windows' },
          { name: 'MySQL · SQLite', slug: 'mysql', use: 'Datos y offline-first' },
        ],
      },
      {
        title: 'Frontend y Multiplataforma',
        icon: LayoutTemplate,
        items: [
          { name: 'React', slug: 'react', use: 'SPAs y dashboards' },
          { name: 'TypeScript', slug: 'typescript', use: 'Código tipado' },
          { name: 'Tailwind CSS', slug: 'tailwindcss', use: 'Sistemas de diseño' },
          { name: 'Vue.js', slug: 'vuedotjs', use: 'Interfaces web' },
          { name: 'Android · Kotlin', slug: 'android', use: 'Apps y Bluetooth' },
          { name: 'WordPress', slug: 'wordpress', use: 'Sitios corporativos' },
        ],
      },
      {
        title: 'Cloud, Seguridad e IA',
        icon: BrainCircuit,
        items: [
          { name: 'Google Cloud & Firebase', slug: 'googlecloud', use: 'Firestore, Auth, Storage' },
          { name: 'Cloudflare', slug: 'cloudflare', use: 'Pages, Workers, CDN' },
          { name: 'Docker', slug: 'docker', use: 'Contenedores y despliegues' },
          { name: 'Gemini · Claude', slug: 'googlegemini', use: 'Agentes y automatización' },
          { name: 'CSP · HSTS', icon: ShieldCheck, use: 'Cabeceras de seguridad' },
          { name: 'Git & GitHub', slug: 'git', use: 'Control de versiones y CI' },
        ],
      },
      {
        title: 'Trazabilidad, Normativas y Calidad',
        icon: ShieldCheck,
        items: [
          { name: 'NOM-059-SSA1', icon: ShieldCheck, use: 'Requisitos de trazabilidad' },
          { name: 'ISO 9001:2015', icon: BadgeCheck, use: 'Formatos y control de calidad' },
          { name: 'Scrum & Agile', icon: Workflow, use: 'Sprints y roadmaps' },
          { name: 'Licitaciones TI', icon: FileText, use: 'Gobierno y empresas' },
          { name: 'Cumplimiento LFPDPPP', icon: Lock, use: 'Datos personales' },
          { name: 'Auditoría de código', icon: SearchCheck, use: 'Revisión y refactorización' },
        ],
      },
    ],
  },
  en: {
    eyebrow: 'Stack & compliance',
    title: 'Technology stack, infrastructure & compliance',
    description:
      'The tools, languages and standards we use to build, deploy and audit production systems.',
    focusWords: 'Build Deploy Audit',
    marqueeAria: 'Core technologies',
    cards: [
      {
        title: 'Backend, Runtimes & Networking',
        icon: Server,
        items: [
          { name: 'Python', slug: 'python', use: 'Automation & pipelines' },
          { name: 'Node.js', slug: 'nodedotjs', use: 'Services & agents' },
          { name: 'Laravel · PHP', slug: 'laravel', use: 'REST APIs & admin panels' },
          { name: 'Tauri · Rust', slug: 'tauri', use: 'Desktop <15 MB RAM' },
          { name: 'Electron', slug: 'electron', use: 'Shop-floor Windows apps' },
          { name: 'MySQL · SQLite', slug: 'mysql', use: 'Data & offline-first' },
        ],
      },
      {
        title: 'Frontend & Cross-platform',
        icon: LayoutTemplate,
        items: [
          { name: 'React', slug: 'react', use: 'SPAs & dashboards' },
          { name: 'TypeScript', slug: 'typescript', use: 'Typed codebase' },
          { name: 'Tailwind CSS', slug: 'tailwindcss', use: 'Design systems' },
          { name: 'Vue.js', slug: 'vuedotjs', use: 'Web interfaces' },
          { name: 'Android · Kotlin', slug: 'android', use: 'Mobile apps & Bluetooth' },
          { name: 'WordPress', slug: 'wordpress', use: 'Corporate websites' },
        ],
      },
      {
        title: 'Cloud, Security & AI',
        icon: BrainCircuit,
        items: [
          { name: 'Google Cloud & Firebase', slug: 'googlecloud', use: 'Firestore, Auth, Storage' },
          { name: 'Cloudflare', slug: 'cloudflare', use: 'Pages, Workers, CDN' },
          { name: 'Docker', slug: 'docker', use: 'Containers & deployments' },
          { name: 'Gemini · Claude', slug: 'googlegemini', use: 'Agents & automation' },
          { name: 'CSP · HSTS', icon: ShieldCheck, use: 'Security headers' },
          { name: 'Git & GitHub', slug: 'git', use: 'Version control & CI' },
        ],
      },
      {
        title: 'Traceability, Compliance & Quality',
        icon: ShieldCheck,
        items: [
          { name: 'NOM-059-SSA1', icon: ShieldCheck, use: 'Traceability requirements' },
          { name: 'ISO 9001:2015', icon: BadgeCheck, use: 'Quality control & templates' },
          { name: 'Scrum & Agile', icon: Workflow, use: 'Sprints & roadmaps' },
          { name: 'IT Tenders', icon: FileText, use: 'Government & enterprise' },
          { name: 'LFPDPPP Compliance', icon: Lock, use: 'Personal data protection' },
          { name: 'Code Auditing', icon: SearchCheck, use: 'Review & refactoring' },
        ],
      },
    ],
  },
}

function TechPill({ item }) {
  const Icon = item.icon

  return (
    <li className="group flex items-center gap-3 rounded-xl border hairline bg-white/[0.02] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-synx-glow/40 hover:bg-synx-glow/5 hover:shadow-[0_8px_24px_-12px_rgba(168,85,247,0.5)]">
      <span
        aria-hidden="true"
        className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border hairline bg-obsidian transition-transform duration-300 group-hover:scale-110"
      >
        {item.slug ? (
          <img
            src={`/icons/tech/${item.slug}.svg`}
            alt=""
            className="h-[18px] w-[18px]"
            loading="lazy"
            decoding="async"
          />
        ) : Icon ? (
          <Icon size={17} className="text-synx-glow" />
        ) : null}
      </span>
      <div className="min-w-0">
        <div className="text-sm font-medium text-silver">{item.name}</div>
        <div className="truncate text-[11px] text-silver-muted">{item.use}</div>
      </div>
    </li>
  )
}

export function TechStack() {
  const { language } = useAppSettings()
  const t = COPY[language] || COPY.es
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="relative scroll-mt-28 overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-champagne">
            {t.eyebrow}
          </p>
          <h2
            id="stack-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-silver sm:text-5xl [text-wrap:balance]"
          >
            {t.title}
          </h2>
          <div aria-hidden="true" className="mt-4 h-px w-16 bg-synx-ribbon" />
          <p className="mt-4 max-w-2xl text-silver-muted [text-wrap:pretty]">
            {t.description}
          </p>
        </div>

        <WhenVisible
          className="mb-12 min-h-[3rem] font-display text-2xl font-semibold text-silver sm:text-3xl"
          fallback={<span className="opacity-40">{t.focusWords}</span>}
        >
          <TrueFocus
            sentence={t.focusWords}
            borderColor="#E6D5B8"
            glowColor="rgba(168,85,247,0.6)"
            blurAmount={2}
            animationDuration={0.6}
            pauseBetweenAnimations={1.2}
            cornerSize={10}
            borderWidth={2}
          />
        </WhenVisible>

        <div
          className="-mx-6 mb-14 space-y-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
          role="list"
          aria-label={t.marqueeAria}
        >
          <Marquee direction="left" duration={38} pauseOnHover>
            {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, idx) => (
              <span
                key={`${item.slug}-r1-${idx}`}
                role="listitem"
                className="mr-14 inline-flex items-center gap-3 whitespace-nowrap text-sm font-medium text-silver-muted transition-transform duration-300 hover:scale-110 hover:text-silver"
              >
                <img
                  src={`/icons/tech/${item.slug}.svg`}
                  alt=""
                  className="h-[30px] w-[30px]"
                  loading="lazy"
                  decoding="async"
                />
                {item.title}
              </span>
            ))}
          </Marquee>

          <Marquee direction="right" duration={34} pauseOnHover>
            {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, idx) => (
              <span
                key={`${item.slug}-r2-${idx}`}
                role="listitem"
                className="mr-14 inline-flex items-center gap-3 whitespace-nowrap text-sm font-medium text-silver-muted transition-transform duration-300 hover:scale-110 hover:text-silver"
              >
                <img
                  src={`/icons/tech/${item.slug}.svg`}
                  alt=""
                  className="h-[30px] w-[30px]"
                  loading="lazy"
                  decoding="async"
                />
                {item.title}
              </span>
            ))}
          </Marquee>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {t.cards.map((card, index) => {
            const CardIcon = card.icon
            return (
              <motion.div
                key={card.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.45,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                  ease: [0.23, 1, 0.32, 1],
                }}
              >
                <SpotlightCard
                  as="article"
                  className="h-full rounded-2xl bg-gradient-to-b from-white/[0.04] to-transparent p-6 sm:p-7"
                >
                  <div className="mb-5 flex items-center gap-3.5">
                    <span
                      aria-hidden="true"
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-synx-glow/20 bg-gradient-to-b from-synx-glow/15 to-synx-glow/5 text-synx-glow shadow-[0_0_20px_-6px_rgba(168,85,247,0.6)]"
                    >
                      <CardIcon size={20} />
                    </span>
                    <h3 className="text-base font-semibold text-silver">
                      {card.title}
                    </h3>
                  </div>

                  <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {card.items.map((item) => (
                      <TechPill key={item.name} item={item} />
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default TechStack
