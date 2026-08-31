import { motion } from 'framer-motion'
import { useAppSettings } from '../context/AppSettings'

const ICONS = {
  linkedin: (
    <path d="M6.94 8.5H3.56V21h3.38V8.5ZM5.25 3a1.96 1.96 0 1 0 0 3.92A1.96 1.96 0 0 0 5.25 3ZM20.5 21h-3.37v-6.06c0-1.44-.03-3.3-2.02-3.3-2.02 0-2.33 1.58-2.33 3.2V21H9.4V8.5h3.24v1.7h.05c.45-.85 1.56-1.75 3.2-1.75 3.42 0 4.05 2.25 4.05 5.18V21Z" />
  ),
  instagram: (
    <path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.97.24 2.43.4a4.9 4.9 0 0 1 1.77 1.15 4.9 4.9 0 0 1 1.15 1.77c.16.46.35 1.26.4 2.43.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.97-.4 2.43a4.9 4.9 0 0 1-1.15 1.77 4.9 4.9 0 0 1-1.77 1.15c-.46.16-1.26.35-2.43.4-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.97-.24-2.43-.4a4.9 4.9 0 0 1-1.77-1.15 4.9 4.9 0 0 1-1.15-1.77c-.16-.46-.35-1.26-.4-2.43C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.24-1.97.4-2.43a4.9 4.9 0 0 1 1.15-1.77A4.9 4.9 0 0 1 5.6 1.8c.46-.16 1.26-.35 2.43-.4C9.3 1.34 9.68 1.33 12 1.33Zm0 3.08a6.62 6.62 0 1 0 0 13.24 6.62 6.62 0 0 0 0-13.24Zm0 10.92a4.3 4.3 0 1 1 0-8.6 4.3 4.3 0 0 1 0 8.6ZM17.9 5.5a1.55 1.55 0 1 1-3.1 0 1.55 1.55 0 0 1 3.1 0Z" />
  ),
  whatsapp: (
    <path d="M17.5 14.4c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.08-.3-.15-1.28-.47-2.43-1.5a9.1 9.1 0 0 1-1.68-2.08c-.18-.3-.02-.46.13-.61.14-.14.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.65-.94-2.26-.25-.6-.5-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.03-1.05 2.5 0 1.48 1.08 2.9 1.23 3.1.15.2 2.12 3.24 5.15 4.54.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.07-.13-.27-.2-.57-.35ZM12.02 2a10 10 0 0 0-8.62 15.03L2 22l5.1-1.34A10 10 0 1 0 12.02 2Zm0 18.13a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.03.8.8-2.95-.2-.3a8.13 8.13 0 1 1 6.86 3.76Z" />
  ),
  facebook: (
    <path d="M22 12a10 10 0 1 0-11.5 9.95v-7.04H7.9V12h2.6V9.8c0-2.57 1.53-4 3.87-4 1.12 0 2.3.2 2.3.2v2.53h-1.3c-1.28 0-1.68.8-1.68 1.62V12h2.86l-.46 2.91h-2.4v7.04A10 10 0 0 0 22 12Z" />
  ),
  tiktok: (
    <path d="M16.6 2h-3.2v13.7a3.1 3.1 0 1 1-2.2-2.97v-3.28a6.4 6.4 0 1 0 5.4 6.32V8.6a8 8 0 0 0 4.6 1.46V6.8a4.85 4.85 0 0 1-4.6-4.8Z" />
  ),
  x: (
    <path d="M18.9 2.2h3.3l-7.2 8.2 8.5 11.4h-6.6l-5.2-6.8-5.9 6.8H2.5l7.7-8.8L2 2.2h6.8l4.7 6.2 5.4-6.2Zm-1.2 17.7h1.8L7.4 4h-2l12.3 15.9Z" />
  ),
}

const NETWORKS = [
  { key: 'linkedin', handle: '@NexoCore', color: '#0A66C2', href: 'https://linkedin.com/company/nexocore' },
  { key: 'instagram', handle: '@NexoCore', color: '#E1306C', href: 'https://instagram.com/nexocore' },
  { key: 'whatsapp', handle: '@NexoCore', color: '#25D366', href: 'https://wa.me/525500000000' },
  { key: 'facebook', handle: '@NexoCore', color: '#0866FF', href: 'https://facebook.com/nexocore' },
  { key: 'tiktok', handle: '@NexoCore', color: '#00F2EA', href: 'https://tiktok.com/@nexocore' },
  { key: 'x', handle: '@NexoCore', color: '#00E5FF', href: 'https://x.com/nexocore' },
]

const COPY = {
  es: { heading: 'Conecta con Nosotros', subheading: 'Síguenos y mantente al día con nuestra ingeniería.' },
  en: { heading: 'Connect With Us', subheading: 'Follow along and stay up to date with our engineering.' },
}

export default function Connect() {
  const { language } = useAppSettings()
  const t = COPY[language]

  return (
    <section className="relative mx-auto max-w-6xl px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className="mx-auto mb-10 max-w-xl text-center"
      >
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          {t.heading}
        </h2>
        <p className="mt-3 text-slate-600 dark:text-slate-400">{t.subheading}</p>
      </motion.div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {NETWORKS.map((net, i) => (
          <motion.a
            key={net.key}
            href={net.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="group flex flex-col items-center gap-2 rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 dark:border-white/10 dark:bg-white/5 dark:shadow-none"
            style={{ '--brand': net.color }}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6 fill-slate-500 transition-colors duration-300 group-hover:fill-[var(--brand)] dark:fill-slate-400"
            >
              {ICONS[net.key]}
            </svg>
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{net.handle}</span>
          </motion.a>
        ))}
      </div>
    </section>
  )
}
