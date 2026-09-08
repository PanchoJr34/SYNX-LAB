import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import GlowBackground from './GlowBackground'
import NetworkBackground from './NetworkBackground'
import Navbar from './Navbar'
import Footer from './Footer'
import { Link } from '../router'
import { useAppSettings } from '../context/AppSettings'

const BACK_LABEL = { es: 'Volver al inicio', en: 'Back to home' }

export default function LegalLayout({ title, updated, children }) {
  const { language } = useAppSettings()

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white transition-colors duration-300 dark:bg-[#050505]">
      <GlowBackground />
      <NetworkBackground />
      <Navbar />

      <main className="relative px-6 pb-24 pt-40 sm:pt-48">
        <div className="mx-auto max-w-3xl">
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            <ArrowLeft size={15} />
            {BACK_LABEL[language]}
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-display text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {title}
            </h1>
            <p className="mt-2 font-mono text-xs text-slate-500 dark:text-slate-500">{updated}</p>

            <div className="font-body prose-legal mt-10 space-y-8 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-[15px]">
              {children}
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
