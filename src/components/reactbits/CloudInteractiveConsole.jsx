import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Server,
  ShieldCheck,
  Activity,
  ExternalLink,
  CheckCircle2,
  Lock,
} from 'lucide-react'
import { cn } from '../../lib/cn'

const CLOUD_PROVIDERS = [
  {
    id: 'aws',
    name: 'AWS',
    fullName: 'Amazon Web Services',
    accentColor: 'from-amber-500/20 to-orange-500/10 text-amber-400 border-amber-500/40',
    tagColor: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
    icon: '/icons/tech/aws.svg',
    logoImage: '/images/cloud/aws-services-matrix.jpg',
    dashboards: [
      {
        id: 'console',
        label: 'Consola Central AWS',
        image: '/images/cloud/aws-console-dashboard.jpg',
        caption: 'Tablero de cómputo, telemetría y costos mensuales',
        highlights: ['DynamoDB & S3', 'Serverless Lambda', 'Cómputo EC2 / ECS', 'CloudWatch Logs'],
      },
      {
        id: 'services',
        label: 'Matriz de Servicios',
        image: '/images/cloud/aws-services-matrix.jpg',
        caption: 'Arquitectura distribuida multirregión y microservicios',
        highlights: ['RDS PostgreSQL', 'Route 53 DNS', 'API Gateway', 'KMS Encryption'],
      },
    ],
    features: [
      { title: 'Serverless y Microservicios', desc: 'Funciones Lambda y contenedores con escalado a cero.' },
      { title: 'Almacenamiento Seguro S3', desc: 'Respaldo con redundancia multi-AZ y cifrado AES-256.' },
      { title: 'Bases de Datos Gestionadas', desc: 'RDS y DynamoDB con réplicas de lectura y snapshot diario.' },
    ],
    telemetry: {
      uptime: '99.99%',
      securityScore: '75% (Hardened)',
      latency: '18ms (N. Virginia)',
      compliance: 'SOC 2 & ISO 27001',
    },
  },
  {
    id: 'gcp',
    name: 'Google Cloud',
    fullName: 'Google Cloud Platform (GCP)',
    accentColor: 'from-blue-500/20 to-cyan-500/10 text-cyan-400 border-cyan-500/40',
    tagColor: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
    icon: '/icons/tech/googlecloud.svg',
    logoImage: '/images/cloud/google-cloud-logo.png',
    dashboards: [
      {
        id: 'console',
        label: 'Consola GCP en Producción',
        image: '/images/cloud/gcp-console-dashboard.png',
        caption: 'Telemetría de Compute Engine, APIs activas y facturación',
        highlights: ['Cloud Run Apps', 'BigQuery Data Lake', 'Firestore Realtime', 'APIs & Gateways'],
      },
    ],
    features: [
      { title: 'Cloud Run y Docker', desc: 'Despliegues en contenedores ultrarrápidos con balanceo de carga mundial.' },
      { title: 'Firebase & Firestore', desc: 'Sincronización de datos en milisegundos para apps móviles y web.' },
      { title: 'BigQuery & Modelos IA', desc: 'Consultas analíticas sobre millones de registros y conexión a Gemini.' },
    ],
    telemetry: {
      uptime: '99.98%',
      securityScore: '99.9% Normal',
      latency: '22ms (Iowa / US-Central)',
      compliance: 'HIPAA & GDPR Ready',
    },
  },
  {
    id: 'azure',
    name: 'Azure & BI',
    fullName: 'Microsoft Azure & Power BI',
    accentColor: 'from-sky-500/20 to-indigo-500/10 text-sky-400 border-sky-500/40',
    tagColor: 'bg-sky-500/10 text-sky-300 border-sky-500/30',
    icon: '/icons/tech/azure.svg',
    logoImage: '/images/cloud/azure-logo.png',
    dashboards: [
      {
        id: 'services',
        label: 'Arquitectura Azure Empresarial',
        image: '/images/cloud/azure-logo.png',
        caption: 'Integración de identidad corporativa y analítica',
        highlights: ['Entra ID (Active Directory)', 'Power BI Dashboards', 'Azure SQL Database', 'Blob Storage'],
      },
    ],
    features: [
      { title: 'Entra ID (SSO Corporativo)', desc: 'Autenticación centralizada para empleados y roles de acceso.' },
      { title: 'Tableros Power BI', desc: 'Reportes ejecutivos conectados a bases de datos operativas en tiempo real.' },
      { title: 'Hospedaje Enterprise', desc: 'Máquinas virtuales y almacenamiento redundante de alto desempeño.' },
    ],
    telemetry: {
      uptime: '99.99%',
      securityScore: 'Enterprise Ready',
      latency: '24ms (Central US)',
      compliance: 'FedRAMP & ISO 27018',
    },
  },
]

export default function CloudInteractiveConsole({ className = '' }) {
  const [activeProviderId, setActiveProviderId] = useState('aws')
  const [activeSubViewIdx, setActiveSubViewIdx] = useState(0)
  const [expandedImage, setExpandedImage] = useState(null)

  const provider = CLOUD_PROVIDERS.find((p) => p.id === activeProviderId) || CLOUD_PROVIDERS[0]
  const currentDashboard = provider.dashboards[activeSubViewIdx] || provider.dashboards[0]

  return (
    <div
      className={cn(
        'relative w-full rounded-2xl border hairline bg-obsidian/90 overflow-hidden shadow-2xl transition-all duration-300 flex flex-col justify-between text-left',
        className
      )}
    >
      {/* 1. Fondo de video ambiental con las nubes en movimiento */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        <video
          src="/videos/nubes.webm"
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover opacity-20 filter contrast-125 saturate-125"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/85 to-obsidian/45" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(168,85,247,0.12)_0%,transparent_70%)]" />
      </div>

      {/* 2. Barra de control superior con pestañas de proveedores */}
      <div className="relative z-10 border-b hairline bg-surface/75 backdrop-blur-md px-3.5 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="font-display text-xs font-semibold text-silver">
            Infraestructura Multi-Cloud
          </span>
          <span className="hidden sm:inline-block font-mono text-[10px] text-silver-muted/80">
            · Monitoreo continuo
          </span>
        </div>

        {/* Pestañas selectoras de proveedor */}
        <div className="flex items-center gap-1 bg-obsidian/80 p-0.5 rounded-xl border hairline">
          {CLOUD_PROVIDERS.map((item) => {
            const isSelected = item.id === activeProviderId
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveProviderId(item.id)
                  setActiveSubViewIdx(0)
                }}
                className={cn(
                  'flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer',
                  isSelected
                    ? 'bg-surface text-silver shadow-sm border hairline'
                    : 'text-silver-muted hover:text-silver hover:bg-white/[0.04]'
                )}
              >
                <img
                  src={item.icon}
                  alt=""
                  className="h-3.5 w-3.5 object-contain shrink-0"
                />
                <span className="font-display font-semibold">{item.name}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* 3. Contenedor central: Vista del Dashboard / Consola */}
      <div className="relative z-10 p-3.5 sm:p-4 space-y-3">
        {/* Encabezado del proveedor activo */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg border hairline bg-surface/90 flex items-center justify-center p-1 shrink-0">
              <img
                src={provider.icon}
                alt=""
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <h4 className="font-display text-sm font-bold text-silver">
                {provider.fullName}
              </h4>
              <p className="font-mono text-[10px] text-silver-muted">
                {currentDashboard.caption}
              </p>
            </div>
          </div>

          {/* Sub-selector si el proveedor tiene varias vistas */}
          {provider.dashboards.length > 1 && (
            <div className="flex items-center gap-1">
              {provider.dashboards.map((dash, idx) => (
                <button
                  key={dash.id}
                  type="button"
                  onClick={() => setActiveSubViewIdx(idx)}
                  className={cn(
                    'font-mono text-[10px] px-2 py-0.5 rounded-md border transition-colors cursor-pointer',
                    activeSubViewIdx === idx
                      ? 'border-champagne/40 bg-champagne/10 text-champagne font-semibold'
                      : 'border-white/5 bg-surface/60 text-silver-muted hover:text-silver'
                  )}
                >
                  {dash.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Marco de visualización de captura real */}
        <div
          onClick={() => setExpandedImage(currentDashboard.image)}
          className="group/viewer relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-xl border hairline bg-obsidian/95 overflow-hidden cursor-zoom-in shadow-inner"
          title="Clic para ampliar vista"
        >
          <img
            src={currentDashboard.image}
            alt={currentDashboard.caption}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/viewer:scale-[1.02]"
          />

          {/* Gradiente sutil y overlay con botón de zoom */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-transparent flex items-end justify-between p-3">
            <span className="font-mono text-[10px] text-champagne bg-obsidian/85 px-2 py-0.5 rounded border hairline flex items-center gap-1 backdrop-blur-sm">
              <Activity size={11} className="text-emerald-400" />
              {currentDashboard.label}
            </span>

            <span className="font-mono text-[10px] text-silver-muted bg-surface/85 px-2 py-0.5 rounded border hairline backdrop-blur-sm flex items-center gap-1 group-hover/viewer:text-silver">
              <ExternalLink size={10} />
              Ampliar captura
            </span>
          </div>
        </div>

        {/* Highlights del stack desplegado */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {currentDashboard.highlights.map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-mono text-[10px] bg-surface/80 border hairline text-silver/90"
            >
              <CheckCircle2 size={10} className="text-champagne shrink-0" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* 4. Barra de telemetría y seguridad en vivo al pie */}
      <div className="relative z-10 border-t hairline bg-surface/60 px-3.5 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-silver-muted">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-silver">
            <Server size={11} className="text-champagne" />
            Uptime: <strong className="text-emerald-400 font-semibold">{provider.telemetry.uptime}</strong>
          </span>
          <span className="flex items-center gap-1 text-silver">
            <Lock size={11} className="text-champagne" />
            Cifrado: TLS 1.3 / KMS
          </span>
        </div>

        <span className="text-champagne font-semibold flex items-center gap-1">
          <ShieldCheck size={12} className="text-emerald-400" />
          {provider.telemetry.compliance}
        </span>
      </div>

      {/* Modal para ampliar la captura de consola */}
      <AnimatePresence>
        {expandedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExpandedImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full rounded-2xl border hairline bg-obsidian p-2 shadow-2xl"
            >
              <img
                src={expandedImage}
                alt="Vista ampliada de consola cloud"
                className="w-full h-auto max-h-[80vh] object-contain rounded-xl"
              />
              <div className="flex items-center justify-between p-2 pt-3 font-mono text-xs text-silver">
                <span>{currentDashboard.caption}</span>
                <button
                  type="button"
                  onClick={() => setExpandedImage(null)}
                  className="rounded-lg border hairline bg-surface/80 px-3 py-1 text-champagne hover:bg-surface cursor-pointer"
                >
                  Cerrar [ESC]
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
