import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  Check,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Minus,
  Plus,
  RefreshCw,
  ShieldCheck,
  Wifi,
} from 'lucide-react'

// Custom tab icons drawn for this app (work-order ticket, gauge, toggles).
function TabIcon({ children, strokeWidth = 1.8, className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  )
}

function OrdersIcon(props) {
  return (
    <TabIcon {...props}>
      <path d="M4 7.5A1.5 1.5 0 0 1 5.5 6h13A1.5 1.5 0 0 1 20 7.5V10a2 2 0 0 0 0 4v2.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 16.5V14a2 2 0 0 0 0-4z" />
      <path d="M9 6v12" strokeDasharray="1.5 2" />
      <path d="M12.5 10h4M12.5 14h2.5" />
    </TabIcon>
  )
}

function MonitorIcon(props) {
  return (
    <TabIcon {...props}>
      <path d="M4.5 17a8.5 8.5 0 1 1 15 0" />
      <path d="M12 14.5l3.5-4" />
      <circle cx="12" cy="14.5" r="1.2" fill="currentColor" stroke="none" />
      <path d="M7 12.5h1M12 7.5v1M16 12.5h1" />
    </TabIcon>
  )
}

function SettingsIcon(props) {
  return (
    <TabIcon {...props}>
      <rect x="3.5" y="4.5" width="17" height="6.5" rx="3.25" />
      <circle cx="16.75" cy="7.75" r="1.75" fill="currentColor" stroke="none" />
      <rect x="3.5" y="13" width="17" height="6.5" rx="3.25" />
      <circle cx="7.25" cy="16.25" r="1.75" />
    </TabIcon>
  )
}
import { useAppSettings } from '../../context/AppSettings'
import { cn } from '../../lib/cn'

const COPY = {
  es: {
    phoneAriaLabel: 'Demostración interactiva de una aplicación móvil para campo y planta',
    islandSuccess: 'Orden sincronizada',
    islandSync: 'Datos al día con el servidor',
    tabs: {
      orders: 'Órdenes',
      telemetry: 'Monitoreo',
      status: 'Ajustes',
    },
    orders: {
      title: 'Órdenes de trabajo',
      filterAll: 'Todas',
      filterUrgent: 'Prioritarias',
      statusHigh: 'Prioritaria',
      statusPreventive: 'Programada',
      statusNormal: 'En proceso',
      items: [
        {
          id: 'OT-402',
          title: 'Bomba centrífuga B-04',
          location: 'Planta Lerma · Línea de envasado',
          badge: 'Prioritaria',
          badgeColor: 'amber',
          time: '10:30 hrs',
          metric: '4.2 bar · 68 °C',
          report: 'Revisión preventiva de sello mecánico y lubricación.',
          operator: 'Asignado: Javier Soto',
        },
        {
          id: 'OT-403',
          title: 'Sensor de flujo F-12',
          location: 'Almacén central · Enfriamiento',
          badge: 'Programada',
          badgeColor: 'purple',
          time: '12:15 hrs',
          metric: '120 L/min · Normal',
          report: 'Calibración semestral de caudal y verificación de tobera.',
          operator: 'Asignado: Javier Soto',
        },
        {
          id: 'OT-404',
          title: 'Turbina de extracción T-01',
          location: 'Nave 3 · Ventilación',
          badge: 'En proceso',
          badgeColor: 'indigo',
          time: '14:00 hrs',
          metric: '1,750 RPM · Estable',
          report: 'Inspección periódica de aspas y limpieza de ductos.',
          operator: 'Asignado: Javier Soto',
        },
      ],
    },
    detail: {
      back: 'Órdenes',
      title: 'Detalle de orden',
      parameters: 'Condiciones del equipo',
      pressure: 'Presión de salida',
      temp: 'Temperatura',
      vibration: 'Nivel de vibración',
      startInspection: 'Iniciar revisión',
    },
    action: {
      back: 'Detalle',
      title: 'Revisión en sitio',
      subtitle: 'Comprobaciones técnicas requeridas',
      toggleLabel: 'Inspección de sellos y empaques',
      toggleDesc: 'Sin fugas visibles ni desgaste irregular',
      stepperLabel: 'Puntos de control validados',
      stepperDesc: '3 de 3 comprobaciones completadas',
      statusLabel: 'Resultado de la inspección',
      statusOptions: ['Aprobado', 'Requiere ajuste'],
      completeButton: 'Guardar y cerrar orden',
    },
    confirmation: {
      title: 'Servicio guardado',
      subtitle: 'Folio: OT-402-2024',
      badge: 'Almacenado localmente · Sincronizado en la nube',
      backToList: 'Volver a la lista',
    },
    telemetry: {
      title: 'Monitoreo de equipos',
      subtitle: 'Parámetros de operación en planta',
      cards: [
        { label: 'Presión red principal', value: '4.2 bar', status: 'En rango' },
        { label: 'Temperatura nave 2', value: '23.8 °C', status: 'Estable' },
        { label: 'Consumo eléctrico', value: '184 kW', status: 'Normal' },
      ],
      openOrdersAction: 'Ver órdenes de trabajo',
    },
    status: {
      title: 'Cuenta y conexión',
      technician: 'Javier Soto',
      role: 'Supervisor de campo',
      offlineTitle: 'Modo sin internet',
      offlineDesc: 'Guarda reportes localmente cuando no hay señal',
      syncTitle: 'Sincronización en la nube',
      syncDesc: 'Conectado a la base de datos central',
      syncAction: 'Sincronizar ahora',
    },
  },
  en: {
    phoneAriaLabel: 'Interactive demonstration of a field service mobile application',
    islandSuccess: 'Order synced',
    islandSync: 'Database up to date',
    tabs: {
      orders: 'Orders',
      telemetry: 'Monitoring',
      status: 'Settings',
    },
    orders: {
      title: 'Work Orders',
      filterAll: 'All',
      filterUrgent: 'Priority',
      statusHigh: 'Priority',
      statusPreventive: 'Scheduled',
      statusNormal: 'In progress',
      items: [
        {
          id: 'OT-402',
          title: 'Centrifugal Pump B-04',
          location: 'Lerma Plant · Bottling Line',
          badge: 'Priority',
          badgeColor: 'amber',
          time: '10:30 AM',
          metric: '4.2 bar · 68°C',
          report: 'Preventive mechanical seal check and bearing lubrication.',
          operator: 'Tech: Javier Soto',
        },
        {
          id: 'OT-403',
          title: 'Flow Sensor F-12',
          location: 'Central Storage · Cooling',
          badge: 'Scheduled',
          badgeColor: 'purple',
          time: '12:15 PM',
          metric: '120 L/min · Normal',
          report: 'Semiannual flow calibration and nozzle check.',
          operator: 'Tech: Javier Soto',
        },
        {
          id: 'OT-404',
          title: 'Exhaust Turbine T-01',
          location: 'Building 3 · Ventilation',
          badge: 'In progress',
          badgeColor: 'indigo',
          time: '2:00 PM',
          metric: '1,750 RPM · Stable',
          report: 'Routine blade inspection and duct cleaning.',
          operator: 'Tech: Javier Soto',
        },
      ],
    },
    detail: {
      back: 'Orders',
      title: 'Order Details',
      parameters: 'Equipment conditions',
      pressure: 'Discharge pressure',
      temp: 'Housing temp',
      vibration: 'Vibration level',
      startInspection: 'Start inspection',
    },
    action: {
      back: 'Details',
      title: 'On-site Verification',
      subtitle: 'Required technical checks before sign-off',
      toggleLabel: 'Seal & packing inspection',
      toggleDesc: 'No visible leaks or abnormal wear',
      stepperLabel: 'Control points verified',
      stepperDesc: '3 of 3 checks completed',
      statusLabel: 'Inspection outcome',
      statusOptions: ['Approved', 'Requires follow-up'],
      completeButton: 'Save and sign off order',
    },
    confirmation: {
      title: 'Service logged',
      subtitle: 'Reference: OT-402-2024',
      badge: 'Stored locally · Synced with cloud',
      backToList: 'Return to order list',
    },
    telemetry: {
      title: 'Equipment Telemetry',
      subtitle: 'Plant operating parameters',
      cards: [
        { label: 'Main line pressure', value: '4.2 bar', status: 'In bounds' },
        { label: 'Building 2 temperature', value: '23.8 °C', status: 'Stable' },
        { label: 'Power consumption', value: '184 kW', status: 'Normal' },
      ],
      openOrdersAction: 'View work orders',
    },
    status: {
      title: 'Account & Connection',
      technician: 'Javier Soto',
      role: 'Field Supervisor',
      offlineTitle: 'Offline Mode',
      offlineDesc: 'Logs stored locally when signal drops',
      syncTitle: 'Cloud Synchronization',
      syncDesc: 'Connected to central database',
      syncAction: 'Sync now',
    },
  },
}

export default function IPhoneAppDemo({ className = '', active = true }) {
  const { language } = useAppSettings()
  const copy = COPY[language] || COPY.es
  const shouldReduceMotion = useReducedMotion()

  const [currentTime, setCurrentTime] = useState(() => {
    const now = new Date()
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
  })

  const [currentTab, setCurrentTab] = useState('orders')
  const [screen, setScreen] = useState('list')
  const [selectedOrder, setSelectedOrder] = useState(copy.orders.items[0])
  const [navDirection, setNavDirection] = useState(1)
  const [filterMode, setFilterMode] = useState('all')

  // Action screen interactive form state
  const [airPurged, setAirPurged] = useState(true)
  const [calibrationRuns, setCalibrationRuns] = useState(3)
  const [statusOptionIndex, setStatusOptionIndex] = useState(0)

  // Dynamic Island state
  const [islandExpanded, setIslandExpanded] = useState(false)
  const [islandMessage, setIslandMessage] = useState('')
  const islandTimeoutRef = useRef(null)

  // User interaction tracking (stops autoplay permanently once clicked/tapped)
  const [userInteracted, setUserInteracted] = useState(false)

  // Live clock updates
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date()
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }))
    }, 30000)
    return () => clearInterval(interval)
  }, [])

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (islandTimeoutRef.current) clearTimeout(islandTimeoutRef.current)
    }
  }, [])

  const handleUserInteraction = () => {
    if (!userInteracted) {
      setUserInteracted(true)
    }
  }

  const triggerDynamicIsland = (msg) => {
    setIslandMessage(msg)
    setIslandExpanded(true)
    if (islandTimeoutRef.current) clearTimeout(islandTimeoutRef.current)
    islandTimeoutRef.current = setTimeout(() => {
      setIslandExpanded(false)
    }, 3200)
  }

  // Navigation handlers
  const handleSelectOrder = (order) => {
    handleUserInteraction()
    setSelectedOrder(order)
    setNavDirection(1)
    setScreen('detail')
  }

  const handleGoToAction = () => {
    handleUserInteraction()
    setNavDirection(1)
    setScreen('action')
  }

  const handleCompleteOrder = () => {
    handleUserInteraction()
    triggerDynamicIsland(copy.islandSuccess)
    setNavDirection(1)
    setScreen('confirmation')
  }

  const handleReturnToList = () => {
    handleUserInteraction()
    setNavDirection(-1)
    setScreen('list')
  }

  const handleBack = () => {
    handleUserInteraction()
    if (screen === 'confirmation') {
      setNavDirection(-1)
      setScreen('list')
    } else if (screen === 'action') {
      setNavDirection(-1)
      setScreen('detail')
    } else if (screen === 'detail') {
      setNavDirection(-1)
      setScreen('list')
    }
  }

  const handleTabClick = (tabId) => {
    handleUserInteraction()
    setCurrentTab(tabId)
    if (tabId === 'orders' && screen === 'confirmation') {
      setScreen('list')
    }
  }

  const handleSyncNow = () => {
    handleUserInteraction()
    triggerDynamicIsland(copy.islandSync)
  }

  // Autoplay loop while active and user has not interacted
  useEffect(() => {
    if (!active || shouldReduceMotion || userInteracted) return

    let step = 0
    const interval = setInterval(() => {
      step = (step + 1) % 5
      if (step === 1) {
        setCurrentTab('orders')
        setSelectedOrder(copy.orders.items[0])
        setNavDirection(1)
        setScreen('detail')
      } else if (step === 2) {
        setNavDirection(1)
        setScreen('action')
        setAirPurged(true)
      } else if (step === 3) {
        triggerDynamicIsland(copy.islandSuccess)
        setNavDirection(1)
        setScreen('confirmation')
      } else if (step === 4) {
        setNavDirection(-1)
        setScreen('list')
      } else if (step === 0) {
        setCurrentTab('telemetry')
      }
    }, 6500)

    return () => clearInterval(interval)
  }, [active, shouldReduceMotion, userInteracted, copy])

  // Screen slide animation variants
  const slideVariants = {
    enter: (dir) => ({
      x: shouldReduceMotion ? 0 : dir > 0 ? '100%' : '-30%',
      opacity: shouldReduceMotion ? 0 : dir > 0 ? 1 : 0.65,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: shouldReduceMotion
        ? { duration: 0.15 }
        : { type: 'spring', stiffness: 340, damping: 32, mass: 0.8 },
    },
    exit: (dir) => ({
      x: shouldReduceMotion ? 0 : dir > 0 ? '-30%' : '100%',
      opacity: shouldReduceMotion ? 0 : dir > 0 ? 0.65 : 1,
      transition: shouldReduceMotion
        ? { duration: 0.15 }
        : { type: 'spring', stiffness: 340, damping: 32, mass: 0.8 },
    }),
  }

  const filteredOrders =
    filterMode === 'urgent'
      ? copy.orders.items.filter((item) => item.badgeColor === 'amber')
      : copy.orders.items

  const tabs = [
    { id: 'orders', label: copy.tabs.orders, icon: OrdersIcon },
    { id: 'telemetry', label: copy.tabs.telemetry, icon: MonitorIcon },
    { id: 'status', label: copy.tabs.status, icon: SettingsIcon },
  ]

  return (
    <div
      role="group"
      aria-label={copy.phoneAriaLabel}
      className={cn('relative mx-auto flex items-center justify-center select-none', className)}
      onClickCapture={handleUserInteraction}
      onTouchStartCapture={handleUserInteraction}
    >
      {/* Outer Phone Wrapper: responsive width, 9:19.5 aspect ratio */}
      <div
        className="relative w-[220px] min-[380px]:w-[245px] sm:w-[260px] shrink-0"
        style={{ aspectRatio: '9 / 19.5' }}
      >
        {/* Exterior Hardware Side Buttons */}
        {/* Left Side: Action Button */}
        <div
          aria-hidden="true"
          className="absolute -left-[3px] top-[74px] w-[3px] h-3.5 rounded-l-xs bg-gradient-to-r from-neutral-600 via-neutral-500 to-neutral-700 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]"
        />
        {/* Left Side: Volume Up */}
        <div
          aria-hidden="true"
          className="absolute -left-[3px] top-[102px] w-[3px] h-7 rounded-l-xs bg-gradient-to-r from-neutral-600 via-neutral-500 to-neutral-700 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]"
        />
        {/* Left Side: Volume Down */}
        <div
          aria-hidden="true"
          className="absolute -left-[3px] top-[138px] w-[3px] h-7 rounded-l-xs bg-gradient-to-r from-neutral-600 via-neutral-500 to-neutral-700 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]"
        />
        {/* Right Side: Power / Side Button */}
        <div
          aria-hidden="true"
          className="absolute -right-[3px] top-[110px] w-[3px] h-10 rounded-r-xs bg-gradient-to-l from-neutral-600 via-neutral-500 to-neutral-700 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]"
        />

        {/* Titanium Chassis Frame */}
        <div className="relative w-full h-full rounded-[44px] sm:rounded-[48px] p-[5px] sm:p-[6px] bg-gradient-to-b from-[#444152] via-[#22202e] to-[#363444] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.92),0_0_24px_rgba(168,85,247,0.14),inset_0_1px_1.5px_rgba(255,255,255,0.35),inset_0_-1px_1.5px_rgba(0,0,0,0.8)] border border-neutral-700/50">
          {/* Inner Screen Surface */}
          <div
            className="relative isolate w-full h-full rounded-[39px] sm:rounded-[42px] overflow-hidden [clip-path:inset(0_round_39px)] sm:[clip-path:inset(0_round_42px)] bg-black flex flex-col text-slate-100 border border-black/80"
            style={{
              fontFamily:
                '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif',
            }}
          >
            {/* Soft Glass Reflection Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-40 rounded-[39px] sm:rounded-[42px] overflow-hidden"
            >
              <div className="absolute -top-[100%] -left-[100%] w-[300%] h-[300%] bg-gradient-to-b from-white/[0.06] via-transparent to-transparent rotate-[30deg] pointer-events-none" />
            </div>

            {/* Dynamic Island */}
            <motion.div
              layout
              initial={false}
              animate={
                islandExpanded
                  ? { width: 172, height: 27 }
                  : { width: 72, height: 21 }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0.1 }
                  : { type: 'spring', stiffness: 460, damping: 28 }
              }
              className="absolute top-2.5 left-1/2 -translate-x-1/2 z-50 bg-black rounded-full px-2.5 flex items-center justify-between border border-white/10 shadow-[0_4px_12px_rgba(0,0,0,0.85)] overflow-hidden"
              style={{ transformOrigin: 'top center' }}
            >
              {islandExpanded ? (
                <motion.div
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="w-full flex items-center justify-between gap-1.5"
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="w-3.5 h-3.5 rounded-full bg-champagne/20 border border-champagne/40 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 text-champagne" strokeWidth={3} />
                    </span>
                    <span className="text-[9.5px] font-medium text-white truncate">
                      {islandMessage || copy.islandSuccess}
                    </span>
                  </div>
                </motion.div>
              ) : (
                <div className="w-full h-full flex items-center justify-between px-0.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#0a101d] border border-white/10 shadow-inner flex items-center justify-center">
                    <div className="w-1 h-1 rounded-full bg-[#1e293b]" />
                  </div>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#050508]" />
                </div>
              )}
            </motion.div>

            {/* iOS Status Bar */}
            <div className="relative z-30 h-10 px-5 pt-2 flex items-center justify-between text-[11px] font-semibold text-white/90 shrink-0">
              {/* Live Time */}
              <span className="tabular-nums tracking-tight font-medium text-xs select-none">
                {currentTime}
              </span>

              {/* Dynamic Island spacer */}
              <div className="w-16" aria-hidden="true" />

              {/* Status Icons: Signal, Wi-Fi, Battery */}
              <div className="flex items-center gap-1.5 text-white/90">
                {/* 4 Signal Bars */}
                <div
                  className="flex items-end gap-[1.5px] h-2.5 pb-[1px]"
                  aria-label="Señal celular"
                >
                  <span className="w-[2px] h-[3px] rounded-[0.5px] bg-white" />
                  <span className="w-[2px] h-[5px] rounded-[0.5px] bg-white" />
                  <span className="w-[2px] h-[7px] rounded-[0.5px] bg-white" />
                  <span className="w-[2px] h-[9px] rounded-[0.5px] bg-white" />
                </div>

                {/* Wi-Fi */}
                <Wifi className="w-3.5 h-3.5" strokeWidth={2.4} aria-label="Wi-Fi" />

                {/* Battery with Tip */}
                <div className="flex items-center gap-[1px]" aria-label="Batería 88%">
                  <div className="w-[19px] h-[10px] rounded-[3px] border border-white/75 p-[1px] flex items-center">
                    <div className="h-full w-[88%] rounded-[1.5px] bg-white" />
                  </div>
                  <div className="w-[1px] h-[3.5px] rounded-r-xs bg-white/75" />
                </div>
              </div>
            </div>

            {/* Middle Screen Viewport */}
            <div className="relative flex-1 overflow-hidden bg-gradient-to-b from-[#0b0916] via-[#080711] to-[#0d0b1a]">
              {/* TAB 1: ORDERS */}
              {currentTab === 'orders' && (
                <div className="relative w-full h-full overflow-hidden">
                  <AnimatePresence custom={navDirection} mode="popLayout" initial={false}>
                    {/* Screen 1: Work Order List */}
                    {screen === 'list' && (
                      <motion.div
                        key="list"
                        custom={navDirection}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        className="absolute inset-0 flex flex-col p-3 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                      >
                        {/* Header */}
                        <div className="pt-0.5 pb-2">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] text-slate-400 font-medium">
                              Servicios en campo
                            </span>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[8.5px] font-medium bg-white/[0.06] text-slate-300 border border-white/10">
                              {copy.status.offlineTitle}
                            </span>
                          </div>
                          <h1 className="text-base sm:text-lg font-bold text-white tracking-tight leading-tight">
                            {copy.orders.title}
                          </h1>
                        </div>

                        {/* Filter Tabs */}
                        <div className="flex items-center gap-1.5 pb-2.5">
                          <button
                            type="button"
                            onClick={() => {
                              handleUserInteraction()
                              setFilterMode('all')
                            }}
                            className={cn(
                              'px-2.5 py-1 rounded-full text-[10px] font-medium transition-all active:scale-[0.96]',
                              filterMode === 'all'
                                ? 'bg-purple-600/40 text-purple-200 border border-purple-500/50 shadow-sm'
                                : 'bg-white/[0.04] text-slate-400 border border-white/[0.06] hover:text-white'
                            )}
                          >
                            {copy.orders.filterAll}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              handleUserInteraction()
                              setFilterMode('urgent')
                            }}
                            className={cn(
                              'px-2.5 py-1 rounded-full text-[10px] font-medium transition-all active:scale-[0.96]',
                              filterMode === 'urgent'
                                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                                : 'bg-white/[0.04] text-slate-400 border border-white/[0.06] hover:text-white'
                            )}
                          >
                            {copy.orders.filterUrgent}
                          </button>
                        </div>

                        {/* Order Cards */}
                        <div className="space-y-2 pb-2">
                          {filteredOrders.map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => handleSelectOrder(item)}
                              className="w-full text-left p-2.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.07] transition-all active:scale-[0.98] group flex flex-col gap-1.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-champagne"
                            >
                              <div className="flex items-start justify-between gap-1">
                                <div className="min-w-0">
                                  <div className="text-[11px] font-semibold text-white truncate">
                                    {item.title}
                                  </div>
                                  <div className="text-[9px] text-slate-400 truncate flex items-center gap-1 mt-0.5">
                                    <MapPin className="w-2.5 h-2.5 shrink-0 text-slate-500" />
                                    <span>{item.location}</span>
                                  </div>
                                </div>
                                <span
                                  className={cn(
                                    'text-[8px] font-medium px-1.5 py-0.5 rounded-full shrink-0 border',
                                    item.badgeColor === 'amber' &&
                                      'bg-amber-500/15 text-amber-300 border-amber-500/30',
                                    item.badgeColor === 'purple' &&
                                      'bg-purple-500/15 text-purple-300 border-purple-500/30',
                                    item.badgeColor === 'indigo' &&
                                      'bg-indigo-500/15 text-indigo-300 border-indigo-500/30'
                                  )}
                                >
                                  {item.badge}
                                </span>
                              </div>
                              <div className="flex items-center justify-between text-[8.5px] pt-1 border-t border-white/[0.05] text-slate-400">
                                <span className="tabular-nums text-slate-300">{item.metric}</span>
                                <span className="tabular-nums text-slate-400">{item.time}</span>
                              </div>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* Screen 2: Order Detail */}
                    {screen === 'detail' && (
                      <motion.div
                        key="detail"
                        custom={navDirection}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        drag="x"
                        dragConstraints={{ left: 0, right: 260 }}
                        dragElastic={{ left: 0, right: 0.3 }}
                        onDragEnd={(_, info) => {
                          if (info.offset.x > 60 || info.velocity.x > 250) {
                            handleBack()
                          }
                        }}
                        className="absolute inset-0 flex flex-col p-3 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                      >
                        {/* Navigation Bar */}
                        <div className="flex items-center justify-between pb-2 mb-1 border-b border-white/[0.06]">
                          <button
                            type="button"
                            onClick={handleBack}
                            className="flex items-center text-[11px] font-medium text-champagne hover:text-white transition-colors py-1 pr-2 active:scale-[0.96]"
                          >
                            <ChevronLeft className="w-3.5 h-3.5 -ml-1 mr-0.5" />
                            <span>{copy.detail.back}</span>
                          </button>
                          <span className="text-[10.5px] font-semibold text-slate-300">
                            {copy.detail.title}
                          </span>
                          <div className="w-8" aria-hidden="true" />
                        </div>

                        {/* Equipment Card */}
                        <div className="p-2.5 rounded-2xl bg-white/[0.04] border border-white/[0.07] space-y-1.5 my-1.5">
                          <div className="flex items-start justify-between gap-1">
                            <div>
                              <h2 className="text-xs font-bold text-white tracking-tight">
                                {selectedOrder.title}
                              </h2>
                              <p className="text-[9.5px] text-slate-400 mt-0.5">
                                {selectedOrder.location}
                              </p>
                            </div>
                            <span
                              className={cn(
                                'text-[8px] font-medium px-1.5 py-0.5 rounded-full shrink-0 border',
                                selectedOrder.badgeColor === 'amber' &&
                                  'bg-amber-500/15 text-amber-300 border-amber-500/30',
                                selectedOrder.badgeColor === 'purple' &&
                                  'bg-purple-500/15 text-purple-300 border-purple-500/30',
                                selectedOrder.badgeColor === 'indigo' &&
                                  'bg-indigo-500/15 text-indigo-300 border-indigo-500/30'
                              )}
                            >
                              {selectedOrder.badge}
                            </span>
                          </div>
                          <p className="text-[9.5px] text-slate-300 bg-black/40 p-2 rounded-xl border border-white/[0.05] leading-relaxed">
                            {selectedOrder.report}
                          </p>
                          <p className="text-[8.5px] text-slate-400">
                            {selectedOrder.operator}
                          </p>
                        </div>

                        {/* Live Telemetry Snapshot Grid */}
                        <div className="space-y-1 my-1">
                          <span className="text-[9.5px] font-semibold text-slate-400 px-0.5">
                            {copy.detail.parameters}
                          </span>
                          <div className="grid grid-cols-2 gap-1.5">
                            <div className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                              <span className="text-[8px] text-slate-400 block truncate">
                                {copy.detail.pressure}
                              </span>
                              <span className="text-[11px] font-bold text-white tabular-nums">
                                4.2 bar
                              </span>
                            </div>
                            <div className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                              <span className="text-[8px] text-slate-400 block truncate">
                                {copy.detail.temp}
                              </span>
                              <span className="text-[11px] font-bold text-champagne tabular-nums">
                                68 °C
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Primary Button */}
                        <button
                          type="button"
                          onClick={handleGoToAction}
                          className="mt-auto w-full py-2.5 px-3 rounded-xl font-medium text-xs text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 shadow-md active:scale-[0.96] transition-transform flex items-center justify-center gap-1.5"
                        >
                          <span>{copy.detail.startInspection}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </motion.div>
                    )}

                    {/* Screen 3: Action / Inspection Checklist */}
                    {screen === 'action' && (
                      <motion.div
                        key="action"
                        custom={navDirection}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        drag="x"
                        dragConstraints={{ left: 0, right: 260 }}
                        dragElastic={{ left: 0, right: 0.3 }}
                        onDragEnd={(_, info) => {
                          if (info.offset.x > 60 || info.velocity.x > 250) {
                            handleBack()
                          }
                        }}
                        className="absolute inset-0 flex flex-col p-3 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                      >
                        {/* Navigation Bar */}
                        <div className="flex items-center justify-between pb-2 mb-1 border-b border-white/[0.06]">
                          <button
                            type="button"
                            onClick={handleBack}
                            className="flex items-center text-[11px] font-medium text-champagne hover:text-white transition-colors py-1 pr-2 active:scale-[0.96]"
                          >
                            <ChevronLeft className="w-3.5 h-3.5 -ml-1 mr-0.5" />
                            <span>{copy.action.back}</span>
                          </button>
                          <span className="text-[10.5px] font-semibold text-slate-300">
                            {copy.action.title}
                          </span>
                          <div className="w-8" aria-hidden="true" />
                        </div>

                        <p className="text-[9px] text-slate-400 mb-2 px-0.5">
                          {copy.action.subtitle}
                        </p>

                        <div className="space-y-2 mb-2">
                          {/* Native iOS Toggle Switch */}
                          <div className="p-2.5 rounded-2xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <div className="text-[11px] font-medium text-white truncate">
                                {copy.action.toggleLabel}
                              </div>
                              <div className="text-[8.5px] text-slate-400 truncate">
                                {copy.action.toggleDesc}
                              </div>
                            </div>
                            <button
                              type="button"
                              role="switch"
                              aria-checked={airPurged}
                              onClick={() => {
                                handleUserInteraction()
                                setAirPurged(!airPurged)
                              }}
                              className={cn(
                                'relative w-9 h-5 rounded-full transition-colors duration-200 shrink-0 p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400',
                                airPurged ? 'bg-purple-600' : 'bg-neutral-700'
                              )}
                            >
                              <motion.div
                                layout
                                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                className={cn(
                                  'w-4 h-4 rounded-full bg-white shadow-sm',
                                  airPurged ? 'ml-auto' : 'ml-0'
                                )}
                              />
                            </button>
                          </div>

                          {/* Native iOS Stepper Control */}
                          <div className="p-2.5 rounded-2xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <div className="text-[11px] font-medium text-white truncate">
                                {copy.action.stepperLabel}
                              </div>
                              <div className="text-[8.5px] text-slate-400 truncate">
                                {copy.action.stepperDesc}
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 bg-neutral-800/90 rounded-lg p-0.5 border border-white/10 shrink-0">
                              <button
                                type="button"
                                aria-label="Disminuir lecturas"
                                onClick={() => {
                                  handleUserInteraction()
                                  setCalibrationRuns((c) => Math.max(1, c - 1))
                                }}
                                className="w-5 h-5 rounded flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 active:scale-[0.92] transition-transform"
                              >
                                <Minus className="w-2.5 h-2.5" />
                              </button>
                              <span className="w-4 text-center text-xs font-semibold tabular-nums text-white">
                                {calibrationRuns}
                              </span>
                              <button
                                type="button"
                                aria-label="Aumentar lecturas"
                                onClick={() => {
                                  handleUserInteraction()
                                  setCalibrationRuns((c) => Math.min(6, c + 1))
                                }}
                                className="w-5 h-5 rounded flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 active:scale-[0.92] transition-transform"
                              >
                                <Plus className="w-2.5 h-2.5" />
                              </button>
                            </div>
                          </div>

                          {/* Segmented Picker */}
                          <div className="p-2.5 rounded-2xl bg-white/[0.04] border border-white/[0.07] space-y-1.5">
                            <span className="text-[9.5px] font-medium text-slate-400 block">
                              {copy.action.statusLabel}
                            </span>
                            <div className="grid grid-cols-2 p-0.5 rounded-lg bg-neutral-900 border border-white/10 gap-0.5">
                              {copy.action.statusOptions.map((opt, i) => (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => {
                                    handleUserInteraction()
                                    setStatusOptionIndex(i)
                                  }}
                                  className={cn(
                                    'py-1 text-[9.5px] font-medium rounded-md transition-all active:scale-[0.96]',
                                    statusOptionIndex === i
                                      ? 'bg-purple-600/40 text-purple-200 border border-purple-500/40 shadow-sm'
                                      : 'text-slate-400 hover:text-slate-200'
                                  )}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Primary Complete Button */}
                        <button
                          type="button"
                          onClick={handleCompleteOrder}
                          className="mt-auto w-full py-2.5 px-3 rounded-xl font-semibold text-xs text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:brightness-110 shadow-lg active:scale-[0.96] transition-transform flex items-center justify-center gap-1.5"
                        >
                          <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                          <span>{copy.action.completeButton}</span>
                        </button>
                      </motion.div>
                    )}

                    {/* Screen 4: Confirmation */}
                    {screen === 'confirmation' && (
                      <motion.div
                        key="confirmation"
                        custom={navDirection}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        drag="x"
                        dragConstraints={{ left: 0, right: 260 }}
                        dragElastic={{ left: 0, right: 0.3 }}
                        onDragEnd={(_, info) => {
                          if (info.offset.x > 60 || info.velocity.x > 250) {
                            handleReturnToList()
                          }
                        }}
                        className="absolute inset-0 flex flex-col items-center justify-center text-center p-3 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                      >
                        <div className="w-11 h-11 rounded-full bg-champagne/15 border border-champagne/30 flex items-center justify-center mb-2 text-champagne shadow-[0_0_16px_rgba(230,213,184,0.2)]">
                          <Check className="w-6 h-6" strokeWidth={2.6} />
                        </div>
                        <h2 className="text-sm font-bold text-white tracking-tight">
                          {copy.confirmation.title}
                        </h2>
                        <p className="text-[9.5px] text-slate-400 mt-0.5">
                          {copy.confirmation.subtitle}
                        </p>
                        <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[8.5px] bg-white/[0.04] border border-white/10 text-champagne">
                          <ShieldCheck className="w-3 h-3 text-champagne" />
                          <span>{copy.confirmation.badge}</span>
                        </div>
                        <button
                          type="button"
                          onClick={handleReturnToList}
                          className="mt-6 w-full py-2 px-3 rounded-xl font-medium text-xs text-slate-200 bg-white/[0.08] hover:bg-white/[0.12] border border-white/10 active:scale-[0.96] transition-transform"
                        >
                          {copy.confirmation.backToList}
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* TAB 2: TELEMETRY */}
              {currentTab === 'telemetry' && (
                <div className="w-full h-full p-3 flex flex-col overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                  <div className="pt-0.5 pb-2">
                    <h2 className="text-base font-bold text-white tracking-tight leading-tight">
                      {copy.telemetry.title}
                    </h2>
                    <p className="text-[9px] text-slate-400 mt-0.5">
                      {copy.telemetry.subtitle}
                    </p>
                  </div>

                  <div className="space-y-2 mb-2">
                    {copy.telemetry.cards.map((c) => (
                      <div
                        key={c.label}
                        className="p-2.5 rounded-2xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-between"
                      >
                        <div>
                          <span className="text-[9px] text-slate-400 block truncate">
                            {c.label}
                          </span>
                          <span className="text-xs font-bold text-white tabular-nums">
                            {c.value}
                          </span>
                        </div>
                        <span className="text-[8.5px] font-medium px-2 py-0.5 rounded-full bg-white/[0.06] text-slate-300 border border-white/10">
                          {c.status}
                        </span>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      handleUserInteraction()
                      setCurrentTab('orders')
                      setScreen('list')
                    }}
                    className="mt-auto w-full py-2 px-3 rounded-xl font-medium text-xs text-champagne bg-white/[0.05] hover:bg-white/[0.09] border border-white/10 active:scale-[0.96] transition-transform flex items-center justify-center gap-1.5"
                  >
                    <span>{copy.telemetry.openOrdersAction}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* TAB 3: SYSTEM STATUS & PROFILE */}
              {currentTab === 'status' && (
                <div className="w-full h-full p-3 flex flex-col overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                  <div className="pt-0.5 pb-2">
                    <h2 className="text-base font-bold text-white tracking-tight leading-tight">
                      {copy.status.title}
                    </h2>
                  </div>

                  {/* Profile Card */}
                  <div className="p-2.5 rounded-2xl bg-white/[0.04] border border-white/[0.07] flex items-center gap-2.5 mb-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 to-champagne/60 flex items-center justify-center text-xs font-bold text-white shrink-0 shadow-sm">
                      JS
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold text-white truncate">
                        {copy.status.technician}
                      </div>
                      <div className="text-[9px] text-slate-400 truncate">
                        {copy.status.role}
                      </div>
                    </div>
                  </div>

                  {/* Status Rows */}
                  <div className="space-y-1.5 mb-2">
                    <div className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-between">
                      <div>
                        <span className="text-[9.5px] font-medium text-white block">
                          {copy.status.offlineTitle}
                        </span>
                        <span className="text-[8px] text-slate-400 block truncate">
                          {copy.status.offlineDesc}
                        </span>
                      </div>
                      <span className="text-[9px] font-medium text-champagne">Activo</span>
                    </div>

                    <div className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-between">
                      <div>
                        <span className="text-[9.5px] font-medium text-white block">
                          {copy.status.syncTitle}
                        </span>
                        <span className="text-[8px] text-slate-400 block truncate">
                          {copy.status.syncDesc}
                        </span>
                      </div>
                      <span className="text-[9px] font-medium text-champagne">Al día</span>
                    </div>
                  </div>

                  {/* Force Sync Action Button */}
                  <button
                    type="button"
                    onClick={handleSyncNow}
                    className="mt-auto w-full py-2.5 px-3 rounded-xl font-medium text-xs text-white bg-white/[0.08] hover:bg-white/[0.12] border border-white/10 active:scale-[0.96] transition-transform flex items-center justify-center gap-1.5"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{copy.status.syncAction}</span>
                  </button>
                </div>
              )}
            </div>

            {/* Bottom Tab Bar */}
            <div
              role="tablist"
              aria-label="Navegación de la aplicación"
              className="relative z-30 h-[50px] bg-[#0c0a18] border-t border-white/[0.08] px-4 flex items-center justify-around shrink-0"
            >
              {tabs.map((tab) => {
                const isSelected = currentTab === tab.id
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={tab.label}
                    onClick={() => handleTabClick(tab.id)}
                    className={cn(
                      'flex flex-col items-center justify-center gap-0.5 px-3 rounded-xl relative min-w-[56px] transition-[color,transform] duration-150 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-champagne',
                      isSelected
                        ? 'text-champagne font-semibold'
                        : 'text-slate-400 hover:text-slate-200'
                    )}
                  >
                    <span className="relative flex h-6 w-11 items-center justify-center">
                      {isSelected && (
                        <motion.span
                          layoutId="tab-indicator"
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full bg-champagne/15"
                          transition={{ type: 'spring', duration: 0.35, bounce: 0.15 }}
                        />
                      )}
                      <Icon
                        className="relative w-[17px] h-[17px]"
                        strokeWidth={isSelected ? 2 : 1.7}
                      />
                    </span>
                    <span className="text-[8.5px] tracking-tight leading-none">
                      {tab.label}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Home Indicator Bar */}
            <div
              aria-hidden="true"
              className="relative z-30 h-[18px] flex items-start justify-center pt-[6px] bg-[#0c0a18] shrink-0"
            >
              <div className="w-24 h-1 rounded-full bg-white/35 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
