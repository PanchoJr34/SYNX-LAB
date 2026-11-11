import { useEffect, useRef } from 'react'
import { Renderer, Program, Mesh, Triangle } from 'ogl'
import { cn } from '../../lib/cn'

const TRAIL_LENGTH = 16

const VERTEX_SHADER = `
precision highp float;

attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`

const FRAGMENT_SHADER = `
precision highp float;

varying vec2 vUv;

uniform float uTime;
uniform vec2 uResolution;
uniform vec3 uColor;
uniform vec3 uGlintColor;
uniform vec3 uBgColor;
uniform float uSlatWidth;
uniform float uSlatHeight;
uniform float uGap;
uniform float uRoundness;
uniform float uSpeed;
uniform float uScale;
uniform float uDirection;
uniform float uChop;
uniform float uGlint;
uniform float uContrast;
uniform float uPerspective;
uniform float uFog;
uniform float uInteractive;
uniform float uCursorStrength;
uniform float uCursorSize;
uniform float uTrailDuration;
uniform float uIntro;
uniform float uIsSignal;
uniform vec3 uTrail[16];

void main() {
  vec2 res = max(uResolution, vec2(1.0));
  vec2 screenPos = vUv * res;
  float y = clamp(vUv.y, 0.0, 1.0);

  float effPersp = mix(max(uPerspective, 0.0), max(uPerspective, 0.0) * 0.16, uIsSignal);
  float a = effPersp * 1.85;
  float b = effPersp * 2.55;
  float depth = 1.0 + a * y + b * y * y;

  float worldX = (screenPos.x - 0.5 * res.x) * depth;
  float foreshorten = 1.0 + effPersp * 0.32;
  float integratedY = y + 0.5 * a * y * y + (b / 3.0) * y * y * y;
  float worldY = res.y * foreshorten * integratedY;

  float cellW = max(uSlatWidth + uGap, 2.0);
  float cellH = max(uSlatHeight + uGap, 2.0);

  float colId = floor(worldX / cellW);
  float colCenterWorldX = (colId + 0.5) * cellW;
  float localX = worldX - colCenterWorldX;

  float rowDelay = y * 0.32;
  float introRaw = clamp(uIntro * 1.32 - rowDelay, 0.0, 1.0);
  float introInv = 1.0 - introRaw;
  float introEase = 1.0 - introInv * introInv * introInv;

  vec2 sampleScreenPos = vec2(0.5 * res.x + colCenterWorldX / depth, screenPos.y);
  float cursorInfluence = 0.0;
  if (uInteractive > 0.5 && uCursorStrength > 0.001) {
    float baseRad = max(uCursorSize, 4.0);
    float maxAge = max(uTrailDuration, 0.01);
    for (int i = 0; i < 16; i++) {
      vec3 tp = uTrail[i];
      float age = tp.z;
      if (age >= 0.0 && age < maxAge) {
        float life = 1.0 - age / maxAge;
        life = life * life * (3.0 - 2.0 * life);
        float rad = baseRad * (0.45 + 0.55 * life);
        vec2 diff = (sampleScreenPos - tp.xy) / rad;
        float w = exp(-dot(diff, diff) * 1.55) * life;
        cursorInfluence = max(cursorInfluence, w);
      }
    }
  }
  float cursorBoost = clamp(cursorInfluence * uCursorStrength, 0.0, 2.0);

  float rad = uDirection * 0.01745329252;
  vec2 dir1 = vec2(cos(rad), sin(rad));
  vec2 perp1 = vec2(-dir1.y, dir1.x);
  vec2 dir2 = dir1 * 0.8829476 + perp1 * 0.4694716;
  vec2 dir3 = dir1 * 0.8191520 - perp1 * 0.5735764;

  vec2 wavePos = vec2(colCenterWorldX, worldY) * (0.0042 * max(uScale, 0.05));
  float t = uTime * uSpeed;
  float chopAmt = clamp(uChop, 0.0, 1.5);

  float p1 = dot(wavePos, dir1) * 1.35 + sin(dot(wavePos, perp1) * 0.55) * 0.35 - t * 2.1;
  float w1 = sin(p1);
  float slope1 = cos(p1);

  float p2 = dot(wavePos, dir2) * 2.15 - t * 1.65 + 1.3;
  float w2 = sin(p2);
  float slope2 = cos(p2);

  float p3 = dot(wavePos, dir3) * 3.6 - t * 2.85 + 0.7 * w1;
  float steep = chopAmt * 0.45;
  float w3 = sin(p3 + steep * sin(p3));
  float slope3 = cos(p3 + steep * sin(p3));

  float p4 = (wavePos.x * 4.3 - wavePos.y * 3.9) + t * 3.1;
  float w4 = sin(p4);

  float normFactor = 1.48 + 0.64 * chopAmt;
  float swellHeight = (w1 + 0.48 * w2 + 0.42 * chopAmt * w3 + 0.22 * chopAmt * w4) / normFactor;
  float waveNorm = clamp(0.5 + 0.5 * swellHeight, 0.0, 1.0);
  float slopeNorm = clamp(0.5 + 0.35 * (slope1 + 0.45 * slope2 + 0.35 * chopAmt * slope3), 0.0, 1.0);
  float swellCrest = pow(max(waveNorm, 0.0001), 2.3) * (0.45 + 0.55 * slopeNorm);

  float bandFreq = colId * 0.19 * max(uScale, 0.1);
  float h1 = fract(sin(colId * 127.1 + 311.7) * 43758.5453);
  float h2 = fract(sin((colId + 1.0) * 127.1 + 311.7) * 43758.5453);
  float bandHash = mix(h1, h2, 0.35);
  float eqDirSign = dir1.x >= 0.0 ? 1.0 : -1.0;
  float eqWave1 = 0.5 + 0.5 * sin(bandFreq * eqDirSign - t * 2.4);
  float eqWave2 = 0.5 + 0.5 * sin(bandFreq * 2.3 + t * 3.1 + bandHash * 6.2831853);
  float eqPulse = 0.5 + 0.5 * sin(t * (1.8 + bandHash * 2.6) + bandHash * 12.0);
  float eqRaw = mix(eqWave1, eqWave2 * eqPulse, clamp(0.35 + 0.45 * chopAmt, 0.0, 1.0));
  float eqLevel = clamp(0.14 + 0.78 * pow(max(eqRaw, 0.0001), 1.15) + cursorBoost * 0.28, 0.1, 0.96);
  float inBar = 1.0 - smoothstep(eqLevel - 0.06, eqLevel + 0.05, y);
  float peakDelta = (y - eqLevel) / 0.055;
  float barPeak = exp(-peakDelta * peakDelta) * step(y, eqLevel + 0.07);

  float waveDisp = mix(
    swellHeight * uSlatHeight * 1.35,
    (eqLevel - 0.45) * uSlatHeight * 1.15,
    uIsSignal
  );
  float shiftedWorldY = worldY - waveDisp - cursorBoost * uSlatHeight * 0.55 + (1.0 - introEase) * uSlatHeight * 3.2;
  float rowId = floor(shiftedWorldY / cellH);
  float rowCenterWorldY = (rowId + 0.5) * cellH;
  float localY = shiftedWorldY - rowCenterWorldY;
  vec2 localPos = vec2(localX, localY);

  float halfW = 0.5 * max(uSlatWidth, 1.0);
  float halfH = 0.5 * max(uSlatHeight, 1.0);
  float swellScaleH = 1.0 + 0.12 * swellHeight + 0.14 * cursorBoost;
  float signalScaleH = mix(0.62, 1.06, inBar) + 0.12 * cursorBoost;
  float scaleH = mix(swellScaleH, signalScaleH, uIsSignal) * mix(0.25, 1.0, introEase);
  float scaleW = (1.0 + 0.08 * cursorBoost) * mix(0.5, 1.0, introEase);

  float maxHalfW = max(0.5 * cellW - 0.6, 0.5);
  float maxHalfH = max(0.5 * cellH - 0.6, 0.5);
  vec2 pillHalf = vec2(
    clamp(halfW * scaleW, 0.5, maxHalfW),
    clamp(halfH * scaleH, 0.5, maxHalfH)
  );
  float radius = clamp(uRoundness, 0.0, 1.0) * min(pillHalf.x, pillHalf.y);

  vec2 q = abs(localPos) - pillHalf + radius;
  float sdf = min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - radius;
  float aa = depth * 0.85;
  float pillMask = (1.0 - smoothstep(-aa, aa, sdf)) * smoothstep(0.0, 0.45, introEase);

  float pillUvY = clamp((localPos.y + pillHalf.y) / max(2.0 * pillHalf.y, 0.001), 0.0, 1.0);
  float pillUvX = clamp(localPos.x / max(pillHalf.x, 0.001), -1.0, 1.0);
  float vGrad = mix(0.32, 1.12, smoothstep(0.0, 1.0, pillUvY));
  float hCyl = 1.0 - 0.28 * pillUvX * pillUvX;
  float topCap = smoothstep(0.55, 0.98, pillUvY) * (1.0 - 0.35 * pillUvX * pillUvX);

  float swellLight = mix(0.22, 1.05, waveNorm) * vGrad * hCyl;
  float signalLight = mix(0.14, 1.05, inBar * (0.55 + 0.45 * eqLevel)) * vGrad * hCyl;
  float rawLight = mix(swellLight, signalLight, uIsSignal);
  float contrastedLight = pow(max(rawLight, 0.0001), max(uContrast, 0.15));
  contrastedLight = clamp(contrastedLight + cursorBoost * 0.35, 0.0, 1.35);

  vec3 troughColor = mix(uBgColor, uColor, 0.16);
  vec3 slatCol = mix(troughColor, uColor, clamp(contrastedLight, 0.0, 1.0));
  slatCol += uColor * max(contrastedLight - 1.0, 0.0) * 0.35;

  float crestGlint = mix(
    swellCrest * (0.35 + 0.65 * topCap),
    (barPeak * 0.95 + inBar * 0.22 * eqLevel) * (0.4 + 0.6 * topCap),
    uIsSignal
  );
  float cursorGlint = clamp(cursorBoost * (0.45 + 0.55 * topCap), 0.0, 1.0);
  float glintMix = clamp(crestGlint * uGlint * 1.35 + cursorGlint * 0.85, 0.0, 1.0);
  slatCol = mix(slatCol, uGlintColor, glintMix);
  slatCol += uGlintColor * pow(max(glintMix, 0.0001), 2.6) * 0.18;

  float fogStrength = clamp(uFog, 0.0, 1.0);
  float fogStart = clamp(1.0 - fogStrength * 1.35, 0.02, 0.98);
  float horizonFade = smoothstep(fogStart, 0.98, y) * smoothstep(0.0, 0.15, fogStrength);

  float visibility = pillMask * (1.0 - horizonFade);
  vec3 finalColor = mix(uBgColor, slatCol, clamp(visibility, 0.0, 1.0));

  gl_FragColor = vec4(finalColor, 1.0);
}
`

function parseColor(input, fallback) {
  if (typeof input !== 'string') return fallback
  const s = input.trim()
  if (s.startsWith('#')) {
    const hex = s.slice(1)
    if (hex.length === 3) {
      return [
        parseInt(hex[0] + hex[0], 16) / 255,
        parseInt(hex[1] + hex[1], 16) / 255,
        parseInt(hex[2] + hex[2], 16) / 255,
      ]
    }
    if (hex.length >= 6) {
      return [
        parseInt(hex.slice(0, 2), 16) / 255,
        parseInt(hex.slice(2, 4), 16) / 255,
        parseInt(hex.slice(4, 6), 16) / 255,
      ]
    }
  }
  const rgbMatch = s.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i)
  if (rgbMatch) {
    return [
      Number(rgbMatch[1]) / 255,
      Number(rgbMatch[2]) / 255,
      Number(rgbMatch[3]) / 255,
    ]
  }
  return fallback
}

export default function MicroSlats({
  preset = 'swell',
  color = '#7C3AED',
  glintColor = '#E6D5B8',
  backgroundColor = '#07060E',
  slatWidth = 10,
  slatHeight = 25,
  gap = 3,
  roundness = 0.75,
  speed = 0.6,
  scale = 1.5,
  direction = 250,
  chop = 0.55,
  glint = 0.75,
  contrast = 1.25,
  perspective = 0.55,
  fog = 0.55,
  interactive = true,
  cursorStrength = 1,
  cursorSize = 40,
  trail = 1.4,
  intro = true,
  introDuration = 1.5,
  className,
}) {
  const containerRef = useRef(null)
  const runtimeRef = useRef(null)
  const propsRef = useRef({
    preset,
    color,
    glintColor,
    backgroundColor,
    slatWidth,
    slatHeight,
    gap,
    roundness,
    speed,
    scale,
    direction,
    chop,
    glint,
    contrast,
    perspective,
    fog,
    interactive,
    cursorStrength,
    cursorSize,
    trail,
    intro,
    introDuration,
  })

  propsRef.current = {
    preset,
    color,
    glintColor,
    backgroundColor,
    slatWidth,
    slatHeight,
    gap,
    roundness,
    speed,
    scale,
    direction,
    chop,
    glint,
    contrast,
    perspective,
    fog,
    interactive,
    cursorStrength,
    cursorSize,
    trail,
    intro,
    introDuration,
  }

  useEffect(() => {
    const container = containerRef.current
    if (!container) return undefined

    let renderer
    try {
      const initialNarrow = window.innerWidth < 768
      const initialDpr = initialNarrow ? 1 : Math.min(window.devicePixelRatio || 1, 1.5)
      renderer = new Renderer({
        dpr: initialDpr,
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'high-performance',
      })
    } catch {
      return undefined
    }

    const gl = renderer?.gl
    if (!gl) return undefined

    const canvas = gl.canvas
    canvas.setAttribute('aria-hidden', 'true')
    canvas.style.cssText =
      'position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;'
    container.appendChild(canvas)

    // OGL only resolves `uTrail[0]` when the value is a plain Array, not a typed array.
    const trailData = new Array(TRAIL_LENGTH * 3).fill(0)
    for (let i = 0; i < TRAIL_LENGTH; i++) {
      trailData[i * 3] = -9999
      trailData[i * 3 + 1] = -9999
      trailData[i * 3 + 2] = 999
    }

    const p = propsRef.current
    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new Float32Array([1, 1]) },
      uColor: { value: new Float32Array(parseColor(p.color, [0.486, 0.227, 0.929])) },
      uGlintColor: { value: new Float32Array(parseColor(p.glintColor, [0.902, 0.835, 0.722])) },
      uBgColor: { value: new Float32Array(parseColor(p.backgroundColor, [0.027, 0.024, 0.055])) },
      uSlatWidth: { value: p.slatWidth },
      uSlatHeight: { value: p.slatHeight },
      uGap: { value: p.gap },
      uRoundness: { value: p.roundness },
      uSpeed: { value: p.speed },
      uScale: { value: p.scale },
      uDirection: { value: p.direction },
      uChop: { value: p.chop },
      uGlint: { value: p.glint },
      uContrast: { value: p.contrast },
      uPerspective: { value: p.perspective },
      uFog: { value: p.fog },
      uInteractive: { value: p.interactive ? 1 : 0 },
      uCursorStrength: { value: p.cursorStrength },
      uCursorSize: { value: p.cursorSize },
      uTrailDuration: { value: Math.max(p.trail, 0.05) },
      uIntro: { value: p.intro ? 0 : 1 },
      uIsSignal: { value: p.preset === 'signal' ? 1 : 0 },
      uTrail: { value: trailData },
    }

    let geometry
    let program
    let mesh
    try {
      geometry = new Triangle(gl)
      program = new Program(gl, {
        vertex: VERTEX_SHADER,
        fragment: FRAGMENT_SHADER,
        uniforms,
        depthTest: false,
        depthWrite: false,
        transparent: false,
      })
      mesh = new Mesh(gl, { geometry, program })
    } catch {
      if (canvas.parentNode === container) container.removeChild(canvas)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
      return undefined
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let isReducedMotion = mediaQuery.matches
    let isIntersecting = true
    let isPageVisible = !document.hidden
    let width = 0
    let height = 0
    let rect = container.getBoundingClientRect()
    let rafId = null
    let lastTime = performance.now()
    let elapsed = 0
    let introElapsed = 0

    const renderFrame = () => {
      if (width <= 0 || height <= 0) return
      renderer.render({ scene: mesh })
    }

    const renderStatic = () => {
      uniforms.uTime.value = 2.4
      uniforms.uIntro.value = 1
      renderFrame()
    }

    const tick = (now) => {
      rafId = null
      const dt = Math.min(Math.max((now - lastTime) * 0.001, 0), 0.1)
      lastTime = now
      elapsed += dt

      const currentProps = propsRef.current
      if (currentProps.intro && currentProps.introDuration > 0) {
        introElapsed += dt
        uniforms.uIntro.value = Math.min(introElapsed / currentProps.introDuration, 1)
      } else {
        uniforms.uIntro.value = 1
      }

      for (let i = 0; i < TRAIL_LENGTH; i++) {
        const ageIdx = i * 3 + 2
        if (trailData[ageIdx] < 900) {
          trailData[ageIdx] += dt
        }
      }

      uniforms.uTime.value = elapsed
      renderFrame()

      if (!isReducedMotion && isIntersecting && isPageVisible && width > 0 && height > 0) {
        rafId = requestAnimationFrame(tick)
      }
    }

    const syncLoop = () => {
      const shouldRun = !isReducedMotion && isIntersecting && isPageVisible && width > 0 && height > 0
      if (shouldRun) {
        if (rafId === null) {
          lastTime = performance.now()
          rafId = requestAnimationFrame(tick)
        }
      } else if (rafId !== null) {
        cancelAnimationFrame(rafId)
        rafId = null
      }
    }

    const updateSize = () => {
      rect = container.getBoundingClientRect()
      const nextW = Math.max(Math.round(rect.width), 0)
      const nextH = Math.max(Math.round(rect.height), 0)
      if (nextW === 0 || nextH === 0) {
        width = 0
        height = 0
        syncLoop()
        return
      }
      width = nextW
      height = nextH
      const isNarrow = window.innerWidth < 768 || width < 768
      renderer.dpr = isNarrow ? 1 : Math.min(window.devicePixelRatio || 1, 1.5)
      renderer.setSize(width, height)
      canvas.style.width = '100%'
      canvas.style.height = '100%'
      uniforms.uResolution.value[0] = width
      uniforms.uResolution.value[1] = height

      if (isReducedMotion) {
        renderStatic()
      } else {
        renderFrame()
        syncLoop()
      }
    }

    const updateRect = () => {
      rect = container.getBoundingClientRect()
    }

    const handlePointerMove = (e) => {
      const currentProps = propsRef.current
      if (!currentProps.interactive || isReducedMotion || width <= 0 || height <= 0) return

      const localX = e.clientX - rect.left
      const localY = height - (e.clientY - rect.top)
      const margin = Math.max(currentProps.cursorSize * 2, 80)

      if (
        localX < -margin ||
        localX > width + margin ||
        localY < -margin ||
        localY > height + margin
      ) {
        return
      }

      const dx = localX - trailData[0]
      const dy = localY - trailData[1]
      const dist = Math.hypot(dx, dy)
      const minStep = Math.max(4, currentProps.cursorSize * 0.18)

      if (dist >= minStep || trailData[2] > 0.04) {
        trailData.copyWithin(3, 0, (TRAIL_LENGTH - 1) * 3)
      }
      trailData[0] = localX
      trailData[1] = localY
      trailData[2] = 0
    }

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden
      syncLoop()
    }

    const handleMotionChange = (e) => {
      isReducedMotion = e.matches
      if (isReducedMotion) {
        syncLoop()
        renderStatic()
      } else {
        syncLoop()
      }
    }

    const resizeObserver = new ResizeObserver(updateSize)
    resizeObserver.observe(container)

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          isIntersecting = entries[0].isIntersecting
          syncLoop()
        }
      },
      { threshold: 0 }
    )
    intersectionObserver.observe(container)

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('scroll', updateRect, { passive: true })
    document.addEventListener('visibilitychange', handleVisibilityChange)
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleMotionChange)
    } else if (mediaQuery.addListener) {
      mediaQuery.addListener(handleMotionChange)
    }

    runtimeRef.current = {
      uniforms,
      renderStatic,
      isReducedMotion: () => isReducedMotion,
    }

    updateSize()

    return () => {
      runtimeRef.current = null
      if (rafId !== null) {
        cancelAnimationFrame(rafId)
        rafId = null
      }
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('scroll', updateRect)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleMotionChange)
      } else if (mediaQuery.removeListener) {
        mediaQuery.removeListener(handleMotionChange)
      }
      if (canvas.parentNode === container) {
        container.removeChild(canvas)
      }
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [])

  useEffect(() => {
    const rt = runtimeRef.current
    if (!rt) return
    const { uniforms } = rt

    const c = parseColor(color, [0.486, 0.227, 0.929])
    uniforms.uColor.value[0] = c[0]
    uniforms.uColor.value[1] = c[1]
    uniforms.uColor.value[2] = c[2]

    const gc = parseColor(glintColor, [0.902, 0.835, 0.722])
    uniforms.uGlintColor.value[0] = gc[0]
    uniforms.uGlintColor.value[1] = gc[1]
    uniforms.uGlintColor.value[2] = gc[2]

    const bg = parseColor(backgroundColor, [0.027, 0.024, 0.055])
    uniforms.uBgColor.value[0] = bg[0]
    uniforms.uBgColor.value[1] = bg[1]
    uniforms.uBgColor.value[2] = bg[2]

    uniforms.uSlatWidth.value = slatWidth
    uniforms.uSlatHeight.value = slatHeight
    uniforms.uGap.value = gap
    uniforms.uRoundness.value = roundness
    uniforms.uSpeed.value = speed
    uniforms.uScale.value = scale
    uniforms.uDirection.value = direction
    uniforms.uChop.value = chop
    uniforms.uGlint.value = glint
    uniforms.uContrast.value = contrast
    uniforms.uPerspective.value = perspective
    uniforms.uFog.value = fog
    uniforms.uInteractive.value = interactive ? 1 : 0
    uniforms.uCursorStrength.value = cursorStrength
    uniforms.uCursorSize.value = cursorSize
    uniforms.uTrailDuration.value = Math.max(trail, 0.05)
    uniforms.uIsSignal.value = preset === 'signal' ? 1 : 0
    if (!intro) {
      uniforms.uIntro.value = 1
    }

    if (rt.isReducedMotion()) {
      rt.renderStatic()
    }
  }, [
    preset,
    color,
    glintColor,
    backgroundColor,
    slatWidth,
    slatHeight,
    gap,
    roundness,
    speed,
    scale,
    direction,
    chop,
    glint,
    contrast,
    perspective,
    fog,
    interactive,
    cursorStrength,
    cursorSize,
    trail,
    intro,
    introDuration,
  ])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn('relative h-full w-full overflow-hidden', className)}
      style={{ backgroundColor }}
    />
  )
}
