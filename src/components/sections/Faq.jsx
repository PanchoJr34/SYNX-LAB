import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useAppSettings } from '../../context/AppSettings'

const COPY = {
  es: {
    eyebrow: 'Preguntas frecuentes',
    heading: 'Respuestas claras antes de iniciar tu proyecto',
    subheading:
      'Resolvemos las dudas más comunes sobre tiempos de entrega, propiedad del código, integraciones con ERP, soporte y facturación.',
    items: [
      {
        q: '¿Cuánto tiempo tarda en estar listo un sistema o automatización?',
        a: 'Un script de automatización o sitio web corporativo toma entre 2 y 4 semanas. Un sistema web a la medida (como un CRM de mantenimiento o portal operativo) toma típicamente de 6 a 10 semanas. Te damos el calendario por escrito desde la propuesta.',
      },
      {
        q: '¿El código y la plataforma son míos al terminar?',
        a: 'Sí. Al finalizar te entregamos los repositorios, accesos de administrador, bases de datos y una sesión de capacitación grabada para que tu equipo pueda operarlo sin depender de nosotros.',
      },
      {
        q: '¿Pueden conectar la solución con el ERP o sistema que ya usamos?',
        a: 'Sí. Desarrollamos integraciones mediante APIs o agentes automatizados en Python (Playwright) capaces de extraer y procesar información incluso en sistemas ERP antiguos que no tienen API moderna.',
      },
      {
        q: '¿Qué pasa después del lanzamiento si necesitamos soporte o cambios?',
        a: 'Todos nuestros proyectos incluyen garantía post-lanzamiento. Después puedes administrar el sistema por tu cuenta o contratar una póliza mensual de mantenimiento, respaldos y mejoras continuas sin plazos forzosos.',
      },
      {
        q: '¿Trabajan solo en Morelos o en todo México?',
        a: 'Nuestra base está en Cuernavaca y Jiutepec, Morelos (donde atendemos presencialmente en planta y oficinas en la zona centro del país), y trabajamos de forma remota con empresas en todo México.',
      },
      {
        q: '¿Emiten factura fiscal (CFDI)?',
        a: 'Sí, todos nuestros proyectos de desarrollo, infraestructura y pólizas de soporte se facturan formalmente en México y trabajamos bajo contrato de prestación de servicios y confidencialidad (NDA).',
      },
    ],
  },
  en: {
    eyebrow: 'Frequently asked questions',
    heading: 'Clear answers before starting your project',
    subheading:
      'Answers to the most common questions regarding delivery timelines, code ownership, ERP integrations, support retainers, and invoicing.',
    items: [
      {
        q: 'How long does it take to launch a system or automation?',
        a: 'An automation script or corporate website takes 2 to 4 weeks. A custom web platform (such as a maintenance CRM or operational portal) typically takes 6 to 10 weeks. We provide a written schedule in the proposal.',
      },
      {
        q: 'Do I own the source code and platform once finished?',
        a: 'Yes. Upon completion we hand over the repositories, administrator credentials, databases, and a recorded training session so your team can operate it independently.',
      },
      {
        q: 'Can you connect the solution to the ERP or software we already use?',
        a: 'Yes. We build integrations via APIs or automated Python agents (Playwright) capable of extracting and processing data even from legacy ERP systems without modern APIs.',
      },
      {
        q: 'What happens after launch if we need support or new features?',
        a: 'Every project includes a post-launch warranty. Afterward, you can manage the platform in-house or subscribe to a monthly maintenance, backup, and continuous improvement retainer with no lock-in contracts.',
      },
      {
        q: 'Do you work only in Morelos or across all of Mexico?',
        a: 'Our engineering base is in Cuernavaca and Jiutepec, Morelos (where we provide on-site plant and office service across central Mexico), and we work remotely with companies nationwide.',
      },
      {
        q: 'Do you issue official Mexican tax invoices (CFDI)?',
        a: 'Yes, all software development, infrastructure, and support retainer projects are formally invoiced in Mexico (CFDI 4.0) under a service agreement and Non-Disclosure Agreement (NDA).',
      },
    ],
  },
}

export function Faq() {
  const { language } = useAppSettings()
  const t = COPY[language] ?? COPY.es
  const shouldReduceMotion = useReducedMotion()
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative py-20 md:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
            {t.eyebrow}
          </p>
          <h2
            id="faq-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance md:text-5xl leading-[1.12]"
          >
            {t.heading}
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-400">
            {t.subheading}
          </p>
        </motion.div>

        <div className="mt-12 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] overflow-hidden">
          {t.items.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={item.q} className="transition-colors hover:bg-white/[0.02]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer focus-visible:outline-none"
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
                      initial={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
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
  )
}

export default Faq
