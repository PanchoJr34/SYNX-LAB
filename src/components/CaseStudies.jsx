import { motion } from 'framer-motion'
import { Factory, Database, Cloud, Smartphone } from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'

const ICONS = [Factory, Database, Cloud, Smartphone]

const COPY = {
  es: {
    heading: 'Soluciones de Referencia',
    subheading: 'Ejemplos ilustrativos de ingeniería. Datos de demostración, no resultados reales.',
    badge: 'Solución de Referencia',
    solutions: [
      {
        title: 'Monitoreo de Planta Industrial',
        description: 'Panel SCADA de referencia para líneas de producción, con lecturas de sensores en tiempo real.',
        rows: [['Línea 1', 'Operando'], ['Línea 2', 'Operando'], ['Línea 3', 'Mantenimiento']],
      },
      {
        title: 'Plataforma ERP Empresarial',
        description: 'Arquitectura de referencia para módulos de inventario, finanzas y recursos humanos integrados.',
        rows: [['Inventario', '4,281 SKU'], ['Órdenes', '128 hoy'], ['Usuarios', '340 activos']],
      },
      {
        title: 'Arquitectura de Infraestructura Cloud',
        description: 'Diagrama de referencia de una arquitectura multi-región con balanceo de carga y monitoreo.',
        rows: [['Regiones', '3'], ['Latencia p95', '42ms'], ['Disponibilidad', '99.98%']],
      },
      {
        title: 'Plataforma de Operaciones Móviles',
        description: 'Aplicación de referencia para gestión de campo y despacho de equipos en tiempo real.',
        rows: [['Técnicos activos', '86'], ['Tareas hoy', '212'], ['Sincronización', 'En vivo']],
      },
    ],
  },
  en: {
    heading: 'Reference Solutions',
    subheading: 'Illustrative engineering examples. Demo data, not real results.',
    badge: 'Reference Solution',
    solutions: [
      {
        title: 'Industrial Plant Monitoring',
        description: 'Reference SCADA panel for production lines, with real-time sensor readouts.',
        rows: [['Line 1', 'Running'], ['Line 2', 'Running'], ['Line 3', 'Maintenance']],
      },
      {
        title: 'Enterprise ERP Platform',
        description: 'Reference architecture for integrated inventory, finance, and HR modules.',
        rows: [['Inventory', '4,281 SKUs'], ['Orders', '128 today'], ['Users', '340 active']],
      },
      {
        title: 'Cloud Infrastructure Architecture',
        description: 'Reference diagram of a multi-region architecture with load balancing and monitoring.',
        rows: [['Regions', '3'], ['p95 Latency', '42ms'], ['Availability', '99.98%']],
      },
      {
        title: 'Mobile Operations Platform',
        description: 'Reference application for field management and real-time crew dispatch.',
        rows: [['Active Techs', '86'], ["Today's Tasks", '212'], ['Sync', 'Live']],
      },
    ],
  },
}

export default function CaseStudies() {
  const { language } = useAppSettings()
  const t = COPY[language]

  return (
    <section className="relative mx-auto max-w-6xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className="mx-auto mb-14 max-w-2xl text-center"
      >
        <h2 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {t.heading}
        </h2>
        <p className="mt-4 text-slate-600 dark:text-slate-400">{t.subheading}</p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {t.solutions.map((s, i) => {
          const Icon = ICONS[i]
          return (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-600 dark:text-[#00E5FF]">
                  <Icon size={18} strokeWidth={1.75} />
                </span>
                <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wide text-amber-600 dark:text-amber-300">
                  {t.badge}
                </span>
              </div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">{s.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {s.description}
              </p>
              <div className="mt-4 space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-[10px] dark:border-white/5 dark:bg-black/20">
                {s.rows.map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between">
                    <span className="text-slate-500">{label}</span>
                    <span className="text-emerald-600 dark:text-emerald-400">{value}</span>
                  </div>
                ))}
              </div>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
