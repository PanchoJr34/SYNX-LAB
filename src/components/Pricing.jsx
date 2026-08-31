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
          'Arquitectura cloud y ciberseguridad incluidas',
          'Equipo dedicado durante todo el proyecto',
          'Documentación técnica completa',
          'Entregas incrementales verificables',
        ],
        highlighted: true,
      },
      {
        code: 'TIER_03',
        name: 'Soporte de Misión Crítica',
        tagline: 'Pólizas mensuales de mantenimiento y monitoreo',
        features: [
          'Monitoreo continuo de infraestructura',
          'SLA de respuesta garantizado',
          'Parches de seguridad y actualizaciones',
          'Soporte prioritario 24/7',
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
          'Cloud architecture & cybersecurity included',
          'Dedicated team for the full project',
          'Complete technical documentation',
          'Verifiable incremental delivery',
        ],
        highlighted: true,
      },
      {
        code: 'TIER_03',
        name: 'Mission-Critical Support',
        tagline: 'Monthly maintenance & monitoring policies',
        features: [
          'Continuous infrastructure monitoring',
          'Guaranteed response SLA',
          'Security patches and updates',
          'Priority 24/7 support',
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
        <h2 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {t.heading}
        </h2>
        <p className="mt-4 text-slate-600 dark:text-slate-400">{t.subheading}</p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start">
        {t.plans.map((plan, i) => {
          const Icon = ICONS[i]
          return (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative flex h-full flex-col rounded-3xl border bg-white p-8 shadow-sm backdrop-blur-xl dark:bg-white/[0.04] dark:shadow-none ${
                plan.highlighted
                  ? 'border-cyan-400/60 shadow-xl shadow-cyan-500/10 dark:border-cyan-400/40 dark:shadow-cyan-500/10 lg:-translate-y-4'
                  : 'border-slate-200 dark:border-white/10'
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-500 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-950">
                  {t.mostPopular}
                </span>
              )}

              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/15 to-emerald-500/15 text-cyan-600 ring-1 ring-cyan-400/20 dark:text-cyan-300">
                  <Icon size={20} strokeWidth={1.75} />
                </div>
                <span className="font-stat text-[10px] tracking-widest text-slate-500">
                  {plan.code}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{plan.name}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{plan.tagline}</p>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                    <Check size={16} className="mt-0.5 shrink-0 text-emerald-500 dark:text-emerald-400" />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-cyan-400 to-emerald-500 text-slate-950 hover:shadow-lg hover:shadow-cyan-500/30'
                    : 'border border-slate-300 text-slate-700 hover:border-cyan-400/50 hover:bg-slate-50 dark:border-white/15 dark:text-slate-200 dark:hover:border-cyan-400/40 dark:hover:bg-white/5'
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
