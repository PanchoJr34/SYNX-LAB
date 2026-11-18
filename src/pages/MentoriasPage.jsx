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
    stackEyebrow: 'TECNOLOGÍAS Y DEFENSA ACADÉMICA',
    stackTitle: 'En qué te guiamos paso a paso',
    stackSubtitle:
      'Trabajamos directo sobre tu proyecto para que funcione de verdad y entiendas cada línea que vas a presentar.',
    stackAreas: [
      {
        icon: Code2,
        title: 'Frontend, Web y Móvil',
        text: 'React, Vite, Tailwind CSS, JavaScript, HTML/CSS, consumo de APIs REST y aplicaciones Android.',
      },
      {
        icon: FileCode2,
        title: 'Backend, APIs e IA',
        text: 'Laravel, PHP, Node.js, Python (FastAPI/Flask/Playwright), logins por roles, reportes PDF/Excel y conexión con OpenAI/Claude/Gemini.',
      },
      {
        icon: Database,
        title: 'Base de Datos y Servidor Real',
        text: 'Modelado relacional en MySQL / PostgreSQL / SQL Server, contenedores Docker y subida a servidor real con dominio propio.',
      },
      {
        icon: GraduationCap,
        title: 'Documento de Tesis y Defensa',
        text: 'Diagramas de arquitectura MVC, casos de uso, modelo entidad-relación y simulacro de las preguntas que te hará el jurado.',
      },
    ],
    howEyebrow: 'DINÁMICA DE TRABAJO',
    howTitle: 'Cómo funciona tu mentoría en 4 pasos',
    howSteps: [
      {
        num: '01',
        title: 'Nos escribes por WhatsApp',
        text: 'Nos cuentas qué estás estudiando, qué lenguaje usas, para cuándo es tu entrega y en qué parte estás atorado.',
      },
      {
        num: '02',
        title: 'Sesión 1 a 1 compartiendo pantalla',
        text: 'Nos conectamos en vivo por Meet o Zoom para revisar tu código, destrabar errores y construir los módulos contigo.',
      },
      {
        num: '03',
        title: 'Explicación clara de cada módulo',
        text: 'Te explicamos cómo funciona el backend, la base de datos y el frontend para que nadie te agarre en curva al exponer.',
      },
      {
        num: '04',
        title: 'Proyecto en línea listo para presentar',
        text: 'Dejamos tu sistema corriendo sin errores y alineado con tu documento de tesis o estadía.',
      },
    ],
    faqEyebrow: 'DUDAS DE ESTUDIANTES Y DEVS',
    faqTitle: 'Preguntas frecuentes sobre las mentorías',
    faqs: [
      {
        q: '¿Qué pasa si ya tengo mi proyecto empezado pero está lleno de errores?',
        a: 'Es el caso más común. Nos conectamos contigo a revisar lo que ya llevas, corregimos los bugs de raíz y ordenamos tu estructura sin que tengas que tirar todo a la basura.',
      },
      {
        q: '¿Me enseñan cómo funciona el código por si el profesor o sinodal me pregunta?',
        a: 'Sí, ese es el objetivo principal. Te explicamos qué hace cada archivo, cómo viajan los datos a la base de datos y hacemos un repaso de las preguntas típicas de defensa.',
      },
      {
        q: '¿También me ayudan a alinear el documento escrito de mi tesis o estadía?',
        a: 'Sí. Revisamos que tu planteamiento técnico, diagramas entidad-relación, arquitectura MVC y capturas coincidan con lo que realmente hace tu sistema.',
      },
      {
        q: '¿Qué pasa si mi entrega o defensa es muy pronto?',
        a: 'Priorizamos los módulos clave que sí o sí deben funcionar en tu demostración en vivo para que llegues con un sistema estable y presentable a tu fecha límite.',
      },
      {
        q: '¿Cómo agendo mi primera sesión?',
        a: 'Haz clic en el botón de WhatsApp aquí abajo, platícanos en 2 renglones de qué trata tu proyecto y acordamos el horario que mejor te acomode.',
      },
    ],
    bottomCtaTitle: '¿Listo para destrabar tu proyecto hoy mismo?',
    bottomCtaSub:
      'Mándanos un mensaje directo por WhatsApp con el tema de tu tesis, estadía o proyecto y lo revisamos juntos.',
    bottomCtaBtn: 'Hablar con un ingeniero por WhatsApp',
  },
  en: {
    breadcrumb: '1-on-1 Mentoring',
    stackEyebrow: 'TECH STACK & THESIS DEFENSE',
    stackTitle: 'What we guide you through step by step',
    stackSubtitle:
      'We work directly on your project so it runs smoothly and you understand every single line you present.',
    stackAreas: [
      {
        icon: Code2,
        title: 'Frontend, Web & Mobile',
        text: 'React, Vite, Tailwind CSS, JavaScript, HTML/CSS, REST API integration, and Android apps.',
      },
      {
        icon: FileCode2,
        title: 'Backend, APIs & AI',
        text: 'Laravel, PHP, Node.js, Python (FastAPI/Flask/Playwright), role-based auth, PDF/Excel reports, and OpenAI/Claude/Gemini APIs.',
      },
      {
        icon: Database,
        title: 'Databases & Live Deployment',
        text: 'Relational modeling in MySQL / PostgreSQL / SQL Server, Docker containers, and deployment to a live server with a domain.',
      },
      {
        icon: GraduationCap,
        title: 'Thesis Alignment & Defense Prep',
        text: 'MVC architecture diagrams, use cases, ER models, and mock defense drills for committee questions.',
      },
    ],
    howEyebrow: 'HOW SESSIONS WORK',
    howTitle: 'How your 1-on-1 mentoring works in 4 steps',
    howSteps: [
      {
        num: '01',
        title: 'Message us on WhatsApp',
        text: 'Tell us your degree, tech stack, deadline, and where you are currently stuck.',
      },
      {
        num: '02',
        title: 'Live 1-on-1 screen-share session',
        text: 'We hop on Meet or Zoom to inspect your code, fix bugs, and build modules alongside you.',
      },
      {
        num: '03',
        title: 'Clear walkthrough of every module',
        text: 'We explain how the backend, database, and frontend connect so you can answer any professor question.',
      },
      {
        num: '04',
        title: 'Live project ready to defend',
        text: 'We leave your system running cleanly and aligned with your written thesis or capstone report.',
      },
    ],
    faqEyebrow: 'STUDENT & DEV FAQ',
    faqTitle: 'Frequently asked questions about mentoring',
    faqs: [
      {
        q: 'What if I already started my project but it is full of bugs?',
        a: 'That is the most common scenario. We review what you already have, fix the root bugs, and organize your structure without throwing away your progress.',
      },
      {
        q: 'Will you explain how the code works in case my professor quizzes me?',
        a: 'Yes—that is the core goal. We explain what each file does, how data flows to the database, and rehearse typical committee questions.',
      },
      {
        q: 'Can you also help align my written thesis or capstone document?',
        a: 'Yes. We make sure your technical scope, ER diagrams, MVC architecture, and screenshots match what your system actually does.',
      },
      {
        q: 'What if my deadline or defense is coming up very soon?',
        a: 'We prioritize the core workflows that must work during your live demo so you arrive at your deadline with a stable, working system.',
      },
      {
        q: 'How do I book my first session?',
        a: 'Click the WhatsApp button below, send us a quick summary of your project, and we will pick a time slot that fits your schedule.',
      },
    ],
    bottomCtaTitle: 'Ready to unblock your project today?',
    bottomCtaSub:
      'Send us a direct message on WhatsApp with your thesis, capstone, or coding project topic and let’s review it together.',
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
    'Hola SYNX LAB, me interesa agendar una sesión de Mentoría 1 a 1 para mi proyecto / tesis.'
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
            className="hover:text-white transition-colors"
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
