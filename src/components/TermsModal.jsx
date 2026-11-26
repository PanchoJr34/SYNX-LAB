import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X, Shield, ExternalLink, ArrowRight } from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'
import { navigate } from '../router'

const TERMS_CONTENT = {
  es: {
    badge: 'Marco legal y de servicios',
    title: 'Términos y Condiciones',
    updated: 'Última actualización: agosto de 2026',
    fullPageBtn: 'Abrir en página completa',
    closeBtn: 'Cerrar ventana',
    sections: [
      {
        h: '1. Aceptación de los Términos',
        p: 'Al acceder o usar el sitio web de SYNX LAB ("el Sitio") y sus servicios, aceptas quedar sujeto a estos Términos y Condiciones. Si no estás de acuerdo, te pedimos no utilizar el Sitio ni contratar nuestros servicios.',
      },
      {
        h: '2. Descripción del Servicio',
        p: 'SYNX LAB es una firma de ingeniería de software con sede en Morelos, México, que ofrece desarrollo de software a la medida, infraestructura en la nube, automatización industrial, mentoría académica y servicios presenciales de instalación de TI y seguridad (cámaras, redes y cómputo) exclusivamente dentro del estado de Morelos. La disponibilidad de un servicio específico puede variar según el alcance del proyecto y la ubicación del cliente.',
      },
      {
        h: '3. Cotizaciones y Contratación',
        p: 'La información enviada a través del formulario de contacto constituye una solicitud de cotización, no un contrato vinculante. Todo proyecto formal se rige por una propuesta técnica y un acuerdo de servicios independiente, firmado por ambas partes, donde se detallan alcance, entregables, tiempos y condiciones de pago.',
      },
      {
        h: '4. Propiedad Intelectual',
        p: 'El contenido del Sitio (marca, logotipo, textos, gráficos y código de la interfaz) es propiedad de SYNX LAB y está protegido por las leyes de propiedad intelectual aplicables en México. La propiedad intelectual del software desarrollado para un cliente específico se transfiere conforme a lo estipulado en el contrato de servicios correspondiente.',
      },
      {
        h: '5. Servicios Presenciales en Morelos',
        p: 'Los servicios de instalación física (CCTV, cableado estructurado, cómputo) están disponibles exclusivamente para clientes ubicados dentro del estado de Morelos, México (incluyendo Jiutepec, Cuernavaca y alrededores). Cualquier visita técnica fuera de esta cobertura requiere una cotización especial y no está garantizada.',
      },
      {
        h: '6. Limitación de Responsabilidad',
        p: 'SYNX LAB no será responsable por daños indirectos, incidentales o consecuentes derivados del uso del Sitio. Nuestra responsabilidad por cualquier proyecto contratado se limita a lo expresamente pactado en el contrato de servicios correspondiente.',
      },
      {
        h: '7. Modificaciones',
        p: 'Podemos actualizar estos Términos en cualquier momento. Los cambios entran en vigor al publicarse en esta página. El uso continuado del Sitio después de una actualización constituye aceptación de los nuevos términos.',
      },
      {
        h: '8. Contacto y Consultas',
        p: 'Para dudas sobre estos Términos o para solicitar una propuesta formal, contáctanos a través de nuestro formulario o directamente por WhatsApp.',
      },
    ],
  },
  en: {
    badge: 'Legal & Service Framework',
    title: 'Terms and Conditions',
    updated: 'Last updated: August 2026',
    fullPageBtn: 'Open as full page',
    closeBtn: 'Close window',
    sections: [
      {
        h: '1. Acceptance of Terms',
        p: 'By accessing or using the SYNX LAB website ("the Site") and its services, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use the Site or engage our services.',
      },
      {
        h: '2. Service Description',
        p: 'SYNX LAB is a software engineering firm based in Morelos, Mexico, offering custom software development, cloud infrastructure, industrial automation, academic mentorship, and on-site IT & security installation services (cameras, networking, and computers) exclusively within Morelos state. Availability of a specific service may vary based on project scope and client location.',
      },
      {
        h: '3. Quotes and Engagement',
        p: 'Information submitted through the contact form constitutes a quote request, not a binding contract. Every formal project is governed by an independent technical proposal and services agreement, signed by both parties, detailing scope, deliverables, timelines, and payment terms.',
      },
      {
        h: '4. Intellectual Property',
        p: "The Site's content (brand, logo, copy, graphics, and interface code) is owned by SYNX LAB and protected under applicable Mexican intellectual property law. Intellectual property of software developed for a specific client transfers as stipulated in the corresponding services contract.",
      },
      {
        h: '5. On-Site Services in Morelos',
        p: 'Physical installation services (CCTV, structured cabling, computers) are available exclusively to clients located within Morelos state, Mexico (including Jiutepec, Cuernavaca, and nearby areas). Any technical visit outside this coverage requires a special quote and is not guaranteed.',
      },
      {
        h: '6. Limitation of Liability',
        p: 'SYNX LAB is not liable for indirect, incidental, or consequential damages arising from use of the Site. Our liability for any engaged project is limited to what is expressly agreed in the corresponding services contract.',
      },
      {
        h: '7. Changes',
        p: 'We may update these Terms at any time. Changes take effect once published on this page. Continued use of the Site after an update constitutes acceptance of the new terms.',
      },
      {
        h: '8. Contact & Inquiries',
        p: 'For questions regarding these Terms or formal proposals, contact us via the contact form or directly through WhatsApp.',
      },
    ],
  },
}

export default function TermsModal({ isOpen, onClose }) {
  const { language } = useAppSettings()
  const shouldReduceMotion = useReducedMotion()
  const t = TERMS_CONTENT[language] || TERMS_CONTENT.es

  useEffect(() => {
    if (!isOpen) return undefined
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  const handleGoToFullPage = (e) => {
    e.preventDefault()
    onClose()
    navigate('/terminos')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="terms-modal-title"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop with frosted blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.95, y: 16 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.95, y: 16 }
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 0.25,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative flex flex-col w-full max-w-2xl max-h-[85dvh] rounded-3xl border border-white/10 bg-[#0c0a18]/95 backdrop-blur-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_30px_rgba(168,85,247,0.18)] overflow-hidden text-left"
          >
            {/* Top specular glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-champagne/50 to-transparent"
            />

            {/* Modal Header */}
            <div className="flex items-start justify-between p-5 sm:p-6 border-b border-white/[0.08] bg-surface/50">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-2xl bg-champagne/10 border border-champagne/25 flex items-center justify-center text-champagne shrink-0">
                  <Shield size={20} />
                </div>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-champagne/80 block">
                    {t.badge}
                  </span>
                  <h2
                    id="terms-modal-title"
                    className="text-lg sm:text-xl font-bold text-white tracking-tight"
                  >
                    {t.title}
                  </h2>
                  <p className="text-xs text-silver-muted mt-0.5">{t.updated}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.closeBtn}
                className="h-11 w-11 shrink-0 rounded-full bg-white/[0.05] border border-white/10 hover:bg-white/[0.1] hover:text-white text-silver transition-colors flex items-center justify-center cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Content - Scrollable */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-6 space-y-5 text-sm text-silver/90 leading-relaxed [scrollbar-width:thin] [scrollbar-color:rgba(230,213,184,0.3)_transparent]">
              {t.sections.map((sec) => (
                <div
                  key={sec.h}
                  className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] space-y-1.5"
                >
                  <h3 className="font-semibold text-white text-sm tracking-tight flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-champagne/70" />
                    <span>{sec.h}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-silver-muted leading-relaxed pl-3.5">
                    {sec.p}
                  </p>
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 sm:p-5 border-t border-white/[0.08] bg-surface/60">
              <button
                type="button"
                onClick={handleGoToFullPage}
                className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-champagne hover:text-white transition-colors cursor-pointer sm:min-h-0"
              >
                <span>{t.fullPageBtn}</span>
                <ExternalLink size={13} />
              </button>

              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto min-h-[44px] sm:min-h-0 px-5 py-2 rounded-full bg-champagne text-obsidian text-xs font-semibold hover:brightness-105 active:scale-95 transition-all shadow-md cursor-pointer"
              >
                {t.closeBtn}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
