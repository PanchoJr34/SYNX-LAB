import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { useAppSettings } from '../../context/AppSettings'
import './LiquidLensCarousel.css'

const CARD_ASPECT = 1.509
const PAD = 0.44
const COPIES = 3
const MAX_RT_PIXELS = 12e6

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const easeOutCubic = (v) => 1 - Math.pow(1 - v, 3)
const easeInOut = (v) => (v < 0.5 ? 2 * v * v : 1 - Math.pow(-2 * v + 2, 2) / 2)
const mod = (a, n) => ((a % n) + n) % n

const CARD_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const CARD_FRAG = /* glsl */ `
uniform sampler2D uTex;
uniform float uLoaded;
uniform float uImgAspect;
uniform float uCardA;
uniform vec2 uSize;
uniform float uRadius;
varying vec2 vUv;
void main() {
  vec2 s = vec2(1.0);
  vec2 o = vec2(0.0);
  if (uImgAspect > uCardA) {
    s.x = uCardA / uImgAspect;
    o.x = (1.0 - s.x) * 0.5;
  } else {
    s.y = uImgAspect / uCardA;
    o.y = 1.0 - s.y;
  }
  vec3 col = texture2D(uTex, o + vUv * s).rgb;
  col = mix(vec3(0.008, 0.008, 0.016), col, uLoaded);
  vec2 d = abs((vUv - 0.5) * uSize) - uSize * 0.5 + uRadius;
  float sd = length(max(d, 0.0)) - uRadius;
  float a = 1.0 - smoothstep(-0.6, 0.6, sd);
  gl_FragColor = vec4(col * a, a);
}
`

const LENS_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`

const LENS_FRAG = /* glsl */ `
uniform sampler2D uTex;
uniform vec2 uRes;
uniform float uLens;
varying vec2 vUv;

vec4 tapAt(vec2 uv) {
  vec2 pad = ${PAD.toFixed(2)} * uRes;
  vec2 t = (uv * uRes + pad) / (uRes + 2.0 * pad);
  return texture2D(uTex, clamp(t, 0.0, 1.0));
}

void main() {
  float aspect = uRes.x / uRes.y;
  vec2 p = vUv - 0.5;
  p.x *= aspect;

  float ang = radians(65.0);
  float cs = cos(ang);
  float sn = sin(ang);
  vec2 rp = vec2(p.x * cs + p.y * sn, -p.x * sn + p.y * cs);
  vec2 halfSize = vec2(0.565, 1.0) * max(1.0, aspect / (1440.0 / 1028.0));
  vec2 q = rp / halfSize;
  float dist = length(q);

  float influence = (1.0 - smoothstep(0.93, 1.0, dist)) * uLens;
  float edge = smoothstep(0.578, 1.0, dist);
  float az = atan(q.y, q.x);
  float weight = 0.55 * sin(2.0 * az) + 0.25 * sin(az);

  vec2 radial = normalize(p + vec2(1e-5));
  vec2 tangent = vec2(-radial.y, radial.x);
  vec2 disp = tangent * weight * edge * 0.6 * influence;

  vec2 sp = p + disp;
  float rl = length(sp);
  float cap = max(0.7825, length(p));
  if (rl > cap) sp *= cap / rl;
  vec2 uv2 = vec2(sp.x / aspect, sp.y) + 0.5;

  vec2 off = uv2 - vUv;
  vec2 stepv = off * 0.004 * smoothstep(0.55, 1.0, dist) * influence;

  vec3 acc = vec3(0.0);
  vec3 wsum = vec3(0.0);
  float aacc = 0.0;
  for (int i = 0; i < 12; i++) {
    float u = float(i) / 11.0;
    vec4 t = tapAt(uv2 + stepv * (float(i) - 5.5));
    vec3 w = exp(-pow(vec3(u) - vec3(0.0, 0.5, 1.0), vec3(2.0)) / (2.0 * 0.38 * 0.38));
    acc += t.rgb * w;
    aacc += t.a * w.g;
    wsum += w;
  }
  float a = aacc / wsum.g;
  vec3 col = acc / wsum;
  col = col / max(a, 0.001);

  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <premultiplied_alpha_fragment>
}
`

function StaticStrip({ items, index, onIndexChange, labels }) {
  const ref = useRef(null)
  const timer = useRef(0)
  const idxRef = useRef(index)
  useEffect(() => () => clearTimeout(timer.current), [])

  useEffect(() => {
    const el = ref.current
    const child = el?.children[index]
    if (!el || !child) return
    idxRef.current = index
    const left = child.offsetLeft - (el.clientWidth - child.offsetWidth) / 2
    if (Math.abs(el.scrollLeft - left) > 4) el.scrollTo({ left, behavior: 'auto' })
  }, [index])

  const onScroll = () => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      const el = ref.current
      if (!el) return
      const mid = el.scrollLeft + el.clientWidth / 2
      let best = 0
      let bestD = Infinity
      Array.from(el.children).forEach((c, i) => {
        const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid)
        if (d < bestD) {
          bestD = d
          best = i
        }
      })
      if (best !== idxRef.current) {
        idxRef.current = best
        onIndexChange(best)
      }
    }, 120)
  }

  return (
    <div
      ref={ref}
      className="llc-static"
      tabIndex={0}
      role="region"
      aria-roledescription={labels.roleDescription}
      aria-label={items[index]?.title}
      onScroll={onScroll}
    >
      {items.map((it) => (
        <div key={it.id} className="llc-static-item">
          <img
            src={it.src}
            alt={it.title}
            loading="lazy"
            draggable={false}
            onError={(e) => {
              if (it.fallbackSrc && !e.currentTarget.src.endsWith(it.fallbackSrc)) {
                e.currentTarget.src = it.fallbackSrc
              }
            }}
          />
        </div>
      ))}
    </div>
  )
}

export default function LiquidLensCarousel({ items, index, onIndexChange, labels }) {
  const { language } = useAppSettings()
  const stageRef = useRef(null)
  const canvasRef = useRef(null)
  const apiRef = useRef(null)
  const indexRef = useRef(index)
  const cbRef = useRef(onIndexChange)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    cbRef.current = onIndexChange
  }, [onIndexChange])

  useEffect(() => {
    indexRef.current = index
    apiRef.current?.goTo(index)
  }, [index])

  const srcKey = items.map((i) => `${i.src}|${i.fallbackSrc || ''}`).join(',')

  useEffect(() => {
    if (fallback) return undefined
    const stage = stageRef.current
    const canvas = canvasRef.current
    if (!stage || !canvas) return undefined

    const list = items
    const N = list.length
    if (N === 0) return undefined

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
      })
    } catch {
      setFallback(true)
      return undefined
    }
    renderer.setClearColor(0x000000, 0)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const maxTex = renderer.capabilities.maxTextureSize
    const floatOk =
      renderer.extensions.has('EXT_color_buffer_float') ||
      renderer.extensions.has('EXT_color_buffer_half_float')

    const rt = new THREE.WebGLRenderTarget(4, 4, {
      type: floatOk ? THREE.HalfFloatType : THREE.UnsignedByteType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: false,
      generateMipmaps: false,
    })

    // Pasada 1: tira plana de portadas
    const stripScene = new THREE.Scene()
    const stripCam = new THREE.OrthographicCamera(-1, 1, 1, -1, -10, 10)
    const geo = new THREE.PlaneGeometry(1, 1)
    const placeholder = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1)
    placeholder.needsUpdate = true

    const shared = {
      uCardA: { value: CARD_ASPECT },
      uSize: { value: new THREE.Vector2(100, 66) },
      uRadius: { value: 8 },
    }
    const materials = list.map(
      () =>
        new THREE.ShaderMaterial({
          uniforms: {
            uTex: { value: placeholder },
            uLoaded: { value: 0 },
            uImgAspect: { value: CARD_ASPECT },
            uCardA: shared.uCardA,
            uSize: shared.uSize,
            uRadius: shared.uRadius,
          },
          vertexShader: CARD_VERT,
          fragmentShader: CARD_FRAG,
          transparent: true,
          depthTest: false,
          depthWrite: false,
          blending: THREE.CustomBlending,
          blendEquation: THREE.AddEquation,
          blendSrc: THREE.OneFactor,
          blendDst: THREE.OneMinusSrcAlphaFactor,
          blendSrcAlpha: THREE.OneFactor,
          blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
        })
    )
    const meshes = []
    for (let k = 0; k < N * COPIES; k += 1) {
      const m = new THREE.Mesh(geo, materials[k % N])
      m.frustumCulled = false
      stripScene.add(m)
      meshes.push(m)
    }

    // Pasada 2: quad con lente
    const lensScene = new THREE.Scene()
    const lensCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    const quadGeo = new THREE.PlaneGeometry(2, 2)
    const lensMat = new THREE.ShaderMaterial({
      uniforms: {
        uTex: { value: rt.texture },
        uRes: { value: new THREE.Vector2(1, 1) },
        uLens: { value: reduced ? 1 : 0 },
      },
      vertexShader: LENS_VERT,
      fragmentShader: LENS_FRAG,
      premultipliedAlpha: true,
      transparent: false,
      blending: THREE.NoBlending,
      depthTest: false,
      depthWrite: false,
    })
    lensScene.add(new THREE.Mesh(quadGeo, lensMat))

    // Texturas
    let disposed = false
    const textures = []
    const loader = new THREE.TextureLoader()
    const aniso = Math.min(4, renderer.capabilities.getMaxAnisotropy())
    list.forEach((it, i) => {
      const apply = (tex) => {
        if (disposed) {
          tex.dispose()
          return
        }
        tex.colorSpace = THREE.SRGBColorSpace
        tex.anisotropy = aniso
        textures.push(tex)
        const img = tex.image
        const u = materials[i].uniforms
        u.uImgAspect.value = img && img.height ? img.width / img.height : CARD_ASPECT
        u.uTex.value = tex
        u.uLoaded.value = 1
      }
      loader.load(
        it.src,
        apply,
        undefined,
        () => {
          if (it.fallbackSrc) loader.load(it.fallbackSrc, apply)
        }
      )
    })

    // Estado
    let cw = 1
    let ch = 1
    let W = 100
    let H = 66
    let pitch = 114
    let total = N * pitch
    let target = indexRef.current * pitch
    let current = target
    let inertiaV = 0
    let dirty = false
    let dragging = false
    let hover = false
    let focused = false
    let lastMove = 0
    let lastInput = performance.now()
    let shrink = 0
    let lastIdx = mod(indexRef.current, N)
    let introStart = null
    let pointerId = null
    let lastX = 0
    let lastT = 0
    let smoothV = 0

    const interact = () => {
      lastInput = performance.now()
    }

    const resize = () => {
      const nw = stage.clientWidth
      const nh = stage.clientHeight
      if (nw < 2 || nh < 2) return
      const oldPitch = pitch
      cw = nw
      ch = nh
      const phone = cw < 768
      W = phone ? cw * 0.64 : Math.min(cw * 0.205, 470)
      H = W / CARD_ASPECT
      pitch = W + (phone ? 10 : 14)
      total = N * pitch
      const ratio = pitch / oldPitch
      target *= ratio
      current *= ratio
      shared.uRadius.value = phone ? 6 : 8

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      renderer.setPixelRatio(dpr)
      renderer.setSize(cw, ch, false)
      const rw = cw * (1 + 2 * PAD)
      const rh = ch * (1 + 2 * PAD)
      let rtDpr = Math.min(dpr, Math.sqrt(MAX_RT_PIXELS / (rw * rh)))
      rtDpr = Math.min(rtDpr, maxTex / Math.max(rw, rh))
      rt.setSize(Math.max(2, Math.round(rw * rtDpr)), Math.max(2, Math.round(rh * rtDpr)))
      stripCam.left = -rw / 2
      stripCam.right = rw / 2
      stripCam.top = rh / 2
      stripCam.bottom = -rh / 2
      stripCam.updateProjectionMatrix()
      lensMat.uniforms.uRes.value.set(cw, ch)
    }

    const snapTarget = () => {
      target = Math.round(target / pitch) * pitch
      if (reduced) current = target
    }

    const centered = () => mod(Math.round(current / pitch), N)

    const goTo = (i) => {
      const diff0 = mod(i, N) - mod(Math.round(target / pitch), N)
      let diff = mod(diff0 + N / 2, N) - N / 2
      diff = Math.round(diff)
      if (diff === 0 && Math.abs(target - Math.round(target / pitch) * pitch) < 1) return
      target = Math.round(target / pitch) * pitch + diff * pitch
      inertiaV = 0
      dirty = false
      lastIdx = mod(i, N)
      interact()
      if (reduced) current = target
      wake()
    }

    const step = (n) => {
      target = (Math.round(target / pitch) + n) * pitch
      inertiaV = 0
      dirty = false
      interact()
      if (reduced) current = target
      wake()
    }

    // Bucle
    let raf = 0
    let last = 0
    let onScreen = false
    const running = () => onScreen && !document.hidden && !disposed

    function tick(ts) {
      raf = 0
      if (!running()) return
      if (!last) last = ts
      const dt = Math.min((ts - last) / 1000, 0.05)
      last = ts
      const f = dt * 60
      if (introStart === null) introStart = ts
      const it = reduced ? 99 : (ts - introStart) / 1000

      if (!dragging) {
        if (!reduced && Math.abs(inertiaV) > 0.6) {
          target += inertiaV * f
          inertiaV *= Math.pow(0.865, f)
          lastMove = ts
        } else {
          inertiaV = 0
          if (dirty && ts - lastMove > 120) {
            snapTarget()
            dirty = false
            interact()
          } else if (
            !dirty &&
            !reduced &&
            !hover &&
            !focused &&
            performance.now() - lastInput > 1800
          ) {
            target += 0.48 * f
          }
        }
      }

      const prev = current
      if (reduced) {
        current = target
      } else {
        current += (target - current) * (1 - Math.pow(1 - 0.09, f))
        if (Math.abs(target - current) < 0.01) current = target
      }
      const vcur = f > 0 ? (current - prev) / f : 0

      if (Math.abs(current) > total * 4) {
        const k = Math.floor(current / total) * total
        current -= k
        target -= k
      }

      const sTarget = reduced ? 0 : clamp01(Math.abs(vcur) / 60)
      const rate = sTarget > shrink ? 0.25 : 0.06
      shrink += (sTarget - shrink) * (1 - Math.pow(1 - rate, f))
      const sc = 1 - 0.07 * shrink

      const ci = centered()
      if (ci !== lastIdx && !dragging && Math.abs(inertiaV) <= 0.6 && Math.abs(vcur) < 4) {
        lastIdx = ci
        cbRef.current?.(ci)
      }

      // Entrada
      const grow = reduced ? 1 : 0.28 + 0.72 * easeOutCubic(clamp01((it - 1.3) / 0.7))
      lensMat.uniforms.uLens.value = reduced ? 1 : easeInOut(clamp01((it - 2.0) / 0.9))

      const h = H * grow * sc
      const w = W * sc
      shared.uCardA.value = W / (H * grow)
      shared.uSize.value.set(w, h)

      const offset = mod(current, total)
      const rw = cw * (1 + 2 * PAD)
      for (let k = 0; k < meshes.length; k += 1) {
        const j = k - N
        const x = j * pitch - offset
        const m = meshes[k]
        if (Math.abs(x) > rw / 2 + W) {
          m.visible = false
          continue
        }
        m.visible = true
        let y = 0
        if (it < 1.4) {
          const delay = Math.min(Math.abs(x) / (cw / 2), 1.5) * 0.4
          const e = easeOutCubic(clamp01((it - 0.1 - delay) / 0.8))
          y = -(1 - e) * (ch / 2 + H)
        }
        m.position.set(x, y, 0)
        m.scale.set(w, h, 1)
      }

      renderer.setRenderTarget(rt)
      renderer.clear()
      renderer.render(stripScene, stripCam)
      renderer.setRenderTarget(null)
      renderer.clear()
      renderer.render(lensScene, lensCam)

      raf = requestAnimationFrame(tick)
    }

    function wake() {
      if (!raf && running()) {
        last = 0
        raf = requestAnimationFrame(tick)
      }
    }

    // Input
    const onDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return
      if (pointerId !== null) return
      pointerId = e.pointerId
      try {
        canvas.setPointerCapture(e.pointerId)
      } catch {
        /* sin captura */
      }
      dragging = true
      canvas.dataset.dragging = 'true'
      lastX = e.clientX
      lastT = performance.now()
      smoothV = 0
      inertiaV = 0
      dirty = true
      interact()
    }
    const endDrag = (e) => {
      if (e && e.pointerId !== pointerId) return
      if (pointerId === null) return
      try {
        canvas.releasePointerCapture(pointerId)
      } catch {
        /* ya liberado */
      }
      pointerId = null
      dragging = false
      canvas.dataset.dragging = 'false'
      const now = performance.now()
      lastMove = now
      if (reduced) {
        inertiaV = 0
        snapTarget()
        dirty = false
      } else {
        inertiaV = now - lastT > 60 ? 0 : Math.max(-80, Math.min(80, -smoothV))
      }
      interact()
      wake()
    }
    const onMove = (e) => {
      if (!dragging || e.pointerId !== pointerId) return
      const now = performance.now()
      const dx = e.clientX - lastX
      const dtm = Math.max(now - lastT, 1)
      smoothV = smoothV * 0.6 + (dx / (dtm / 16.667)) * 0.4
      lastX = e.clientX
      lastT = now
      target -= dx
      if (reduced) current = target
      lastMove = now
      interact()
      wake()
    }
    const onWheel = (e) => {
      const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY)
      if (!horizontal && document.activeElement !== canvas) return
      const unit = e.deltaMode === 1 ? 16 : 1
      const d = (horizontal ? e.deltaX : e.deltaY) * unit
      e.preventDefault()
      target += d
      inertiaV = 0
      dirty = true
      lastMove = performance.now()
      if (reduced) current = target
      interact()
      wake()
    }
    const onKey = (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        step(1)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        step(-1)
      } else if (e.key === 'Home') {
        e.preventDefault()
        const cur = mod(Math.round(target / pitch), N)
        step(-cur === 0 ? 0 : (cur <= N / 2 ? -cur : N - cur))
        lastIdx = 0
        cbRef.current?.(0)
      }
    }
    const onFocus = () => {
      focused = true
    }
    const onBlur = () => {
      focused = false
      interact()
    }
    const onEnter = (e) => {
      if (e.pointerType === 'mouse') hover = true
    }
    const onLeave = () => {
      hover = false
      interact()
    }
    const onLost = (e) => {
      e.preventDefault()
      setFallback(true)
    }

    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerup', endDrag)
    canvas.addEventListener('pointercancel', endDrag)
    canvas.addEventListener('lostpointercapture', endDrag)
    canvas.addEventListener('wheel', onWheel, { passive: false })
    canvas.addEventListener('keydown', onKey)
    canvas.addEventListener('focus', onFocus)
    canvas.addEventListener('blur', onBlur)
    canvas.addEventListener('pointerenter', onEnter)
    canvas.addEventListener('pointerleave', onLeave)
    canvas.addEventListener('webglcontextlost', onLost)

    const ro = new ResizeObserver(() => {
      resize()
      wake()
    })
    ro.observe(stage)
    resize()

    const io = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting
        if (onScreen) wake()
      },
      { threshold: 0.01 }
    )
    io.observe(stage)

    const onVis = () => {
      if (!document.hidden) wake()
    }
    document.addEventListener('visibilitychange', onVis)

    apiRef.current = { goTo }

    return () => {
      disposed = true
      apiRef.current = null
      if (raf) cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', endDrag)
      canvas.removeEventListener('pointercancel', endDrag)
      canvas.removeEventListener('lostpointercapture', endDrag)
      canvas.removeEventListener('wheel', onWheel)
      canvas.removeEventListener('keydown', onKey)
      canvas.removeEventListener('focus', onFocus)
      canvas.removeEventListener('blur', onBlur)
      canvas.removeEventListener('pointerenter', onEnter)
      canvas.removeEventListener('pointerleave', onLeave)
      canvas.removeEventListener('webglcontextlost', onLost)
      geo.dispose()
      quadGeo.dispose()
      materials.forEach((m) => m.dispose())
      lensMat.dispose()
      textures.forEach((t) => t.dispose())
      placeholder.dispose()
      rt.dispose()
      renderer.dispose()
    }
    // items se resume en srcKey: solo se recrea si cambian las portadas
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [srcKey, fallback])

  const current = items[index] || items[0]
  const hint =
    language === 'en' ? 'Scroll or drag to explore' : 'Desliza o arrastra para explorar'

  if (fallback) {
    return (
      <div className="llc-root">
        <StaticStrip
          items={items}
          index={index}
          onIndexChange={onIndexChange}
          labels={labels}
        />
        <p className="llc-hint">{hint}</p>
      </div>
    )
  }

  return (
    <div className="llc-root">
      <div ref={stageRef} className="llc-stage">
        <canvas
          ref={canvasRef}
          className="llc-canvas"
          tabIndex={0}
          role="region"
          aria-roledescription={labels.roleDescription}
          aria-label={current?.title}
        />
      </div>
      <p className="llc-hint">{hint}</p>
    </div>
  )
}
