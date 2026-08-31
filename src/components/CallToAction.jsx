import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'
import FloatingShapes from './FloatingShapes'
import Logo3D from './Logo3D'

const CONTACT_EMAIL = 'hola@nexocore.dev'

const BUDGETS = ['$5K – 15K', '$15K – 50K', '$50K – 150K', '$150K+']

const PROJECT_TYPES = {
  es: ['Desarrollo ERP', 'App Móvil', 'IoT Industrial', 'Infraestructura Cloud', '3D y Unity', 'Videojuegos (Roblox)', 'Invitaciones Digitales'],
  en: ['ERP Development', 'Mobile App', 'Industrial IoT', 'Cloud Infrastructure', '3D & Unity', 'Game Development (Roblox)', 'Digital Invitations'],
}

const COPY = {
  es: {
    heading: 'Hablemos de tu Proyecto',
    subheading: 'Diseñemos la Solución Correcta.',
    description: 'Escríbenos y te responderemos en menos de 24 horas con un plan técnico claro.',
    name: 'Nombre completo',
    email: 'Correo de empresa',
    budgetLabel: 'Rango de Presupuesto',
    typeLabel: 'Tipo de Proyecto',
    message: 'Cuéntanos qué necesitas construir',
    send: 'Enviar Consulta',
    subject: 'Consulta de proyecto',
    newContact: 'Nuevo contacto',
  },
  en: {
    heading: "Let's Talk About Your Project",
    subheading: "Let's Engineer the Right Solution.",
    description: "Reach out and we'll get back to you within 24 hours with a clear technical plan.",
    name: 'Full Name',
    email: 'Company Email',
    budgetLabel: 'Budget Range',
    typeLabel: 'Project Type',
    message: 'Tell us what you need to build',
    send: 'Submit Inquiry',
    subject: 'Project inquiry',
    newContact: 'New contact',
  },
}

function MagneticSubmit({ children }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 200, damping: 15 })
  const springY = useSpring(y, { stiffness: 200, damping: 15 })

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    x.set(((e.clientX - rect.left) / rect.width - 0.5) * 24)
    y.set(((e.clientY - rect.top) / rect.height - 0.5) * 16)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.button
      ref={ref}
      type="submit"
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      style={{ x: springX, y: springY }}
      className="group mx-auto mt-2 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00E5FF] to-blue-600 px-8 py-3.5 text-sm font-semibold text-slate-950 shadow-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-cyan-500/25"
    >
      {children}
    </motion.button>
  )
}

export default function CallToAction() {
  const { language } = useAppSettings()
  const t = COPY[language]
  const types = PROJECT_TYPES[language]
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [budget, setBudget] = useState(1)
  const [selectedTypes, setSelectedTypes] = useState([])

  const handleChange = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }))

  const toggleType = (type) =>
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((x) => x !== type) : [...prev, type]
    )

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`${t.subject} — ${form.name || t.newContact}`)
    const body = encodeURIComponent(
      `${t.name}: ${form.name}\n${t.email}: ${form.email}\n${t.budgetLabel}: ${BUDGETS[budget]}\n${t.typeLabel}: ${selectedTypes.join(', ') || '—'}\n\n${form.message}`
    )
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#020617] p-8 shadow-2xl sm:p-12"
      >
        <FloatingShapes />
        <div className="animate-breathe pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-500/25 blur-3xl" />

        <div className="relative mb-10 text-center">
          <Logo3D size={110} />
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {t.heading}
          </h2>
          <p className="mt-2 text-lg font-medium text-cyan-300">{t.subheading}</p>
          <p className="mt-3 text-slate-400">{t.description}</p>
        </div>

        <form onSubmit={handleSubmit} className="relative mx-auto grid max-w-xl gap-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              required
              type="text"
              placeholder={t.name}
              value={form.name}
              onChange={handleChange('name')}
              className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-slate-500 focus:border-cyan-400/50 focus:shadow-[0_0_0_3px_rgba(0,229,255,0.1)]"
            />
            <input
              required
              type="email"
              placeholder={t.email}
              value={form.email}
              onChange={handleChange('email')}
              className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-slate-500 focus:border-cyan-400/50 focus:shadow-[0_0_0_3px_rgba(0,229,255,0.1)]"
            />
          </div>

          {/* Budget range — simulated slider */}
          <div>
            <p className="mb-2.5 text-[10px] font-medium uppercase tracking-widest text-slate-500">
              {t.budgetLabel}
            </p>
            <div className="relative">
              <div className="h-1.5 w-full rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#00E5FF] to-blue-600"
                  animate={{ width: `${((budget + 1) / BUDGETS.length) * 100}%` }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              </div>
              <div className="mt-2 flex justify-between">
                {BUDGETS.map((label, i) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setBudget(i)}
                    className="flex flex-col items-center gap-1"
                  >
                    <span
                      className={`h-2.5 w-2.5 rounded-full border transition-colors ${
                        i <= budget ? 'border-cyan-400 bg-cyan-400' : 'border-white/20 bg-white/10'
                      }`}
                    />
                    <span className={`text-[9px] ${i === budget ? 'text-cyan-300' : 'text-slate-500'}`}>
                      {label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Project type — interactive glass badges */}
          <div>
            <p className="mb-2.5 text-[10px] font-medium uppercase tracking-widest text-slate-500">
              {t.typeLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {types.map((type) => {
                const selected = selectedTypes.includes(type)
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => toggleType(type)}
                    className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium backdrop-blur-md transition-all duration-200 ${
                      selected
                        ? 'border-cyan-400/60 bg-cyan-400/10 text-cyan-300 shadow-[0_0_16px_0_rgba(0,229,255,0.2)]'
                        : 'border-white/10 bg-white/5 text-slate-400 hover:border-white/20 hover:text-slate-200'
                    }`}
                  >
                    {selected && <Check size={12} />}
                    {type}
                  </button>
                )
              })}
            </div>
          </div>

          <textarea
            required
            rows={4}
            placeholder={t.message}
            value={form.message}
            onChange={handleChange('message')}
            className="resize-none rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-slate-500 focus:border-cyan-400/50 focus:shadow-[0_0_0_3px_rgba(0,229,255,0.1)]"
          />

          <MagneticSubmit>
            {t.send}
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </MagneticSubmit>
        </form>
      </motion.div>
    </section>
  )
}
