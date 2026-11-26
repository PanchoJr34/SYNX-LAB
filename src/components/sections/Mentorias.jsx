import { useState } from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Code2, Cpu, Check, ArrowRight } from 'lucide-react'
import { useAppSettings } from '../../context/AppSettings'
import { PRIMARY_WHATSAPP } from '../../whatsapp'
import SpotlightCard from '../reactbits/SpotlightCard'
import SmartImage from '../reactbits/SmartImage'

const TAB_ICONS = [GraduationCap, Code2, Cpu]

const MENTORIAS_IMAGES = [
  '/images/mentorias/mentoria-tesis.webp',
  '/images/mentorias/mentoria-codigo.webp',
  // TODO: cambiar a mentoria-mvp.webp
  '/images/mentorias/mentoria-mvp.webp',
]

function WhatsAppSvg({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.031 2.01c-5.518 0-9.998 4.48-9.998 9.998 0 1.763.459 3.485 1.332 5.003L2 22l5.122-1.343a9.957 9.957 0 0 0 4.907 1.29h.004c5.518 0 9.998-4.48 9.998-9.998a9.96 9.96 0 0 0-2.927-7.071 9.96 9.96 0 0 0-7.073-2.868Zm0 18.299h-.003a8.28 8.28 0 0 1-4.221-1.155l-.303-.18-3.14.823.838-3.06-.197-.314a8.277 8.277 0 0 1-1.273-4.415c0-4.576 3.723-8.299 8.302-8.299a8.248 8.248 0 0 1 5.87 2.432 8.25 8.25 0 0 1 2.429 5.869c0 4.577-3.723 8.299-8.302 8.299Zm4.554-6.215c-.25-.125-1.477-.729-1.706-.812-.229-.084-.396-.125-.562.125-.167.25-.646.812-.791.979-.146.166-.292.187-.542.062-.25-.125-1.055-.389-2.01-1.24a7.526 7.526 0 0 1-1.39-1.727c-.146-.25-.016-.385.109-.51.112-.112.25-.291.375-.437.125-.146.166-.25.25-.416.083-.167.041-.313-.021-.438-.063-.125-.562-1.354-.771-1.853-.203-.487-.409-.421-.562-.429l-.479-.008c-.167 0-.437.062-.666.312-.229.25-.875.854-.875 2.083 0 1.228.895 2.415 1.02 2.582.125.166 1.762 2.69 4.269 3.772.596.257 1.062.411 1.425.526.599.19 1.144.163 1.575.099.481-.072 1.478-.604 1.687-1.187.208-.583.208-1.083.145-1.187-.062-.104-.229-.167-.479-.292Z" />
    </svg>
  )
}

const COPY = {
  es: {
    eyebrow: 'Mentorías 1 a 1',
    titleStart: '¿Atorado con tu tesis, estadía o ',
    titleHighlight: 'proyecto de programación?',
    subtitle:
      'Nos conectamos contigo para revisar tu código en vivo. Ordenamos tu proyecto y lo dejamos funcionando para que lo defiendas con seguridad.',
    whatWeWorkOn: 'Qué avanzamos en cada sesión:',
    ctaLabel: 'Agendar sesión por WhatsApp',
    modalities: [
      {
        id: 'tesis',
        tabLabel: 'Tesis y estadías',
        title: 'Tesis y estadías',
        audience:
          'Para estudiantes de TI o Sistemas que necesitan entregar un sistema funcionando y llegar tranquilos a su defensa.',
        checks: [
          'Aterrizamos tu tema, tu base de datos MySQL y el orden del código (MVC)',
          'Te guiamos paso a paso en React, Laravel, Python, PHP o Node.js',
          'Alineamos tu documento de tesis con lo que hace tu sistema',
          'Lo subimos a un servidor real y ensayamos las preguntas del jurado',
        ],
      },
      {
        id: 'universitarios',
        tabLabel: 'Proyectos universitarios',
        title: 'Proyectos universitarios',
        audience:
          'Sesiones prácticas para destrabar errores que te frenan y entregar tu proyecto final a tiempo.',
        checks: [
          'Corregimos errores en vivo compartiendo pantalla',
          'Armamos contigo logins, roles, gráficas y reportes en PDF o Excel',
          'Te explicamos cada parte para que sepas responderle a tu profe',
        ],
      },
      {
        id: 'mvps',
        tabLabel: 'Primer proyecto (MVP) e IA',
        title: 'Primer proyecto (MVP) e IA',
        audience:
          'Para programadores o emprendedores que quieren sacar su primera app o automatizar tareas con IA.',
        checks: [
          'Robots para extraer datos web y automatizar tareas con Python y Playwright',
          'Conexión con modelos de IA (OpenAI, Claude o Gemini) desde tu propia web',
          'Publicación ordenada en Cloudflare, AWS, Docker o VPS con tu dominio',
        ],
      },
    ],
  },
  en: {
    eyebrow: '1-on-1 mentoring',
    titleStart: 'Stuck on your thesis, capstone, or ',
    titleHighlight: 'coding project?',
    subtitle:
      'We jump on a live call to review your code together. We organize your project and get it running so you can defend it with confidence.',
    whatWeWorkOn: 'What we work on in each session:',
    ctaLabel: 'Book a session on WhatsApp',
    modalities: [
      {
        id: 'tesis',
        tabLabel: 'Thesis and capstones',
        title: 'Thesis and capstones',
        audience:
          'For IT and CS students who want a working system and a calm, well-prepared defense.',
        checks: [
          'We scope your topic, MySQL database, and code structure (MVC)',
          'Step-by-step guidance in React, Laravel, Python, PHP, or Node.js',
          'We align your written thesis with what your system actually does',
          'We deploy to a live server and practice committee questions',
        ],
      },
      {
        id: 'universitarios',
        tabLabel: 'University projects',
        title: 'University projects',
        audience:
          'Hands-on sessions to fix bugs holding you back and turn in your final project on time.',
        checks: [
          'We debug live while sharing your screen',
          'We help with logins, roles, charts, and PDF or Excel reports',
          'We walk through every file so you can answer your professor',
        ],
      },
      {
        id: 'mvps',
        tabLabel: 'First product (MVP) and AI',
        title: 'First product (MVP) and AI',
        audience:
          'For devs and founders launching their first working product or automating tasks with AI.',
        checks: [
          'Web scraping and automation bots with Python and Playwright',
          'Connecting AI models (OpenAI, Claude, Gemini) to your own web app',
          'Deploying to Cloudflare, AWS, Docker, or a VPS on your own domain',
        ],
      },
    ],
  },
}

export function Mentorias() {
  const { language } = useAppSettings()
  const t = COPY[language] ?? COPY.es
  const [activeTab, setActiveTab] = useState(0)

  const current = t.modalities[activeTab] ?? t.modalities[0]
  const ActiveIcon = TAB_ICONS[activeTab] || GraduationCap

  const whatsappHref = `${PRIMARY_WHATSAPP.href}?text=${encodeURIComponent(
    `Hola SYNX LAB, me interesa agendar una sesión de mentoría sobre: ${current.title}`
  )}`

  return (
    <section
      id="mentorias"
      aria-labelledby="mentorias-heading"
      className="relative py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Encabezado centrado + Pestañas funcionales centradas */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
            {t.eyebrow}
          </p>
          <h2
            id="mentorias-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-5xl leading-[1.12] text-balance"
          >
            {t.titleStart}
            <span className="bg-gradient-to-br from-white via-zinc-100 to-indigo-300 bg-clip-text text-transparent">
              {t.titleHighlight}
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-400">
            {t.subtitle}
          </p>

          {/* 3 botones de pestañas funcionales centrados */}
          <div
            role="tablist"
            aria-label={t.eyebrow}
            className="mt-8 flex max-w-full snap-x gap-1.5 overflow-x-auto rounded-xl sm:inline-flex sm:flex-wrap sm:justify-center sm:overflow-visible border border-white/10 bg-white/[0.03] backdrop-blur-xl p-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
          >
            {t.modalities.map((mod, idx) => {
              const isSelected = activeTab === idx
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(idx)}
                  className={`relative inline-flex min-h-[44px] shrink-0 snap-start whitespace-nowrap items-center justify-center rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-600 text-white shadow-[0_0_20px_rgba(79,70,229,0.4)]'
                      : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  {mod.tabLabel}
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Panel único horizontal de cristal con transición animada suave opacity + translateX */}
        <div className="mt-10">
          <SpotlightCard className="rounded-2xl bg-white/[0.03] md:backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-5 sm:p-8 md:p-10">
            <motion.div
              key={current.id}
              role="tabpanel"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="grid grid-cols-1 items-center gap-8 md:grid-cols-12"
            >
              {/* Columna izquierda (4 cols): Icono, título, descripción y botón WhatsApp */}
              <div className="flex flex-col justify-between md:col-span-6 lg:col-span-4 md:border-r md:border-white/10 md:pr-6">
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/15 text-indigo-300">
                    <ActiveIcon size={21} strokeWidth={1.8} aria-hidden="true" />
                  </span>

                  <h3 className="mt-5 font-display text-2xl font-bold text-white leading-snug">
                    {current.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-300">
                    {current.audience}
                  </p>
                </div>

                <div className="mt-8 pt-2">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/15 px-5 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-emerald-400/60 hover:bg-emerald-500/25"
                  >
                    <WhatsAppSvg className="h-4 w-4 text-emerald-400" />
                    <span>{t.ctaLabel}</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              {/* Columna central (4 cols): Los puntos con check (✓) cortos y directos */}
              <div className="flex flex-col justify-center md:col-span-6 lg:col-span-4 md:pl-2">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400">
                  {t.whatWeWorkOn}
                </p>

                <ul className="mt-5 space-y-4 text-sm sm:text-base">
                  {current.checks.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 leading-relaxed text-zinc-200"
                    >
                      <Check
                        size={18}
                        strokeWidth={2.3}
                        className="mt-1 shrink-0 text-indigo-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Columna derecha (4 cols): Imagen real de mentoría con borde redondeado */}
              <div className="flex items-center justify-center md:col-span-12 lg:col-span-4">
                <div className="relative w-full overflow-hidden rounded-xl border border-white/10 bg-[#11111a] shadow-2xl">
                  <div className="relative aspect-[16/9] w-full lg:aspect-[4/3] overflow-hidden">
                    <SmartImage
                      src={MENTORIAS_IMAGES[activeTab]}
                      alt={current.title}
                      loading="lazy"
                      decoding="async"
                      imgClassName="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11111a]/80 via-transparent to-transparent" />
                  </div>
                </div>
              </div>
            </motion.div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  )
}

export default Mentorias
