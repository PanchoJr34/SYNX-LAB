import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Code2,
  Database,
  FileCode2,
  GraduationCap,
} from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'
import { navigate } from '../router'
import { PRIMARY_WHATSAPP } from '../whatsapp'
import Mentorias from '../components/sections/Mentorias'
import SpotlightCard from '../components/reactbits/SpotlightCard'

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

function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="h-px w-full max-w-6xl mx-auto bg-gradient-to-r from-transparent via-white/10 to-transparent"
    />
  )
}

const PAGE_COPY = {
  es: {
    breadcrumb: 'Mentorías 1 a 1',
    stackEyebrow: 'Qué cubrimos',
    stackTitle: 'En qué te guiamos paso a paso',
    stackSubtitle:
      'Trabajamos directo sobre tu proyecto. Así funciona de verdad y entiendes cada línea antes de exponer.',
    stackAreas: [
      {
        icon: Code2,
        title: 'Web y móvil',
        text: 'React, Vite, Tailwind CSS, JavaScript, HTML y CSS. También consumo de APIs REST y apps Android.',
      },
      {
        icon: FileCode2,
        title: 'Backend, APIs e IA',
        text: 'Laravel, PHP, Node.js y Python (FastAPI, Flask, Playwright). Logins por roles, reportes PDF o Excel y conexión con OpenAI, Claude o Gemini.',
      },
      {
        icon: Database,
        title: 'Base de datos y servidor real',
        text: 'Diseño de tablas en MySQL, PostgreSQL o SQL Server, contenedores Docker y publicación en un servidor real con tu dominio.',
      },
      {
        icon: GraduationCap,
        title: 'Documento de tesis y defensa',
        text: 'Diagramas de estructura del código (MVC), casos de uso y modelo entidad-relación. También ensayamos las preguntas del jurado.',
      },
    ],
    howEyebrow: 'Así son las sesiones',
    howTitle: 'Cómo funciona tu mentoría en 4 pasos',
    howSteps: [
      {
        num: '01',
        title: 'Nos escribes por WhatsApp',
        text: 'Nos cuentas qué estudias, qué lenguaje usas, tu fecha de entrega y dónde te atoraste.',
      },
      {
        num: '02',
        title: 'Sesión 1 a 1 compartiendo pantalla',
        text: 'Nos conectamos por Meet o Zoom para revisar tu código, corregir fallas y avanzar los módulos contigo.',
      },
      {
        num: '03',
        title: 'Explicación clara de cada módulo',
        text: 'Repasamos cómo se conectan el backend, la base de datos y las pantallas para que respondas bien al exponer.',
      },
      {
        num: '04',
        title: 'Proyecto en línea listo para presentar',
        text: 'Probamos cada flujo contigo para dejar tu sistema estable y alineado con tu documento de tesis o estadía.',
      },
    ],
    faqEyebrow: 'Dudas comunes',
    faqTitle: 'Preguntas frecuentes sobre las mentorías',
    faqs: [
      {
        q: '¿Qué pasa si ya empecé mi proyecto pero tiene muchos errores?',
        a: 'Es lo más común. Revisamos lo que ya llevas, corregimos las fallas de fondo y ordenamos tu código para que aproveches tu avance.',
      },
      {
        q: '¿Me explican cómo funciona el código por si el profe o sinodal pregunta?',
        a: 'Sí, esa es la idea. Revisamos qué hace cada archivo, cómo viajan los datos a la base y practicamos las preguntas típicas de defensa.',
      },
      {
        q: '¿También ayudan a alinear el documento de mi tesis o estadía?',
        a: 'Sí. Revisamos que tu planteamiento, tus diagramas entidad-relación, la estructura del código (MVC) y las capturas coincidan con tu sistema.',
      },
      {
        q: '¿Qué pasa si mi entrega o defensa es muy pronto?',
        a: 'Priorizamos los módulos que sí o sí debes mostrar en vivo. Así llegas a tu fecha límite con un sistema estable y presentable.',
      },
      {
        q: '¿Cómo agendo mi primera sesión?',
        a: 'Toca el botón de WhatsApp de abajo y cuéntanos en 2 renglones de qué trata tu proyecto. Ahí mismo acordamos el horario.',
      },
    ],
    bottomCtaTitle: '¿Tu proyecto está atorado? Cuéntanos qué pasa.',
    bottomCtaSub:
      'Mándanos un WhatsApp con el tema de tu tesis, estadía o proyecto y lo revisamos juntos.',
    bottomCtaBtn: 'Hablar con un ingeniero por WhatsApp',
  },
  en: {
    breadcrumb: '1-on-1 mentoring',
    stackEyebrow: 'What we cover',
    stackTitle: 'What we guide you through step by step',
    stackSubtitle:
      'We work directly on your project. That way it runs properly and you understand every line before you present.',
    stackAreas: [
      {
        icon: Code2,
        title: 'Web and mobile',
        text: 'React, Vite, Tailwind CSS, JavaScript, HTML, and CSS. Plus REST APIs and Android apps.',
      },
      {
        icon: FileCode2,
        title: 'Backend, APIs, and AI',
        text: 'Laravel, PHP, Node.js, and Python (FastAPI, Flask, Playwright). Role-based logins, PDF or Excel reports, and OpenAI, Claude, or Gemini.',
      },
      {
        icon: Database,
        title: 'Databases and live hosting',
        text: 'Tables and queries in MySQL, PostgreSQL, or SQL Server, Docker containers, and deployment to a live server with your domain.',
      },
      {
        icon: GraduationCap,
        title: 'Thesis document and defense',
        text: 'Code structure diagrams (MVC), use cases, and entity-relationship models. We also rehearse the questions your committee may ask.',
      },
    ],
    howEyebrow: 'How sessions work',
    howTitle: 'How your mentoring works in 4 steps',
    howSteps: [
      {
        num: '01',
        title: 'Message us on WhatsApp',
        text: 'Tell us what you study, your language, your deadline, and where you are stuck.',
      },
      {
        num: '02',
        title: 'Live 1-on-1 screen share',
        text: 'We join Meet or Zoom to inspect your code, fix bugs, and build the next modules with you.',
      },
      {
        num: '03',
        title: 'Clear walkthrough of each module',
        text: 'We explain how the backend, database, and screens connect so you can answer committee questions.',
      },
      {
        num: '04',
        title: 'Live project ready to show',
        text: 'We test every flow with you and align the app with your written thesis or capstone report.',
      },
    ],
    faqEyebrow: 'Common questions',
    faqTitle: 'Frequently asked questions about mentoring',
    faqs: [
      {
        q: 'What if I already started my project and it is full of bugs?',
        a: 'That is the most common case. We inspect what you have, fix the root bugs, and tidy up your files so you keep your progress.',
      },
      {
        q: 'Will you explain how the code works in case my professor asks?',
        a: 'Yes, that is the whole point. We walk through what each file does, how data reaches the database, and common defense questions.',
      },
      {
        q: 'Can you also help align my written thesis or capstone document?',
        a: 'Yes. We check that your technical scope, ER diagrams, code structure (MVC), and screenshots match what your system actually does.',
      },
      {
        q: 'What if my deadline or defense is very soon?',
        a: 'We focus on the core flows you need for your live demo. That way you reach your deadline with a stable, working system.',
      },
      {
        q: 'How do I book my first session?',
        a: 'Tap the WhatsApp button below and send us 2 lines about your project. We will pick a time slot right there.',
      },
    ],
    bottomCtaTitle: 'Stuck on your project? Tell us what is happening.',
    bottomCtaSub:
      'Send us a WhatsApp message with your thesis, capstone, or coding topic and we will review it together.',
    bottomCtaBtn: 'Chat with an engineer on WhatsApp',
  },
}

export default function MentoriasPage() {
  const { language } = useAppSettings()
  const isEn = language === 'en'
  const shouldReduceMotion = useReducedMotion()
  const [openFaq, setOpenFaq] = useState(0)
  const t = PAGE_COPY[language] ?? PAGE_COPY.es

  const whatsappHref = `${PRIMARY_WHATSAPP.href}?text=${encodeURIComponent(
    'Hola SYNX LAB, me interesa agendar una sesión de mentoría 1 a 1 para mi proyecto o tesis.'
  )}`

  return (
    <div className="pt-24 sm:pt-28">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-6">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-zinc-400"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault()
              navigate('/')
            }}
            className="inline-flex min-h-[44px] items-center hover:text-white transition-colors sm:min-h-0"
          >
            {isEn ? 'Home' : 'Inicio'}
          </a>
          <ChevronRight size={13} className="text-zinc-600" />
          <span className="text-indigo-300 font-semibold">{t.breadcrumb}</span>
        </nav>
      </div>

      {/* 1. SECCIÓN PRINCIPAL DE MENTORÍAS CON LAS 3 PESTAÑAS INTERACTIVAS */}
      <Mentorias />

      <SectionDivider />

      {/* 2. STACK Y HERRAMIENTAS EN LAS QUE TE GUIAMOS */}
      <section className="relative py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
              {t.stackEyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-5xl leading-[1.12] text-balance">
              {t.stackTitle}
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-400">
              {t.stackSubtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.stackAreas.map((area, i) => {
              const Icon = area.icon
              return (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.35,
                    delay: i * 0.06,
                    ease: 'easeOut',
                  }}
                  className="h-full"
                >
                  <SpotlightCard className="h-full rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-6 md:p-7">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/15 text-indigo-300">
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-semibold text-white">
                      {area.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                      {area.text}
                    </p>
                  </SpotlightCard>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 3. CÓMO FUNCIONA TU MENTORÍA EN 4 PASOS */}
      <section className="relative py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
              {t.howEyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-5xl leading-[1.12] text-balance">
              {t.howTitle}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.howSteps.map((step) => (
              <SpotlightCard
                key={step.num}
                className="h-full rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-6 md:p-7"
              >
                <span className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center font-mono text-sm text-indigo-300 font-bold">
                  {step.num}
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                  {step.text}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 4. PREGUNTAS FRECUENTES DE ESTUDIANTES Y DEVS */}
      <section className="relative py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
              {t.faqEyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-4xl leading-[1.12]">
              {t.faqTitle}
            </h2>
          </div>

          <div className="mt-10 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] overflow-hidden">
            {t.faqs.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={item.q}
                  className="transition-colors hover:bg-white/[0.02]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-medium text-white">
                      {item.q}
                    </span>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className={`shrink-0 text-zinc-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-champagne' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-sm sm:text-base leading-relaxed text-zinc-300">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 5. CTA FINAL DIRECTO A WHATSAPP */}
      <section id="contact" className="relative py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <SpotlightCard className="rounded-3xl bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.6)] p-8 sm:p-12 text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white text-balance">
              {t.bottomCtaTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-300">
              {t.bottomCtaSub}
            </p>
            <div className="mt-8 flex justify-center">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/20 px-7 py-4 text-base font-semibold text-white transition-all hover:border-emerald-400/70 hover:bg-emerald-500/30"
              >
                <WhatsAppSvg className="h-5 w-5 text-emerald-400" />
                <span>{t.bottomCtaBtn}</span>
                <ArrowRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>
            </div>
          </SpotlightCard>
        </div>
      </section>
    </div>
  )
}
