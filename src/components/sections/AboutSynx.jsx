import { useState } from 'react'
import { motion } from 'framer-motion'
import { Cpu, ShieldCheck, Wrench } from 'lucide-react'
import { useAppSettings } from '../../context/AppSettings'
import FloatingShape from '../reactbits/FloatingShape'

const PILLAR_ICONS = [Cpu, Wrench, ShieldCheck]

const COPY = {
  es: {
    watermark: 'ACERCA DE SYNX LAB',
    eyebrow: 'INGENIERÍA EN MORELOS Y TODO MÉXICO',
    titleStart: 'Software y automatización para empresas que ',
    titleHighlight: 'quieren trabajar sin papel',
    intro:
      'Somos ingenieros. Conectamos sistemas web y agentes de IA con lo que pasa en tu planta, tu almacén o tu oficina, y nos quedamos hasta que funcione.',
    pillars: [
      {
        title: 'Sistemas hechos a tu medida',
        text: 'No te encajamos en una plantilla. Programamos el flujo tal como lo trabajas en tu planta u oficina.',
      },
      {
        title: 'Contigo de principio a fin',
        text: 'Levantamos el proceso en sitio, desarrollamos, capacitamos a tu gente y damos soporte después de la entrega.',
      },
      {
        title: 'Resultados que se pueden medir',
        text: 'Cada sistema busca quitar horas de captura manual, reducir tiempos muertos y llegar a la auditoría con todo en orden.',
      },
    ],
    metrics: [
      { value: '+16M', label: 'sesiones en entornos 3D desarrollados' },
      { value: '1er Lugar', label: 'Rally Latinoamericano de Innovación ANFEI' },
      { value: 'ISO 9001 / NOM-059', label: 'experiencia en auditorías industriales' },
    ],
  },
  en: {
    watermark: 'ABOUT SYNX LAB',
    eyebrow: 'ENGINEERING IN MORELOS & NATIONWIDE',
    titleStart: 'Software and automation for companies that want to ',
    titleHighlight: 'work paper-free',
    intro:
      'We are engineers. We connect web systems and AI agents to what happens on your plant floor, in your warehouse or your office, and we stay until it works.',
    pillars: [
      {
        title: 'Systems built to fit you',
        text: 'We do not squeeze you into a template. We program the workflow the way you actually run your plant or office.',
      },
      {
        title: 'With you from start to finish',
        text: 'We map the process on site, build, train your people and keep supporting you after delivery.',
      },
      {
        title: 'Results you can measure',
        text: 'Each system aims to cut hours of manual data entry, reduce downtime and get you to the audit with everything in order.',
      },
    ],
    metrics: [
      { value: '+16M', label: 'sessions in 3D environments we developed' },
      { value: '1st Place', label: 'ANFEI Latin American Innovation Rally' },
      { value: 'ISO 9001 / NOM-059', label: 'experience in industrial audits' },
    ],
  },
}

export default function AboutSynx() {
  const { language } = useAppSettings()
  const t = COPY[language] ?? COPY.es
  const [photoFailed, setPhotoFailed] = useState(false)

  return (
    <section
      id="acerca"
      aria-labelledby="about-synx-heading"
      className="relative overflow-hidden py-20 md:py-28"
    >
      <div id="respaldo" className="absolute -top-24" aria-hidden="true" />

      <FloatingShape
        src="/images/shapes/shape-3.webp"
        variant="hex"
        className="right-6 top-16"
        delay="-2s"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Marca de agua gigante superior (Estilo sourcecode.mx 00:06) */}
        <div className="overflow-hidden">
          <p
            aria-hidden="true"
            className="text-[clamp(2.5rem,6vw,4.75rem)] font-black uppercase tracking-tight text-white/[0.03] select-none pointer-events-none leading-none"
          >
            {t.watermark}
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Columna Izquierda (7 cols): Título, intro y los 3 pilares con icono cuadrado */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5856d6]">
              {t.eyebrow}
            </p>

            <h2
              id="about-synx-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-[2.65rem] leading-[1.14] text-balance"
            >
              {t.titleStart}
              <span className="bg-gradient-to-br from-white via-zinc-100 to-indigo-300 bg-clip-text text-transparent">
                {t.titleHighlight}
              </span>
            </h2>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-300">
              {t.intro}
            </p>

            {/* 3 bloques con icono cuadrado a la izquierda */}
            <div className="mt-8 space-y-6">
              {t.pillars.map((pillar, i) => {
                const Icon = PILLAR_ICONS[i] || Cpu
                return (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5 backdrop-blur-xl transition-colors hover:border-indigo-500/35 hover:bg-white/[0.05]"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 border border-indigo-500/30 text-indigo-400">
                      <Icon size={21} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm sm:text-base leading-relaxed text-zinc-300">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>

          {/* Columna Derecha (5 cols): Composición visual con 2 fotografías/vistas escalonadas */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.08, ease: 'easeOut' }}
            className="relative lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full bg-indigo-500/15 blur-3xl"
            />

            <div className="relative mx-auto max-w-md lg:max-w-none ">
              {photoFailed ? (
                <dl className="relative z-10 grid gap-3 rounded-2xl border border-white/15 bg-[#11111a] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
                  {t.metrics.map((m) => (
                    <div
                      key={m.value}
                      className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4"
                    >
                      <dt className="font-display text-3xl font-bold tracking-tight text-white">
                        {m.value}
                      </dt>
                      <dd className="mt-1 text-sm leading-snug text-zinc-300">
                        {m.label}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <div className="relative z-10 overflow-hidden rounded-2xl border border-white/15 bg-[#11111a] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
                  <div className="aspect-[16/11] w-full overflow-hidden rounded-xl bg-zinc-900">
                    <img
                      src="/images/photos/about-work.webp"
                      alt="Ingeniería de software y tableros operativos SYNX LAB"
                      loading="lazy"
                      decoding="async"
                      onError={() => setPhotoFailed(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
