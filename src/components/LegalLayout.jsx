import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import Backdrop from './backdrop/Backdrop'
import Navbar from './Navbar'
import Footer from './Footer'
import { Link } from '../router'
import { useAppSettings } from '../context/AppSettings'

const BACK_LABEL = { es: 'Volver al inicio', en: 'Back to home' }

export default function LegalLayout({ title, updated, children }) {
  const { language } = useAppSettings()

  return (
    <div className="relative min-h-screen overflow-x-hidden text-silver">
      <Backdrop />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[600px] bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(124,58,237,0.18)_0%,transparent_70%)]"
      />
      <Navbar />

      <main className="relative px-6 pb-24 pt-40 sm:pt-48">
        <div className="mx-auto max-w-3xl">
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-champagne transition-colors hover:text-champagne-deep"
          >
            <ArrowLeft size={15} />
            {BACK_LABEL[language]}
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-display text-3xl font-bold tracking-tight text-silver sm:text-4xl">
              {title}
            </h1>
            <p className="mt-2 font-mono text-xs text-silver-muted">{updated}</p>

            <div className="font-body prose-legal mt-10 space-y-8 text-sm leading-relaxed text-silver-muted sm:text-[15px] [&_h2]:font-display [&_h2]:text-silver [&_a]:text-champagne [&_a]:underline [&_a:hover]:text-champagne-deep">
              {children}
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
