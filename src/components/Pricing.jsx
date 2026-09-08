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
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className={`group relative flex h-full flex-col rounded-xl border p-8 transition-colors duration-200 ${
                plan.highlighted
                  ? 'border-cyan-500/50 bg-white hover:border-cyan-500 dark:border-cyan-400/40 dark:bg-white/[0.03]'
                  : 'border-slate-200 bg-white hover:border-cyan-500/40 dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-cyan-400/30'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute top-0 left-0 right-0 flex justify-center">
                  <span className="rounded-b-lg bg-cyan-500 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white">
                    {t.mostPopular}
                  </span>
                </div>
              )}

              <div className={`flex items-center justify-between ${plan.highlighted ? 'mb-6 mt-6' : 'mb-6 mt-1'}`}>
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-cyan-50 text-cyan-600 dark:bg-cyan-400/10 dark:text-cyan-300">
                  <Icon size={20} strokeWidth={2} />
                </div>
                <span className="font-stat text-[10px] tracking-widest text-slate-500">
                  {plan.code}
                </span>
              </div>

              <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">{plan.name}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{plan.tagline}</p>

              <ul className="mt-8 flex-1 space-y-4">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
                    <Check size={16} className="mt-0.5 shrink-0 text-cyan-500 dark:text-cyan-400" />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-10 inline-flex items-center justify-center rounded-full px-6 py-4 text-sm font-semibold transition-all duration-300 ${
                  plan.highlighted
                    ? 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100'
                    : 'border border-slate-300 text-slate-700 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:bg-slate-800'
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
