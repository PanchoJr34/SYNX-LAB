import { motion } from 'framer-motion'
import {
  Pill,
  Factory,
  Cog,
  Building2,
  Truck,
  Wrench,
  Cpu,
  ShieldCheck,
  Lock,
  ScrollText,
} from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'

const INDUSTRY_ICONS = [Pill, Factory, Cog, Building2, Truck, Wrench, Cpu]

const COPY = {
  es: {
    heading: 'Tecnología para Entornos Exigentes.',
    subheading: 'Versatilidad comprobada en sectores con requisitos muy distintos.',
    industries: ['Farmacéutica', 'Manufactura', 'Operaciones Industriales', 'Empresarial', 'Logística', 'Ingeniería', 'Tecnología'],
    panelTitle: 'NOM-059 y Sistemas Críticos',
    panelText:
      'Implementamos cumplimiento normativo farmacéutico e industrial a nivel de infraestructura — cifrado, auditable y preparado para resistir inspecciones.',
    encrypted: 'Rutas de datos cifradas de extremo a extremo',
    logTitle: 'compliance_status.log',
    compliance: [
      { label: 'Protocolos de trazabilidad', status: 'ACTIVO' },
      { label: 'Estándar de cifrado', status: 'AES-256' },
      { label: 'Bitácora de auditoría', status: 'INMUTABLE' },
      { label: 'Estado regulatorio', status: 'CUMPLIDO' },
    ],
  },
  en: {
    heading: 'Technology for Demanding Environments.',
    subheading: 'Proven versatility across sectors with very different requirements.',
    industries: ['Pharmaceutical', 'Manufacturing', 'Industrial Operations', 'Enterprise', 'Logistics', 'Engineering', 'Technology'],
    panelTitle: 'NOM-059 & Critical Systems',
    panelText:
      'We implement pharmaceutical and industrial regulatory compliance at the infrastructure level — encrypted, auditable, and built to withstand inspection.',
    encrypted: 'End-to-end encrypted data paths',
    logTitle: 'compliance_status.log',
    compliance: [
      { label: 'Traceability Protocols', status: 'ACTIVE' },
      { label: 'Encryption Standard', status: 'AES-256' },
      { label: 'Audit Trail', status: 'IMMUTABLE' },
      { label: 'Regulatory Status', status: 'COMPLIANT' },
    ],
  },
}

export default function IndustriesCompliance() {
  const { language } = useAppSettings()
  const t = COPY[language]

  return (
    <section id="industries" className="relative mx-auto max-w-6xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className="mx-auto mb-12 max-w-2xl text-center"
      >
        <h2 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {t.heading}
        </h2>
        <p className="mt-4 text-slate-600 dark:text-slate-400">{t.subheading}</p>
      </motion.div>

      <div className="mb-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
        {t.industries.map((label, i) => {
          const Icon = INDUSTRY_ICONS[i]
          return (
            <motion.span
              key={label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="flex items-center gap-2 text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              <Icon size={16} strokeWidth={1.5} />
              <span className="text-sm font-medium">{label}</span>
            </motion.span>
          )
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[2.5rem] border border-slate-200/60 bg-white/60 p-8 shadow-lg backdrop-blur-2xl dark:border-slate-700/50 dark:bg-slate-800/60 sm:p-10"
      >
        <div className="pointer-events-none absolute -top-20 right-0 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-0 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />

        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-md">
            <div className="mb-4 flex items-center gap-2 text-emerald-600 dark:text-emerald-300">
              <ShieldCheck size={18} />
              <span className="text-sm font-semibold uppercase tracking-wide">
                {t.panelTitle}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {t.panelText}
            </p>
            <div className="mt-5 flex items-center gap-1.5 text-[10px] text-slate-500">
              <Lock size={11} />
              {t.encrypted}
            </div>
          </div>

          <div className="w-full max-w-sm rounded-2xl border border-slate-800 bg-slate-950 p-5 dark:border-white/10 dark:bg-black/40">
            <div className="mb-3 flex items-center gap-1.5 text-[11px] font-medium text-slate-300">
              <ScrollText size={12} className="text-emerald-400" />
              {t.logTitle}
            </div>
            <ul className="space-y-2 font-mono text-[11px]">
              {t.compliance.map((c) => (
                <li key={c.label} className="flex items-center justify-between text-slate-500">
                  <span className="text-slate-400">{c.label}</span>
                  <span className="text-emerald-400">{c.status}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
