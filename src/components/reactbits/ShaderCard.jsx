import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { Renderer, Program, Mesh, Triangle } from 'ogl'
import { cn } from '../../lib/cn'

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

const FLAME_FRAGMENT_SHADER = `
precision highp float;

varying vec2 vUv;

uniform float uTime;
uniform vec2 uResolution;
uniform vec3 uColor;
uniform vec3 uHighlightColor;
uniform float uSpeed;
uniform float uPositionY;
uniform float uScale;
uniform float uEffectRadius;
uniform float uEffectBoost;
uniform float uFalloffPower;
uniform float uNoiseScale;
uniform float uWidthFactor;
uniform float uWaveAmount;
uniform float uBranchIntensity;
uniform float uVerticalExtent;
uniform float uContours;
uniform float uIntensity;
uniform float uBloom;
uniform float uGrain;
uniform float uFade;
uniform float uOpacity;
uniform float uHoverRise;

// Simplex-style 2D hash noise
vec2 hash(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}

float noise(vec2 p) {
  const float K1 = 0.366025404; // (sqrt(3)-1)/2
  const float K2 = 0.211324865; // (3-sqrt(3))/6

  vec2 i = floor(p + (p.x + p.y) * K1);
  vec2 a = p - i + (i.x + i.y) * K2;
  float m = step(a.y, a.x);
  vec2 o = vec2(m, 1.0 - m);
  vec2 b = a - o + K2;
  vec2 c = a - 1.0 + 2.0 * K2;

  vec3 h = max(0.5 - vec3(dot(a, a), dot(b, b), dot(c, c)), 0.0);
  vec3 n = h * h * h * h * vec3(dot(a, hash(i)), dot(b, hash(i + o)), dot(c, hash(i + 1.0)));

  return dot(n, vec3(70.0));
}

// Fractional Brownian Motion for fluid flame tongues
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.55;
  vec2 shift = vec2(100.0);
  mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
  for (int i = 0; i < 4; ++i) {
    v += a * noise(p);
    p = rot * p * 2.0 + shift;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = vUv;
  float t = uTime * uSpeed * (1.0 + uHoverRise * 0.35);

  // Normalize center horizontally
  vec2 p = uv;
  p.x = (p.x - 0.5) * uWidthFactor + 0.5;

  // Wave sway
  p.x += sin(p.y * 3.5 - t * 2.0) * uWaveAmount * (1.0 - p.y);

  // Vertical coordinates for flame rising from the bottom
  float yCoord = (1.0 - uv.y) * uVerticalExtent - uPositionY - uHoverRise * 0.18;

  // Domain warping for organic licking tongues
  vec2 q = vec2(fbm(p * uNoiseScale + vec2(0.0, -t * 1.2)),
                fbm(p * uNoiseScale + vec2(5.2, -t * 1.5)));

  vec2 r = vec2(fbm(p * uNoiseScale + 4.0 * q + vec2(1.7, -t * 1.8)),
                fbm(p * uNoiseScale + 4.0 * q + vec2(8.3, -t * 1.6)));

  float f = fbm(p * uScale + 3.0 * r);

  // Parabolic base mask (wider at bottom, narrow at top)
  float baseDist = abs(uv.x - 0.5) * 2.0;
  float flameMask = 1.0 - smoothstep(0.0, uEffectRadius, baseDist + yCoord * 0.7);

  // Vertical falloff fade to keep card content readable
  float verticalFade = 1.0 - smoothstep(0.0, uFade, 1.0 - uv.y);

  // Combine noise tongues and mask
  float flame = clamp((flameMask * (f + uEffectBoost) * 1.4) * (1.0 - yCoord), 0.0, 1.0);
  flame = pow(flame, uFalloffPower);

  // Glowing contours
  float contour = pow(clamp(1.0 - abs(f - 0.45) * 3.0, 0.0, 1.0), 3.0) * uContours;

  // Color blending
  vec3 col = mix(uColor, uHighlightColor, contour * 0.7 + flame * 0.5);
  col += uHighlightColor * pow(flame, 2.5) * uBloom;

  // Film grain
  if (uGrain > 0.0) {
    float g = fract(sin(dot(uv * uTime, vec2(12.9898, 78.233))) * 43758.5453);
    col += (g - 0.5) * 0.08 * uGrain;
  }

  float alpha = clamp(flame * verticalFade * uIntensity * (1.0 + uHoverRise * 0.25), 0.0, 1.0) * uOpacity;

  gl_FragColor = vec4(col * alpha, alpha);
}
`

function hexToRgb(hex, fallback = [0.32, 0.15, 1.0]) {
  if (!hex || typeof hex !== 'string') return fallback
  const cleaned = hex.replace('#', '')
  if (cleaned.length === 3) {
    const r = parseInt(cleaned[0] + cleaned[0], 16) / 255
    const g = parseInt(cleaned[1] + cleaned[1], 16) / 255
    const b = parseInt(cleaned[2] + cleaned[2], 16) / 255
    return [r, g, b]
  }
  if (cleaned.length === 6) {
    const r = parseInt(cleaned.slice(0, 2), 16) / 255
    const g = parseInt(cleaned.slice(2, 4), 16) / 255
    const b = parseInt(cleaned.slice(4, 6), 16) / 255
    return [r, g, b]
  }
  return fallback
}

/**
 * ShaderCard — ReactBits Pro Component
 * A content card with a luminous flame rising behind it.
 */
export default function ShaderCard({
  width = 400,
  height = 500,
  borderRadius = '24px',
  color = '#8b5cf6', // Violet
  highlightColor = '#c4b5fd', // Luminous lavender highlight
  backgroundColor = 'rgba(12, 10, 24, 0.92)',
  speed = 0.5,
  positionY = 0,
  scale = 3.2,
  effectRadius = 0.9,
  effectBoost = 0.5,
  falloffPower = 1.8,
  noiseScale = 1.5,
  widthFactor = 1.3,
  waveAmount = 0.15,
  branchIntensity = 2,
  verticalExtent = 1.5,
  contours = 1,
  flash = 0.6,
  intensity = 1.2,
  bloom = 0.8,
  grain = 0.25,
  fade = 0.65,
  opacity = 1,
  interactive = true,
  tiltStrength = 8,
  parallax = 1,
  hoverRise = 1,
  intro = true,
  autoPlay = true,
  paused = false,
  dpr = 2,
  fragmentShader,
  children,
  className = '',
  style,
  ...rest
}) {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const isPaused = paused || shouldReduceMotion

  // Interactive 3D tilt
  const rotX = useMotionValue(0)
  const rotY = useMotionValue(0)
  const springX = useSpring(rotX, { stiffness: 320, damping: 28 })
  const springY = useSpring(rotY, { stiffness: 320, damping: 28 })
  const [isHovered, setIsHovered] = useState(false)
  const hoverRiseVal = useRef(0)
  const isHoveredRef = useRef(false)
  useEffect(() => {
    isHoveredRef.current = isHovered
  }, [isHovered])

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return undefined

    let renderer
    try {
      renderer = new Renderer({
        canvas,
        alpha: true,
        premultipliedAlpha: false,
        dpr: Math.min(window.devicePixelRatio || 1, dpr),
      })
    } catch {
      canvas.style.display = 'none'
      return undefined
    }

    const gl = renderer.gl
    canvas.style.display = ''
    gl.clearColor(0, 0, 0, 0)

    const geometry = new Triangle(gl)

    const colRgb = hexToRgb(color, [0.54, 0.36, 0.96])
    const highRgb = hexToRgb(highlightColor, [0.77, 0.71, 0.99])

    const program = new Program(gl, {
      vertex: VERTEX_SHADER,
      fragment: fragmentShader || FLAME_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: [canvas.width, canvas.height] },
        uColor: { value: colRgb },
        uHighlightColor: { value: highRgb },
        uSpeed: { value: speed },
        uPositionY: { value: positionY },
        uScale: { value: scale },
        uEffectRadius: { value: effectRadius },
        uEffectBoost: { value: effectBoost },
        uFalloffPower: { value: falloffPower },
        uNoiseScale: { value: noiseScale },
        uWidthFactor: { value: widthFactor },
        uWaveAmount: { value: waveAmount },
        uBranchIntensity: { value: branchIntensity },
        uVerticalExtent: { value: verticalExtent },
        uContours: { value: contours },
        uIntensity: { value: intensity },
        uBloom: { value: bloom },
        uGrain: { value: grain },
        uFade: { value: fade },
        uOpacity: { value: opacity },
        uHoverRise: { value: 0 },
      },
      transparent: true,
      depthTest: false,
    })

    // If the shader failed to compile/link (or the context is lost), skip the
    // effect instead of throwing on every frame.
    if (!program.uniformLocations || gl.isContextLost()) {
      canvas.style.display = 'none'
      return undefined
    }

    const mesh = new Mesh(gl, { geometry, program })

    const resize = () => {
      const rect = container.getBoundingClientRect()
      const w = rect.width
      const h = rect.height
      renderer.setSize(w, h)
      program.uniforms.uResolution.value = [w, h]
    }

    const ro = new ResizeObserver(resize)
    ro.observe(container)
    resize()

    let animId
    const startTime = performance.now()

    const renderLoop = (now) => {
      animId = requestAnimationFrame(renderLoop)

      const elapsed = isPaused ? 1.0 : (now - startTime) / 1000
      program.uniforms.uTime.value = elapsed

      // Smooth hover rise
      const targetHover = isHoveredRef.current ? hoverRise : 0
      hoverRiseVal.current += (targetHover - hoverRiseVal.current) * 0.08
      program.uniforms.uHoverRise.value = hoverRiseVal.current

      if (gl.isContextLost()) {
        cancelAnimationFrame(animId)
        canvas.style.display = 'none'
        return
      }
      renderer.render({ scene: mesh })
    }

    animId = requestAnimationFrame(renderLoop)

    return () => {
      cancelAnimationFrame(animId)
      ro.disconnect()
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [
    color,
    highlightColor,
    speed,
    positionY,
    scale,
    effectRadius,
    effectBoost,
    falloffPower,
    noiseScale,
    widthFactor,
    waveAmount,
    branchIntensity,
    verticalExtent,
    contours,
    intensity,
    bloom,
    grain,
    fade,
    opacity,
    hoverRise,
    isPaused,
    dpr,
    fragmentShader,
  ])

  const handlePointerMove = (e) => {
    if (!interactive || shouldReduceMotion) return
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const normX = (e.clientX - rect.left) / rect.width - 0.5
    const normY = (e.clientY - rect.top) / rect.height - 0.5
    rotX.set(-normY * tiltStrength)
    rotY.set(normX * tiltStrength)
  }

  const handlePointerEnter = () => {
    setIsHovered(true)
  }

  const handlePointerLeave = () => {
    setIsHovered(false)
    rotX.set(0)
    rotY.set(0)
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={cn(
        'group/shader relative flex flex-col overflow-hidden transition-all duration-300',
        'border border-white/10 ring-1 ring-white/5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.9),0_0_24px_-4px_rgba(168,85,247,0.22)]',
        className
      )}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
        borderRadius,
        backgroundColor,
        perspective: 1000,
        ...style,
      }}
      {...rest}
    >
      <motion.div
        style={{
          rotateX: shouldReduceMotion ? 0 : springX,
          rotateY: shouldReduceMotion ? 0 : springY,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full h-full flex flex-col justify-between"
      >
        {/* Specular top border rim highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-purple-400/50 to-transparent z-20"
        />

        {/* Luminous Flame WebGL Canvas Background */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full select-none z-0"
        />

        {/* Card Content Overlay */}
        <div
          style={{ transform: `translateZ(${20 * parallax}px)` }}
          className="relative z-10 w-full h-full p-6 sm:p-7 flex flex-col justify-between"
        >
          {children}
        </div>
      </motion.div>
    </div>
  )
}
