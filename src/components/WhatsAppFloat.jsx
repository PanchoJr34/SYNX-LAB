import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { PRIMARY_WHATSAPP } from '../whatsapp'
import { useAppSettings } from '../context/AppSettings'

const LABEL = { es: 'Escríbenos por WhatsApp', en: 'Message us on WhatsApp' }

// True mientras el <footer> de la página esté en pantalla (se re-engancha si la ruta cambia de footer).
function useFooterInView() {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    let current = null
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0,
    })
    const attach = () => {
      const footer = document.querySelector('footer')
      if (footer === current) return
      if (current) io.unobserve(current)
      current = footer
      if (footer) io.observe(footer)
      else setInView(false)
    }
    attach()
    const mo = new MutationObserver(attach)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      mo.disconnect()
      io.disconnect()
    }
  }, [])

  return inView
}

export default function WhatsAppFloat() {
  const { language } = useAppSettings()
  const footerInView = useFooterInView()

  return (
    <a
      href={PRIMARY_WHATSAPP.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={LABEL[language]}
      tabIndex={footerInView ? -1 : undefined}
      aria-hidden={footerInView || undefined}
      className={`fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] right-[calc(1.25rem+env(safe-area-inset-right,0px))] z-50 flex h-[52px] w-[52px] items-center justify-center rounded-full border hairline bg-[#25D366] text-white shadow-xl shadow-obsidian/80 transition-[transform,opacity] duration-200 hover:scale-105 active:scale-[0.96] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne sm:h-12 sm:w-12 ${
        footerInView ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <MessageCircle size={26} strokeWidth={2} className="sm:hidden" />
      <MessageCircle size={22} strokeWidth={2} className="hidden sm:block" />
    </a>
  )
}
