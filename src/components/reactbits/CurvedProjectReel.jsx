import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  TextureLoader,
  WebGLRenderer,
  LinearMipmapLinearFilter,
  LinearFilter,
} from 'three'

const CARD_W = 2.38
const CARD_H = 1.5771
const CARD_RATIO = CARD_W / CARD_H // ~1.509
const CAMERA_Z = 8.1
const FOV = 65.7
const THETA_STEP = 0.73
const BEND_BASE = 0.3
const BEND_MAX = 0.42

const VERT = /* glsl */ `
  uniform float uBend;
  uniform float uTime;
  uniform float uRipple;
  uniform float uSeed;
  varying vec2 vUv;
  varying float vShade;
  void main() {
    vUv = uv;
    float halfWidth = ${(CARD_W / 2).toFixed(2)};
    float angle = (position.x / halfWidth) * uBend;
    float radius = halfWidth / uBend;
    vec3 p = position;
    p.x = sin(angle) * radius;
    p.z += (cos(angle) - 1.0) * radius;
    p.z += sin(position.y * 2.2 + uTime * 0.6 + uSeed) * uRipple;
    vShade = 1.0 - abs(angle) * 0.22;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`

const FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uImgRatio;
  uniform float uFade;
  varying vec2 vUv;
  varying float vShade;
  void main() {
    vec2 size = vec2(${CARD_W.toFixed(4)}, ${CARD_H.toFixed(4)});
    vec2 p = (vUv - 0.5) * size;
    float r = 0.12;
    vec2 q = abs(p) - size * 0.5 + r;
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
    float aa = max(fwidth(d), 0.0005);
    float mask = 1.0 - smoothstep(-aa, aa, d);

    // cover-fit alineado arriba
    float cardRatio = ${CARD_RATIO.toFixed(4)};
    vec2 uv = vUv;
    if (uImgRatio > cardRatio) {
      uv.x = (uv.x - 0.5) * (cardRatio / uImgRatio) + 0.5;
    } else {
      float frac = uImgRatio / cardRatio;
      uv.y = 1.0 - (1.0 - uv.y) * frac;
    }
    vec4 tex = texture2D(uMap, uv);
    vec3 col = tex.rgb * vShade;
    // borde sutil para separar de fondos oscuros
    float rim = smoothstep(-0.012, -0.002, d);
    col = mix(col, col + vec3(0.12), rim * 0.6);
    gl_FragColor = vec4(col, mask * uFade);
    #include <colorspace_fragment>
  }
`

const mod = (n, m) => ((n % m) + m) % m
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

function webglAvailable() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

/**
 * items: [{ name, category, cover }]
 * language: 'es' | 'en'
 */
export default function CurvedProjectReel({ items, language = 'es', onUnsupported, className = '' }) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  const apiRef = useRef({ step: () => {}, home: () => {} })
  const [active, setActive] = useState(0)
  const [unsupported, setUnsupported] = useState(false)
  const N = items.length
  const coversKey = useMemo(() => items.map((i) => i.cover).join('|'), [items])
  const es = language === 'es'

  useEffect(() => {
    if (!webglAvailable()) {
      setUnsupported(true)
      onUnsupported?.()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (unsupported) return undefined
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas || N === 0) return undefined

    let renderer
    try {
      renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
    } catch {
      setUnsupported(true)
      onUnsupported?.()
      return undefined
    }
    renderer.setClearColor(0x000000, 0)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))

    const scene = new Scene()
    const camera = new PerspectiveCamera(FOV, 1, 0.1, 40)
    camera.position.set(0, 0, CAMERA_Z)

    const geometry = new PlaneGeometry(CARD_W, CARD_H, 48, 24)
    const loader = new TextureLoader()
    const textures = []
    const cards = items.map((it, i) => {
      const material = new ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uMap: { value: null },
          uImgRatio: { value: CARD_RATIO },
          uBend: { value: BEND_BASE },
          uTime: { value: 0 },
          uRipple: { value: 0.006 },
          uSeed: { value: i * 1.7 },
          uFade: { value: 1 },
        },
      })
      const mesh = new Mesh(geometry, material)
      mesh.visible = false
      mesh.frustumCulled = false
      scene.add(mesh)
      return { mesh, material, loaded: false, src: it.cover }
    })

    let disposed = false
    let loadingStarted = false
    const startLoading = () => {
      if (loadingStarted) return
      loadingStarted = true
      cards.forEach((c) => {
        loader.load(
          c.src,
          (tex) => {
            if (disposed) {
              tex.dispose()
              return
            }
            tex.colorSpace = SRGBColorSpace
            tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
            tex.generateMipmaps = true
            tex.minFilter = LinearMipmapLinearFilter
            tex.magFilter = LinearFilter
            tex.needsUpdate = true
            textures.push(tex)
            c.material.uniforms.uMap.value = tex
            c.material.uniforms.uImgRatio.value = tex.image.width / tex.image.height
            c.loaded = true
          },
          undefined,
          () => {},
        )
      })
    }

    // ---- layout ----
    const layout = { cardW: 4, radius: 6, depth: 4, pitch: 1, scale: 1 }
    const visH = 2 * CAMERA_Z * Math.tan((FOV * Math.PI) / 360)
    let width = 1
    let height = 1
    const resize = () => {
      width = Math.max(1, wrap.clientWidth)
      height = Math.max(1, wrap.clientHeight)
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      const worldW = visH * camera.aspect
      const t = clamp((width - 640) / 640, 0, 1) // 0 teléfono, 1 escritorio
      const frac = 0.77 + (0.37 - 0.77) * t
      const kDepth = 0.6 + (0.9 - 0.6) * t
      const kRadius = 1.15 + (1.55 - 1.15) * t
      const wa = frac * worldW
      // el ancho aparente en z central: cardW * CAMERA_Z / (CAMERA_Z - (D - .28)), con D = k*cardW
      const cardW = (wa * (CAMERA_Z + 0.28)) / (CAMERA_Z + kDepth * wa)
      layout.cardW = cardW
      layout.scale = cardW / CARD_W
      layout.radius = cardW * kRadius
      layout.depth = cardW * kDepth
      layout.pitch = 0.52 * layout.scale
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(wrap)

    // ---- estado ----
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reduced = reducedMq.matches
    const onReduced = (e) => {
      reduced = e.matches
    }
    reducedMq.addEventListener('change', onReduced)

    let phase = 0
    let target = 0
    let vel = 0
    let bend = BEND_BASE
    let tilt = 0
    let time = 0
    let lastIdx = 0
    let snapTimer = 0
    let wheelAcc = 0

    const goTo = (t) => {
      target = t
      if (reduced) phase = t
    }
    apiRef.current.step = (d) => goTo(Math.round(target) + d)
    apiRef.current.home = () => goTo(Math.round(target / N) * N)

    // ---- input ----
    const scheduleSnap = () => {
      window.clearTimeout(snapTimer)
      snapTimer = window.setTimeout(() => {
        target = Math.round(target)
        wheelAcc = 0
      }, 160)
    }
    const onWheel = (e) => {
      const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY)
      if (!horizontal && !e.shiftKey) return
      e.preventDefault()
      const delta = horizontal ? e.deltaX : e.deltaY
      if (reduced) {
        wheelAcc += delta
        if (Math.abs(wheelAcc) >= 40) {
          goTo(Math.round(target) + Math.sign(wheelAcc))
          wheelAcc = 0
        }
        scheduleSnap()
        return
      }
      target += clamp(delta / 600, -0.35, 0.35)
      scheduleSnap()
    }
    canvas.addEventListener('wheel', onWheel, { passive: false })

    let dragging = false
    let dragId = null
    let startX = 0
    let startY = 0
    let startTarget = 0
    const pxPerCard = () => Math.max(140, width * 0.28)
    const onDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return
      dragging = true
      dragId = e.pointerId
      startX = e.clientX
      startY = e.clientY
      startTarget = target
      window.clearTimeout(snapTimer)
      try {
        canvas.setPointerCapture(e.pointerId)
      } catch {
        /* noop */
      }
      canvas.style.cursor = 'grabbing'
    }
    const onMove = (e) => {
      if (!dragging || e.pointerId !== dragId) return
      const progress = (-(e.clientX - startX) + (e.clientY - startY)) / pxPerCard()
      goTo(reduced ? Math.round(startTarget + progress) : startTarget + progress)
    }
    const endDrag = (e) => {
      if (!dragging || e.pointerId !== dragId) return
      dragging = false
      dragId = null
      try {
        canvas.releasePointerCapture(e.pointerId)
      } catch {
        /* noop */
      }
      canvas.style.cursor = 'grab'
      goTo(Math.round(target))
    }
    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerup', endDrag)
    canvas.addEventListener('pointercancel', endDrag)
    canvas.addEventListener('lostpointercapture', endDrag)

    const onKey = (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        goTo(Math.round(target) + 1)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        goTo(Math.round(target) - 1)
      } else if (e.key === 'Home') {
        e.preventDefault()
        goTo(Math.round(target / N) * N)
      }
    }
    canvas.addEventListener('keydown', onKey)

    // ---- frame ----
    const update = (dt) => {
      if (reduced) {
        phase = target
        vel = 0
        bend = BEND_BASE
        tilt = 0
      } else {
        const prev = phase
        phase += (target - phase) * (1 - Math.exp(-13 * dt))
        const v = (phase - prev) / dt
        vel += (v - vel) * (1 - Math.exp(-8 * dt))
        const speed = clamp(Math.abs(vel) / 3, 0, 1)
        bend += (BEND_BASE + (BEND_MAX - BEND_BASE) * speed - bend) * (1 - Math.exp(-8 * dt))
        tilt = clamp(vel * -0.012, -0.08, 0.08)
        time += dt
      }

      for (let i = 0; i < N; i++) {
        const c = cards[i]
        const rel = mod(i - phase + N / 2, N) - N / 2
        const theta = rel * THETA_STEP
        const aTheta = Math.abs(theta)
        if (!c.loaded || aTheta > 1.8) {
          c.mesh.visible = false
          continue
        }
        const m = c.mesh
        m.visible = true
        const x = Math.sin(theta) * layout.radius
        const z = Math.cos(theta) * layout.depth - 0.28
        m.position.set(x, rel * layout.pitch, z)
        m.rotation.y = Math.atan2(layout.depth * Math.sin(theta), layout.radius * Math.cos(theta))
        m.rotation.x = rel * -0.01 + tilt
        m.scale.setScalar(layout.scale)
        m.renderOrder = Math.round(z * 100)
        const u = c.material.uniforms
        u.uBend.value = bend
        u.uTime.value = time
        u.uRipple.value = reduced ? 0 : 0.006
        u.uFade.value = 1 - clamp((aTheta - 1.35) / 0.4, 0, 1)
      }

      const idx = mod(Math.round(target), N)
      if (idx !== lastIdx) {
        lastIdx = idx
        setActive(idx)
      }
      renderer.render(scene, camera)
    }

    let raf = 0
    let last = null
    let inView = false
    const frame = (now) => {
      raf = requestAnimationFrame(frame)
      const dt = last === null ? 1 / 60 : Math.min(0.05, (now - last) / 1000)
      last = now
      update(Math.max(dt, 0.001))
    }
    const run = () => {
      if (raf || disposed || document.hidden || !inView) return
      last = null
      raf = requestAnimationFrame(frame)
    }
    const stop = () => {
      if (raf) cancelAnimationFrame(raf)
      raf = 0
      last = null
    }
    const onVis = () => (document.hidden ? stop() : run())
    document.addEventListener('visibilitychange', onVis)
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
        if (inView) {
          startLoading()
          run()
        } else {
          stop()
        }
      },
      { threshold: 0 },
    )
    io.observe(wrap)

    return () => {
      disposed = true
      stop()
      window.clearTimeout(snapTimer)
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      reducedMq.removeEventListener('change', onReduced)
      canvas.removeEventListener('wheel', onWheel)
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', endDrag)
      canvas.removeEventListener('pointercancel', endDrag)
      canvas.removeEventListener('lostpointercapture', endDrag)
      canvas.removeEventListener('keydown', onKey)
      geometry.dispose()
      cards.forEach((c) => c.material.dispose())
      textures.forEach((t) => t.dispose())
      renderer.dispose()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [coversKey, unsupported])

  if (unsupported) {
    return (
      <ul className={`mx-auto grid max-w-6xl grid-cols-1 gap-4 px-6 sm:grid-cols-2 lg:grid-cols-3 ${className}`}>
        {items.map((it) => (
          <li key={it.cover} className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
            <img src={it.cover} alt={it.name} loading="lazy" className="aspect-[1.509] w-full object-cover object-top" />
          </li>
        ))}
      </ul>
    )
  }

  const current = items[active] || items[0]
  const label = current
    ? es
      ? `Proyecto ${active + 1} de ${N}: ${current.name} — ${current.category}`
      : `Project ${active + 1} of ${N}: ${current.name} — ${current.category}`
    : ''

  return (
    <div ref={wrapRef} className={`absolute inset-0 ${className}`}>
      <canvas
        ref={canvasRef}
        tabIndex={0}
        role="region"
        aria-roledescription={es ? 'carrete' : 'reel'}
        aria-label={label}
        className="block h-full w-full cursor-grab rounded-sm outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-indigo-400"
        style={{ touchAction: 'pan-y' }}
      />
      <span className="sr-only" aria-live="polite">
        {label}
      </span>
    </div>
  )
}
