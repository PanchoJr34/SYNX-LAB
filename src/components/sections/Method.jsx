import { motion } from 'framer-motion'
import { useAppSettings } from '../../context/AppSettings'
import SpotlightCard from '../reactbits/SpotlightCard'

const PROCESS_ICONS = [
  '/images/process/step-1-diagnostico.webp',
  '/images/process/step-2-propuesta.webp',
  '/images/process/step-3-diseno.webp',
  '/images/process/step-4-desarrollo.webp',
  '/images/process/step-5-lanzamiento.webp',
]

const MASK = 'radial-gradient(circle, black 58%, transparent 100%)'

const COPY = {
  es: {
    eyebrow: 'CÓMO TRABAJAMOS',
    headingStart: 'De la idea al sistema funcionando ',
    headingHighlight: 'en 5 pasos',
    subheading:
      'Sin burocracia ni cobros sorpresa. Hablas siempre directo con los ingenieros que construyen tu proyecto.',
    footnote:
      'Tiempo típico de implementación: de 3 a 10 semanas según el alcance y las integraciones.',
    steps: [
      {
        number: '01',
        title: 'Diagnóstico rápido',
        description:
          'Vemos cómo operas hoy y qué cuello de botella vamos a resolver.',
      },
      {
        number: '02',
        title: 'Propuesta cerrada',
        description:
          'Te damos alcance, fecha de entrega y precio fijo por escrito.',
      },
      {
        number: '03',
        title: 'Prototipo visual',
        description: 'Revisas y apruebas las pantallas antes de programar.',
      },
      {
        number: '04',
        title: 'Construcción',
        description:
          'Desarrollamos el sistema y conectamos tu ERP, planta o IA.',
      },
      {
        number: '05',
        title: 'Entrega y capacitación',
        description:
          'Probamos todo en vivo y dejamos a tu equipo capacitado.',
      },
    ],
  },
  en: {
    eyebrow: 'HOW WE WORK',
    headingStart: 'From idea to a running system ',
    headingHighlight: 'in 5 steps',
    subheading:
      'No bureaucracy or surprise charges. You always talk directly with the engineers building your project.',
    footnote:
      'Typical implementation timeline: 3 to 10 weeks depending on scope and integrations.',
    steps: [
      {
        number: '01',
        title: 'Quick diagnosis',
        description:
          'We check how you operate today and which bottleneck we will solve.',
      },
      {
        number: '02',
        title: 'Fixed proposal',
        description:
          'We give you the scope, delivery date, and fixed price in writing.',
      },
      {
        number: '03',
        title: 'Visual prototype',
        description: 'You review and approve the screens before coding starts.',
      },
      {
        number: '04',
        title: 'Construction',
        description:
          'We build the system and connect your ERP, plant hardware, or AI.',
      },
      {
        number: '05',
        title: 'Handover & training',
        description:
          'We test everything live and leave your team fully trained.',
      },
    ],
  },
}

export function Method() {
  const { language } = useAppSettings()
  const t = COPY[language] ?? COPY.es

  return (
    <section
      id="method"
      aria-labelledby="method-heading"
      className="relative py-20 md:py-24"
    >
      <div id="proceso" className="absolute -top-24" aria-hidden="true" />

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
            id="method-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance md:text-5xl leading-[1.12]"
          >
            {t.headingStart}
            <span className="bg-gradient-to-br from-white via-zinc-100 to-indigo-300 bg-clip-text text-transparent">
              {t.headingHighlight}
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-400">
            {t.subheading}
          </p>
        </motion.div>

        {/* Grid de 5 pasos con UN SOLO badge numérico moderno por tarjeta + entrada secuencial */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {t.steps.map((step, i) => {
            const colSpan = i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: i * 0.07,
                  ease: 'easeOut',
                }}
                className={`h-full ${colSpan}`}
              >
                <SpotlightCard className="group h-full rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-7 md:p-8">
                  <div className="flex h-full flex-col justify-start">
                    <img
                      src={PROCESS_ICONS[i]}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width={96}
                      height={96}
                      className="h-24 w-24 mx-auto mb-4 object-contain mix-blend-lighten transition-transform duration-300 group-hover:-translate-y-1"
                      style={{ maskImage: MASK, WebkitMaskImage: MASK }}
                    />

                    <span className="mb-2 font-mono text-xs font-bold tracking-widest text-indigo-400">
                      {step.number}
                    </span>

                    <h3 className="font-display text-xl font-semibold text-white leading-snug">
                      {step.title}
                    </h3>

                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-zinc-300">
                      {step.description}
                    </p>
                  </div>
                </SpotlightCard>
              </motion.div>
            )
          })}
        </div>

        <p className="mt-8 text-sm text-zinc-400">{t.footnote}</p>
      </div>
    </section>
  )
}

export default Method
