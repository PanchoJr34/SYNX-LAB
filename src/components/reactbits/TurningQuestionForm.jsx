import { Fragment, memo, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import './TurningQuestionForm.css'

/* ------------------------------------------------------------------ */
/* Textos                                                              */
/* ------------------------------------------------------------------ */

const UI = {
  es: {
    intro: '¿Qué te trae por aquí?',
    quote: 'Quiero cotizar un proyecto',
    hello: 'Solo saludar',
    q: {
      name: '¿Cómo te llamas?',
      companyName: '¿En qué empresa trabajas?',
      needs: '¿Qué te interesa cotizar?',
      messageProject: 'Cuéntanos qué necesitas.',
      messageQuick: '¿Qué tienes en mente?',
      email: '¿A qué correo te escribimos?',
      phone: '¿Cuál es tu WhatsApp o teléfono?',
    },
    ph: {
      name: 'Tu nombre',
      companyName: 'Opcional',
      messageProject: 'Cuéntanos qué proceso, tienda o sistema necesitas',
      messageQuick: 'Escribe tu mensaje',
      email: 'correo@tuempresa.com',
      phone: '777 000 0000',
    },
    err: {
      name: 'Escribe tu nombre para continuar.',
      needs: 'Elige al menos un servicio.',
      message: 'Cuéntanos un poco para continuar.',
      emailEmpty: 'Escribe tu email para continuar.',
      emailBad: 'Revisa el formato del email, por ejemplo nombre@empresa.com.',
      phoneEmpty: 'Escribe tu WhatsApp o teléfono para continuar.',
      phoneBad: 'Escribe un número válido, con al menos 7 dígitos.',
    },
    back: 'Atrás',
    next: 'Siguiente',
    send: 'Enviar por WhatsApp',
    step: 'Paso',
    of: 'de',
    doneProject: 'Mucho gusto.',
    doneQuick: 'Gracias por saludar.',
    restart: 'Empezar de nuevo',
  },
  en: {
    intro: 'What brings you here?',
    quote: 'I want a quote',
    hello: 'Just say hello',
    q: {
      name: "What's your name?",
      companyName: 'Where do you work?',
      needs: 'What would you like a quote for?',
      messageProject: 'Tell us what you need.',
      messageQuick: 'What do you have in mind?',
      email: 'What email can we write to?',
      phone: "What's your WhatsApp or phone number?",
    },
    ph: {
      name: 'Your name',
      companyName: 'Optional',
      messageProject: 'Tell us which process, store or system you need',
      messageQuick: 'Write your message',
      email: 'you@company.com',
      phone: '777 000 0000',
    },
    err: {
      name: 'Enter your name to continue.',
      needs: 'Pick at least one service.',
      message: 'Tell us a little to continue.',
      emailEmpty: 'Enter your email to continue.',
      emailBad: 'Check the email format, for example name@company.com.',
      phoneEmpty: 'Enter your WhatsApp or phone to continue.',
      phoneBad: 'Enter a valid number with at least 7 digits.',
    },
    back: 'Back',
    next: 'Next',
    send: 'Send via WhatsApp',
    step: 'Step',
    of: 'of',
    doneProject: 'Nice to meet you.',
    doneQuick: 'Thanks for saying hello.',
    restart: 'Start over',
  },
}

const STEPS = {
  project: ['name', 'companyName', 'needs', 'message', 'email', 'phone'],
  quick: ['name', 'message', 'email', 'phone'],
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const EMPTY_VALUES = {
  name: '',
  companyName: '',
  message: '',
  email: '',
  phone: '',
}

/* ------------------------------------------------------------------ */
/* Utilidades                                                          */
/* ------------------------------------------------------------------ */

const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x)
const quartOut = (x) => 1 - Math.pow(1 - x, 4)
const prefersReduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

function stepIdFor(pos, route) {
  if (pos === 0) return 'intro'
  const steps = STEPS[route]
  if (!steps) return 'intro'
  return pos <= steps.length ? steps[pos - 1] : 'done'
}

function questionFor(L, id, route) {
  if (id === 'intro') return L.intro
  if (id === 'done') return route === 'project' ? L.doneProject : L.doneQuick
  if (id === 'message') {
    return route === 'project' ? L.q.messageProject : L.q.messageQuick
  }
  return L.q[id]
}

function setFinal(spans) {
  for (const el of spans) {
    el.style.opacity = '1'
    el.style.transform = ''
  }
}

/* Heading: palabras no separables + un span por glifo */
const Layer = memo(function Layer({ id, text, old }) {
  const words = text.split(' ')
  return (
    <span
      className="tqf-layer"
      data-layer={id}
      data-old={old ? 'true' : undefined}
      aria-hidden="true"
    >
      {words.map((word, wi) => (
        <Fragment key={wi}>
          {wi > 0 ? ' ' : null}
          <span className="tqf-word">
            {Array.from(word).map((ch, ci) => (
              <span key={ci} className="tqf-g">
                {ch}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </span>
  )
})

/* ------------------------------------------------------------------ */
/* Componente                                                          */
/* ------------------------------------------------------------------ */

export default function TurningQuestionForm({
  language = 'es',
  needOptions = [],
  needIdx = [],
  defaultNeedIdx = 0,
  onNeedIdxChange,
  onSubmit,
  children,
}) {
  const L = UI[language] ?? UI.es
  const uid = useId()

  const rootRef = useRef(null)
  const qRef = useRef(null)
  const wrapRef = useRef(null)
  const finRef = useRef(null)

  const [route, setRoute] = useState(null)
  const [pos, setPos] = useState(0)
  const [formPos, setFormPos] = useState(0)
  const [values, setValues] = useState(EMPTY_VALUES)
  const [error, setError] = useState(null)
  const [locked, setLocked] = useState(true)
  const [layers, setLayers] = useState(() => ({
    cur: { id: 1, text: UI[language]?.intro ?? UI.es.intro },
    prev: null,
  }))

  // Estado del motor: nada de esto provoca re-render
  const eng = useRef({
    anim: null,
    raf: 0,
    last: 0,
    visible: false,
    shown: false,
    interacted: false,
    idCounter: 1,
    pending: null,
    targetPos: 0,
    cur: null,
  })

  /* ---------------- motor de animacion ---------------- */

  function focusFirst() {
    const fin = finRef.current
    if (!fin) return
    const target = fin.querySelector(
      'input[aria-invalid="true"], textarea[aria-invalid="true"], input, textarea, button'
    )
    target?.focus({ preventScroll: true })
  }

  function showFormNow() {
    const e = eng.current
    const fin = finRef.current
    const wrap = wrapRef.current
    if (!fin || !wrap) return
    fin.dataset.show = '1'
    wrap.inert = false
    e.shown = true
    wrap.style.height = `${fin.offsetHeight + 24}px`
  }

  function renderFrame(a) {
    const e = eng.current
    const { t, dir: s } = a

    // Glifos entrantes
    for (let i = 0; i < a.newSpans.length; i++) {
      const el = a.newSpans[i]
      const start = a.hasOld ? 40 + 30 * i : 30 * i
      const p = quartOut(clamp01((t - start) / 1000))
      el.style.opacity = String(p)
      el.style.transform =
        p >= 1
          ? ''
          : `translateY(${s * 25 * (1 - p)}%) translateZ(${-8 * (1 - p)}px) rotateX(${s * 90 * (1 - p)}deg)`
    }

    // Glifos salientes
    for (let i = 0; i < a.oldSpans.length; i++) {
      const el = a.oldSpans[i]
      if (a.frozen) {
        el.style.opacity = String((a.frozen[i]?.o ?? 0) * (1 - clamp01(t / 250)))
      } else {
        const x = clamp01((t - 30 * i) / 1000)
        const p = quartOut(x)
        el.style.opacity = String(1 - clamp01((t - 30 * i) / 400))
        el.style.transform = `translateY(${-s * 25 * p}%) translateZ(${-8 * p}px) rotateX(${-s * 90 * p}deg)`
      }
    }

    if (!a.swapped && t >= 450) {
      a.swapped = true
      setFormPos(e.targetPos)
    }
    if (!a.shown && t >= a.T) {
      a.shown = true
      const fin = finRef.current
      const wrap = wrapRef.current
      if (fin && wrap) {
        fin.dataset.show = '1'
        wrap.style.height = `${fin.offsetHeight + 24}px`
        e.shown = true
      }
    }
    if (!a.unlocked && t >= 600) {
      a.unlocked = true
      setLocked(false)
    }
    if (!a.inertCleared && t >= a.T + 285) {
      a.inertCleared = true
      if (wrapRef.current) wrapRef.current.inert = false
      if (e.interacted) focusFirst()
    }
    if (!a.oldDropped && t >= a.oldEnd) {
      a.oldDropped = true
      setLayers((l) => (l.prev ? { ...l, prev: null } : l))
    }
    if (t >= a.T + 450 && a.oldDropped && a.swapped) {
      setFinal(a.newSpans)
      a.done = true
    }
  }

  function frame(now) {
    const e = eng.current
    e.raf = 0
    const a = e.anim
    if (!a || a.done || (!e.visible && !e.interacted) || document.hidden) return
    const dt = Math.max(0, Math.min(now - e.last, 64))
    e.last = now
    a.t += dt
    renderFrame(a)
    if (!a.done) e.raf = requestAnimationFrame(frame)
  }

  function startClock() {
    const e = eng.current
    if (e.raf || !e.anim || e.anim.done || (!e.visible && !e.interacted) || document.hidden) return
    e.last = performance.now()
    e.raf = requestAnimationFrame(frame)
  }

  // Prepara la animacion cada vez que aparece una capa de heading nueva
  useLayoutEffect(() => {
    const e = eng.current
    const p = e.pending
    e.pending = null
    e.cur = layers.cur
    const root = qRef.current
    const wrap = wrapRef.current
    const fin = finRef.current
    if (!root || !wrap || !fin) return

    const spansOf = (id) =>
      Array.from(root.querySelectorAll(`[data-layer="${id}"] .tqf-g`))
    const newSpans = spansOf(layers.cur.id)
    const oldSpans = layers.prev ? spansOf(layers.prev.id) : []
    const dir = p?.dir ?? 1
    e.anim = null
    cancelAnimationFrame(e.raf)
    e.raf = 0

    if (prefersReduced() || p?.snap) {
      setFinal(newSpans)
      if (layers.prev) setLayers((l) => ({ ...l, prev: null }))
      showFormNow()
      setLocked(false)
      if (e.interacted && !p?.silent) requestAnimationFrame(focusFirst)
      return
    }

    // Formulario del paso anterior: fuera y bloqueado hasta el nuevo
    fin.dataset.show = '0'
    wrap.inert = true
    wrap.style.height = '0px'
    e.shown = false
    setLocked(true)

    const frozen =
      p?.frozen && p.frozen.length === oldSpans.length ? p.frozen : null
    const hasOld = oldSpans.length > 0
    for (const el of newSpans) {
      el.style.transformOrigin = dir > 0 ? '50% 100%' : '50% 0%'
    }
    oldSpans.forEach((el, i) => {
      if (frozen) {
        el.style.transform = frozen[i].tr
      } else {
        el.style.transformOrigin = dir > 0 ? '50% 0%' : '50% 100%'
      }
    })

    const n = Math.max(newSpans.length, 1)
    const anim = {
      t: 0,
      dir,
      newSpans,
      oldSpans,
      frozen,
      hasOld,
      T: 40 + (n - 1) * 30 + 1000,
      oldEnd: frozen ? 250 : 30 * Math.max(oldSpans.length - 1, 0) + 1000,
      swapped: false,
      shown: false,
      inertCleared: false,
      unlocked: false,
      oldDropped: !hasOld,
      done: false,
    }
    e.anim = anim
    renderFrame(anim)
    startClock()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [layers.cur.id])

  // Reloj unico: visibilidad de seccion y pestana, observer de altura
  useEffect(() => {
    const e = eng.current
    const root = rootRef.current
    const io = new IntersectionObserver(
      ([entry]) => {
        e.visible = entry.isIntersecting
        if (e.visible) startClock()
      },
      { threshold: 0.1 }
    )
    io.observe(root)

    const onVis = () => {
      if (!document.hidden) startClock()
    }
    document.addEventListener('visibilitychange', onVis)

    const ro = new ResizeObserver(() => {
      if (e.shown && finRef.current && wrapRef.current) {
        wrapRef.current.style.height = `${finRef.current.offsetHeight + 24}px`
      }
    })
    if (finRef.current) ro.observe(finRef.current)

    return () => {
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      cancelAnimationFrame(e.raf)
      e.raf = 0
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /* ---------------- navegacion ---------------- */

  function go(nextPos, dir, nextRoute = route, opts = {}) {
    const e = eng.current
    const id = stepIdFor(nextPos, nextRoute)
    const text = questionFor(L, id, nextRoute)
    const instant = prefersReduced() || opts.snap
    if (!opts.silent) e.interacted = true

    // Interrupcion: congela el estado visual actual de la capa en curso
    let frozen = null
    if (e.anim && e.anim.t < e.anim.T && e.cur && qRef.current) {
      frozen = Array.from(
        qRef.current.querySelectorAll(`[data-layer="${e.cur.id}"] .tqf-g`)
      ).map((el) => ({
        o: parseFloat(el.style.opacity) || 0,
        tr: el.style.transform,
      }))
    }

    e.pending = { dir, frozen, snap: opts.snap, silent: Boolean(opts.silent) }
    e.targetPos = nextPos
    const prevLayer = e.cur
    const nextLayer = { id: ++e.idCounter, text }
    e.cur = nextLayer

    setRoute(nextRoute)
    setPos(nextPos)
    setError(null)
    if (instant) setFormPos(nextPos)
    setLayers({ cur: nextLayer, prev: instant ? null : prevLayer })
  }

  // Cambio de idioma: reescribe el heading al instante
  const langRef = useRef(language)
  useEffect(() => {
    if (langRef.current === language) return
    langRef.current = language
    go(pos, 1, route, { snap: true, silent: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language])

  const steps = route ? STEPS[route] : []
  const total = steps.length
  const navOn = pos >= 1 && pos <= total
  const currentId = stepIdFor(pos, route)

  function validate(id) {
    const clean = (x) => (x || '').replace(/[<>]/g, '').trim()
    const v = { ...values, name: clean(values.name), message: clean(values.message) }
    const E = L.err
    if (id === 'name' && !v.name.trim()) return E.name
    if (id === 'needs' && needIdx.length === 0) return E.needs
    if (id === 'message' && !v.message.trim()) return E.message
    if (id === 'email') {
      if (!v.email.trim()) return E.emailEmpty
      if (!EMAIL_RE.test(v.email.trim())) return E.emailBad
    }
    if (id === 'phone') {
      if (!v.phone.trim()) return E.phoneEmpty
      if (v.phone.replace(/\D/g, '').length < 7) return E.phoneBad
    }
    return null
  }

  function handleNext(ev) {
    ev?.preventDefault()
    if (locked || !navOn) return
    const a = eng.current.anim
    if (a && !a.inertCleared) {
      // Next pulsado antes de que el form termine de entrar: mostrarlo ya
      a.shown = true
      a.inertCleared = true
      showFormNow()
    }
    const msg = validate(currentId)
    if (msg) {
      setError({ id: currentId, msg })
      requestAnimationFrame(focusFirst)
      return
    }
    if (pos === total) {
      onSubmit?.({ route, values, needIdx })
    }
    go(pos + 1, 1)
  }

  function handleBack() {
    if (pos < 1) return
    go(pos - 1, -1)
  }

  function choose(r) {
    go(1, 1, r)
  }

  function restart() {
    setValues(EMPTY_VALUES)
    onNeedIdxChange?.([defaultNeedIdx])
    go(0, -1, null)
  }

  const setValue = (field) => (ev) => {
    const val = ev.target.value
    setValues((v) => ({ ...v, [field]: val }))
    if (error?.id === (field === 'companyName' ? 'companyName' : field)) setError(null)
  }

  const toggleNeed = (i) => {
    const next = needIdx.includes(i)
      ? needIdx.filter((n) => n !== i)
      : [...needIdx, i].sort((a, b) => a - b)
    onNeedIdxChange?.(next)
    if (error?.id === 'needs') setError(null)
  }

  /* ---------------- contenido del paso ---------------- */

  const fid = stepIdFor(formPos, route)
  const fq = questionFor(L, fid, route)
  const hasErr = error?.id === fid
  const errId = `${uid}-err`
  const field = {
    id: `${uid}-${fid}`,
    className: 'tqf-input',
    'aria-label': fq,
    'aria-invalid': hasErr ? 'true' : undefined,
    'aria-describedby': hasErr ? errId : undefined,
  }
  const errorNode = hasErr ? (
    <p id={errId} role="alert" className="tqf-error">
      {error.msg}
    </p>
  ) : null

  let content = null
  if (fid === 'intro') {
    content = (
      <div className="tqf-choices">
        <button type="button" className="tqf-choice" onClick={() => choose('project')}>
          {L.quote}
        </button>
        <button type="button" className="tqf-choice" onClick={() => choose('quick')}>
          {L.hello}
        </button>
      </div>
    )
  } else if (fid === 'name') {
    content = (
      <>
        <input
          {...field}
          type="text"
          name="name"
          autoComplete="name"
          placeholder={L.ph.name}
          value={values.name}
          onChange={setValue('name')}
        />
        {errorNode}
      </>
    )
  } else if (fid === 'companyName') {
    content = (
      <input
        {...field}
        type="text"
        name="companyName"
        autoComplete="organization"
        placeholder={L.ph.companyName}
        value={values.companyName}
        onChange={setValue('companyName')}
      />
    )
  } else if (fid === 'needs') {
    content = (
      <>
        <fieldset
          className="tqf-opts"
          aria-describedby={hasErr ? errId : undefined}
        >
          <legend className="tqf-sr">{fq}</legend>
          {needOptions.map((opt, i) => (
            <label key={opt} className="tqf-opt">
              <input
                type="checkbox"
                name="need"
                checked={needIdx.includes(i)}
                aria-invalid={hasErr ? 'true' : undefined}
                aria-describedby={hasErr ? errId : undefined}
                onChange={() => toggleNeed(i)}
              />
              <span>{opt}</span>
            </label>
          ))}
        </fieldset>
        {errorNode}
      </>
    )
  } else if (fid === 'message') {
    content = (
      <>
        <textarea
          {...field}
          name="message"
          rows={4}
          placeholder={route === 'project' ? L.ph.messageProject : L.ph.messageQuick}
          value={values.message}
          onChange={setValue('message')}
        />
        {errorNode}
      </>
    )
  } else if (fid === 'email') {
    content = (
      <>
        <input
          {...field}
          type="email"
          name="email"
          inputMode="email"
          autoComplete="email"
          placeholder={L.ph.email}
          value={values.email}
          onChange={setValue('email')}
        />
        {errorNode}
      </>
    )
  } else if (fid === 'phone') {
    content = (
      <>
        <input
          {...field}
          type="tel"
          name="phone"
          inputMode="tel"
          autoComplete="tel"
          placeholder={L.ph.phone}
          value={values.phone}
          onChange={setValue('phone')}
        />
        {errorNode}
      </>
    )
  } else if (fid === 'done') {
    content = (
      <div className="tqf-done">
        <button type="button" className="tqf-restart" onClick={restart}>
          {L.restart}
        </button>
      </div>
    )
  }

  const questionNow = layers.cur.text

  return (
    <div ref={rootRef} className="tqf">
      <form className="tqf-form" noValidate onSubmit={handleNext}>
        {children}

        <h3 ref={qRef} className="tqf-q" aria-label={questionNow}>
          {layers.prev ? (
            <Layer key={layers.prev.id} id={layers.prev.id} text={layers.prev.text} old />
          ) : null}
          <Layer key={layers.cur.id} id={layers.cur.id} text={layers.cur.text} />
        </h3>
        <div className="tqf-sr" aria-live="polite" aria-atomic="true">
          {questionNow}
        </div>

        <div ref={wrapRef} className="tqf-fwrap" style={{ height: 0 }}>
          <div ref={finRef} className="tqf-fin" data-show="0">
            {content}
          </div>
        </div>

        <div className="tqf-nav">
          <button
            type="button"
            className="tqf-btn tqf-back"
            data-on={navOn ? '1' : '0'}
            disabled={!navOn}
            onClick={handleBack}
          >
            {L.back}
          </button>
          <span className="tqf-prog" data-on={navOn ? '1' : '0'} aria-live="polite">
            {navOn ? (
              <>
                <span className="tqf-sr">{`${L.step} ${pos} ${L.of} ${total}`}</span>
                <span aria-hidden="true">{`${pos} / ${total}`}</span>
              </>
            ) : null}
          </span>
          <button
            type="submit"
            className="tqf-btn tqf-next"
            data-on={navOn ? '1' : '0'}
            disabled={!navOn || locked}
          >
            {pos === total && navOn ? L.send : L.next}
          </button>
        </div>
      </form>
    </div>
  )
}
