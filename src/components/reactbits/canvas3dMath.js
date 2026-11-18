/**
 * Shared 3D vector projection, geometry builders, and faceted PBR Canvas 2D renderer.
 * Convention: +X right, +Y down (-Y up), +Z toward viewer when yaw = 0.
 */

export const PLANT_MATERIALS = {
  floorSlab: { base: [22, 24, 34], ambient: 0.42, diffuse: 0.52, spec: 10, shininess: 14 },
  floorTrim: { base: [42, 46, 62], ambient: 0.36, diffuse: 0.56, spec: 18, shininess: 18 },
  steelDark: { base: [44, 48, 60], ambient: 0.34, diffuse: 0.62, spec: 34, shininess: 22 },
  steelMid: { base: [86, 94, 114], ambient: 0.36, diffuse: 0.68, spec: 64, shininess: 28 },
  aluminum: { base: [164, 174, 194], ambient: 0.4, diffuse: 0.72, spec: 110, shininess: 42 },
  chrome: { base: [212, 222, 238], ambient: 0.45, diffuse: 0.76, spec: 155, shininess: 64 },
  champagne: { base: [224, 198, 138], ambient: 0.4, diffuse: 0.72, spec: 112, shininess: 36 },
  amethyst: { base: [139, 92, 246], ambient: 0.42, diffuse: 0.72, spec: 86, shininess: 32 },
  cyanGlow: { base: [56, 189, 248], ambient: 0.55, diffuse: 0.7, spec: 110, shininess: 40 },
  emeraldGlow: { base: [52, 211, 153], ambient: 0.58, diffuse: 0.68, spec: 95, shininess: 36 },
  amberGlow: { base: [251, 191, 36], ambient: 0.62, diffuse: 0.65, spec: 95, shininess: 36 },
  roseGlow: { base: [248, 113, 113], ambient: 0.6, diffuse: 0.65, spec: 90, shininess: 34 },
  carton: { base: [176, 146, 108], ambient: 0.4, diffuse: 0.62, spec: 16, shininess: 10 },
}

export function createPartBuilder(groupName) {
  const rawVerts = []
  const rawFaces = []
  const rawEdges = []

  const addVertex = (x, y, z) => {
    const idx = rawVerts.length
    rawVerts.push([x, y, z])
    return idx
  }

  const pushTriOrQuad = (indices, matKey, emissive = 0) => {
    rawFaces.push({ indices, matKey, emissive })
  }

  const addBox = (cx, cy, cz, w, h, d, matKey, emissive = 0) => {
    const hx = w * 0.5
    const hy = h * 0.5
    const hz = d * 0.5
    const v = [
      addVertex(cx - hx, cy - hy, cz - hz),
      addVertex(cx + hx, cy - hy, cz - hz),
      addVertex(cx + hx, cy + hy, cz - hz),
      addVertex(cx - hx, cy + hy, cz - hz),
      addVertex(cx - hx, cy - hy, cz + hz),
      addVertex(cx + hx, cy - hy, cz + hz),
      addVertex(cx + hx, cy + hy, cz + hz),
      addVertex(cx - hx, cy + hy, cz + hz),
    ]
    // Outward winding so normal points away from center when using cross(v1-v0, v2-v0)
    const quads = [
      [v[4], v[5], v[6], v[7]], // +Z front
      [v[1], v[0], v[3], v[2]], // -Z back
      [v[0], v[1], v[5], v[4]], // -Y top
      [v[3], v[7], v[6], v[2]], // +Y bottom
      [v[1], v[2], v[6], v[5]], // +X right
      [v[0], v[4], v[7], v[3]], // -X left
    ]
    for (const q of quads) pushTriOrQuad(q, matKey, emissive)

    const edgePairs = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ]
    for (const [a, b] of edgePairs) rawEdges.push([v[a], v[b]])
  }

  const addCylinderY = (cx, yTop, yBottom, radiusTop, radiusBot, radialSegs, matKey, emissive = 0) => {
    const topRing = []
    const botRing = []
    for (let i = 0; i < radialSegs; i++) {
      const a = (i / radialSegs) * Math.PI * 2
      const ca = Math.cos(a)
      const sa = Math.sin(a)
      topRing.push(addVertex(cx + ca * radiusTop, yTop, sa * radiusTop))
      botRing.push(addVertex(cx + ca * radiusBot, yBottom, sa * radiusBot))
    }
    const topCenter = addVertex(cx, yTop, 0)
    const botCenter = addVertex(cx, yBottom, 0)

    for (let i = 0; i < radialSegs; i++) {
      const n = (i + 1) % radialSegs
      pushTriOrQuad([topRing[i], botRing[i], botRing[n], topRing[n]], matKey, emissive)
      pushTriOrQuad([topCenter, topRing[i], topRing[n]], matKey, emissive)
      pushTriOrQuad([botCenter, botRing[n], botRing[i]], matKey, emissive)
      rawEdges.push([topRing[i], topRing[n]], [botRing[i], botRing[n]])
      if (i % 2 === 0) rawEdges.push([topRing[i], botRing[i]])
    }
  }

  const addBeacon = (cx, yBase, cz, matKey, scale = 1) => {
    const poleH = 0.16 * scale
    addBox(cx, yBase - poleH * 0.5, cz, 0.025 * scale, poleH, 0.025 * scale, 'steelMid')
    addBox(cx, yBase - poleH - 0.045 * scale, cz, 0.075 * scale, 0.09 * scale, 0.075 * scale, matKey, 0.55)
    addBox(cx, yBase - poleH - 0.098 * scale, cz, 0.082 * scale, 0.018 * scale, 0.082 * scale, 'steelDark')
  }

  return { groupName, rawVerts, rawFaces, rawEdges, addBox, addCylinderY, addBeacon }
}

export function rotateVec(x, y, z, sinY, cosY, sinP, cosP) {
  const x1 = x * cosY - z * sinY
  const z1 = x * sinY + z * cosY
  const y2 = y * cosP - z1 * sinP
  const z2 = y * sinP + z1 * cosP
  return [x1, y2, z2]
}

export function projectVec(rx, ry, rz, cx, cy, focal, camDist) {
  const depth = rz + camDist
  if (depth <= 0.35) return null
  const scale = focal / depth
  return [cx + rx * scale, cy + ry * scale, depth, scale]
}

export function shadeColor(mat, nx, ny, nz, emissiveBoost = 0) {
  // Key light from top-front-right (viewer looks along +Z from -Z), rim from back-left
  const kx = 0.5, ky = -0.68, kz = -0.54
  const rx = -0.62, ry = -0.36, rz = 0.69
  const ndl = Math.max(0, nx * kx + ny * ky + nz * kz)
  const ndr = Math.max(0, nx * rx + ny * ry + nz * rz)

  // Halfway vector toward viewer (0, 0, -1)
  const hx = kx * 0.48, hy = ky * 0.48, hz = kz - 1
  const hLen = Math.hypot(hx, hy, hz) || 1
  const ndh = Math.max(0, (nx * hx + ny * hy + nz * hz) / hLen)
  const spec = Math.pow(ndh, mat.shininess || 24) * (mat.spec || 30)

  const lit = Math.min(1.45, (mat.ambient ?? 0.35) + ndl * (mat.diffuse ?? 0.65) + ndr * 0.22 + emissiveBoost)
  const r = Math.min(255, Math.round(mat.base[0] * lit + spec + emissiveBoost * 70))
  const g = Math.min(255, Math.round(mat.base[1] * lit + spec + emissiveBoost * 70))
  const b = Math.min(255, Math.round(mat.base[2] * lit + spec + emissiveBoost * 75))
  return `rgb(${r},${g},${b})`
}
