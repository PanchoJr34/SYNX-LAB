import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useAppSettings } from '../../context/AppSettings'
import { Link } from '../../router'
import AutoVideo from '../reactbits/AutoVideo'

const SHOWCASE_ITEMS = {
  es: {
    eyebrow: 'Así se ven funcionando',
    title: 'Nuestros sistemas en acción',
    subtitle:
      'Así se ven algunos de los sistemas que hicimos, tal como los usan nuestros clientes.',
    ctaLabel: 'Ver servicio',
    items: [
      {
        id: 'video-sistemas',
        title: 'Sistemas para tu negocio o tu planta',
        description:
          'Órdenes, producción y bitácoras que tu equipo registra desde la tableta o la computadora.',
        video: '/videos/sistemas.webm',
        poster: '/images/services/srv-software.webp',
        to: '/servicios/software-a-la-medida',
      },
      {
        id: 'video-bots',
        title: 'Bots de WhatsApp que atienden solos',
        description:
          'Contesta preguntas frecuentes, comparte precios y agenda citas mientras tú atiendes el negocio.',
        video: '/videos/bots-whatsapp.mp4',
        poster: '/images/services/srv-ia.webp',
        to: '/servicios/automatizacion-ia',
      },
      {
        id: 'video-nubes',
        title: 'Tu sistema en la nube',
        description:
          'Tu sistema alojado en la nube, con respaldos periódicos y acceso desde donde estés.',
        video: '/videos/nubes.webm',
        poster: '/images/services/srv-infra.webp',
        to: '/servicios/infraestructura-iso-9001',
      },
    ],
  },
  en: {
    eyebrow: 'See them in action',
    title: 'Our systems in action',
    subtitle:
      'Here is how some of the systems we built look, just as our clients use them.',
    ctaLabel: 'View service',
    items: [
      {
        id: 'video-sistemas',
        title: 'Systems for your business or plant',
        description:
          'Orders, production and logs your team records from a tablet or a computer.',
        video: '/videos/sistemas.webm',
        poster: '/images/services/srv-software.webp',
        to: '/servicios/software-a-la-medida',
      },
      {
        id: 'video-bots',
        title: 'WhatsApp bots that answer on their own',
        description:
          'It answers common questions, shares prices and books appointments while you run your business.',
        video: '/videos/bots-whatsapp.mp4',
        poster: '/images/services/srv-ia.webp',
        to: '/servicios/automatizacion-ia',
      },
      {
        id: 'video-nubes',
        title: 'Your system in the cloud',
        description:
          'Your system hosted in the cloud, with regular backups and access from anywhere.',
        video: '/videos/nubes.webm',
        poster: '/images/services/srv-infra.webp',
        to: '/servicios/infraestructura-iso-9001',
      },
    ],
  },
}

export default function VideoShowcase() {
  const { language } = useAppSettings()
  const content = SHOWCASE_ITEMS[language] ?? SHOWCASE_ITEMS.es

  return (
    <section
      id="en-accion"
      aria-labelledby="en-accion-heading"
      className="relative py-20 md:py-24 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="max-w-2xl text-left"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-indigo-400">
            {content.eyebrow}
          </p>
          <h2
            id="en-accion-heading"
            className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight"
          >
            {content.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-400 leading-relaxed">
            {content.subtitle}
          </p>
        </motion.div>

        <div className="mt-12 flex flex-col gap-8 md:gap-10">
          {content.items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: index * 0.08,
                ease: 'easeOut',
              }}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d17] shadow-2xl transition-colors hover:border-white/20"
            >
              {/* Contenedor del video con proporción 10:3 sin recorte */}
              <div className="relative aspect-[10/3] w-full overflow-hidden bg-black/80 border-b border-white/[0.06]">
                <AutoVideo
                  src={item.video}
                  poster={item.poster}
                  fit="contain"
                  aspectRatio="10/3"
                  className="h-full w-full"
                  videoClassName="h-full w-full object-contain"
                  imgClassName="h-full w-full object-contain"
                />
              </div>

              {/* Pie de video con título, descripción y enlace */}
              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7 md:p-8">
                <div className="max-w-3xl">
                  <h3 className="font-display text-lg sm:text-xl md:text-2xl font-semibold text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="shrink-0 pt-1 sm:pt-0">
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-400 transition-colors group-hover:text-indigo-300"
                  >
                    <span>{content.ctaLabel}</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
