import { motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  Cable,
  Database,
  KeyRound,
  Layers,
  Server,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'
import SpotlightCard from './reactbits/SpotlightCard'

const LEFT_ICONS = [Layers, Cable, Database, ShieldCheck]
const RIGHT_ICONS = [Server, Award, KeyRound, Users]

const COPY = {
  es: {
    eyebrow: 'TRANSPARENCIA Y RESPALDO',
    leftTitle: '¿De qué depende el costo?',
    leftIntro:
      'No inventamos precios al aire. Cotizamos según estos 4 puntos:',
    factors: [
      {
        label: 'Tamaño del flujo:',
        text: 'Cuántas áreas, usuarios y pantallas participan.',
      },
      {
        label: 'Conexiones:',
        text: 'Si hay que enlazar tu ERP, facturación CFDI o lectores en planta.',
      },
      {
        label: 'Tus datos actuales:',
        text: 'Si tu información ya está limpia o hay que migrarla desde Excel.',
      },
      {
        label: 'Normatividad o red:',
        text: 'Si requiere validación ISO 9001 / NOM-059 o cableado en sitio.',
      },
    ],
    leftClosing:
      'En una llamada de 20 minutos te damos alcance, fecha de entrega y precio fijo por escrito.',
    leftCta: 'Cotizar mi proyecto ahora',
    rightTitle: 'Por qué elegir a SYNX LAB',
    rightSubtitle:
      'Lo que nos hace diferentes a una agencia tradicional:',
    differentiators: [
      {
        title: 'Software + Fierros:',
        text: 'Programamos la nube y también instalamos tu red, SITE y escáneres.',
      },
      {
        title: 'Hecho para México:',
        text: 'Dominamos CFDI 4.0, auditorías NOM-059 / ISO 9001 y operación en planta.',
      },
      {
        title: '100% tuyo, sin rentas:',
        text: 'Te entregamos código fuente, accesos y manuales. Cero amarres.',
      },
      {
        title: 'Trato de ingeniero a cliente:',
        text: 'Sin vendedores intermediarios; hablas con quien escribe el código.',
      },
    ],
  },
  en: {
    eyebrow: 'TRANSPARENCY & TRUST',
    leftTitle: 'What determines the cost?',
    leftIntro:
      "We don't make up prices out of thin air. We quote based on these 4 points:",
    factors: [
      {
        label: 'Workflow size:',
        text: 'How many departments, users, and screens are involved.',
      },
      {
        label: 'Connections:',
        text: 'Whether we link your ERP, CFDI invoicing, or plant scanners.',
      },
      {
        label: 'Your current data:',
        text: 'Whether your data is clean or needs migration from Excel.',
      },
      {
        label: 'Compliance or network:',
        text: 'Whether it requires ISO 9001 / NOM-059 validation or on-site cabling.',
      },
    ],
    leftClosing:
      'After a 20-minute call we send you the scope, delivery date, and fixed price in writing.',
    leftCta: 'Request a project quote',
    rightTitle: 'Why choose SYNX LAB',
    rightSubtitle:
      'What makes us different from a traditional agency:',
    differentiators: [
      {
        title: 'Software + Hardware:',
        text: 'We build cloud apps and also install your network, SITE, and scanners.',
      },
      {
        title: 'Built for Mexico:',
        text: 'We master CFDI 4.0, NOM-059 / ISO 9001 audits, and plant operations.',
      },
      {
        title: '100% yours, no rent:',
        text: 'We hand over source code, credentials, and manuals. Zero lock-in.',
      },
      {
        title: 'Engineer-to-client:',
        text: 'No sales middlemen; you talk directly with the people writing the code.',
      },
    ],
  },
}

export default function Pricing() {
  const { language } = useAppSettings()
  const t = COPY[language] ?? COPY.es

  const handleScrollToContact = (e) => {
    e.preventDefault()
    const el = document.getElementById('contact')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      window.history.pushState(null, '', '#contact')
    }
  }

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="relative py-20 md:py-24"
    >
      <div id="transparencia" className="absolute -top-24" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400"
        >
          {t.eyebrow}
        </motion.p>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-2 items-stretch">
          {/* Panel Izquierdo: ¿De qué depende el costo? */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="h-full"
          >
            <SpotlightCard className="h-full rounded-2xl p-8 bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <h2
                    id="pricing-heading"
                    className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white leading-snug"
                  >
                    {t.leftTitle}
                  </h2>

                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-zinc-300">
                    {t.leftIntro}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {t.factors.map((f, idx) => {
                      const Icon = LEFT_ICONS[idx] || Layers
                      return (
                        <li
                          key={f.label}
                          className="flex items-start gap-3.5 rounded-xl p-3.5 hover:bg-white/[0.04] hover:translate-x-1 transition-all duration-200"
                        >
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-indigo-500/25 bg-indigo-500/10 text-indigo-300">
                            <Icon size={17} aria-hidden="true" />
                          </span>
                          <div className="text-sm sm:text-base leading-snug text-zinc-300">
                            <strong className="font-semibold text-white">
                              {f.label}
                            </strong>{' '}
                            <span>{f.text}</span>
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-xs sm:text-sm leading-relaxed text-zinc-300">
                    {t.leftClosing}
                  </p>
                  <a
                    href="#contact"
                    onClick={handleScrollToContact}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-champagne hover:text-white transition-colors group/cta"
                  >
                    <span>{t.leftCta}</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-200 group-hover/cta:translate-x-1"
                    />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Panel Derecho: Por qué elegir a SYNX LAB */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.06, ease: 'easeOut' }}
            className="h-full"
          >
            <SpotlightCard className="h-full rounded-2xl p-8 bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white leading-snug">
                    {t.rightTitle}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-zinc-300">
                    {t.rightSubtitle}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {t.differentiators.map((d, idx) => {
                      const Icon = RIGHT_ICONS[idx] || Server
                      return (
                        <li
                          key={d.title}
                          className="flex items-start gap-3.5 rounded-xl p-3.5 hover:bg-white/[0.04] hover:translate-x-1 transition-all duration-200"
                        >
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-indigo-500/25 bg-indigo-500/10 text-indigo-300">
                            <Icon size={17} aria-hidden="true" />
                          </span>
                          <div className="text-sm sm:text-base leading-snug text-zinc-300">
                            <strong className="font-semibold text-white">
                              {d.title}
                            </strong>{' '}
                            <span>{d.text}</span>
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-xs sm:text-sm leading-relaxed text-zinc-400">
                    {language === 'en'
                      ? 'On-site care in Morelos & central Mexico, remote nationwide.'
                      : 'Atención presencial en Morelos y zona centro; remota en todo México.'}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
