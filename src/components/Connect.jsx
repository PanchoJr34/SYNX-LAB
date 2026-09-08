import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'
import { WHATSAPP_NUMBERS } from '../whatsapp'

const COPY = {
  es: {
    heading: 'Hablemos por WhatsApp',
    subheading: 'La forma más directa de contactarnos. Respondemos personalmente.',
  },
  en: {
    heading: "Let's Talk on WhatsApp",
    subheading: "The most direct way to reach us. We reply personally.",
  },
}

export default function Connect() {
  const { language } = useAppSettings()
  const t = COPY[language]

  return (
    <section className="relative mx-auto max-w-4xl px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
        className="mx-auto mb-8 max-w-xl text-center"
      >
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          {t.heading}
        </h2>
        <p className="mt-3 text-slate-600 dark:text-slate-400">{t.subheading}</p>
      </motion.div>

      <div className="flex flex-wrap items-center justify-center gap-4">
        {WHATSAPP_NUMBERS.map((num) => (
          <a
            key={num.href}
            href={num.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors duration-200 hover:border-emerald-400/60 hover:text-emerald-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:text-emerald-400"
          >
            <MessageCircle size={17} className="text-emerald-500" />
            {num.label}
          </a>
        ))}
      </div>
    </section>
  )
}
