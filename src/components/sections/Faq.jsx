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
        a: 'Una automatización o landing page toma de 2 a 4 semanas. Un sistema a la medida como CRM, ERP o punto de venta toma de 6 a 10 semanas. Te damos el calendario por escrito desde la propuesta.',
      },
      {
        q: '¿El código y la plataforma son míos al terminar?',
        a: 'Sí. Te entregamos el código, accesos de administrador y bases de datos. También incluimos capacitación grabada para que operes todo sin depender de nosotros.',
      },
      {
        q: '¿Pueden conectar la solución con el ERP o sistema que ya usamos?',
        a: 'Sí. Conectamos tus herramientas mediante APIs o robots en Python. Podemos extraer y procesar datos incluso desde sistemas antiguos sin API.',
      },
      {
        q: '¿Qué pasa después del lanzamiento si necesitamos soporte o cambios?',
        a: 'Todos nuestros proyectos incluyen garantía tras la entrega. Después puedes administrar el sistema por tu cuenta o contratar una póliza mensual de soporte sin plazos forzosos.',
      },
      {
        q: '¿Trabajan solo en Morelos o en todo México?',
        a: 'Nuestra base está en Jiutepec y Cuernavaca. Atendemos en sitio en Morelos (Jiutepec, Cuernavaca y alrededores) y a distancia con todo México.',
      },
      {
        q: '¿Emiten factura fiscal (CFDI)?',
        a: 'Sí, facturamos todos los proyectos con CFDI en México. También firmamos contrato de servicios y acuerdo de confidencialidad (NDA) antes de empezar.',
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
        a: 'An automation script or landing page takes 2 to 4 weeks. A custom system like a CRM, ERP, or point of sale takes 6 to 10 weeks. We provide a written schedule in the proposal.',
      },
      {
        q: 'Do I own the source code and platform once finished?',
        a: 'Yes. Upon completion we hand over the source code, admin credentials, and databases. We also include recorded training so your team can operate it independently.',
      },
      {
        q: 'Can you connect the solution to the ERP or software we already use?',
        a: 'Yes. We connect your tools via APIs or Python bots. We can extract and process data even from legacy systems without modern APIs.',
      },
      {
        q: 'What happens after launch if we need support or new features?',
        a: 'Every project includes a post-launch warranty. Afterward, you can manage the platform yourself or subscribe to a monthly maintenance retainer with no lock-in contracts.',
      },
      {
        q: 'Do you work only in Morelos or across all of Mexico?',
        a: 'Our engineering base is in Jiutepec and Cuernavaca. We provide on-site service in Morelos (Jiutepec, Cuernavaca, and nearby areas) and work remotely across Mexico.',
      },
      {
        q: 'Do you issue official Mexican tax invoices (CFDI)?',
        a: 'Yes, all projects are formally invoiced in Mexico with CFDI. We work under a formal service agreement and a Non-Disclosure Agreement (NDA).',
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
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-400"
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
