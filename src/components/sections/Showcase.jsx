import { motion, useReducedMotion } from 'framer-motion'
import { useAppSettings } from '../../context/AppSettings'
import BlurText from '../reactbits/BlurText'
import CountUp from '../reactbits/CountUp'

const EASE = [0.23, 1, 0.32, 1]

export function Showcase() {
  const { language } = useAppSettings()
  const isEn = language === 'en'
  const reduce = useReducedMotion()

  const t = isEn
    ? {
        eyebrow: 'Case study',
        title: 'From reports lost between shifts to full shop-floor traceability',
        body: 'On manufacturing lines, reporting a machine stop over WhatsApp or on loose sheets means nobody knows how long the failure lasted or who handled it when the audit comes. We replaced that flow with a web app linked to a QR code on every machine.',
        metrics: [
          { count: 5, prefix: '', suffix: ' min', text: 'Average time to assign a technician after the machine QR is scanned.' },
          { count: 100, prefix: '', suffix: '% digital', text: 'Logs with photo evidence, unique folio and e-signature.' },
          { isBadge: true, value: 'NOM-059 / ISO 9001', text: 'History ready to export for quality audits, no paper folders.' },
        ],
        stepsTitle: 'How it works on the floor',
        steps: [
          { title: 'The operator scans the machine QR', text: 'From their phone, nothing to install. The report already knows the machine, line and shift.' },
          { title: 'The available technician is assigned', text: 'They get the work order with photos and priority; the clock starts right then.' },
          { title: 'The repair is documented', text: 'Root cause, parts, photo evidence and sign-off from whoever receives the machine.' },
          { title: "It's audit-ready", text: 'Every order has a folio and exports by machine, period or technician.' },
        ],
      }
    : {
        eyebrow: 'Caso de estudio',
        title: 'De reportes perdidos en turno a trazabilidad completa en piso',
        body: 'En líneas de manufactura, reportar un paro de máquina por WhatsApp o en hojas sueltas provoca que nadie sepa cuánto duró la falla ni quién la atendió al llegar la auditoría. Reemplazamos ese flujo con una aplicación web conectada a códigos QR en cada equipo.',
        metrics: [
          { count: 5, prefix: '', suffix: ' min', text: 'Tiempo promedio de asignación de técnico desde que se escanea el QR en máquina.' },
          { count: 100, prefix: '', suffix: '% digital', text: 'Bitácoras con evidencia fotográfica, folio único y firma electrónica.' },
          { isBadge: true, value: 'NOM-059 / ISO 9001', text: 'Historial listo para exportar en auditorías de calidad sin buscar carpetas físicas.' },
        ],
        stepsTitle: 'Cómo funciona en planta',
        steps: [
          { title: 'El operador escanea el QR de la máquina', text: 'Desde su celular, sin instalar nada. El reporte ya sabe qué equipo, línea y turno es.' },
          { title: 'Se asigna al técnico disponible', text: 'Recibe la orden con fotos y prioridad; el tiempo empieza a contar en ese momento.' },
          { title: 'Se documenta la reparación', text: 'Causa, refacciones, evidencia fotográfica y firma de quien recibe el equipo.' },
          { title: 'Queda listo para auditoría', text: 'Cada orden tiene folio y se exporta por equipo, periodo o técnico.' },
        ],
      }

  const reveal = (delay = 0) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 14 },
    whileInView: reduce ? { opacity: 1 } : { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.5, ease: EASE, delay },
  })

  return (
    <section id="showcase" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <motion.div {...reveal()}>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400">
              {t.eyebrow}
            </p>
            <div className="mt-4">
              <BlurText
                as="h2"
                cinematic
                text={t.title}
                highlight={isEn ? 'full shop-floor traceability' : 'trazabilidad completa en piso'}
                highlightClassName="text-white"
                blur={12}
                offsetY={14}
                duration={0.9}
                delay={60}
                className="font-display text-3xl font-semibold tracking-tight text-white text-balance md:text-5xl leading-[1.08]"
              />
            </div>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">{t.body}</p>
          </motion.div>

          <div>
            <motion.h3 {...reveal()} className="text-sm font-semibold text-white">
              {t.stepsTitle}
            </motion.h3>
            <ol className="mt-8 space-y-8 border-l border-white/10 pl-6">
              {t.steps.map((s, i) => (
                <motion.li
                  key={s.title}
                  {...reveal(0.06 * (i + 1))}
                  className="group relative transition-transform duration-200 hover:translate-x-1"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-1.5 h-2 w-2 rounded-full bg-zinc-500 ring-4 ring-obsidian transition-colors group-hover:bg-purple-400"
                  />
                  <p className="text-base font-medium text-white group-hover:text-purple-200 transition-colors">
                    {s.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-400">{s.text}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>

        <motion.dl {...reveal(0.1)} className="mt-20 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-3">
          {t.metrics.map((m) => (
            <div
              key={m.text}
              className="group flex flex-col-reverse border-t border-white/10 pt-6 transition-colors hover:border-purple-500/30"
            >
              <dt className="mt-2 max-w-xs text-sm leading-relaxed text-zinc-400">{m.text}</dt>
              <dd className="text-3xl font-semibold tracking-tight text-white tabular-nums">
                {m.isBadge ? (
                  <span>{m.value}</span>
                ) : (
                  <span className="flex items-baseline gap-1">
                    <CountUp from={0} to={m.count} duration={1.6} />
                    <span className="text-xl font-normal text-zinc-400">{m.suffix}</span>
                  </span>
                )}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}

export default Showcase
