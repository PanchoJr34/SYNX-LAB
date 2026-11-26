import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { navigateToHash } from '../router'

export default function ScrollToTop() {
  const [scrolled, setScrolled] = useState(false)
  const [footerInView, setFooterInView] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const toggleVisibility = () => {
      // Móvil: solo tras ~1.5 pantallas; md+: umbral corto.
      const threshold = mq.matches ? 300 : window.innerHeight * 1.5
      setScrolled(window.scrollY > threshold)
    }
    toggleVisibility()
    window.addEventListener('scroll', toggleVisibility, { passive: true })
    window.addEventListener('resize', toggleVisibility)
    return () => {
      window.removeEventListener('scroll', toggleVisibility)
      window.removeEventListener('resize', toggleVisibility)
    }
  }, [])

  useEffect(() => {
    let current = null
    const io = new IntersectionObserver(([entry]) => setFooterInView(entry.isIntersecting), {
      threshold: 0,
    })
    const attach = () => {
      const footer = document.querySelector('footer')
      if (footer === current) return
      if (current) io.unobserve(current)
      current = footer
      if (footer) io.observe(footer)
      else setFooterInView(false)
    }
    attach()
    const mo = new MutationObserver(attach)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      mo.disconnect()
      io.disconnect()
    }
  }, [])

  const isVisible = scrolled && !footerInView

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={(e) => navigateToHash('#top')(e)}
          className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] left-[calc(1.25rem+env(safe-area-inset-left,0px))] z-40 hidden h-11 w-11 min-h-11 min-w-11 items-center justify-center glass rounded-full border hairline text-indigo-300 md:flex shadow-lg shadow-black/40 hover:text-white md:bottom-[calc(5.5rem+env(safe-area-inset-bottom,0px))] md:left-auto md:right-[calc(1.25rem+env(safe-area-inset-right,0px))]"
          aria-label="Volver arriba"
        >
          <ArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
