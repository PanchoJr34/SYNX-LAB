const TAU = Math.PI * 2

export const MATERIALS = {
  titanium: {
    base: [48, 50, 70],
    ambient: [18, 17, 28],
    specular: [175, 190, 225],
    shininess: 36,
    specPower: 0.58,
  },
  chrome: {
    base: [188, 199, 222],
    ambient: [44, 48, 65],
    specular: [255, 255, 255],
    shininess: 76,
    specPower: 0.96,
  },
  champagne: {
    base: [230, 213, 184],
    ambient: [64, 52, 38],
    specular: [255, 248, 232],
    shininess: 56,
    specPower: 0.88,
  },
  amethyst: {
    base: [132, 68, 242],
    ambient: [40, 20, 82],
    specular: [224, 192, 255],
    shininess: 52,
    specPower: 0.82,
  },
  slateDark: {
    base: [28, 29, 42],
    ambient: [12, 12, 20],
    specular: [125, 136, 172],
    shininess: 26,
    specPower: 0.36,
  },
  opticCyan: {
    base: [56, 189, 248],
    ambient: [18, 58, 86],
    specular: [224, 246, 255],
    shininess: 86,
    specPower: 0.95,
  },
}

function normalize3(x, y, z) {
  const len = Math.hypot(x, y, z) || 1
  return [x / len, y / len, z / len]
}

function cross3(a, b) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ]
}

function buildOrthonormalBasis(dx, dy, dz) {
  const d = normalize3(dx, dy, dz)
  const upRef = Math.abs(d[1]) < 0.88 ? [0, 1, 0] : [1, 0, 0]
  const rightRaw = cross3(upRef, d)
  const right = normalize3(rightRaw[0], rightRaw[1], rightRaw[2])
  const upRaw = cross3(d, right)
  const up = normalize3(upRaw[0], upRaw[1], upRaw[2])
  return { d, right, up }
}

function createMeshBuilder() {
  const vertices = []
  const faces = []
  const edges = []
  const edgeSeen = new Set()

  function addVertex(x, y, z, isKey = false) {
    vertices.push({ x, y, z, isKey })
    return vertices.length - 1
  }

  function addEdge(a, b) {
    const lo = a < b ? a : b
    const hi = a < b ? b : a
    const key = `${lo}_${hi}`
    if (!edgeSeen.has(key)) {
      edgeSeen.add(key)
      edges.push({ a: lo, b: hi })
    }
  }

  function addFace(indices, material, doubleSided = false) {
    faces.push({ indices, material, doubleSided })
    for (let i = 0; i < indices.length; i++) {
      addEdge(indices[i], indices[(i + 1) % indices.length])
    }
  }

  function addLathe(profile, segments, material, closedProfile = false, origin = [0, 0, 0]) {
    const [ox, oy, oz] = origin
    const rings = []
    for (let p = 0; p < profile.length; p++) {
      const { r, y, key } = profile[p]
      const ring = []
      for (let s = 0; s < segments; s++) {
        const theta = (s / segments) * TAU
        ring.push(
          addVertex(
            ox + r * Math.cos(theta),
            oy + y,
            oz + r * Math.sin(theta),
            Boolean(key)
          )
        )
      }
      rings.push(ring)
    }

    const rowCount = closedProfile ? profile.length : profile.length - 1
    for (let p = 0; p < rowCount; p++) {
      const r0 = rings[p]
      const r1 = rings[(p + 1) % profile.length]
      for (let s = 0; s < segments; s++) {
        const sn = (s + 1) % segments
        addFace([r0[s], r1[s], r1[sn], r0[sn]], material, false)
      }
    }
  }

  function addBox(cx, cy, cz, hx, hy, hz, rotY = 0, rotZ = 0, material = 'titanium') {
    const localPts = [
      [-hx, -hy, -hz],
      [hx, -hy, -hz],
      [hx, hy, -hz],
      [-hx, hy, -hz],
      [-hx, -hy, hz],
      [hx, -hy, hz],
      [hx, hy, hz],
      [-hx, hy, hz],
    ]
    const cz0 = Math.cos(rotZ)
    const sz0 = Math.sin(rotZ)
    const cy0 = Math.cos(rotY)
    const sy0 = Math.sin(rotY)

    const idx = localPts.map(([lx, ly, lz]) => {
      const x1 = lx * cz0 - ly * sz0
      const y1 = lx * sz0 + ly * cz0
      const z1 = lz
      const x2 = x1 * cy0 + z1 * sy0
      const y2 = y1
      const z2 = -x1 * sy0 + z1 * cy0
      return addVertex(cx + x2, cy + y2, cz + z2, true)
    })

    addFace([idx[0], idx[3], idx[2], idx[1]], material)
    addFace([idx[4], idx[5], idx[6], idx[7]], material)
    addFace([idx[0], idx[1], idx[5], idx[4]], material)
    addFace([idx[3], idx[7], idx[6], idx[2]], material)
    addFace([idx[0], idx[4], idx[7], idx[3]], material)
    addFace([idx[1], idx[2], idx[6], idx[5]], material)
  }

  function addCylinderBetween(
    pA,
    pB,
    rA,
    rB,
    segments,
    material,
    capStart = true,
    capEnd = true
  ) {
    const dx = pB[0] - pA[0]
    const dy = pB[1] - pA[1]
    const dz = pB[2] - pA[2]
    const len = Math.hypot(dx, dy, dz)
    if (len < 1e-6) return

    const { right, up } = buildOrthonormalBasis(dx, dy, dz)
    const ring0 = []
    const ring1 = []

    for (let s = 0; s < segments; s++) {
      const theta = (s / segments) * TAU
      const ct = Math.cos(theta)
      const st = Math.sin(theta)
      const rx = right[0] * ct + up[0] * st
      const ry = right[1] * ct + up[1] * st
      const rz = right[2] * ct + up[2] * st
      ring0.push(addVertex(pA[0] + rx * rA, pA[1] + ry * rA, pA[2] + rz * rA, s % 2 === 0))
      ring1.push(addVertex(pB[0] + rx * rB, pB[1] + ry * rB, pB[2] + rz * rB, s % 2 === 0))
    }

    for (let s = 0; s < segments; s++) {
      const sn = (s + 1) % segments
      addFace([ring0[s], ring0[sn], ring1[sn], ring1[s]], material, false)
    }

    if (capStart && rA > 1e-4) {
      const cA = addVertex(pA[0], pA[1], pA[2], false)
      for (let s = 0; s < segments; s++) {
        const sn = (s + 1) % segments
        addFace([cA, ring0[sn], ring0[s]], material, false)
      }
    }

    if (capEnd && rB > 1e-4) {
      const cB = addVertex(pB[0], pB[1], pB[2], false)
      for (let s = 0; s < segments; s++) {
        const sn = (s + 1) % segments
        addFace([cB, ring1[s], ring1[sn]], material, false)
      }
    }
  }

  function addBeamBetween(pA, pB, halfW, halfH, material = 'titanium') {
    const dx = pB[0] - pA[0]
    const dy = pB[1] - pA[1]
    const dz = pB[2] - pA[2]
    if (Math.hypot(dx, dy, dz) < 1e-6) return

    const { right, up } = buildOrthonormalBasis(dx, dy, dz)
    const mapPt = (base, lw, lh) =>
      addVertex(
        base[0] + right[0] * lw + up[0] * lh,
        base[1] + right[1] * lw + up[1] * lh,
        base[2] + right[2] * lw + up[2] * lh,
        true
      )

    const a0 = mapPt(pA, -halfW, -halfH)
    const a1 = mapPt(pA, halfW, -halfH)
    const a2 = mapPt(pA, halfW, halfH)
    const a3 = mapPt(pA, -halfW, halfH)

    const b0 = mapPt(pB, -halfW, -halfH)
    const b1 = mapPt(pB, halfW, -halfH)
    const b2 = mapPt(pB, halfW, halfH)
    const b3 = mapPt(pB, -halfW, halfH)

    addFace([a0, a3, a2, a1], material)
    addFace([b0, b1, b2, b3], material)
    addFace([a0, a1, b1, b0], material)
    addFace([a3, b3, b2, a2], material)
    addFace([a0, b0, b3, a3], material)
    addFace([a1, a2, b2, b1], material)
  }

  function addOctahedron(cx, cy, cz, rx, ry, rz, material = 'amethyst') {
    const top = addVertex(cx, cy + ry, cz, true)
    const bot = addVertex(cx, cy - ry, cz, true)
    const pX = addVertex(cx + rx, cy, cz, true)
    const nX = addVertex(cx - rx, cy, cz, true)
    const pZ = addVertex(cx, cy, cz + rz, true)
    const nZ = addVertex(cx, cy, cz - rz, true)

    addFace([top, pZ, pX], material)
    addFace([top, pX, nZ], material)
    addFace([top, nZ, nX], material)
    addFace([top, nX, pZ], material)

    addFace([bot, pX, pZ], material)
    addFace([bot, nZ, pX], material)
    addFace([bot, nX, nZ], material)
    addFace([bot, pZ, nX], material)
  }

  function finalize(floorY = -0.94) {
    let minX = Infinity
    let maxX = -Infinity
    let minY = Infinity
    let maxY = -Infinity
    let minZ = Infinity
    let maxZ = -Infinity

    for (let i = 0; i < vertices.length; i++) {
      const v = vertices[i]
      if (v.x < minX) minX = v.x
      if (v.x > maxX) maxX = v.x
      if (v.y < minY) minY = v.y
      if (v.y > maxY) maxY = v.y
      if (v.z < minZ) minZ = v.z
      if (v.z > maxZ) maxZ = v.z
    }

    const bboxCorners = [
      [minX, minY, minZ],
      [maxX, minY, minZ],
      [maxX, maxY, minZ],
      [minX, maxY, minZ],
      [minX, minY, maxZ],
      [maxX, minY, maxZ],
      [maxX, maxY, maxZ],
      [minX, maxY, maxZ],
    ]

    const bboxEdges = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 4],
      [0, 4],
      [1, 5],
      [2, 6],
      [3, 7],
    ]

    return {
      vertices,
      faces,
      edges,
      bboxCorners,
      bboxEdges,
      floorY,
      bounds: { minX, maxX, minY, maxY, minZ, maxZ },
    }
  }

  return {
    addVertex,
    addFace,
    addLathe,
    addBox,
    addCylinderBetween,
    addBeamBetween,
    addOctahedron,
    finalize,
  }
}

// ============================================================================
// Model 1: 6-DOF Industrial Articulated Robotic Arm & Servo Gripper
// ============================================================================

function buildRoboticArm() {
  const m = createMeshBuilder()
  const baseCenter = [-0.30, 0, 0]

  // 1) Heavy Octagonal Machined Pedestal & Azimuth Slewing Collar
  m.addLathe(
    [
      { r: 0.001, y: -0.90 },
      { r: 0.62, y: -0.90, key: true },
      { r: 0.64, y: -0.82, key: true },
      { r: 0.56, y: -0.78 },
      { r: 0.54, y: -0.72 },
      { r: 0.44, y: -0.68, key: true },
      { r: 0.44, y: -0.58 },
      { r: 0.36, y: -0.54, key: true },
      { r: 0.001, y: -0.54 },
    ],
    8,
    'slateDark',
    false,
    baseCenter
  )

  // Luminous violet harmonic-drive azimuth ring + chrome crown
  m.addLathe(
    [
      { r: 0.45, y: -0.69 },
      { r: 0.48, y: -0.66, key: true },
      { r: 0.48, y: -0.60, key: true },
      { r: 0.45, y: -0.57 },
    ],
    16,
    'amethyst',
    true,
    baseCenter
  )

  // 8 anchor bolts seated cleanly on the octagonal base flange
  for (let i = 0; i < 8; i++) {
    const theta = (i / 8) * TAU + Math.PI / 8
    const rBolt = 0.545
    m.addBox(
      baseCenter[0] + rBolt * Math.cos(theta),
      -0.785,
      rBolt * Math.sin(theta),
      0.032,
      0.028,
      0.032,
      -theta,
      0,
      'champagne'
    )
  }

  // 2) Turret Saddle & Twin Cheek Plates supporting Axis-2 Shoulder
  const pShoulder = [-0.26, -0.32, 0]
  m.addBox(baseCenter[0], -0.44, 0, 0.24, 0.14, 0.24, 0, 0, 'titanium')
  m.addBox(-0.28, -0.38, -0.22, 0.17, 0.18, 0.045, 0, 0, 'chrome')
  m.addBox(-0.28, -0.38, 0.22, 0.17, 0.18, 0.045, 0, 0, 'chrome')

  // Axis-2 Shoulder Servo Drum (transverse cylinder) + champagne end caps
  m.addCylinderBetween([-0.26, -0.32, -0.32], [-0.26, -0.32, 0.32], 0.19, 0.19, 16, 'titanium')
  m.addCylinderBetween([-0.26, -0.32, -0.35], [-0.26, -0.32, -0.31], 0.14, 0.14, 12, 'champagne')
  m.addCylinderBetween([-0.26, -0.32, 0.31], [-0.26, -0.32, 0.35], 0.14, 0.14, 12, 'champagne')

  // Rear counterweight / controller block on turret
  m.addBox(-0.56, -0.38, 0, 0.12, 0.13, 0.18, 0, 0, 'slateDark')

  // 3) Articulated Upper Arm Twin Parallel Boom + Cross Ribs + Hydraulic Piston
  const pElbow = [-0.52, 0.44, 0]
  // Twin left/right C-channel arms in brushed chrome
  m.addBeamBetween([pShoulder[0], pShoulder[1], -0.15], [pElbow[0], pElbow[1], -0.15], 0.042, 0.09, 'chrome')
  m.addBeamBetween([pShoulder[0], pShoulder[1], 0.15], [pElbow[0], pElbow[1], 0.15], 0.042, 0.09, 'chrome')
  // Inner titanium spine truss + 3 machined cross plates
  m.addBeamBetween(pShoulder, pElbow, 0.065, 0.055, 'titanium')
  for (const t of [0.28, 0.54, 0.78]) {
    const mx = pShoulder[0] + (pElbow[0] - pShoulder[0]) * t
    const my = pShoulder[1] + (pElbow[1] - pShoulder[1]) * t
    m.addBox(mx, my, 0, 0.06, 0.05, 0.18, 0, 0.32, 'slateDark')
  }

  // Diagonal hydraulic assist cylinder linking rear turret lug to mid-boom
  const hydBase = [-0.62, -0.28, 0]
  const hydMid = [-0.52, 0.02, 0]
  const hydTop = [-0.44, 0.24, 0]
  m.addCylinderBetween(hydBase, hydMid, 0.055, 0.055, 10, 'amethyst')
  m.addCylinderBetween(hydMid, hydTop, 0.028, 0.028, 10, 'champagne')

  // 4) Axis-3 Elbow Servo Drum & Extended Motor Tail Housing
  m.addCylinderBetween([-0.52, 0.44, -0.28], [-0.52, 0.44, 0.28], 0.17, 0.17, 16, 'titanium')
  m.addCylinderBetween([-0.52, 0.44, -0.31], [-0.52, 0.44, -0.27], 0.12, 0.12, 12, 'champagne')
  m.addCylinderBetween([-0.52, 0.44, 0.27], [-0.52, 0.44, 0.31], 0.12, 0.12, 12, 'champagne')
  // Protruding rear servo gearbox housing behind elbow
  m.addCylinderBetween([-0.52, 0.44, 0], [-0.82, 0.48, 0], 0.135, 0.105, 14, 'slateDark')
  m.addCylinderBetween([-0.82, 0.48, 0], [-0.86, 0.49, 0], 0.09, 0.075, 12, 'amethyst')

  // 5) Tapered Forearm Tube reaching dynamically forward + Overhead Conduit Rail
  const pWrist = [0.46, 0.26, 0.06]
  m.addCylinderBetween([-0.44, 0.44, 0], pWrist, 0.135, 0.088, 14, 'chrome')
  // Reinforcement collar near elbow & wrist
  m.addCylinderBetween([-0.42, 0.44, 0], [-0.30, 0.42, 0], 0.155, 0.15, 14, 'titanium')
  m.addCylinderBetween([0.32, 0.285, 0.05], pWrist, 0.11, 0.105, 14, 'amethyst')
  // Secondary top power/telemetry rail running parallel along forearm
  m.addBeamBetween([-0.40, 0.59, 0], [0.40, 0.40, 0.05], 0.032, 0.032, 'champagne')

  // 6) Axis-4/5 Spherical Wrist Gimbal & End-Effector Adapter
  const pKnuckle = [0.68, 0.05, 0.09]
  m.addOctahedron(pWrist[0], pWrist[1], pWrist[2], 0.125, 0.125, 0.125, 'titanium')
  m.addCylinderBetween(pWrist, pKnuckle, 0.082, 0.115, 12, 'chrome')
  m.addCylinderBetween([0.62, 0.11, 0.08], [0.71, 0.02, 0.095], 0.14, 0.14, 14, 'champagne')

  // 7) 3-Jaw Precision Mechanical Gripper clamping a Luminous Calibration Core
  const dWrist = normalize3(
    pKnuckle[0] - pWrist[0],
    pKnuckle[1] - pWrist[1],
    pKnuckle[2] - pWrist[2]
  )
  const { right: wR, up: wU } = buildOrthonormalBasis(dWrist[0], dWrist[1], dWrist[2])

  const gripCenter = [
    pKnuckle[0] + dWrist[0] * 0.26,
    pKnuckle[1] + dWrist[1] * 0.26,
    pKnuckle[2] + dWrist[2] * 0.26,
  ]

  // Floating faceted target crystal held between the 3 servo claws
  m.addOctahedron(gripCenter[0], gripCenter[1], gripCenter[2], 0.11, 0.11, 0.11, 'opticCyan')

  for (let j = 0; j < 3; j++) {
    const phi = (j / 3) * TAU + 0.35
    const cp = Math.cos(phi)
    const sp = Math.sin(phi)
    const radX = wR[0] * cp + wU[0] * sp
    const radY = wR[1] * cp + wU[1] * sp
    const radZ = wR[2] * cp + wU[2] * sp

    const pBase = [
      pKnuckle[0] + radX * 0.11,
      pKnuckle[1] + radY * 0.11,
      pKnuckle[2] + radZ * 0.11,
    ]
    const pMid = [
      pKnuckle[0] + dWrist[0] * 0.16 + radX * 0.22,
      pKnuckle[1] + dWrist[1] * 0.16 + radY * 0.22,
      pKnuckle[2] + dWrist[2] * 0.16 + radZ * 0.22,
    ]
    const pTip = [
      gripCenter[0] + dWrist[0] * 0.06 + radX * 0.11,
      gripCenter[1] + dWrist[1] * 0.06 + radY * 0.11,
      gripCenter[2] + dWrist[2] * 0.06 + radZ * 0.11,
    ]

    m.addBeamBetween(pBase, pMid, 0.026, 0.026, 'titanium')
    m.addBeamBetween(pMid, pTip, 0.02, 0.024, 'champagne')
  }

  return m.finalize(-0.98)
}

// ============================================================================
// Model 2: Autonomous Industrial LiDAR Quad-Rotor Drone
// ============================================================================

function buildLidarDrone() {
  const m = createMeshBuilder()

  // 1) Central Faceted Fuselage Pod (nose along +Z, tail along -Z)
  m.addLathe(
    [
      { r: 0.001, y: -0.15 },
      { r: 0.38, y: -0.14, key: true },
      { r: 0.46, y: -0.06 },
      { r: 0.46, y: 0.06 },
      { r: 0.34, y: 0.15, key: true },
      { r: 0.001, y: 0.16 },
    ],
    8,
    'titanium'
  )

  // Longitudinal upper aero cowling & ventral avionics bay
  m.addBox(0, 0.02, 0.02, 0.24, 0.11, 0.56, 0, 0, 'slateDark')
  m.addBox(0, 0.13, -0.02, 0.16, 0.045, 0.42, 0, 0, 'chrome')
  // Front collision sensor visor strip (+Z)
  m.addBox(0, 0.03, 0.57, 0.18, 0.055, 0.04, 0, 0, 'opticCyan')

  // 2) Dorsal 360° LiDAR Scanning Turret & Telemetry Antenna Mast
  m.addCylinderBetween([0, 0.16, 0.08], [0, 0.23, 0.08], 0.14, 0.14, 14, 'champagne')
  m.addCylinderBetween([0, 0.23, 0.08], [0, 0.35, 0.08], 0.155, 0.155, 14, 'amethyst')
  m.addCylinderBetween([0, 0.35, 0.08], [0, 0.40, 0.08], 0.135, 0.10, 14, 'chrome')
  // Tail RTK GPS dome mast
  m.addCylinderBetween([0, 0.15, -0.34], [0, 0.34, -0.40], 0.022, 0.018, 8, 'chrome')
  m.addCylinderBetween([0, 0.34, -0.40], [0, 0.38, -0.41], 0.08, 0.065, 10, 'champagne')

  // 3) Ventral Optical / Thermal Inspection Gimbal Pod (+Z underside)
  m.addBox(0, -0.14, 0.24, 0.09, 0.06, 0.09, 0, 0, 'chrome')
  m.addOctahedron(0, -0.25, 0.26, 0.135, 0.125, 0.135, 'titanium')
  m.addCylinderBetween([0, -0.25, 0.32], [0, -0.25, 0.47], 0.085, 0.075, 12, 'champagne')
  m.addCylinderBetween([0, -0.25, 0.47], [0, -0.25, 0.49], 0.065, 0.065, 12, 'opticCyan')

  // 4) 4 Swept Carbon Rotor Arms, Brushless Outrunner Bells & Twin-Blade Props
  const armAngles = [
    Math.PI * 0.25,
    Math.PI * 0.75,
    Math.PI * 1.25,
    Math.PI * 1.75,
  ]

  for (let i = 0; i < armAngles.length; i++) {
    const theta = armAngles[i]
    const cx = Math.cos(theta)
    const sz = Math.sin(theta)

    const pInner = [cx * 0.28, 0.02, sz * 0.28]
    const pElbow = [cx * 0.70, 0.08, sz * 0.70]
    const pMotorBase = [cx * 1.08, 0.11, sz * 1.08]

    // Dual-segment swept structural arm
    m.addBeamBetween(pInner, pElbow, 0.048, 0.036, 'titanium')
    m.addBeamBetween(pElbow, pMotorBase, 0.04, 0.032, 'chrome')

    // Motor mount cup, anodized stator band & spinner cone
    m.addCylinderBetween(
      [pMotorBase[0], pMotorBase[1] - 0.04, pMotorBase[2]],
      [pMotorBase[0], pMotorBase[1] + 0.04, pMotorBase[2]],
      0.105,
      0.105,
      12,
      'slateDark'
    )
    m.addCylinderBetween(
      [pMotorBase[0], pMotorBase[1] + 0.04, pMotorBase[2]],
      [pMotorBase[0], pMotorBase[1] + 0.11, pMotorBase[2]],
      0.115,
      0.115,
      12,
      i % 2 === 0 ? 'amethyst' : 'titanium'
    )
    m.addCylinderBetween(
      [pMotorBase[0], pMotorBase[1] + 0.11, pMotorBase[2]],
      [pMotorBase[0], pMotorBase[1] + 0.19, pMotorBase[2]],
      0.068,
      0.015,
      10,
      'champagne'
    )

    // Pitched twin aerodynamic propeller blades per rotor
    const bladeYaw = theta + (i % 2 === 0 ? 0.42 : -0.42)
    const bx = Math.cos(bladeYaw)
    const bz = Math.sin(bladeYaw)
    const propR = 0.44
    const pTipA = [pMotorBase[0] - bx * propR, pMotorBase[1] + 0.145, pMotorBase[2] - bz * propR]
    const pTipB = [pMotorBase[0] + bx * propR, pMotorBase[1] + 0.125, pMotorBase[2] + bz * propR]
    const pHub = [pMotorBase[0], pMotorBase[1] + 0.135, pMotorBase[2]]

    m.addBeamBetween(pHub, pTipA, 0.036, 0.01, 'chrome')
    m.addBeamBetween(pHub, pTipB, 0.036, 0.01, 'chrome')
  }

  // 5) Twin Tubular Carbon Landing Skids Underneath
  for (const side of [-1, 1]) {
    const sx = side * 0.42
    // Front & rear angled strut legs
    m.addCylinderBetween([side * 0.22, -0.10, 0.22], [sx, -0.42, 0.30], 0.025, 0.025, 8, 'titanium')
    m.addCylinderBetween([side * 0.22, -0.10, -0.22], [sx, -0.42, -0.30], 0.025, 0.025, 8, 'titanium')
    // Horizontal landing rail tube + champagne toe/heel caps
    m.addCylinderBetween([sx, -0.42, -0.48], [sx, -0.42, 0.48], 0.028, 0.028, 8, 'chrome')
    m.addCylinderBetween([sx, -0.42, 0.48], [sx, -0.42, 0.53], 0.034, 0.028, 8, 'champagne')
    m.addCylinderBetween([sx, -0.42, -0.53], [sx, -0.42, -0.48], 0.028, 0.034, 8, 'champagne')
  }

  return m.finalize(-0.56)
}

// ============================================================================
// Model 3: CNC Axial Turbine & Dual-Flange Servo Actuator
// ============================================================================

function buildAxialTurbine() {
  const m = createMeshBuilder()

  // Central Stepped Titanium Rotor Shaft
  m.addLathe(
    [
      { r: 0.001, y: -0.68, key: false },
      { r: 0.16, y: -0.68, key: true },
      { r: 0.21, y: -0.60, key: false },
      { r: 0.21, y: -0.34, key: false },
      { r: 0.36, y: -0.28, key: true },
      { r: 0.39, y: -0.22, key: false },
      { r: 0.39, y: 0.22, key: false },
      { r: 0.36, y: 0.28, key: true },
      { r: 0.22, y: 0.34, key: false },
      { r: 0.22, y: 0.56, key: false },
      { r: 0.15, y: 0.66, key: true },
      { r: 0.001, y: 0.66, key: false },
    ],
    20,
    'titanium',
    false
  )

  m.addLathe(
    [
      { r: 0.38, y: -0.14 },
      { r: 0.43, y: -0.09, key: true },
      { r: 0.43, y: 0.09, key: true },
      { r: 0.38, y: 0.14 },
    ],
    20,
    'amethyst',
    true
  )

  m.addLathe(
    [
      { r: 0.21, y: 0.36 },
      { r: 0.27, y: 0.36, key: true },
      { r: 0.27, y: 0.44, key: true },
      { r: 0.21, y: 0.44 },
    ],
    20,
    'champagne',
    true
  )
  m.addLathe(
    [
      { r: 0.20, y: -0.46 },
      { r: 0.26, y: -0.46, key: true },
      { r: 0.26, y: -0.38, key: true },
      { r: 0.20, y: -0.38 },
    ],
    20,
    'champagne',
    true
  )

  // CNC Outer Containment Shroud
  m.addLathe(
    [
      { r: 0.86, y: -0.20 },
      { r: 0.90, y: -0.25, key: true },
      { r: 1.00, y: -0.25, key: true },
      { r: 1.05, y: -0.19 },
      { r: 1.05, y: 0.19 },
      { r: 1.00, y: 0.25, key: true },
      { r: 0.90, y: 0.25, key: true },
      { r: 0.86, y: 0.20 },
    ],
    24,
    'chrome',
    true
  )

  m.addLathe(
    [
      { r: 1.045, y: -0.09 },
      { r: 1.11, y: -0.07, key: true },
      { r: 1.11, y: 0.07, key: true },
      { r: 1.045, y: 0.09 },
    ],
    24,
    'slateDark',
    true
  )

  // 8 Radial Cooling Fins
  for (let i = 0; i < 8; i++) {
    const theta = (i / 8) * TAU
    m.addBox(
      1.13 * Math.cos(theta),
      0,
      1.13 * Math.sin(theta),
      0.085,
      0.20,
      0.032,
      -theta,
      0,
      i % 2 === 0 ? 'titanium' : 'slateDark'
    )
  }

  // 10 Swept Twisted Turbine Blades
  for (let i = 0; i < 10; i++) {
    const baseAngle = (i / 10) * TAU
    const cos0 = Math.cos(baseAngle)
    const sin0 = Math.sin(baseAngle)
    const tanX = -sin0
    const tanZ = cos0

    const pR0 = m.addVertex(0.40 * cos0 - tanX * 0.052, -0.11, 0.40 * sin0 - tanZ * 0.052)
    const pR1 = m.addVertex(0.40 * cos0 + tanX * 0.078, 0.11, 0.40 * sin0 + tanZ * 0.078)

    const angleMid = baseAngle + 0.09
    const cm = Math.cos(angleMid)
    const sm = Math.sin(angleMid)
    const tmX = -sm
    const tmZ = cm
    const pM0 = m.addVertex(0.64 * cm - tmX * 0.056, -0.08, 0.64 * sm - tmZ * 0.056)
    const pM1 = m.addVertex(0.64 * cm + tmX * 0.104, 0.14, 0.64 * sm + tmZ * 0.104)

    const angleTip = baseAngle + 0.16
    const ct = Math.cos(angleTip)
    const st = Math.sin(angleTip)
    const ttX = -st
    const ttZ = ct
    const pT0 = m.addVertex(0.85 * ct - ttX * 0.042, -0.05, 0.85 * st - ttZ * 0.042, true)
    const pT1 = m.addVertex(0.85 * ct + ttX * 0.098, 0.16, 0.85 * st + ttZ * 0.098, true)

    m.addFace([pR0, pR1, pM1, pM0], 'amethyst', true)
    m.addFace([pM0, pM1, pT1, pT0], 'chrome', true)
  }

  // 12 Flange Retaining Bolts
  for (let i = 0; i < 6; i++) {
    const thetaTop = (i / 6) * TAU + 0.2
    const thetaBot = ((i + 0.5) / 6) * TAU + 0.2
    const rBolt = 0.955
    m.addBox(rBolt * Math.cos(thetaTop), 0.275, rBolt * Math.sin(thetaTop), 0.036, 0.028, 0.036, -thetaTop, 0, 'champagne')
    m.addBox(rBolt * Math.cos(thetaBot), -0.275, rBolt * Math.sin(thetaBot), 0.036, 0.028, 0.036, -thetaBot, 0, 'champagne')
  }

  // External Gimbal Yoke Arms & Base Mounting Block
  m.addBox(0, 0.71, 0, 0.42, 0.06, 0.14, 0, 0, 'titanium')
  m.addBox(0, 0.78, 0, 0.16, 0.04, 0.16, 0, 0, 'champagne')
  m.addBox(-1.22, 0.28, 0, 0.065, 0.35, 0.10, 0, -0.14, 'titanium')
  m.addBox(1.22, 0.28, 0, 0.065, 0.35, 0.10, 0, 0.14, 'titanium')
  m.addBox(-0.78, 0.64, 0, 0.44, 0.055, 0.09, 0, 0.19, 'chrome')
  m.addBox(0.78, 0.64, 0, 0.44, 0.055, 0.09, 0, -0.19, 'chrome')
  m.addBox(-1.14, 0, 0, 0.09, 0.08, 0.08, 0, 0, 'champagne')
  m.addBox(1.14, 0, 0, 0.09, 0.08, 0.08, 0, 0, 'champagne')
  m.addBox(0, -0.73, 0, 0.56, 0.055, 0.34, 0, 0, 'slateDark')
  m.addBox(-0.42, -0.68, 0.22, 0.06, 0.025, 0.06, 0, 0, 'champagne')
  m.addBox(0.42, -0.68, 0.22, 0.06, 0.025, 0.06, 0, 0, 'champagne')
  m.addBox(-0.42, -0.68, -0.22, 0.06, 0.025, 0.06, 0, 0, 'champagne')
  m.addBox(0.42, -0.68, -0.22, 0.06, 0.025, 0.06, 0, 0, 'champagne')

  return m.finalize(-0.84)
}

const meshCache = new Map()

export function getEngineeringModel(modelId = 'robot-arm') {
  if (meshCache.has(modelId)) return meshCache.get(modelId)

  let built
  if (modelId === 'lidar-drone') built = buildLidarDrone()
  else if (modelId === 'turbine') built = buildAxialTurbine()
  else built = buildRoboticArm()

  meshCache.set(modelId, built)
  return built
}

export function buildFloorGrid(y = -0.84) {
  const lines = []
  const extent = 1.65
  const steps = 6
  for (let i = -steps; i <= steps; i++) {
    const pos = (i / steps) * extent
    const isMajor = i === 0 || Math.abs(i) === steps
    lines.push({ a: [-extent, y, pos], b: [extent, y, pos], isMajor })
    lines.push({ a: [pos, y, -extent], b: [pos, y, extent], isMajor })
  }
  return lines
}
