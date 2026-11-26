import { useState } from 'react'
import { useAppSettings } from '../../context/AppSettings'
import { PRIMARY_WHATSAPP } from '../../whatsapp'
import { NEED_OPTIONS } from '../../content/contactServices'
import TurningQuestionForm from '../reactbits/TurningQuestionForm'

const COPY = {
  es: {
    eyebrow: 'Empecemos por aquí',
    heading: 'Unas preguntas rápidas',
    sub: 'Responde a tu ritmo y te pasamos a WhatsApp con tu mensaje ya escrito.',
  },
  en: {
    eyebrow: 'Start here',
    heading: 'A few quick questions',
    sub: 'Answer at your own pace and we will open WhatsApp with your message already written.',
  },
}

const sanitize = (value) => (value || '').replace(/[<>]/g, '').trim()

export default function HelloSteps() {
  const { language } = useAppSettings()
  const t = COPY[language] ?? COPY.es
  const needOptions = NEED_OPTIONS[language] ?? NEED_OPTIONS.es

  const [needIdx, setNeedIdx] = useState([0])
  const [honeypot, setHoneypot] = useState('')

  const handleSubmit = ({ route, values, needIdx: picked }) => {
    if (honeypot) return

    const need =
      route === 'project'
        ? picked
            .map((i) => sanitize(needOptions[i]))
            .filter(Boolean)
            .join(', ')
        : language === 'en'
          ? 'Just saying hello'
          : 'Solo saludar'

    const lines = [
      `Hola SYNX LAB, solicito cotización y diagnóstico:`,
      `• Nombre: ${sanitize(values.name)}`,
      `• Empresa: ${sanitize(values.companyName) || 'Por definir'}`,
      `• Correo: ${sanitize(values.email)}`,
      `• Teléfono / WhatsApp: ${sanitize(values.phone)}`,
      `• Servicio de interés: ${need}`,
      '',
      `Detalles del proyecto:`,
      sanitize(values.message),
    ].join('\n')

    window.open(
      `${PRIMARY_WHATSAPP.href}?text=${encodeURIComponent(lines)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <section
      id="hola"
      aria-labelledby="hello-heading"
      className="relative py-20 md:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-400">
            {t.eyebrow}
          </p>
          <h2
            id="hello-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.12]"
          >
            {t.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-400">{t.sub}</p>
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-[#0d0d17] p-5 text-zinc-100 shadow-lg shadow-black/40 sm:p-8 md:p-10">
          <TurningQuestionForm
            language={language}
            needOptions={needOptions}
            needIdx={needIdx}
            defaultNeedIdx={0}
            onNeedIdxChange={setNeedIdx}
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              name="website_url"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute left-[-9999px] h-0 w-0 opacity-0 pointer-events-none"
            />
          </TurningQuestionForm>
        </div>
      </div>
    </section>
  )
}
