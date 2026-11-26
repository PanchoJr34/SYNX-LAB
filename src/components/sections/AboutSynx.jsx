import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  IconMedida,
  IconAcompanamiento,
  IconResultados,
} from '../brand/SynxIcons'
import { useAppSettings } from '../../context/AppSettings'

const ICONS = [IconMedida, IconAcompanamiento, IconResultados]

const COPY = {
  es: {
    eyebrow: 'Quiénes somos',
    title: 'Software que se adapta a cómo ya trabajas',
    intro:
      'Somos un estudio en Jiutepec y Cuernavaca, Morelos. Trabajamos con comercios, escuelas, consultorios, fábricas y oficinas que todavía llevan parte del negocio en libretas, radios y hojas de Excel, y lo pasamos a un sistema que tu equipo sí quiera usar. Vamos en sitio en Morelos y trabajamos a distancia con todo México.',
    photoAlt:
      'Ingeniero de SYNX LAB revisando los tableros de un sistema en varios monitores',
    commitments: [
      {
        title: 'Primero vemos cómo trabajas',
        text: 'Seguimos un pedido, una cita o una venta de principio a fin, en tu mostrador o en tu planta, y programamos el sistema con esos mismos pasos.',
      },
      {
        title: 'Capacitamos y damos soporte',
        text: 'Enseñamos a tu gente con sus horarios y sus herramientas, en sitio en Morelos o a distancia, y seguimos disponibles cuando algo falla después de la entrega.',
      },
      {
        title: 'Menos captura y menos tiempos muertos',
        text: 'Un código QR o un pedido por WhatsApp registrado en el sistema sustituye la libreta, y el inventario y los registros quedan a la mano, también para auditorías ISO 9001.',
      },
    ],
  },
  en: {
    eyebrow: 'Who we are',
    title: 'Software that fits the way you already work',
    intro:
      'We are a studio in Jiutepec and Cuernavaca, Morelos. We work with shops, schools, clinics, factories and offices that still keep part of the business in notebooks, radios and Excel sheets, and we move it into a system your team will actually want to use. We come on site in Morelos and work remotely with all of Mexico.',
    photoAlt:
      'SYNX LAB engineer reviewing system dashboards across several monitors',
    commitments: [
      {
        title: 'We start by watching how you work',
        text: 'We follow an order, an appointment or a sale from start to finish, at your counter or on your shop floor, and build the system around those same steps.',
      },
      {
        title: 'We train your people and support you',
        text: 'We teach your team around their schedules and tools, on site in Morelos or remotely, and we stay available when something fails after delivery.',
      },
      {
        title: 'Less data entry and less downtime',
        text: 'A QR code or a WhatsApp order logged in the system replaces the notebook, and your stock and records stay at hand, also for ISO 9001 audits.',
      },
    ],
  },
}

export default function AboutSynx() {
  const { language } = useAppSettings()
  const t = COPY[language] ?? COPY.es
  const reduce = useReducedMotion()
  const [photoFailed, setPhotoFailed] = useState(false)

  const enter = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.35, ease: 'easeOut' },
      }

  return (
    <section
      id="acerca"
      aria-labelledby="about-synx-heading"
      className="relative py-20 md:py-24"
    >
      <div id="respaldo" className="absolute -top-24" aria-hidden="true" />

      <motion.div
        {...enter}
        className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16"
      >
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-indigo-300">{t.eyebrow}</p>
          <h2
            id="about-synx-heading"
            className="mt-3 font-display text-3xl font-bold leading-[1.12] tracking-tight text-white text-balance md:text-4xl lg:text-[2.6rem]"
          >
            {t.title}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {t.intro}
          </p>
        </div>

        <div className="lg:col-span-7">
          {!photoFailed && (
            <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0d0d17]">
              <img
                src="/images/photos/about-work.webp"
                alt={t.photoAlt}
                loading="lazy"
                decoding="async"
                onError={() => setPhotoFailed(true)}
                className="h-full w-full object-cover object-top"
              />
            </div>
          )}

          <ul
            className={`divide-y divide-white/10 border-y border-white/10 ${
              photoFailed ? '' : 'mt-8'
            }`}
          >
            {t.commitments.map((c, i) => {
              const Icon = ICONS[i] || IconMedida
              return (
                <li key={c.title} className="flex gap-4 py-5">
                  <Icon
                    size={24}
                    className="mt-0.5 shrink-0 text-indigo-300"
                    accentClassName="text-indigo-300"
                  />
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {c.title}
                    </h3>
                    <p className="mt-1 text-base leading-relaxed text-zinc-300">
                      {c.text}
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </motion.div>
    </section>
  )
}
