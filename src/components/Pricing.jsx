import { motion } from 'framer-motion'
import { Check, Search, Code2, LifeBuoy } from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'

const ICONS = [Search, Code2, LifeBuoy]

const COPY = {
  es: {
    heading: 'Modelos de Inversión',
    subheading:
      'El software a la medida no tiene un precio de catálogo — pero sí una forma clara de trabajar contigo.',
    mostPopular: 'Más Popular',
    cta: 'Solicitar Cotización',
    plans: [
      {
        code: 'TIER_01',
        name: 'Consultoría y Auditoría',
        tagline: 'Evaluación de infraestructura, UX y normativa',
        features: [
          'Diagnóstico técnico de sistemas actuales',
          'Auditoría de cumplimiento (NOM-059, ISO)',
          'Reporte de riesgos y hoja de ruta',
          'Sesión de resultados con el equipo',
        ],
        highlighted: false,
      },
      {
        code: 'TIER_02',
        name: 'Desarrollo Core',
        tagline: 'Proyectos a la medida, de cero a cien',
        features: [
          'ERPs, sistemas 3D y plataformas a la medida',
          'Arquitectura cloud sobre Firebase / GCP',
          'Equipo dedicado durante todo el proyecto',
          'Documentación técnica completa',
          'Entregas incrementales verificables',
        ],
        highlighted: true,
      },
      {
        code: 'TIER_03',
        name: 'Soporte y Mantenimiento',
        tagline: 'Pólizas de mantenimiento correctivo y evolutivo',
        features: [
          'Monitoreo de infraestructura',
          'Tiempo de respuesta acordado por contrato',
          'Actualizaciones y correcciones',
          'Canal directo de soporte',
        ],
        highlighted: false,
      },
    ],
  },
  en: {
    heading: 'Investment Models',
    subheading:
      "Custom software doesn't have a catalog price — but it does have a clear way of working with you.",
    mostPopular: 'Most Popular',
    cta: 'Request Quote',
    plans: [
      {
        code: 'TIER_01',
        name: 'Consulting & Audit',
        tagline: 'Evaluate infrastructure, UX and regulations',
        features: [
          'Technical diagnostic of current systems',
          'Compliance audit (NOM-059, ISO)',
          'Risk report and roadmap',
          'Results session with the team',
        ],
        highlighted: false,
      },
      {
        code: 'TIER_02',
        name: 'Core Development',
        tagline: 'Custom projects, from zero to a hundred',
        features: [
          'ERPs, 3D systems, and custom platforms',
          'Cloud architecture on Firebase / GCP',
          'Dedicated team for the full project',
          'Complete technical documentation',
          'Verifiable incremental delivery',
        ],
        highlighted: true,
      },
      {
        code: 'TIER_03',
        name: 'Support & Maintenance',
        tagline: 'Corrective and evolutive maintenance plans',
        features: [
          'Infrastructure monitoring',
          'Response time agreed by contract',
          'Updates and fixes',
          'Direct support channel',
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
    <section id="pricing" className="mx-auto max-w-6xl px-6 py-24">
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
          return (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border p-8 transition-colors duration-200 ${
                plan.highlighted
                  ? 'border-champagne/60 bg-surface shadow-[0_0_50px_-15px_rgba(124,58,237,0.3)] ring-1 ring-champagne/30'
                  : 'border hairline bg-surface hover:border-champagne/30'
              }`}
            >
              {plan.highlighted && (
                <>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 h-48 w-80 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.22)_0%,transparent_70%)]"
                  />
                  <div className="absolute top-0 left-0 right-0 flex justify-center">
                    <span className="rounded-b-lg bg-synx-champagne px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-obsidian shadow-sm">
                      {t.mostPopular}
                    </span>
                  </div>
                </>
              )}

              <div className={`relative flex items-center justify-between ${plan.highlighted ? 'mb-6 mt-6' : 'mb-6 mt-1'}`}>
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                    plan.highlighted
                      ? 'border-champagne/40 bg-synx-purple/15 text-champagne'
                      : 'border hairline bg-surface-2 text-silver-muted'
                  }`}
                >
                  <Icon size={20} strokeWidth={2} />
                </div>
                <span className="font-mono text-[10px] tracking-widest text-silver-muted">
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
                      className={`mt-0.5 shrink-0 ${
                        plan.highlighted ? 'text-champagne' : 'text-synx-glow'
                      }`}
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`relative mt-10 inline-flex items-center justify-center rounded-full px-6 py-4 text-sm font-semibold transition-all duration-300 active:scale-[0.96] ${
                  plan.highlighted
                    ? 'bg-synx-champagne text-obsidian shadow-md shadow-champagne/10 hover:brightness-105'
                    : 'glass border hairline text-silver hover:border-champagne/40 hover:text-champagne'
                }`}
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
