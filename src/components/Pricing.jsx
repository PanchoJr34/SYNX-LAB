import { motion } from 'framer-motion'
import { Check, Search, Code2, LifeBuoy } from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'
import ShaderCard from './reactbits/ShaderCard'
import StarBorder from './reactbits/StarBorder'

const ICONS = [Search, Code2, LifeBuoy]

const COPY = {
  es: {
    heading: 'Modelos de trabajo e inversión',
    subheading:
      'El software a la medida no tiene un precio de catálogo, pero sí opciones claras de contratación según la etapa de tu negocio.',
    mostPopular: 'Más solicitado',
    cta: 'Cotizar proyecto',
    plans: [
      {
        code: '01',
        name: 'Diagnóstico y auditoría',
        tagline: 'Evaluamos tu infraestructura técnica, procesos y requerimientos normativos.',
        features: [
          'Diagnóstico técnico de tus sistemas actuales',
          'Revisión de requerimientos normativos (NOM-059, ISO)',
          'Reporte de riesgos con prioridades claras',
          'Reunión técnica para explicar los hallazgos',
        ],
        highlighted: false,
      },
      {
        code: '02',
        name: 'Desarrollo a la medida',
        tagline: 'Construcción completa de plataformas, sistemas internos o aplicaciones.',
        features: [
          'Sistemas ERP, CRM o plataformas industriales',
          'Bases de datos en la nube y tableros operativos',
          'Atención directa con el ingeniero a cargo',
          'Entregas funcionales cada semana',
          'Manuales y código fuente al terminar',
        ],
        highlighted: true,
      },
      {
        code: '03',
        name: 'Soporte y continuidad',
        tagline: 'Póliza mensual de mantenimiento correctivo y mejoras continuas.',
        features: [
          'Monitoreo preventivo de servidores y bases de datos',
          'Tiempo de respuesta acordado por escrito',
          'Corrección de incidencias y ajustes de funciones',
          'Canal de comunicación directo por WhatsApp o llamada',
        ],
        highlighted: false,
      },
    ],
  },
  en: {
    heading: 'Investment and work models',
    subheading:
      'Custom software does not have a flat catalog price, but we offer clear engagement models suited to your project stage.',
    mostPopular: 'Most requested',
    cta: 'Request a quote',
    plans: [
      {
        code: '01',
        name: 'Audit and technical discovery',
        tagline: 'We inspect your existing tools, workflows, and compliance needs.',
        features: [
          'Technical audit of your current software',
          'Compliance check for standards like NOM-059 or ISO',
          'Risk report with ordered priorities',
          'Findings review meeting with your team',
        ],
        highlighted: false,
      },
      {
        code: '02',
        name: 'Full custom development',
        tagline: 'Tailored construction of internal platforms, plant systems, or mobile apps.',
        features: [
          'Custom ERP, CRM, or industrial plant systems',
          'Cloud database setup and operational dashboards',
          'Direct contact with the lead engineer',
          'Weekly testable milestones',
          'Full handover documentation and source code',
        ],
        highlighted: true,
      },
      {
        code: '03',
        name: 'Support and maintenance',
        tagline: 'Monthly retainer for bug fixes, performance monitoring, and updates.',
        features: [
          'Preventive monitoring for databases and servers',
          'Guaranteed response times backed by agreement',
          'Bug fixes and incremental feature updates',
          'Direct contact line via WhatsApp or phone',
        ],
        highlighted: false,
      },
    ],
  },
}

export default function Pricing() {
  const { language } = useAppSettings()
  const t = COPY[language]

  return (
    <section id="pricing" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className="mx-auto mb-16 max-w-2xl text-center"
      >
        <h2 className="font-display text-3xl font-bold tracking-tight text-silver sm:text-4xl">
          {t.heading}
        </h2>
        <p className="mt-4 text-silver-muted">{t.subheading}</p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start">
        {t.plans.map((plan, i) => {
          const Icon = ICONS[i]

          if (plan.highlighted) {
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="h-full"
              >
                <ShaderCard
                  width="100%"
                  height="100%"
                  borderRadius="1rem"
                  color="#8b5cf6"
                  highlightColor="#e6d5b8"
                  backgroundColor="#0f0d1c"
                  speed={0.4}
                  scale={3.6}
                  intensity={1.2}
                  bloom={0.8}
                  fade={0.52}
                  className="border-champagne/60 shadow-[0_0_50px_-15px_rgba(124,58,237,0.35)] ring-1 ring-champagne/30 bg-[#0f0d1c]"
                >
                  <div className="absolute top-0 left-0 right-0 flex justify-center -mt-6">
                    <span className="rounded-b-lg bg-synx-champagne px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-obsidian shadow-sm">
                      {t.mostPopular}
                    </span>
                  </div>

                  <div className="relative flex items-center justify-between mb-6 mt-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-champagne/40 bg-synx-purple/20 text-champagne">
                      <Icon size={20} strokeWidth={2} />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
                      {plan.code}
                    </span>
                  </div>

                  <h3 className="relative font-display text-xl font-bold tracking-tight text-white">{plan.name}</h3>
                  <p className="relative mt-2 text-sm text-silver-muted">{plan.tagline}</p>

                  <ul className="relative mt-8 flex-1 space-y-4">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm text-silver">
                        <Check
                          size={16}
                          className="mt-0.5 shrink-0 text-champagne"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <StarBorder
                    as="a"
                    href="#contact"
                    color="#ffffff"
                    trailColor="#d8b4fe"
                    duration={3}
                    radius={9999}
                    glow={0.8}
                    clickPulse
                    backgroundColor="#e6d5b8"
                    textColor="#07060e"
                    className="relative mt-10 w-full inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-bold tracking-tight shadow-lg shadow-champagne/20 hover:scale-[1.02] active:scale-[0.98] transition-transform cursor-pointer"
                  >
                    {t.cta}
                  </StarBorder>
                </ShaderCard>
              </motion.div>
            )
          }

          return (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border hairline bg-surface hover:border-champagne/30 p-8 transition-colors duration-200"
            >
              <div className="relative flex items-center justify-between mb-6 mt-1">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border hairline bg-surface-2 text-silver-muted">
                  <Icon size={20} strokeWidth={2} />
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
                  {plan.code}
                </span>
              </div>

              <h3 className="relative font-display text-xl font-bold tracking-tight text-silver">{plan.name}</h3>
              <p className="relative mt-2 text-sm text-silver-muted">{plan.tagline}</p>

              <ul className="relative mt-8 flex-1 space-y-4">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-silver-muted">
                    <Check
                      size={16}
                      className="mt-0.5 shrink-0 text-synx-glow"
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="relative mt-10 inline-flex items-center justify-center rounded-full px-6 py-4 text-sm font-semibold transition-all duration-300 active:scale-[0.96] glass border hairline text-silver hover:border-champagne/40 hover:text-champagne"
              >
                {t.cta}
              </a>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
