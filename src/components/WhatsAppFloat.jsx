import { MessageCircle } from 'lucide-react'
import { PRIMARY_WHATSAPP } from '../whatsapp'
import { useAppSettings } from '../context/AppSettings'

const LABEL = { es: 'Escríbenos por WhatsApp', en: 'Message us on WhatsApp' }

export default function WhatsAppFloat() {
  const { language } = useAppSettings()

  return (
    <a
      href={PRIMARY_WHATSAPP.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={LABEL[language]}
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full border hairline bg-[#25D366] text-white shadow-xl shadow-obsidian/80 transition-all duration-200 hover:scale-105 active:scale-[0.96] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne sm:h-12 sm:w-12"
    >
      <MessageCircle size={26} strokeWidth={2} className="sm:hidden" />
      <MessageCircle size={22} strokeWidth={2} className="hidden sm:block" />
    </a>
  )
}
