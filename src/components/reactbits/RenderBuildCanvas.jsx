import { useEffect, useRef, useState, useCallback } from 'react'
import {
  Renderer,
  Camera,
  Transform,
  Program,
  Mesh,
  Geometry,
  Cylinder,
  Box,
  Sphere,
  Torus,
  Plane,
} from 'ogl'

/**
 * Transforms position and normal arrays by applying translation, Euler rotation, and scale.
 */
function transformVertices(positions, normals, { position = [0, 0, 0], rotation = [0, 0, 0], scale = [1, 1, 1] }) {
  const [px, py, pz] = position
  const [rx, ry, rz] = rotation
  const [sx, sy, sz] = scale

  const cx = Math.cos(rx)
  const sxS = Math.sin(rx)
  const cy = Math.cos(ry)
  const syS = Math.sin(ry)
  const cz = Math.cos(rz)
  const szS = Math.sin(rz)

  // Euler XYZ matrix
  const m00 = cy * cz
  const m01 = sxS * syS * cz - cx * szS
  const m02 = cx * syS * cz + sxS * szS

  const m10 = cy * szS
  const m11 = sxS * syS * szS + cx * cz
  const m12 = cx * syS * szS - sxS * cz

  const m20 = -syS
  const m21 = sxS * cy
  const m22 = cx * cy

  const count = positions.length / 3
  const outPos = new Float32Array(positions.length)
  const outNorm = normals ? new Float32Array(normals.length) : null

  for (let i = 0; i < count; i++) {
    const x0 = positions[i * 3 + 0] * sx
    const y0 = positions[i * 3 + 1] * sy
    const z0 = positions[i * 3 + 2] * sz

    outPos[i * 3 + 0] = m00 * x0 + m01 * y0 + m02 * z0 + px
    outPos[i * 3 + 1] = m10 * x0 + m11 * y0 + m12 * z0 + py
    outPos[i * 3 + 2] = m20 * x0 + m21 * y0 + m22 * z0 + pz

    if (normals && outNorm) {
      const nx0 = normals[i * 3 + 0]
      const ny0 = normals[i * 3 + 1]
      const nz0 = normals[i * 3 + 2]

      outNorm[i * 3 + 0] = m00 * nx0 + m01 * ny0 + m02 * nz0
      outNorm[i * 3 + 1] = m10 * nx0 + m11 * ny0 + m12 * nz0
      outNorm[i * 3 + 2] = m20 * nx0 + m21 * ny0 + m22 * nz0
    }
  }

  return { positions: outPos, normals: outNorm }
}

/**
 * Builds a single composite Geometry representing the cybernetic drone unit.
 * Packed with unindexed triangles and barycentric coordinates for crisp wireframe rendering.
 */
function buildCompositeDroneGeometry(gl) {
  const parts = [
    // 1. Central faceted core cylinder (12 sides)
    {
      geo: new Cylinder(gl, { radiusTop: 0.78, radiusBottom: 0.78, height: 0.95, radialSegments: 12 }),
      transform: { position: [0, 0, 0] },
    },
    // 2. Gimbal orbital ring (tilted torus)
    {
      geo: new Torus(gl, { radius: 1.25, tube: 0.07, radialSegments: 14, tubularSegments: 24 }),
      transform: { position: [0, 0.05, 0], rotation: [0.38, 0, 0] },
    },
    // 3. Upper sensor dome visor
    {
      geo: new Sphere(gl, { radius: 0.65, widthSegments: 12, heightSegments: 8 }),
      transform: { position: [0, 0.52, 0] },
    },
    // 4. Front focal optic lens (pointing +Z)
    {
      geo: new Cylinder(gl, { radiusTop: 0.28, radiusBottom: 0.36, height: 0.32, radialSegments: 12 }),
      transform: { position: [0, 0.12, 0.72], rotation: [Math.PI * 0.5, 0, 0] },
    },
    // 5. Left wing stabilizer pod
    {
      geo: new Box(gl, { width: 0.28, height: 0.75, depth: 0.32 }),
      transform: { position: [-1.08, 0.02, 0], rotation: [0, 0, 0.16] },
    },
    // 6. Right wing stabilizer pod
    {
      geo: new Box(gl, { width: 0.28, height: 0.75, depth: 0.32 }),
      transform: { position: [1.08, 0.02, 0], rotation: [0, 0, -0.16] },
    },
    // 7. Base thruster / pedestal (inverted cone)
    {
      geo: new Cylinder(gl, { radiusTop: 0.62, radiusBottom: 0.22, height: 0.45, radialSegments: 10 }),
      transform: { position: [0, -0.68, 0] },
    },
    // 8. Top telemetry antenna mast
    {
      geo: new Cylinder(gl, { radiusTop: 0.025, radiusBottom: 0.035, height: 0.55, radialSegments: 6 }),
      transform: { position: [0, 1.25, 0] },
    },
    // 9. Telemetry tip sphere
    {
      geo: new Sphere(gl, { radius: 0.07, widthSegments: 8, heightSegments: 8 }),
      transform: { position: [0, 1.55, 0] },
    },
  ]

  let totalTriangles = 0
  const processedParts = parts.map(({ geo, transform }) => {
    const pos = geo.attributes.position.data
    const norm = geo.attributes.normal?.data
    const idx = geo.attributes.index?.data

    const { positions, normals } = transformVertices(pos, norm, transform)
    const triCount = idx ? idx.length / 3 : pos.length / 9
    totalTriangles += triCount

    return { positions, normals, indices: idx, triCount }
  })

  const totalVerts = totalTriangles * 3
  const outPositions = new Float32Array(totalVerts * 3)
  const outNormals = new Float32Array(totalVerts * 3)
  const outBary = new Float32Array(totalVerts * 3)

  let vertCursor = 0
  for (const part of processedParts) {
    const { positions, normals, indices, triCount } = part
    for (let t = 0; t < triCount; t++) {
      for (let k = 0; k < 3; k++) {
        const srcIdx = indices ? indices[t * 3 + k] : t * 3 + k
        const v = vertCursor

        outPositions[v * 3 + 0] = positions[srcIdx * 3 + 0]
        outPositions[v * 3 + 1] = positions[srcIdx * 3 + 1]
        outPositions[v * 3 + 2] = positions[srcIdx * 3 + 2]

        if (normals) {
          outNormals[v * 3 + 0] = normals[srcIdx * 3 + 0]
          outNormals[v * 3 + 1] = normals[srcIdx * 3 + 1]
          outNormals[v * 3 + 2] = normals[srcIdx * 3 + 2]
        }

        // Barycentric coordinate (1,0,0), (0,1,0), (0,0,1)
        outBary[v * 3 + k] = 1.0

        vertCursor++
      }
    }
  }

  return new Geometry(gl, {
    position: { size: 3, data: outPositions },
    normal: { size: 3, data: outNormals },
    barycentric: { size: 3, data: outBary },
  })
}

const DRONE_VERTEX_SHADER = /* glsl */ `
attribute vec3 position;
attribute vec3 normal;
attribute vec3 barycentric;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform mat3 normalMatrix;
uniform mat4 modelMatrix;

varying vec3 vNormal;
varying vec3 vBarycentric;
varying vec3 vWorldPosition;

void main() {
  vBarycentric = barycentric;
  vNormal = normalize(normalMatrix * normal);
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vWorldPosition = worldPos.xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const DRONE_FRAGMENT_SHADER = /* glsl */ `
precision highp float;

varying vec3 vNormal;
varying vec3 vBarycentric;
varying vec3 vWorldPosition;

uniform float uProgress;
uniform float uSweep;
uniform vec3 uChampagne;
uniform vec3 uPurple;
uniform vec3 cameraPosition;

void main() {
  // 1. Wireframe edge detection
  #ifdef USE_DERIVATIVES
    vec3 d = fwidth(vBarycentric);
    vec3 a3 = smoothstep(vec3(0.0), d * 1.4, vBarycentric);
    float edge = min(min(a3.x, a3.y), a3.z);
    float wire = 1.0 - edge;
  #else
    float wire = 1.0 - smoothstep(0.0, 0.05, min(min(vBarycentric.x, vBarycentric.y), vBarycentric.z));
  #endif

  vec3 N = normalize(vNormal);
  vec3 V = normalize(cameraPosition - vWorldPosition);

  // Flat facet normal for Phase 2
  #ifdef USE_DERIVATIVES
    vec3 dX = dFdx(vWorldPosition);
    vec3 dY = dFdy(vWorldPosition);
    vec3 flatN = normalize(cross(dX, dY));
  #else
    vec3 flatN = N;
  #endif

  vec3 keyLight = normalize(vec3(1.2, 1.8, 1.4));
  vec3 rimLight = normalize(vec3(-1.6, -0.4, -1.2));

  // --- Phase 1: CAD Blueprint Wireframe ---
  vec3 cadWireColor = mix(vec3(0.40, 0.72, 0.98), uChampagne, 0.7);
  vec3 phase1Color = cadWireColor * (0.35 + 0.65 * wire);
  float phase1Alpha = mix(0.2, 0.96, wire);

  // --- Phase 2: Solid Physics Geometry (Game Engine style) ---
  float flatDiff = max(dot(flatN, keyLight), 0.0);
  vec3 studioSlate = vec3(0.20, 0.19, 0.28);
  vec3 flatColor = studioSlate * (0.36 + 0.64 * flatDiff);
  flatColor += uChampagne * wire * 0.18;
  float phase2Alpha = 1.0;

  // --- Phase 3: Shaders, Lighting & Final Render (Blender PBR style) ---
  float diffKey = max(dot(N, keyLight), 0.0);
  vec3 H = normalize(keyLight + V);
  float specKey = pow(max(dot(N, H), 0.0), 28.0);

  float diffRim = max(dot(N, rimLight), 0.0);
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);

  vec3 litColor = vec3(0.04, 0.035, 0.07);
  litColor += vec3(0.16, 0.15, 0.22) * diffKey;
  litColor += uChampagne * (diffKey * 0.45 + specKey * 0.85);
  litColor += uPurple * (diffRim * 0.55 + fresnel * 0.9);
  litColor += uChampagne * fresnel * 0.4;

  // Render progress sweep reveal for Phase 3
  float sweepY = mix(2.2, -1.4, uSweep);
  float distToSweep = vWorldPosition.y - sweepY;

  // Bucket tile scan pattern
  vec2 tileCoord = floor(gl_FragCoord.xy / 24.0);
  float tilePattern = mod(tileCoord.x + tileCoord.y, 2.0);

  float scanGlow = exp(-abs(distToSweep) * 14.0) * (1.0 - step(1.0, uSweep));
  vec3 sweepGlowColor = mix(uChampagne, uPurple, tilePattern) * scanGlow * 2.6;

  vec3 compilingColor = mix(flatColor, cadWireColor * wire, 0.3);
  vec3 phase3Beauty = mix(litColor, compilingColor, step(0.0, -distToSweep) * (1.0 - step(1.0, uSweep)));
  phase3Beauty += sweepGlowColor;

  // Continuous blending between phases
  vec3 finalColor;
  float finalAlpha = 1.0;

  if (uProgress <= 0.5) {
    float t = uProgress / 0.5;
    finalColor = mix(phase1Color, flatColor, t);
    finalAlpha = mix(phase1Alpha, phase2Alpha, t);
  } else {
    float t = (uProgress - 0.5) / 0.5;
    finalColor = mix(flatColor, phase3Beauty, t);
    finalAlpha = 1.0;
  }

  gl_FragColor = vec4(finalColor, finalAlpha);
}
`

const FLOOR_VERTEX_SHADER = /* glsl */ `
attribute vec3 position;
attribute vec2 uv;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform mat4 modelMatrix;

varying vec3 vWorldPosition;
varying vec2 vUv;

void main() {
  vUv = uv;
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vWorldPosition = worldPos.xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const FLOOR_FRAGMENT_SHADER = /* glsl */ `
precision highp float;

varying vec3 vWorldPosition;
varying vec2 vUv;

uniform float uProgress;
uniform float uBounceY;
uniform vec3 uChampagne;
uniform vec3 uPurple;

void main() {
  vec2 pos = vWorldPosition.xz;
  float dist = length(pos);

  // Phase 1: Blueprint CAD grid & concentric circles
  vec2 gridMinor = abs(fract(pos * 2.0 - 0.5) - 0.5);
  float lineMinor = 1.0 - smoothstep(0.0, 0.035, min(gridMinor.x, gridMinor.y));

  vec2 gridMajor = abs(fract(pos * 0.5 - 0.5) - 0.5);
  float lineMajor = 1.0 - smoothstep(0.0, 0.025, min(gridMajor.x, gridMajor.y));

  float cadCircle = 1.0 - smoothstep(0.0, 0.03, abs(fract(dist * 0.8) - 0.5));

  vec3 p1Floor = vec3(0.025, 0.02, 0.05);
  p1Floor += vec3(0.32, 0.55, 0.85) * lineMinor * 0.22;
  p1Floor += uChampagne * lineMajor * 0.45;
  p1Floor += uPurple * cadCircle * 0.18;
  p1Floor *= smoothstep(4.8, 0.8, dist);

  // Phase 2: Physics contact shadow blob
  vec3 p2Floor = vec3(0.035, 0.03, 0.06);
  float shadowRadius = 0.95 + uBounceY * 0.5;
  float shadowMask = smoothstep(shadowRadius, 0.04, dist);
  float shadowIntensity = 0.72 / (1.0 + uBounceY * 2.2);
  p2Floor = mix(p2Floor, vec3(0.008, 0.006, 0.015), shadowMask * shadowIntensity);
  p2Floor += vec3(0.1, 0.09, 0.14) * lineMinor * 0.1;
  p2Floor *= smoothstep(4.8, 0.8, dist);

  // Phase 3: Blender studio floor with champagne reflection & vignette
  vec3 p3Floor = vec3(0.022, 0.018, 0.04);
  float pool = exp(-dist * 0.85);
  p3Floor += uChampagne * pool * 0.24;
  p3Floor += uPurple * exp(-dist * 1.5) * 0.16;
  float contact = smoothstep(0.65, 0.05, dist);
  p3Floor = mix(p3Floor, vec3(0.008, 0.006, 0.012), contact * 0.5);
  p3Floor *= smoothstep(4.8, 1.2, dist);

  vec3 finalFloor;
  if (uProgress <= 0.5) {
    finalFloor = mix(p1Floor, p2Floor, uProgress / 0.5);
  } else {
    finalFloor = mix(p2Floor, p3Floor, (uProgress - 0.5) / 0.5);
  }

  float alpha = smoothstep(4.8, 1.4, dist) * 0.94;
  gl_FragColor = vec4(finalFloor, alpha);
}
`

/**
 * Fallback component rendered when WebGL or WebGL2 context is unavailable.
 */
function RenderBuildSvgFallback({ phase, progress, language }) {
  const isPhase1 = phase === 0
  const isPhase2 = phase === 1
  const isPhase3 = phase === 2

  const labels = {
    es: {
      fallbackNotice: 'Modo vectorial compatible (sin aceleración WebGL)',
      phase1: 'Fase 1: Malla CAD y Topología',
      phase2: 'Fase 2: Geometría Sólida y Física',
      phase3: 'Fase 3: Iluminación y Shaders PBR',
    },
    en: {
      fallbackNotice: 'Vector fallback mode (WebGL not available)',
      phase1: 'Phase 1: CAD Wireframe & Topology',
      phase2: 'Phase 2: Solid Geometry & Physics',
      phase3: 'Phase 3: Lighting & PBR Shaders',
    },
  }

  const currentLabel = labels[language] || labels.es

  return (
    <div
      role="region"
      aria-label={currentLabel.fallbackNotice}
      className="relative w-full h-full flex flex-col items-center justify-center p-6 bg-surface/90"
    >
      <div className="absolute top-4 left-4 z-10 px-2.5 py-1 rounded-md bg-obsidian/80 border hairline text-[11px] font-mono text-champagne">
        {currentLabel.fallbackNotice}
      </div>

      <svg
        viewBox="0 0 600 400"
        className="w-full max-w-xl h-auto drop-shadow-2xl"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="fallbackGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#07060e" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="champagneGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f4ead8" />
            <stop offset="50%" stopColor="#e6d5b8" />
            <stop offset="100%" stopColor="#c5a880" />
          </linearGradient>
          <linearGradient id="purpleGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
          <pattern id="cadGridSvg" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e6d5b8" strokeOpacity="0.12" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Studio background */}
        <rect width="600" height="400" fill="#0b0916" />
        <circle cx="300" cy="230" r="180" fill="url(#fallbackGlow)" />

        {/* Ground grid / floor */}
        <ellipse cx="300" cy="300" rx="220" ry="70" fill="url(#cadGridSvg)" />
        <ellipse cx="300" cy="300" rx="140" ry="45" stroke="#e6d5b8" strokeOpacity="0.2" strokeWidth="1" />

        {/* Phase 2: Physics contact shadow blob */}
        {(isPhase2 || (progress > 30 && progress < 70)) && (
          <ellipse cx="300" cy="300" rx="85" ry="26" fill="#040308" fillOpacity="0.75" />
        )}

        {/* Phase 3: Studio soft reflection */}
        {isPhase3 && (
          <ellipse cx="300" cy="300" rx="110" ry="32" fill="#a855f7" fillOpacity="0.18" />
        )}

        {/* Isometric drone drawing */}
        <g transform="translate(300, 210)">
          {isPhase1 && (
            // Pure CAD wireframe lines & measurement callouts
            <g stroke="#e6d5b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              {/* Core Cylinder wireframe */}
              <ellipse cx="0" cy="-30" rx="70" ry="24" stroke="#e6d5b8" fill="#0f0d1c" fillOpacity="0.6" />
              <ellipse cx="0" cy="40" rx="70" ry="24" stroke="#e6d5b8" fill="none" />
              <line x1="-70" y1="-30" x2="-70" y2="40" stroke="#e6d5b8" />
              <line x1="70" y1="-30" x2="70" y2="40" stroke="#e6d5b8" />
              <line x1="-35" y1="-9" x2="-35" y2="61" stroke="#38bdf8" strokeOpacity="0.6" />
              <line x1="35" y1="-9" x2="35" y2="61" stroke="#38bdf8" strokeOpacity="0.6" />

              {/* Gimbal Ring Torus */}
              <ellipse cx="0" cy="5" rx="115" ry="32" stroke="#38bdf8" strokeDasharray="4 4" fill="none" />
              <ellipse cx="0" cy="5" rx="102" ry="26" stroke="#e6d5b8" fill="none" />

              {/* Visor Dome */}
              <path d="M -50 -32 A 50 50 0 0 1 50 -32" stroke="#e6d5b8" fill="none" />
              <line x1="0" y1="-82" x2="0" y2="-32" stroke="#38bdf8" strokeDasharray="2 2" />

              {/* Side stabilizers */}
              <rect x="-120" y="-15" width="24" height="60" rx="4" stroke="#e6d5b8" fill="none" />
              <rect x="96" y="-15" width="24" height="60" rx="4" stroke="#e6d5b8" fill="none" />

              {/* Telemetry mast */}
              <line x1="0" y1="-82" x2="0" y2="-125" stroke="#e6d5b8" />
              <circle cx="0" cy="-128" r="5" stroke="#38bdf8" fill="#38bdf8" fillOpacity="0.5" />

              {/* CAD Dimension arrows */}
              <line x1="-135" y1="-15" x2="-135" y2="45" stroke="#e6d5b8" strokeOpacity="0.5" />
              <text x="-165" y="18" fill="#e6d5b8" fontSize="10" fontFamily="monospace">60 mm</text>
            </g>
          )}

          {isPhase2 && (
            // Solid flat shaded geometry with physics bounce
            <g>
              {/* Stabilizers */}
              <rect x="-120" y="-15" width="24" height="60" rx="4" fill="#2d2b3c" stroke="#48445f" strokeWidth="1.5" />
              <rect x="96" y="-15" width="24" height="60" rx="4" fill="#1e1c2a" stroke="#48445f" strokeWidth="1.5" />

              {/* Lower base */}
              <polygon points="-55,42 55,42 30,80 -30,80" fill="#242133" stroke="#48445f" strokeWidth="1.5" />

              {/* Main Core Body */}
              <path d="M -70 -30 L 70 -30 L 70 40 L -70 40 Z" fill="#322e45" stroke="#48445f" strokeWidth="1.5" />
              <ellipse cx="0" cy="-30" rx="70" ry="24" fill="#423e59" stroke="#5a557a" strokeWidth="1.5" />
              <ellipse cx="0" cy="40" rx="70" ry="24" fill="#1f1d2b" stroke="#48445f" strokeWidth="1.5" />

              {/* Gimbal ring */}
              <ellipse cx="0" cy="5" rx="110" ry="30" fill="none" stroke="#635c82" strokeWidth="6" />

              {/* Front Optic */}
              <circle cx="0" cy="10" r="24" fill="#1b1926" stroke="#524c70" strokeWidth="2" />
              <circle cx="0" cy="10" r="14" fill="#2e2b3e" />

              {/* Visor dome */}
              <path d="M -50 -32 A 50 40 0 0 1 50 -32 Z" fill="#3d3954" stroke="#5a557a" strokeWidth="1.5" />

              {/* Antenna */}
              <line x1="0" y1="-72" x2="0" y2="-120" stroke="#6b648f" strokeWidth="3" />
              <circle cx="0" cy="-123" r="6" fill="#e6d5b8" />
            </g>
          )}

          {isPhase3 && (
            // Full PBR lit render with champagne & purple rim lighting
            <g>
              {/* Stabilizers with rim light */}
              <rect x="-120" y="-15" width="24" height="60" rx="4" fill="url(#purpleGrad)" opacity="0.85" />
              <rect x="96" y="-15" width="24" height="60" rx="4" fill="url(#champagneGold)" opacity="0.9" />

              {/* Lower thruster */}
              <polygon points="-55,42 55,42 30,80 -30,80" fill="#141122" stroke="#7c3aed" strokeWidth="1.5" />

              {/* Main Core Body with specular highlights */}
              <path d="M -70 -30 L 70 -30 L 70 40 L -70 40 Z" fill="#1a162b" />
              <ellipse cx="0" cy="-30" rx="70" ry="24" fill="url(#champagneGold)" fillOpacity="0.4" />
              <ellipse cx="0" cy="40" rx="70" ry="24" fill="#0d0b17" />

              {/* Gimbal orbital ring with glowing gradient */}
              <ellipse cx="0" cy="5" rx="112" ry="31" fill="none" stroke="url(#champagneGold)" strokeWidth="6" />
              <ellipse cx="0" cy="5" rx="112" ry="31" fill="none" stroke="#a855f7" strokeWidth="2" opacity="0.8" />

              {/* Front Optic Eye with energy core */}
              <circle cx="0" cy="10" r="26" fill="#0d0a18" stroke="#e6d5b8" strokeWidth="2" />
              <circle cx="0" cy="10" r="16" fill="url(#purpleGrad)" />
              <circle cx="-4" cy="6" r="4" fill="#ffffff" fillOpacity="0.8" />

              {/* Upper visor with specular sheen */}
              <path d="M -50 -32 A 50 40 0 0 1 50 -32 Z" fill="#251f3d" stroke="#e6d5b8" strokeWidth="1.5" />
              <path d="M -30 -45 A 30 20 0 0 1 20 -55" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" fill="none" />

              {/* Antenna with illuminated beacon */}
              <line x1="0" y1="-72" x2="0" y2="-120" stroke="#e6d5b8" strokeWidth="2" />
              <circle cx="0" cy="-123" r="7" fill="#f4ead8" />
              <circle cx="0" cy="-123" r="14" fill="#a855f7" fillOpacity="0.35" />
            </g>
          )}
        </g>
      </svg>
    </div>
  )
}

/**
 * Main WebGL Interactive 3D Render Construction Canvas component.
 */
export default function RenderBuildCanvas({
  progress = 0,
  phase = 0,
  className = '',
  language = 'es',
}) {
  const containerRef = useRef(null)
  const runtimeRef = useRef(null)
  const [webglFailed, setWebglFailed] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  // Keep state accessible to event handlers without recreation
  const stateRef = useRef({
    progress,
    phase,
    targetRotationY: 0.55,
    targetRotationX: 0.18,
    rotationY: 0.55,
    rotationX: 0.18,
    isDragging: false,
    startX: 0,
    startY: 0,
    bounceStartTime: 0,
    bounceActive: false,
    sweepStartTime: 0,
    sweepActive: false,
  })

  // Synchronize stateRef with incoming props
  useEffect(() => {
    const s = stateRef.current
    const prevPhase = s.phase
    s.progress = progress
    s.phase = phase

    // Trigger phase-specific animations when switching phases
    if (phase === 1 && prevPhase !== 1) {
      s.bounceStartTime = performance.now()
      s.bounceActive = true
    } else if (phase === 2 && prevPhase !== 2) {
      s.sweepStartTime = performance.now()
      s.sweepActive = true
    }

    // Update uniform values immediately if runtime exists
    if (runtimeRef.current) {
      const { droneProgram, floorProgram, requestRender } = runtimeRef.current
      const normProgress = Math.min(Math.max(progress / 100, 0), 1)
      droneProgram.uniforms.uProgress.value = normProgress
      floorProgram.uniforms.uProgress.value = normProgress
      requestRender()
    }
  }, [progress, phase])

  // Reset orientation handler
  const handleResetOrientation = useCallback(() => {
    const s = stateRef.current
    s.targetRotationY = 0.55
    s.targetRotationX = 0.18
    if (runtimeRef.current) {
      runtimeRef.current.requestRender()
    }
  }, [])

  // WebGL initialization effect
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let renderer
    let gl
    let camera
    let scene
    let modelGroup
    let droneMesh
    let floorMesh
    let droneProgram
    let floorProgram
    let rafId = null

    try {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      renderer = new Renderer({
        width: Math.max(container.clientWidth, 320),
        height: Math.max(container.clientHeight, 320),
        dpr,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      })
      gl = renderer.gl
      if (!gl) {
        setWebglFailed(true)
        return
      }

      // Check / enable standard derivatives extension if WebGL 1
      let fragmentPrefix = ''
      if (renderer.isWebgl2) {
        fragmentPrefix = '#define USE_DERIVATIVES\n'
      } else if (gl.getExtension('OES_standard_derivatives')) {
        fragmentPrefix = '#extension GL_OES_standard_derivatives : enable\n#define USE_DERIVATIVES\n'
      }

      renderer.gl.canvas.className = 'w-full h-full block cursor-grab active:cursor-grabbing touch-none select-none'
      renderer.gl.canvas.setAttribute('role', 'img')
      renderer.gl.canvas.setAttribute(
        'aria-label',
        language === 'en'
          ? 'Interactive 3D model showing CAD wireframe, solid physics, and final rendered shaders'
          : 'Modelo 3D interactivo que muestra malla CAD, física sólida y shaders de render final'
      )
      container.appendChild(renderer.gl.canvas)

      // Camera setup
      camera = new Camera(gl, {
        fov: 40,
        aspect: container.clientWidth / container.clientHeight,
        near: 0.1,
        far: 40,
      })
      camera.position.set(0, 0.75, 4.4)
      camera.lookAt([0, 0.12, 0])

      // Scene hierarchy
      scene = new Transform()
      modelGroup = new Transform()
      modelGroup.setParent(scene)

      // Uniforms
      const uChampagne = new Float32Array([0.902, 0.835, 0.722]) // #e6d5b8
      const uPurple = new Float32Array([0.659, 0.333, 0.969])    // #a855f7

      droneProgram = new Program(gl, {
        vertex: DRONE_VERTEX_SHADER,
        fragment: fragmentPrefix + DRONE_FRAGMENT_SHADER,
        uniforms: {
          uProgress: { value: stateRef.current.progress / 100 },
          uSweep: { value: stateRef.current.phase === 2 ? 1.0 : 0.0 },
          uChampagne: { value: uChampagne },
          uPurple: { value: uPurple },
        },
        transparent: true,
        depthTest: true,
        depthWrite: true,
        cullFace: false,
      })

      const droneGeo = buildCompositeDroneGeometry(gl)
      droneMesh = new Mesh(gl, { geometry: droneGeo, program: droneProgram })
      droneMesh.setParent(modelGroup)

      // Ground plane
      floorProgram = new Program(gl, {
        vertex: FLOOR_VERTEX_SHADER,
        fragment: FLOOR_FRAGMENT_SHADER,
        uniforms: {
          uProgress: { value: stateRef.current.progress / 100 },
          uBounceY: { value: 0.0 },
          uChampagne: { value: uChampagne },
          uPurple: { value: uPurple },
        },
        transparent: true,
        depthTest: true,
        depthWrite: false,
      })

      const floorGeo = new Plane(gl, { width: 10, height: 10, widthSegments: 1, heightSegments: 1 })
      floorMesh = new Mesh(gl, { geometry: floorGeo, program: floorProgram })
      floorMesh.rotation.x = -Math.PI / 2
      floorMesh.position.y = -1.15
      floorMesh.setParent(scene)
    } catch {
      setWebglFailed(true)
      return
    }

    let isIntersecting = true
    let isPageVisible = !document.hidden
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let isReducedMotion = mediaQuery.matches

    // Render trigger helper
    const renderOnce = () => {
      if (!gl || !container) return
      try {
        renderer.render({ scene, camera })
      } catch (err) {
        console.warn('WebGL render error, falling back to SVG:', err)
        setWebglFailed(true)
      }
    }

    // Animation loop
    const tick = (now) => {
      rafId = null
      const s = stateRef.current

      // Handle physics bounce in Phase 2
      let currentBounce = 0
      if (s.bounceActive) {
        const elapsed = (now - s.bounceStartTime) * 0.001
        if (elapsed < 1.3) {
          const decay = Math.exp(-elapsed * 3.6)
          const wave = Math.abs(Math.cos(elapsed * Math.PI * 3.2))
          currentBounce = 1.15 * decay * wave
        } else {
          currentBounce = 0
          s.bounceActive = false
        }
      }

      // Handle render bucket sweep in Phase 3
      if (s.sweepActive) {
        const elapsed = (now - s.sweepStartTime) * 0.001
        const sweepDuration = 1.6
        if (elapsed < sweepDuration) {
          droneProgram.uniforms.uSweep.value = elapsed / sweepDuration
        } else {
          droneProgram.uniforms.uSweep.value = 1.0
          s.sweepActive = false
        }
      } else if (s.phase === 2) {
        droneProgram.uniforms.uSweep.value = 1.0
      } else {
        droneProgram.uniforms.uSweep.value = 0.0
      }

      // Update positions
      modelGroup.position.y = currentBounce
      floorProgram.uniforms.uBounceY.value = currentBounce

      // Auto-rotation when not interacting and reduced-motion not active
      if (!isReducedMotion && !s.isDragging) {
        s.targetRotationY += 0.0055
      }

      // Smooth damped rotation interpolation
      s.rotationY += (s.targetRotationY - s.rotationY) * 0.12
      s.rotationX += (s.targetRotationX - s.rotationX) * 0.12
      modelGroup.rotation.y = s.rotationY
      modelGroup.rotation.x = s.rotationX

      try {
        renderOnce()
      } catch (err) {
        console.warn('Animation loop render error:', err)
        setWebglFailed(true)
      }

      // Loop condition: continue loop if animating or page is active and not reduced motion
      if (isIntersecting && isPageVisible) {
        if (!isReducedMotion || s.isDragging || s.bounceActive || s.sweepActive) {
          rafId = requestAnimationFrame(tick)
        }
      }
    }

    const startLoop = () => {
      if (rafId === null && isIntersecting && isPageVisible) {
        rafId = requestAnimationFrame(tick)
      }
    }

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId)
        rafId = null
      }
    }

    const syncLoop = () => {
      if (isIntersecting && isPageVisible) {
        startLoop()
      } else {
        stopLoop()
      }
    }

    // Pointer Drag Controls
    const canvas = renderer.gl.canvas

    const onPointerDown = (e) => {
      stateRef.current.isDragging = true
      stateRef.current.startX = e.clientX
      stateRef.current.startY = e.clientY
      if (canvas.setPointerCapture) {
        canvas.setPointerCapture(e.pointerId)
      }
      startLoop()
    }

    const onPointerMove = (e) => {
      const s = stateRef.current
      if (!s.isDragging) return
      const dx = e.clientX - s.startX
      const dy = e.clientY - s.startY
      s.startX = e.clientX
      s.startY = e.clientY

      s.targetRotationY += dx * 0.008
      s.targetRotationX = Math.max(-0.55, Math.min(0.65, s.targetRotationX + dy * 0.006))
      startLoop()
    }

    const onPointerUp = (e) => {
      stateRef.current.isDragging = false
      if (canvas.releasePointerCapture && canvas.hasPointerCapture?.(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId)
      }
    }

    canvas.addEventListener('pointerdown', onPointerDown)
    canvas.addEventListener('pointermove', onPointerMove)
    canvas.addEventListener('pointerup', onPointerUp)
    canvas.addEventListener('pointercancel', onPointerUp)

    // Resize handling
    const handleResize = () => {
      if (!container || !renderer || !camera) return
      const width = Math.max(container.clientWidth, 280)
      const height = Math.max(container.clientHeight, 280)
      renderer.setSize(width, height)
      camera.perspective({ aspect: width / height })
      try {
        renderOnce()
      } catch (err) {
        console.warn('Animation loop render error:', err)
        setWebglFailed(true)
      }
    }

    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)

    // Visibility and Intersection observers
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

    const onVisibilityChange = () => {
      isPageVisible = !document.hidden
      syncLoop()
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    const onMotionChange = (e) => {
      isReducedMotion = e.matches
      if (isReducedMotion) {
        stopLoop()
        try {
        renderOnce()
      } catch (err) {
        console.warn('Animation loop render error:', err)
        setWebglFailed(true)
      }
      } else {
        startLoop()
      }
    }

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', onMotionChange)
    } else if (mediaQuery.addListener) {
      mediaQuery.addListener(onMotionChange)
    }

    // Save runtime references for external triggers
    runtimeRef.current = {
      droneProgram,
      floorProgram,
      requestRender: () => {
        if (isReducedMotion && !stateRef.current.bounceActive && !stateRef.current.sweepActive) {
          try {
        renderOnce()
      } catch (err) {
        console.warn('Animation loop render error:', err)
        setWebglFailed(true)
      }
        } else {
          startLoop()
        }
      },
      resetOrientation: handleResetOrientation,
    }

    // Initial render and loop start
    renderOnce()
    startLoop()

    return () => {
      runtimeRef.current = null
      stopLoop()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)

      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', onMotionChange)
      } else if (mediaQuery.removeListener) {
        mediaQuery.removeListener(onMotionChange)
      }

      canvas.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerup', onPointerUp)
      canvas.removeEventListener('pointercancel', onPointerUp)

      if (canvas.parentNode === container) {
        container.removeChild(canvas)
      }
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [handleResetOrientation, language])

  if (webglFailed) {
    return <RenderBuildSvgFallback phase={phase} progress={progress} language={language} />
  }

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative w-full h-[360px] sm:h-[460px] lg:h-[520px] overflow-hidden rounded-2xl border hairline bg-obsidian/90 ${className}`}
    >
      {/* CAD technical dimension corner brackets */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 z-10 flex flex-col justify-between"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-champagne/90">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-champagne shadow-[0_0_8px_rgba(230,213,184,0.8)]" />
            <span>
              {phase === 0
                ? (language === 'en' ? 'CAD Topology' : 'Topología CAD')
                : phase === 1
                ? (language === 'en' ? 'Physics Simulation' : 'Simulación física')
                : (language === 'en' ? 'PBR Shading' : 'Renderizado PBR')}
            </span>
          </div>

          <button
            type="button"
            onClick={handleResetOrientation}
            title={language === 'en' ? 'Reset view' : 'Restablecer vista'}
            aria-label={language === 'en' ? 'Reset view orientation' : 'Restablecer orientación de vista'}
            className="pointer-events-auto rounded-lg border hairline bg-surface/85 px-2.5 py-1 text-[11px] font-mono text-silver hover:text-champagne hover:border-champagne/40 transition-colors active:scale-[0.96]"
          >
            {language === 'en' ? 'Reset view' : 'Centrar'}
          </button>
        </div>

        <div className="flex items-end justify-between font-mono text-[10px] text-silver-muted/80">
          <div className="flex items-center gap-3">
            <span>
              {language === 'en' ? 'Rot X' : 'Rot X'}: {Math.round(stateRef.current.rotationX * (180 / Math.PI))}°
            </span>
            <span>
              {language === 'en' ? 'Rot Y' : 'Rot Y'}: {Math.round(stateRef.current.rotationY * (180 / Math.PI)) % 360}°
            </span>
          </div>
          <span
            className={`transition-opacity duration-300 ${
              isHovered ? 'opacity-100 text-champagne' : 'opacity-60'
            }`}
          >
            {language === 'en' ? 'Drag to rotate' : 'Arrastra para rotar'}
          </span>
        </div>
      </div>
    </div>
  )
}
