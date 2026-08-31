import { motion } from 'framer-motion'
import { ArrowRight, Database, FileCode2, GaugeCircle, GitBranch, CheckCircle2, ShieldCheck } from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'

const COPY = {
  es: {
    badge: 'Track Académico NexoCore',
    titleStart: 'Mentoría Académica y ',
    titleHighlight: 'Asesoría de Titulación',
    subheadline: 'Elevando proyectos de titulación universitarios a estándares empresariales.',
    paragraph:
      'Somos el puente entre la academia y la industria. NexoCore brinda asesoría arquitectónica de alto nivel, auditoría de código y consultoría técnica para proyectos de titulación de ingeniería y tesis de TI. Construye tu proyecto final con los mismos estándares estrictos, arquitecturas escalables y buenas prácticas usadas en entornos de misión crítica.',
    badges: [
      { label: 'Arquitectura de Tesis', icon: GitBranch },
      { label: 'Refactorización de Código', icon: FileCode2 },
      { label: 'Diseño de Base de Datos', icon: Database },
      { label: 'Optimización de Desempeño', icon: GaugeCircle },
    ],
    cta: 'Aplicar a Mentoría',
    panelFile: 'thesis_api / architecture_review.py',
    panelTag: 'Code Review',
    lines: [
      { plain: 'class ThesisAPI(Base):' },
      { plain: 'def get_dataset(self, id):' },
      { plain: 'return db.query(f"...{id}")', struck: true },
      { comment: 'Auditoría NexoCore: consulta parametrizada — riesgo de inyección SQL eliminado', color: 'emerald' },
      { plain: 'return db.query(QUERY, [id])' },
      { plain: '' },
      { comment: 'Auditoría NexoCore: refactorizado a O(n log n), índice agregado en dataset_id', color: 'cyan' },
      { plain: 'def rank_results(self, rows):' },
      { plain: 'return sorted(rows, key=score, reverse=True)' },
    ],
    checklist: [
      'Normalización de base de datos (3FN)',
      'Complejidad Big-O optimizada',
      'Cobertura de pruebas ≥ 85%',
      'Documentación técnica lista para jurado',
    ],
    reviewedBy: 'Revisado por Ing. Sr. de NexoCore',
    status: 'Estado: Aprobado para Defensa',
    stats: [
      { value: '120+', label: 'Proyectos asesorados' },
      { value: '9.4', label: 'Promedio de calificación' },
      { value: '18', label: 'Universidades atendidas' },
    ],
    processLabel: 'Cómo Funciona',
    process: [
      { title: 'Diagnóstico Inicial', text: 'Revisamos tu propuesta y arquitectura actual, identificamos riesgos técnicos antes de la defensa.' },
      { title: 'Auditoría de Código', text: 'Refactorización guiada, buenas prácticas y patrones de diseño usados en producción real.' },
      { title: 'Preparación para Defensa', text: 'Simulacro de preguntas técnicas y checklist final de aprobación.' },
    ],
  },
  en: {
    badge: 'NexoCore Academic Track',
    titleStart: 'Academic Mentorship & ',
    titleHighlight: 'Capstone Advisory',
    subheadline: 'Elevating university graduation projects to enterprise standards.',
    paragraph:
      'We bridge the gap between academia and industry. NexoCore provides high-level architectural guidance, code auditing, and technical consulting for engineering capstone projects and IT theses. Build your final project with the exact same strict standards, scalable architectures, and best practices used in mission-critical environments.',
    badges: [
      { label: 'Thesis Architecture', icon: GitBranch },
      { label: 'Code Refactoring', icon: FileCode2 },
      { label: 'Database Design', icon: Database },
      { label: 'Performance Optimization', icon: GaugeCircle },
    ],
    cta: 'Apply for Mentorship',
    panelFile: 'thesis_api / architecture_review.py',
    panelTag: 'Code Review',
    lines: [
      { plain: 'class ThesisAPI(Base):' },
      { plain: 'def get_dataset(self, id):' },
      { plain: 'return db.query(f"...{id}")', struck: true },
      { comment: 'NexoCore Audit: parameterized query — SQL injection risk removed', color: 'emerald' },
      { plain: 'return db.query(QUERY, [id])' },
      { plain: '' },
      { comment: 'NexoCore Audit: refactored for O(n log n), added index on dataset_id', color: 'cyan' },
      { plain: 'def rank_results(self, rows):' },
      { plain: 'return sorted(rows, key=score, reverse=True)' },
    ],
    checklist: [
      'Database normalization (3NF)',
      'Big-O complexity optimized',
      'Test coverage ≥ 85%',
      'Documentation ready for committee',
    ],
    reviewedBy: 'Reviewed by NexoCore Sr. Engineer',
    status: 'Status: Approved for Defense',
    stats: [
      { value: '120+', label: 'Capstone projects advised' },
      { value: '9.4', label: 'Avg. defense grade' },
      { value: '18', label: 'Universities served' },
    ],
    processLabel: 'How It Works',
    process: [
      { title: 'Initial Diagnosis', text: "We review your proposal and current architecture, flagging technical risks before your defense." },
      { title: 'Code Audit', text: 'Guided refactoring, design patterns, and best practices used in real production systems.' },
      { title: 'Defense Prep', text: 'Mock technical Q&A and a final approval checklist.' },
    ],
  },
}

function CodeLine({ line }) {
  if (line.comment) {
    const color = line.color === 'cyan' ? 'text-cyan-300/90' : 'text-emerald-400/90'
    const markColor = line.color === 'cyan' ? 'text-cyan-300' : 'text-emerald-400'
    return (
      <span className={`flex items-start gap-1.5 ${color}`}>
        <span className={`mt-px shrink-0 ${markColor}`}>//</span>
        {line.comment}
      </span>
    )
  }
  return (
    <span className={line.struck ? 'text-rose-400/80 line-through decoration-rose-400/60' : 'text-slate-200'}>
      {line.plain || ' '}
    </span>
  )
}

export default function CapstoneAdvisory() {
  const { language } = useAppSettings()
  const t = COPY[language]

  return (
    <section id="mentorship" className="relative overflow-hidden bg-slate-50 px-6 py-24 dark:bg-slate-950">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(0,229,255,0.08),transparent)]" />

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:shadow-2xl dark:shadow-black/40 sm:p-16"
        >
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.15fr_1fr]">
            {/* Left: copy */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-4 py-1.5 text-[11px] font-medium uppercase tracking-wide text-cyan-600 dark:border-white/10 dark:bg-white/5 dark:text-cyan-300">
                <ShieldCheck size={13} />
                {t.badge}
              </span>

              <h2 className="mt-6 font-display text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
                {t.titleStart}
                <span className="bg-gradient-to-r from-[#00E5FF] to-emerald-400 bg-clip-text text-transparent">
                  {t.titleHighlight}
                </span>
              </h2>

              <p className="mt-4 font-display text-lg font-medium text-slate-700 dark:text-slate-300 sm:text-xl">
                {t.subheadline}
              </p>

              <p className="font-body mt-5 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-[15px]">
                {t.paragraph}
              </p>

              <div className="mt-8 flex flex-wrap gap-2.5">
                {t.badges.map((b) => {
                  const Icon = b.icon
                  return (
                    <span
                      key={b.label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-3.5 py-1.5 font-mono text-[11px] text-slate-600 backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      <Icon size={12} className="text-cyan-600 dark:text-[#00E5FF]" />
                      {b.label}
                    </span>
                  )
                })}
              </div>

              {/* Stats row */}
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6 dark:border-white/10">
                {t.stats.map((s) => (
                  <div key={s.label}>
                    <p className="font-stat text-2xl font-semibold text-slate-900 dark:text-white">{s.value}</p>
                    <p className="mt-1 text-[11px] leading-tight text-slate-500 dark:text-slate-400">{s.label}</p>
                  </div>
                ))}
              </div>

              <a
                href="#contact"
                className="group mt-10 inline-flex items-center gap-2 rounded-full border border-cyan-500/40 bg-transparent px-7 py-3.5 text-sm font-semibold text-slate-900 transition-all duration-300 hover:border-cyan-500 hover:shadow-[0_0_30px_-5px_rgba(0,229,255,0.35)] dark:border-cyan-400/40 dark:text-white dark:hover:border-cyan-300 dark:hover:shadow-[0_0_30px_-5px_rgba(0,229,255,0.45)]"
              >
                {t.cta}
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>

            {/* Right: fake code review panel */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0a0e17] shadow-2xl shadow-black/60"
            >
              <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                  <span className="ml-2 font-mono text-[10px] text-slate-500">{t.panelFile}</span>
                </div>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wide text-emerald-400">
                  {t.panelTag}
                </span>
              </div>

              <div className="overflow-x-auto p-4 font-mono text-[11px] leading-relaxed">
                {t.lines.map((line, i) => (
                  <div key={i} className="flex gap-3">
                    <span className="w-4 shrink-0 select-none text-right text-slate-700">{i + 1}</span>
                    <p className="whitespace-nowrap">
                      <CodeLine line={line} />
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 bg-white/[0.02] p-4">
                <ul className="space-y-1.5">
                  {t.checklist.map((item) => (
                    <li key={item} className="flex items-center gap-2 font-mono text-[10.5px] text-slate-400">
                      <CheckCircle2 size={12} className="shrink-0 text-emerald-400" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3">
                  <span className="font-mono text-[10px] text-slate-500">{t.reviewedBy}</span>
                  <motion.span
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                    className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-400"
                  >
                    {t.status}
                  </motion.span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Process */}
          <div className="mt-16 border-t border-slate-200 pt-12 dark:border-white/10">
            <p className="mb-8 text-center font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-500">
              {t.processLabel}
            </p>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {t.process.map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <span className="font-stat text-xs font-semibold text-cyan-600 dark:text-[#00E5FF]">
                    0{i + 1}
                  </span>
                  <h3 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="font-body mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {step.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
