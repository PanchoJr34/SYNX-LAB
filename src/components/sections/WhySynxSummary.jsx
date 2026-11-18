import { motion } from 'framer-motion'
import { Award, KeyRound, Server, Users } from 'lucide-react'
import { useAppSettings } from '../../context/AppSettings'
import SpotlightCard from '../reactbits/SpotlightCard'

const ICONS = [Server, Award, KeyRound, Users]

const COPY = {
  es: {
    eyebrow: 'RESPALDO DE INGENIERÍA',
    headingStart: 'Por qué elegir a ',
    headingHighlight: 'SYNX LAB',
    subheading:
      'Lo que nos hace diferentes a una agencia tradicional: un solo equipo para tu software en la nube y tu operación física.',
    items: [
      {
        title: 'Software + Fierros',
        text: 'Programamos la nube y también instalamos tu red, SITE y escáneres en planta.',
      },
      {
        title: 'Hecho para México',
        text: 'Dominamos CFDI 4.0, auditorías NOM-059 / ISO 9001 y operación industrial por turnos.',
      },
      {
        title: '100% tuyo, sin rentas',
        text: 'Te entregamos código fuente, accesos y manuales. Cero amarres ni rentas por usuario.',
      },
      {
        title: 'Trato de ingeniero a cliente',
        text: 'Sin vendedores intermediarios; hablas siempre directo con quien escribe el código.',
      },
    ],
  },
  en: {
    eyebrow: 'ENGINEERING BACKING',
    headingStart: 'Why choose ',
    headingHighlight: 'SYNX LAB',
    subheading:
      'What makes us different from a traditional agency: one team for both your cloud software and physical operations.',
    items: [
      {
        title: 'Software + Hardware',
        text: 'We build cloud platforms and also install your on-site network, SITE, and scanners.',
      },
      {
        title: 'Built for Mexico',
        text: 'We master CFDI 4.0 invoicing, NOM-059 / ISO 9001 audits, and shift operations.',
      },
      {
        title: '100% yours, no rent',
        text: 'We hand over source code, credentials, and manuals. Zero lock-in or per-seat fees.',
      },
      {
        title: 'Engineer-to-client',
        text: 'No sales middlemen; you always speak directly with the engineers writing your code.',
      },
    ],
  },
}

export default function WhySynxSummary() {
  const { language } = useAppSettings()
  const t = COPY[language] ?? COPY.es

  return (
    <section
      id="respaldo"
      aria-labelledby="whysynx-heading"
      className="relative py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
            {t.eyebrow}
          </p>
          <h2
            id="whysynx-heading"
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

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((item, i) => {
            const Icon = ICONS[i] || Server
            return (
              <motion.div
                key={item.title}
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
                <SpotlightCard className="h-full rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-6 md:p-7">
                  <div className="flex h-full flex-col justify-start">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/15 text-indigo-300">
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                      {item.text}
                    </p>
                  </div>
                </SpotlightCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
