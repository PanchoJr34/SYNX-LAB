import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useAppSettings } from '../../context/AppSettings'
import CountUp from '../reactbits/CountUp'
import SpotlightCard from '../reactbits/SpotlightCard'
import SmartImage from '../reactbits/SmartImage'

export function Showcase() {
  const { language } = useAppSettings()
  const isEn = language === 'en'
  const [activeStep, setActiveStep] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4)
    }, 3500)
    return () => clearInterval(timer)
  }, [isPaused])

  const t = isEn
    ? {
        eyebrow: 'REAL PLANT CASE STUDY',
        titleStart: 'Say goodbye to machine stops ',
        titleHighlight: 'reported over WhatsApp',
        body: 'When a failure is reported on paper or chat, nobody knows how long the line stood still. We install QR codes per machine to track every work order in real time.',
        metrics: [
          {
            count: 5,
            suffix: ' min',
            text: 'To assign a technician after scanning the QR.',
          },
          {
            count: 100,
            suffix: '%',
            text: 'Digital with photo, folio, and on-screen sign-off.',
          },
          {
            isBadge: true,
            value: 'ISO / NOM',
            text: 'Ready for NOM-059 and ISO 9001 audits.',
          },
        ],
        stepsTitle: 'How it works on the floor',
        steps: [
          {
            code: '01',
            title: 'Machine scan:',
            text: 'The operator scans the QR from their phone with no apps to install.',
          },
          {
            code: '02',
            title: 'Technician alert:',
            text: 'The work order arrives with photos and the timer starts immediately.',
          },
          {
            code: '03',
            title: 'Verified closure:',
            text: 'Spare parts, photos, and sign-off are logged on screen.',
          },
          {
            code: '04',
            title: 'Audit history:',
            text: 'Everything is stored by machine and shift, ready to export.',
          },
        ],
      }
    : {
        eyebrow: 'CASO REAL EN PLANTA',
        titleStart: 'Adiós a los paros de máquina ',
        titleHighlight: 'reportados por WhatsApp',
        body: 'Cuando una falla se reporta en papel o por chat, nadie sabe cuánto tiempo estuvo parada la línea. Instalamos códigos QR por máquina para controlar cada orden en tiempo real.',
        metrics: [
          {
            count: 5,
            suffix: ' min',
            text: 'Para asignar técnico tras escanear el QR.',
          },
          {
            count: 100,
            suffix: '%',
            text: 'Digital con foto, folio y firma en pantalla.',
          },
          {
            isBadge: true,
            value: 'ISO / NOM',
            text: 'Listo para auditorías NOM-059 e ISO 9001.',
          },
        ],
        stepsTitle: 'Cómo funciona en planta',
        steps: [
          {
            code: '01',
            title: 'Escaneo en máquina:',
            text: 'El operador escanea el QR desde su celular sin instalar apps.',
          },
          {
            code: '02',
            title: 'Alerta al técnico:',
            text: 'Llega la orden con foto y empieza a correr el tiempo.',
          },
          {
            code: '03',
            title: 'Cierre con evidencia:',
            text: 'Se registran refacciones, fotos y firma de conformidad.',
          },
          {
            code: '04',
            title: 'Historial para auditoría:',
            text: 'Todo queda guardado por equipo y turno listo para exportar.',
          },
        ],
      }

  const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-50px' },
    transition: { duration: 0.35, ease: 'easeOut', delay },
  })

  const progressPercentage = ((activeStep + 1) / 4) * 100

  return (
    <section id="showcase" className="relative py-20 md:py-24">
      <div id="caso-real" className="absolute -top-24" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Izquierda: Título directo, párrafo de 2 líneas y las 3 tarjetas de métricas alineadas */}
          <motion.div {...reveal()} className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
              {t.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance md:text-5xl leading-[1.12]">
              {t.titleStart}
              <span className="bg-gradient-to-br from-white via-zinc-100 to-indigo-300 bg-clip-text text-transparent">
                {t.titleHighlight}
              </span>
            </h2>
            <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-300">
              {t.body}
            </p>

            {/* 3 métricas en tarjetas compactas de cristal con la misma altura y alineación */}
            <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 items-stretch">
              {t.metrics.map((m) => (
                <SpotlightCard
                  key={m.text}
                  className="rounded-xl p-4 bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
                >
                  <div className="flex h-full flex-col justify-between gap-2.5">
                    <dd className="text-2xl sm:text-3xl font-bold tracking-tight text-white tabular-nums whitespace-nowrap">
                      {m.isBadge ? (
                        <span className="bg-gradient-to-r from-white to-indigo-200 bg-clip-text text-transparent">
                          {m.value}
                        </span>
                      ) : (
                        <span className="inline-flex items-baseline">
                          <CountUp from={0} to={m.count} duration={1.4} />
                          <span className="text-indigo-300">{m.suffix}</span>
                        </span>
                      )}
                    </dd>
                    <dt className="text-xs sm:text-sm leading-snug text-zinc-300">
                      {m.text}
                    </dt>
                  </div>
                </SpotlightCard>
              ))}
            </dl>

            {/* Fotografía de caso real en piso de planta */}
            <div className="mt-7 overflow-hidden rounded-2xl border border-white/10 bg-[#11111a] shadow-[0_12px_36px_rgba(0,0,0,0.5)]">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <SmartImage
                  src="/images/photos/planta-qr.webp"
                  fallbackSrc="/images/projects/proy-crm.webp"
                  alt={isEn ? 'Plant telemetry & work order tablet' : 'Telemetría y órdenes de trabajo en planta'}
                  imgClassName="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11111a] via-transparent to-transparent" />
              </div>
            </div>
          </motion.div>

          {/* Derecha: Línea del tiempo 01 a 04 auto-animada e interactiva */}
          <div
            className="lg:col-span-6"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <motion.h3
              {...reveal()}
              className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400"
            >
              {t.stepsTitle}
            </motion.h3>

            <div className="relative mt-6 pl-8">
              {/* Barra vertical base */}
              <div
                aria-hidden="true"
                className="absolute left-[7px] top-3 bottom-3 w-0.5 rounded-full bg-white/10 overflow-hidden"
              >
                {/* Barra vertical con gradiente animado */}
                <div
                  className="w-full bg-gradient-to-b from-indigo-400 via-violet-500 to-cyan-400 transition-all duration-500 ease-out"
                  style={{ height: `${progressPercentage}%` }}
                />
              </div>

              <ol className="space-y-3.5">
                {t.steps.map((s, i) => {
                  const isActive = activeStep === i
                  return (
                    <motion.li
                      key={s.code}
                      {...reveal(0.05 * (i + 1))}
                      onMouseEnter={() => setActiveStep(i)}
                      onClick={() => setActiveStep(i)}
                      className={`group relative rounded-xl p-4 backdrop-blur-xl transition-all duration-300 cursor-pointer ${
                        isActive
                          ? 'bg-indigo-500/10 border border-indigo-500/30 translate-x-1 shadow-[0_8px_28px_rgba(79,70,229,0.2)]'
                          : 'bg-white/[0.03] border border-white/10 hover:bg-white/[0.05]'
                      }`}
                    >
                      {/* Círculo indicador en la línea */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[31px] top-5 h-3.5 w-3.5 rounded-full transition-all duration-300 ${
                          isActive
                            ? 'bg-indigo-500 ring-4 ring-indigo-500/25 scale-110 shadow-[0_0_14px_rgba(99,102,241,0.9)]'
                            : 'bg-zinc-600 ring-4 ring-[#06060e] group-hover:bg-indigo-400'
                        }`}
                      />

                      <div className="flex flex-wrap items-baseline gap-2">
                        <span
                          className={`font-mono text-xs font-bold transition-colors ${
                            isActive ? 'text-indigo-300' : 'text-indigo-400/80'
                          }`}
                        >
                          {s.code}
                        </span>
                        <span className="text-sm sm:text-base font-semibold text-white">
                          {s.title}
                        </span>
                        <span className="text-sm text-zinc-300">{s.text}</span>
                      </div>
                    </motion.li>
                  )
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Showcase
