import { motion } from 'framer-motion'
import { useAppSettings } from '../../context/AppSettings'
import SpotlightCard from '../reactbits/SpotlightCard'

const COPY = {
  es: {
    eyebrow: 'Cómo elegir',
    titleStart: '¿Automatizar lo que ya tienes o ',
    titleHighlight: 'crear un sistema nuevo?',
    subtitle:
      'No siempre hay que empezar de cero. En una llamada rápida vemos qué te ahorra más tiempo y presupuesto.',
    recommendations: [
      {
        heading: 'Automatiza tu sistema actual si...',
        body: 'Ya usas un ERP como Intelisis, SAP o uno propio. El problema es que tu equipo pasa horas bajando reportes y pasándolos a Excel a mano.',
      },
      {
        heading: 'Crea un sistema a la medida si...',
        body: 'Hoy llevas la operación en papel, WhatsApp o archivos de Excel sueltos. Necesitas registrar tiempos, firmas y quién atiende cada tarea.',
      },
    ],
    tableColumns: [
      'Criterio',
      'Automatizar tu ERP',
      'Sistema web a la medida',
      'Sitio web o tienda',
    ],
    tableRows: [
      {
        criterion: 'Tiempo de entrega',
        col1: '2 a 4 semanas',
        col2: '6 a 10 semanas',
        col3: '3 a 6 semanas',
      },
      {
        criterion: 'Para qué sirve',
        col1: 'Quitar la captura manual repetitiva',
        col2: 'Controlar tu operación y piso de planta',
        col3: 'Atraer clientes y vender en línea',
      },
      {
        criterion: 'Dónde corre',
        col1: 'Se conecta a lo que ya usas',
        col2: 'Nube propia o tu servidor local',
        col3: 'Nube rápida y red de servidores cercanos (CDN)',
      },
      {
        criterion: 'Propiedad del código',
        col1: '100% tuyo, documentado',
        col2: '100% tuyo, sin pago por usuario',
        col3: '100% administrable por tu equipo',
      },
      {
        criterion: 'Qué recibes',
        col1: 'Robots en Python, reportes y alertas',
        col2: 'Plataforma web, roles, firmas y QR',
        col3: 'Sitio o tienda con pagos y CFDI 4.0',
      },
    ],
  },
  en: {
    eyebrow: 'How to choose',
    titleStart: 'Automate what you already have or ',
    titleHighlight: 'build a new system?',
    subtitle:
      "You don't always have to start from scratch. On a quick call we see what saves you the most time and budget.",
    recommendations: [
      {
        heading: 'Automate your current system if...',
        body: 'You already run an ERP like Intelisis, SAP, or an in-house tool. Your team just loses hours pulling reports and copying data into Excel.',
      },
      {
        heading: 'Build a custom system if...',
        body: 'You still run operations on paper, WhatsApp, or scattered spreadsheets. You need clear response times, sign-offs, and owners.',
      },
    ],
    tableColumns: [
      'Criterion',
      'Automate your ERP',
      'Custom web system',
      'Website or store',
    ],
    tableRows: [
      {
        criterion: 'Delivery timeline',
        col1: '2 to 4 weeks',
        col2: '6 to 10 weeks',
        col3: '3 to 6 weeks',
      },
      {
        criterion: 'Main goal',
        col1: 'Cut repetitive manual entry',
        col2: 'Track operations and the shop floor',
        col3: 'Bring in clients and sell online',
      },
      {
        criterion: 'Where it runs',
        col1: 'Connects to what you already use',
        col2: 'Your own cloud or local server',
        col3: 'Fast cloud and nearby servers (CDN)',
      },
      {
        criterion: 'Code ownership',
        col1: '100% yours, documented',
        col2: '100% yours, no per-seat fees',
        col3: '100% editable by your team',
      },
      {
        criterion: 'What you get',
        col1: 'Python bots, reports, and alerts',
        col2: 'Web app, roles, sign-offs, and QR',
        col3: 'Site or store with payments and CFDI 4.0',
      },
    ],
  },
}

export function DecisionGuide() {
  const { language } = useAppSettings()
  const t = COPY[language] ?? COPY.es

  return (
    <section
      id="guia-decision"
      aria-labelledby="decision-guide-heading"
      className="relative py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
            {t.eyebrow}
          </p>
          <h2
            id="decision-guide-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance md:text-5xl leading-[1.12]"
          >
            {t.titleStart}
            <span className="bg-gradient-to-br from-white via-zinc-100 to-indigo-300 bg-clip-text text-transparent">
              {t.titleHighlight}
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-400">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Dos tarjetas superiores con Glassmorphism + SpotlightCard (sin iconitos de robot ni </>) */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {t.recommendations.map((rec, i) => (
            <motion.div
              key={rec.heading}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: i * 0.06,
                ease: 'easeOut',
              }}
              className="h-full"
            >
              <SpotlightCard className="h-full rounded-2xl bg-white/[0.03] md:backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-7 md:p-8">
                <div className="flex h-full flex-col justify-start">
                  <h3 className="font-display text-xl font-semibold text-white">
                    {rec.heading}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-300">
                    {rec.body}
                  </p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Tabla Comparativa en contenedor de cristal con columna Sistema Web a la Medida destacada */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, delay: 0.1, ease: 'easeOut' }}
          className="mt-12 rounded-2xl bg-white/[0.02] border border-white/10 overflow-hidden backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
        >
          <div
            tabIndex={0}
            role="region"
            aria-label="Tabla comparativa"
            className="overflow-x-auto overscroll-x-contain"
          >
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/15 bg-white/[0.02]">
                  <th className="py-4 px-3.5 sm:px-6 font-medium text-zinc-400">
                    {t.tableColumns[0]}
                  </th>
                  <th className="py-4 px-3.5 sm:px-6 font-semibold text-white">
                    {t.tableColumns[1]}
                  </th>
                  <th className="py-4 px-3.5 sm:px-6 font-semibold text-indigo-200 bg-indigo-500/[0.12] border-x border-indigo-500/20">
                    {t.tableColumns[2]}
                  </th>
                  <th className="py-4 px-3.5 sm:px-6 font-semibold text-white">
                    {t.tableColumns[3]}
                  </th>
                </tr>
              </thead>
              <tbody>
                {t.tableRows.map((row) => (
                  <tr
                    key={row.criterion}
                    className="border-b border-white/10 last:border-b-0 hover:bg-white/[0.04] transition-colors"
                  >
                    <td className="py-4 px-3.5 sm:px-6 font-medium text-zinc-300">
                      {row.criterion}
                    </td>
                    <td className="py-4 px-3.5 sm:px-6 text-zinc-400">{row.col1}</td>
                    <td className="py-4 px-3.5 sm:px-6 font-semibold text-white bg-indigo-500/[0.08] border-x border-indigo-500/15">
                      {row.col2}
                    </td>
                    <td className="py-4 px-3.5 sm:px-6 text-zinc-400">{row.col3}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default DecisionGuide
