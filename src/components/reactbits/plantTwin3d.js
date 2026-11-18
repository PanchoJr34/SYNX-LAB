import { createPartBuilder } from './canvas3dMath'

export const FLOOR_Y = 0.42

export const STATION_META = {
  'st-01': {
    id: 'st-01',
    code: 'ST-01',
    pos: [-1.28, 0, -0.62],
    servicePos: [-1.28, 0.08],
    beaconPos: [-1.28, -0.42, -0.62],
    hitOffset: [0, -0.1, 0],
    names: { es: 'Prensa CNC 04', en: 'CNC Press 04' },
    zones: { es: 'Línea A · Estampado', en: 'Line A · Stamping' },
    sampleFault: {
      es: 'Sobrepresión hidráulica en eje Z (+14 bar)',
      en: 'Hydraulic Z-axis overpressure (+14 bar)',
    },
    sampleFix: {
      es: 'Calibración de válvula proporcional y purga de sello',
      en: 'Proportional valve calibration and seal bleed',
    },
  },
  'st-02': {
    id: 'st-02',
    code: 'ST-02',
    pos: [0.02, 0, -0.62],
    servicePos: [0.02, 0.08],
    beaconPos: [0.02, -0.3, -0.62],
    hitOffset: [0, 0.04, 0],
    names: { es: 'Banda & Empaque PT', en: 'Packaging Conveyor' },
    zones: { es: 'Línea A · Acondicionado', en: 'Line A · Packaging' },
    sampleFault: {
      es: 'Desalineación en fotocelda de arco de etiquetado',
      en: 'Labeling arch photo-eye misalignment',
    },
    sampleFix: {
      es: 'Reajuste de guía lateral y umbral óptico validado',
      en: 'Side rail realignment & validated optical threshold',
    },
  },
  'st-03': {
    id: 'st-03',
    code: 'ST-03',
    pos: [1.32, 0, -0.62],
    servicePos: [1.32, 0.08],
    beaconPos: [1.32, -0.42, -0.62],
    hitOffset: [0, -0.06, 0],
    names: { es: 'Cámara Fría SCADA', en: 'SCADA Cold Vault' },
    zones: { es: 'Calidad · Cadena Fría', en: 'QA · Cold Chain' },
    sampleFault: {
      es: 'Deriva térmica +0.9 °C sobre umbral de lote',
      en: 'Thermal drift +0.9 °C above batch threshold',
    },
    sampleFix: {
      es: 'Deshielo programado y calibración de sonda PT100',
      en: 'Scheduled defrost and PT100 probe calibration',
    },
  },
  'st-04': {
    id: 'st-04',
    code: 'ST-04',
    pos: [1.06, 0, 0.72],
    servicePos: [0.58, 0.72],
    beaconPos: [1.06, -0.34, 0.72],
    hitOffset: [0, -0.04, 0],
    names: { es: 'Andén Doble Escaneo', en: 'Dual-Scan Dock' },
    zones: { es: 'Almacén · Embarques', en: 'Warehouse · Shipping' },
    sampleFault: {
      es: 'Lectura divergente QR tarima vs hoja de embarque',
      en: 'Pallet QR mismatch vs shipping manifest',
    },
    sampleFix: {
      es: 'Bloqueo preventivo aplicado y doble escaneo conciliado',
      en: 'Preventive hold cleared and dual-scan reconciled',
    },
  },
}

export const STATION_ORDER = ['st-01', 'st-02', 'st-03', 'st-04']

function buildFloorEnvironment() {
  const b = createPartBuilder('floor')
  // Main factory bay concrete/resin deck
  b.addBox(0, FLOOR_Y + 0.035, 0, 4.4, 0.07, 2.8, 'floorSlab')
  // Outer bevel trim frame
  b.addBox(0, FLOOR_Y + 0.045, -1.42, 4.48, 0.05, 0.04, 'floorTrim')
  b.addBox(0, FLOOR_Y + 0.045, 1.42, 4.48, 0.05, 0.04, 'floorTrim')

  // Rear SCADA utility bus spine along north wall
  b.addBox(0, FLOOR_Y - 0.16, -1.26, 3.6, 0.32, 0.1, 'steelDark')
  b.addBox(0, FLOOR_Y - 0.33, -1.26, 3.64, 0.03, 0.12, 'amethyst', 0.2)
  // Conduit spurs from SCADA backbone into ST-01..ST-03
  for (const sx of [-1.28, 0.02, 1.32]) {
    b.addBox(sx, FLOOR_Y - 0.02, -1.14, 0.08, 0.04, 0.26, 'steelMid')
  }

  // Supervisor SCADA Control Desk (front-left)
  b.addBox(-1.38, FLOOR_Y - 0.16, 0.74, 0.68, 0.32, 0.44, 'steelDark')
  b.addBox(-1.38, FLOOR_Y - 0.33, 0.74, 0.72, 0.03, 0.48, 'steelMid')
  // Dual SCADA workstation displays on desk
  b.addBox(-1.5, FLOOR_Y - 0.46, 0.66, 0.2, 0.16, 0.03, 'cyanGlow', 0.45)
  b.addBox(-1.26, FLOOR_Y - 0.46, 0.66, 0.2, 0.16, 0.03, 'amethyst', 0.42)
  // Floor pedestal under desk
  b.addBox(-1.38, FLOOR_Y - 0.01, 0.74, 0.76, 0.02, 0.54, 'champagne')

  return b
}

function buildStation1Static() {
  // ST-01: CNC Press 04 at [-1.28, 0, -0.62]
  const b = createPartBuilder('st-01')
  const [x, , z] = STATION_META['st-01'].pos
  b.addBox(x, FLOOR_Y - 0.06, z, 0.88, 0.12, 0.8, 'steelDark')
  b.addBox(x, FLOOR_Y - 0.13, z, 0.62, 0.03, 0.54, 'aluminum')
  // C-Frame side columns & top hydraulic crown
  b.addBox(x - 0.28, FLOOR_Y - 0.38, z - 0.06, 0.14, 0.52, 0.42, 'steelMid')
  b.addBox(x + 0.28, FLOOR_Y - 0.38, z - 0.06, 0.14, 0.52, 0.42, 'steelMid')
  b.addBox(x, FLOOR_Y - 0.68, z - 0.04, 0.76, 0.14, 0.5, 'steelDark')
  b.addBox(x, FLOOR_Y - 0.76, z - 0.04, 0.52, 0.05, 0.34, 'chrome')
  // Side PLC cabinet + amethyst badge trim
  b.addBox(x - 0.42, FLOOR_Y - 0.28, z + 0.08, 0.14, 0.34, 0.44, 'steelDark')
  b.addBox(x - 0.49, FLOOR_Y - 0.34, z + 0.08, 0.02, 0.14, 0.22, 'amethyst', 0.35)
  // Front QR inspection totem
  b.addBox(x + 0.32, FLOOR_Y - 0.16, z + 0.38, 0.08, 0.32, 0.08, 'steelMid')
  b.addBox(x + 0.32, FLOOR_Y - 0.33, z + 0.38, 0.12, 0.08, 0.04, 'champagne', 0.25)
  return b
}

function buildStation1Dynamic() {
  // Moving vertical ram centered around origin (0,0,0) -> offset at render
  const b = createPartBuilder('st-01-ram')
  b.addCylinderY(0, -0.22, 0.04, 0.075, 0.075, 10, 'chrome')
  b.addBox(0, 0.07, 0, 0.38, 0.08, 0.32, 'aluminum')
  return b
}

function buildStation2Static() {
  // ST-02: Packaging Conveyor at [0.02, 0, -0.62]
  const b = createPartBuilder('st-02')
  const [x, , z] = STATION_META['st-02'].pos
  // 4 steel support legs
  for (const lx of [-0.52, 0.52]) {
    for (const lz of [-0.2, 0.2]) {
      b.addBox(x + lx, FLOOR_Y - 0.12, z + lz, 0.06, 0.24, 0.06, 'steelDark')
    }
  }
  // Conveyor deck + guide rails
  b.addBox(x, FLOOR_Y - 0.26, z, 1.24, 0.08, 0.52, 'steelMid')
  b.addBox(x, FLOOR_Y - 0.32, z - 0.24, 1.24, 0.05, 0.04, 'aluminum')
  b.addBox(x, FLOOR_Y - 0.32, z + 0.24, 1.24, 0.05, 0.04, 'aluminum')
  // Overhead photo-eye & labeling scanner arch
  b.addBox(x, FLOOR_Y - 0.44, z - 0.26, 0.14, 0.32, 0.06, 'steelDark')
  b.addBox(x, FLOOR_Y - 0.44, z + 0.26, 0.14, 0.32, 0.06, 'steelDark')
  b.addBox(x, FLOOR_Y - 0.62, z, 0.18, 0.09, 0.6, 'steelDark')
  b.addBox(x, FLOOR_Y - 0.56, z, 0.12, 0.02, 0.46, 'cyanGlow', 0.45)
  // QR station pedestal
  b.addBox(x - 0.5, FLOOR_Y - 0.15, z + 0.34, 0.07, 0.3, 0.07, 'steelMid')
  b.addBox(x - 0.5, FLOOR_Y - 0.31, z + 0.34, 0.11, 0.07, 0.04, 'champagne', 0.25)
  return b
}

function buildStation2Dynamic() {
  // Single carton unit shifted along X at runtime
  const b = createPartBuilder('st-02-carton')
  b.addBox(0, FLOOR_Y - 0.37, 0, 0.18, 0.14, 0.22, 'carton')
  b.addBox(0, FLOOR_Y - 0.445, 0, 0.08, 0.015, 0.1, 'champagne', 0.2)
  return b
}

function buildStation3Static() {
  // ST-03: Cold Vault SCADA at [1.32, 0, -0.62]
  const b = createPartBuilder('st-03')
  const [x, , z] = STATION_META['st-03'].pos
  // Insulated vault enclosure
  b.addBox(x, FLOOR_Y - 0.31, z, 0.82, 0.62, 0.76, 'steelMid')
  b.addBox(x, FLOOR_Y - 0.63, z, 0.86, 0.04, 0.8, 'aluminum')
  // Inspection viewport + heavy door trim on front (+Z)
  b.addBox(x - 0.08, FLOOR_Y - 0.31, z + 0.39, 0.42, 0.52, 0.03, 'steelDark')
  b.addBox(x - 0.08, FLOOR_Y - 0.36, z + 0.41, 0.24, 0.18, 0.02, 'cyanGlow', 0.4)
  // Chiller pressure vessel + condenser shroud on top
  b.addCylinderY(x + 0.49, FLOOR_Y - 0.52, FLOOR_Y - 0.02, 0.09, 0.09, 10, 'chrome')
  b.addBox(x, FLOOR_Y - 0.69, z, 0.44, 0.08, 0.44, 'steelDark')
  // QR telemetry panel
  b.addBox(x + 0.28, FLOOR_Y - 0.3, z + 0.4, 0.14, 0.16, 0.03, 'amethyst', 0.35)
  return b
}

function buildStation3Dynamic() {
  // Rotating rooftop condenser rotor blades around local Y=0
  const b = createPartBuilder('st-03-fan')
  b.addBox(0, 0, 0, 0.34, 0.025, 0.06, 'champagne')
  b.addBox(0, 0, 0, 0.06, 0.025, 0.34, 'champagne')
  b.addCylinderY(0, -0.025, 0.025, 0.055, 0.055, 8, 'chrome')
  return b
}

function buildStation4Static() {
  // ST-04: Dual-Scan Shipping Dock at [1.06, 0, 0.72]
  const b = createPartBuilder('st-04')
  const [x, , z] = STATION_META['st-04'].pos
  // Dock concrete staging deck + champagne safety edge
  b.addBox(x, FLOOR_Y - 0.04, z, 1.02, 0.08, 0.84, 'steelDark')
  b.addBox(x - 0.5, FLOOR_Y - 0.04, z, 0.04, 0.09, 0.84, 'champagne')
  // Stacked pharma/industrial pallet on deck
  b.addBox(x + 0.08, FLOOR_Y - 0.11, z, 0.48, 0.06, 0.48, 'steelMid')
  b.addBox(x + 0.08, FLOOR_Y - 0.27, z - 0.1, 0.22, 0.24, 0.22, 'carton')
  b.addBox(x + 0.08, FLOOR_Y - 0.27, z + 0.12, 0.22, 0.24, 0.22, 'aluminum')
  b.addBox(x + 0.08, FLOOR_Y - 0.46, z, 0.38, 0.14, 0.36, 'carton')
  // Double-scan portal gantry arch over pallet
  b.addBox(x - 0.22, FLOOR_Y - 0.38, z - 0.32, 0.08, 0.62, 0.08, 'steelMid')
  b.addBox(x - 0.22, FLOOR_Y - 0.38, z + 0.32, 0.08, 0.62, 0.08, 'steelMid')
  b.addBox(x - 0.22, FLOOR_Y - 0.7, z, 0.12, 0.08, 0.74, 'steelDark')
  // Dock QR terminal pedestal
  b.addBox(x - 0.42, FLOOR_Y - 0.22, z + 0.36, 0.08, 0.28, 0.08, 'steelMid')
  b.addBox(x - 0.42, FLOOR_Y - 0.37, z + 0.36, 0.14, 0.09, 0.04, 'cyanGlow', 0.4)
  return b
}

function buildStation4Dynamic() {
  // Optical laser scanner sweep bar
  const b = createPartBuilder('st-04-laser')
  b.addBox(0, 0, 0, 0.03, 0.025, 0.56, 'cyanGlow', 0.75)
  return b
}

function buildBeaconUnit(matKey) {
  const b = createPartBuilder('beacon-' + matKey)
  b.addBeacon(0, 0, 0, matKey, 1)
  return b
}

function buildTechCartUnit() {
  const b = createPartBuilder('tech-cart')
  b.addBox(0, FLOOR_Y - 0.06, 0, 0.24, 0.08, 0.28, 'steelMid')
  b.addBox(0, FLOOR_Y - 0.19, 0, 0.18, 0.18, 0.2, 'aluminum')
  b.addBox(0, FLOOR_Y - 0.32, 0, 0.14, 0.07, 0.14, 'cyanGlow', 0.6)
  b.addBox(0, FLOOR_Y - 0.38, 0, 0.04, 0.08, 0.04, 'amethyst', 0.55)
  return b
}

let cachedSceneAssets = null

export function getPlantSceneAssets() {
  if (cachedSceneAssets) return cachedSceneAssets
  cachedSceneAssets = {
    floor: buildFloorEnvironment(),
    stations: {
      'st-01': { static: buildStation1Static(), dynamic: buildStation1Dynamic() },
      'st-02': { static: buildStation2Static(), dynamic: buildStation2Dynamic() },
      'st-03': { static: buildStation3Static(), dynamic: buildStation3Dynamic() },
      'st-04': { static: buildStation4Static(), dynamic: buildStation4Dynamic() },
    },
    beacons: {
      emeraldGlow: buildBeaconUnit('emeraldGlow'),
      amberGlow: buildBeaconUnit('amberGlow'),
      cyanGlow: buildBeaconUnit('cyanGlow'),
      amethyst: buildBeaconUnit('amethyst'),
      roseGlow: buildBeaconUnit('roseGlow'),
    },
    techCart: buildTechCartUnit(),
  }
  return cachedSceneAssets
}
