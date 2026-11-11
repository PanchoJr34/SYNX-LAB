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
import VelocityMarquee from '../reactbits/VelocityMarquee'
import SpotlightCard from '../reactbits/SpotlightCard'
import TrueFocus from '../reactbits/TrueFocus'
import WhenVisible from '../reactbits/WhenVisible'

const MARQUEE_ROW_1 = [
  { title: 'Node.js', slug: 'nodedotjs' },
  { title: 'Python', slug: 'python' },
  { title: 'AWS', slug: 'aws' },
  { title: 'Rust', slug: 'rust' },
  { title: 'Tauri', slug: 'tauri' },
  { title: 'Microsoft Azure', slug: 'azure' },
  { title: 'Electron', slug: 'electron' },
  { title: 'Tailwind CSS', slug: 'tailwindcss' },
  { title: 'Vite', slug: 'vite' },
  { title: 'React', slug: 'react' },
  { title: 'TypeScript', slug: 'typescript' },
]

const MARQUEE_ROW_2 = [
  { title: 'Power BI', slug: 'powerbi' },
  { title: 'MySQL', slug: 'mysql' },
  { title: 'SQLite', slug: 'sqlite' },
  { title: 'Android', slug: 'android' },
  { title: 'Google Cloud (GCP)', slug: 'googlecloud' },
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
      'Herramientas probadas, nubes empresariales y estándares de calidad con los que construimos y auditamos sistemas en producción.',
    focusWords: 'Construimos Desplegamos Auditamos',
    marqueeAria: 'Tecnologías principales',
    cards: [
      {
        title: 'Cloud, Datos y Analítica',
        icon: BrainCircuit,
        items: [
          { name: 'AWS (Amazon Web Services)', slug: 'aws', use: 'Cómputo y almacenamiento seguro' },
          { name: 'Microsoft Azure', slug: 'azure', use: 'Servicios de identidad y cloud' },
          { name: 'Google Cloud (GCP)', slug: 'googlecloud', use: 'Cloud Run, APIs y BigQuery' },
          { name: 'Firebase', slug: 'firebase', use: 'Firestore en tiempo real y Auth' },
          { name: 'Power BI', slug: 'powerbi', use: 'Tableros analíticos de planta y negocio' },
          { name: 'Docker y Git', slug: 'docker', use: 'Contenedores y despliegues CI/CD' },
        ],
      },
      {
        title: 'Backend y Runtimes de Alto Rendimiento',
        icon: Server,
        items: [
          { name: 'Python', slug: 'python', use: 'Automatización y flujos de datos' },
          { name: 'Node.js', slug: 'nodedotjs', use: 'Microservicios y agentes autónomos' },
          { name: 'Laravel · PHP', slug: 'laravel', use: 'Paneles de gestión y APIs REST' },
          { name: 'Tauri · Rust', slug: 'tauri', use: 'Apps de escritorio ultraligeras' },
          { name: 'Electron', slug: 'electron', use: 'Sistemas de planta para Windows' },
          { name: 'MySQL · SQLite', slug: 'mysql', use: 'Bases de datos y modo sin conexión' },
        ],
      },
      {
        title: 'Frontend, Móvil e IA Aplicada',
        icon: LayoutTemplate,
        items: [
          { name: 'React', slug: 'react', use: 'Paneles operativos y dashboards' },
          { name: 'TypeScript', slug: 'typescript', use: 'Código tipado y mantenible' },
          { name: 'Tailwind CSS', slug: 'tailwindcss', use: 'Sistemas de diseño ágiles' },
          { name: 'Android · Kotlin', slug: 'android', use: 'Apps móviles y Bluetooth' },
          { name: 'Modelos de IA', slug: 'googlegemini', use: 'Automatización y clasificación' },
          { name: 'Cloudflare', slug: 'cloudflare', use: 'Workers, seguridad y CDN' },
        ],
      },
      {
        title: 'Trazabilidad, Normativas y Calidad',
        icon: ShieldCheck,
        items: [
          { name: 'NOM-059-SSA1', icon: ShieldCheck, use: 'Trazabilidad y bitácoras auditables' },
          { name: 'ISO 9001:2015', icon: BadgeCheck, use: 'Control de procesos y formatos' },
          { name: 'Scrum y Agile', icon: Workflow, use: 'Sprints y entregas continuas' },
          { name: 'Licitaciones de TI', icon: FileText, use: 'Carpetas técnicas para empresas y gobierno' },
          { name: 'Cumplimiento LFPDPPP', icon: Lock, use: 'Protección estricta de datos personales' },
          { name: 'Auditoría de código', icon: SearchCheck, use: 'Detección de vulnerabilidades y refactor' },
        ],
      },
    ],
  },
  en: {
    eyebrow: 'Stack & compliance',
    title: 'Technology stack, cloud infrastructure & compliance',
    description:
      'Proven tools, enterprise clouds, and quality standards we use to build and audit production software.',
    focusWords: 'Build Deploy Audit',
    marqueeAria: 'Core technologies',
    cards: [
      {
        title: 'Cloud, Data & Business Intelligence',
        icon: BrainCircuit,
        items: [
          { name: 'AWS (Amazon Web Services)', slug: 'aws', use: 'Secure cloud compute and storage' },
          { name: 'Microsoft Azure', slug: 'azure', use: 'Enterprise identity & cloud hosting' },
          { name: 'Google Cloud (GCP)', slug: 'googlecloud', use: 'Cloud Run, APIs & BigQuery' },
          { name: 'Firebase', slug: 'firebase', use: 'Real-time Firestore & Auth' },
          { name: 'Power BI', slug: 'powerbi', use: 'Plant operations & business analytics' },
          { name: 'Docker & Git', slug: 'docker', use: 'Containers & CI/CD deployment' },
        ],
      },
      {
        title: 'Backend & High-Performance Runtimes',
        icon: Server,
        items: [
          { name: 'Python', slug: 'python', use: 'Automation & data processing pipelines' },
          { name: 'Node.js', slug: 'nodedotjs', use: 'Microservices & autonomous agents' },
          { name: 'Laravel · PHP', slug: 'laravel', use: 'Enterprise panels & REST APIs' },
          { name: 'Tauri · Rust', slug: 'tauri', use: 'Ultra-lightweight desktop apps' },
          { name: 'Electron', slug: 'electron', use: 'Industrial Windows shop-floor apps' },
          { name: 'MySQL · SQLite', slug: 'mysql', use: 'Relational data & offline resilience' },
        ],
      },
      {
        title: 'Frontend, Mobile & Applied AI',
        icon: LayoutTemplate,
        items: [
          { name: 'React', slug: 'react', use: 'Operational SPAs & responsive dashboards' },
          { name: 'TypeScript', slug: 'typescript', use: 'Strict typing & reliable architecture' },
          { name: 'Tailwind CSS', slug: 'tailwindcss', use: 'Clean, accessible design systems' },
          { name: 'Android · Kotlin', slug: 'android', use: 'Native mobile & Bluetooth scanning' },
          { name: 'Applied AI Models', slug: 'googlegemini', use: 'Intelligent automation & parsing' },
          { name: 'Cloudflare', slug: 'cloudflare', use: 'Edge Workers, security & global CDN' },
        ],
      },
      {
        title: 'Traceability, Compliance & Quality',
        icon: ShieldCheck,
        items: [
          { name: 'NOM-059-SSA1', icon: ShieldCheck, use: 'Pharma & plant traceability rules' },
          { name: 'ISO 9001:2015', icon: BadgeCheck, use: 'Quality control procedures & records' },
          { name: 'Scrum & Agile', icon: Workflow, use: 'Clear sprints & predictable delivery' },
          { name: 'IT Tenders', icon: FileText, use: 'Government & enterprise proposals' },
          { name: 'LFPDPPP Compliance', icon: Lock, use: 'Strict personal data protection' },
          { name: 'Code Auditing', icon: SearchCheck, use: 'Vulnerability scans & refactoring' },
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
            className="h-[18px] w-[18px] object-contain"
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

        {/* Marquesinas fluidas con velocidad reactiva al scroll */}
        <div
          className="-mx-6 mb-14 space-y-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
          role="region"
          aria-label={t.marqueeAria}
        >
          <VelocityMarquee baseVelocity={1.8} copies={4}>
            {MARQUEE_ROW_1.map((item, idx) => (
              <span
                key={`${item.slug}-r1-${idx}`}
                className="mr-14 inline-flex items-center gap-3 whitespace-nowrap text-sm font-medium text-silver-muted transition-transform duration-300 hover:scale-110 hover:text-silver"
              >
                <img
                  src={`/icons/tech/${item.slug}.svg`}
                  alt=""
                  className="h-[28px] w-[28px] object-contain"
                  loading="lazy"
                  decoding="async"
                />
                {item.title}
              </span>
            ))}
          </VelocityMarquee>

          <VelocityMarquee baseVelocity={-1.8} copies={4}>
            {MARQUEE_ROW_2.map((item, idx) => (
              <span
                key={`${item.slug}-r2-${idx}`}
                className="mr-14 inline-flex items-center gap-3 whitespace-nowrap text-sm font-medium text-silver-muted transition-transform duration-300 hover:scale-110 hover:text-silver"
              >
                <img
                  src={`/icons/tech/${item.slug}.svg`}
                  alt=""
                  className="h-[28px] w-[28px] object-contain"
                  loading="lazy"
                  decoding="async"
                />
                {item.title}
              </span>
            ))}
          </VelocityMarquee>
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
