import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Play,
  Pause,
  Server,
  ShieldCheck,
  CheckCircle2,
  Lock,
} from 'lucide-react'
import { cn } from '../../lib/cn'

const CLOUD_PARTNERS = [
  {
    id: 'aws',
    name: 'AWS',
    fullName: 'Amazon Web Services',
    logo: '/images/cloud/aws-logo-transparent.png',
    isImage: true,
    heightClass: 'h-6 sm:h-7',
    badge: 'Cómputo y Almacenamiento',
    colorBorder: 'hover:border-amber-500/50 hover:bg-amber-500/5',
    activeGlow: 'border-amber-500/60 bg-amber-500/10 shadow-[0_0_20px_rgba(245,158,11,0.25)]',
    description: 'Arquitectura serverless en Lambda, almacenamiento de alta disponibilidad en S3 y bases de datos transaccionales con réplicas automáticas.',
    stack: ['AWS Lambda', 'Amazon S3', 'Amazon EC2', 'DynamoDB', 'RDS PostgreSQL', 'CloudWatch'],
    metrics: { uptime: '99.99%', region: 'us-east-1 (N. Virginia)', encryption: 'KMS AES-256' },
  },
  {
    id: 'gcp',
    name: 'Google Cloud',
    fullName: 'Google Cloud Platform (GCP)',
    logo: '/images/cloud/google-cloud-logo-transparent.png',
    isImage: true,
    heightClass: 'h-6 sm:h-7',
    badge: 'Contenedores y Big Data',
    colorBorder: 'hover:border-cyan-500/50 hover:bg-cyan-500/5',
    activeGlow: 'border-cyan-500/60 bg-cyan-500/10 shadow-[0_0_20px_rgba(6,182,212,0.25)]',
    description: 'Despliegues en contenedores con Cloud Run, sincronización en tiempo real con Firestore y modelos de lenguaje vía Gemini APIs.',
    stack: ['Cloud Run', 'BigQuery', 'Firebase / Firestore', 'Cloud SQL', 'Gemini APIs', 'Cloud Storage'],
    metrics: { uptime: '99.98%', region: 'us-central1 (Iowa)', encryption: 'TLS 1.3' },
  },
  {
    id: 'azure',
    name: 'Azure',
    fullName: 'Microsoft Azure',
    logo: '/images/cloud/azure-logo-transparent.png',
    isImage: true,
    heightClass: 'h-6 sm:h-7',
    badge: 'Identidad y Enterprise',
    colorBorder: 'hover:border-blue-500/50 hover:bg-blue-500/5',
    activeGlow: 'border-blue-500/60 bg-blue-500/10 shadow-[0_0_20px_rgba(59,130,246,0.25)]',
    description: 'Control de acceso centralizado con Entra ID (Active Directory), hospedaje empresarial y almacenamiento en la nube para corporativos.',
    stack: ['Entra ID (SSO)', 'Virtual Machines', 'Azure SQL', 'Blob Storage', 'App Services'],
    metrics: { uptime: '99.99%', region: 'Central US', encryption: 'Enterprise SSO' },
  },
  {
    id: 'powerbi',
    name: 'Power BI',
    fullName: 'Microsoft Power BI',
    logo: '/icons/tech/powerbi.svg',
    isImage: false,
    heightClass: 'h-6 w-6',
    badge: 'Analítica de Planta y Finanzas',
    colorBorder: 'hover:border-yellow-500/50 hover:bg-yellow-500/5',
    activeGlow: 'border-yellow-500/60 bg-yellow-500/10 shadow-[0_0_20px_rgba(234,179,8,0.25)]',
    description: 'Tableros ejecutivos en tiempo real conectados directamente a bases de datos operativas de planta, almacén y ventas.',
    stack: ['Dashboards en Vivo', 'ETL Automatizado', 'Reportes Ejecutivos', 'Métricas de Planta', 'Alertas por KPI'],
    metrics: { uptime: '99.95%', region: 'Cloud Service', encryption: 'RLS (Row-Level Security)' },
  },
]

export default function CloudInteractiveConsole({ className = '' }) {
  const [activePartnerId, setActivePartnerId] = useState('aws')
  const [isPlaying, setIsPlaying] = useState(true)
  const videoRef = useRef(null)

  const activePartner = CLOUD_PARTNERS.find((p) => p.id === activePartnerId) || CLOUD_PARTNERS[0]

  const toggleVideoPlayback = () => {
    if (!videoRef.current) return
    if (isPlaying) {
      videoRef.current.pause()
      setIsPlaying(false)
    } else {
      videoRef.current.play()
      setIsPlaying(true)
    }
  }

  return (
    <div
      className={cn(
        'relative w-full rounded-2xl border hairline bg-obsidian/95 p-4 sm:p-5 overflow-hidden shadow-2xl flex flex-col gap-4 text-left transition-all duration-300',
        className
      )}
    >
      {/* 1. Reproductor de video visible en primer plano de las nubes */}
      <div className="relative aspect-[16/8] sm:aspect-[21/8] w-full overflow-hidden rounded-xl border hairline bg-black shadow-inner group/video">
        <video
          ref={videoRef}
          src="/videos/nubes.webm"
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover transition-transform duration-700 group-hover/video:scale-105"
        />

        {/* Gradiente sutil para legibilidad de los badges del video */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-black/30" />

        {/* Barra superior del video con estado en vivo */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/70 border hairline text-silver backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
            </span>
            <span>Nube en vivo · SYNX Cloud</span>
          </span>

          {/* Botón de reproducción/pausa */}
          <button
            type="button"
            onClick={toggleVideoPlayback}
            aria-label={isPlaying ? 'Pausar video' : 'Reproducir video'}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 hover:bg-black/90 border hairline text-silver hover:text-champagne transition-colors backdrop-blur-md cursor-pointer"
          >
            {isPlaying ? <Pause size={11} /> : <Play size={11} />}
            <span className="hidden sm:inline text-[10px]">{isPlaying ? 'Pausar' : 'Reproducir'}</span>
          </button>
        </div>

        {/* Barra inferior del video con el título y uptime */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-xs">
          <div>
            <div className="font-display font-bold text-silver text-sm sm:text-base drop-shadow-md">
              Infraestructura Distribuida y Resiliente
            </div>
            <div className="font-mono text-[10px] text-silver-muted drop-shadow">
              AWS · Google Cloud · Azure · Power BI
            </div>
          </div>

          <span className="hidden sm:inline-block font-mono text-[10px] text-champagne bg-obsidian/85 px-2 py-0.5 rounded border hairline backdrop-blur-sm">
            Disponibilidad 99.99%
          </span>
        </div>
      </div>

      {/* 2. Galería de Logos Oficiales (Tomados de tus imágenes con fondo transparente) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[11px] font-mono text-silver-muted px-1">
          <span>Selecciona un proveedor cloud:</span>
          <span className="text-champagne">Arquitecturas certificadas</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {CLOUD_PARTNERS.map((partner) => {
            const isSelected = partner.id === activePartnerId
            return (
              <button
                key={partner.id}
                type="button"
                onClick={() => setActivePartnerId(partner.id)}
                className={cn(
                  'relative rounded-xl border p-3 flex flex-col items-center justify-center gap-2 text-center transition-all duration-300 cursor-pointer',
                  isSelected
                    ? partner.activeGlow
                    : cn('border-white/10 bg-surface/75', partner.colorBorder)
                )}
              >
                {/* Logo oficial limpio */}
                <div className="h-8 w-full flex items-center justify-center px-2">
                  <img
                    src={partner.logo}
                    alt={partner.fullName}
                    className={cn(
                      'max-h-full max-w-full object-contain filter drop-shadow transition-transform duration-200',
                      isSelected ? 'scale-105' : 'opacity-85 hover:opacity-100'
                    )}
                  />
                </div>

                <div className="w-full">
                  <div className="font-display text-xs font-bold text-silver truncate">
                    {partner.name}
                  </div>
                  <div className="font-mono text-[9px] text-silver-muted truncate">
                    {partner.badge}
                  </div>
                </div>

                {isSelected && (
                  <motion.div
                    layoutId="active-cloud-tab"
                    className="absolute -bottom-1 h-0.5 w-10 rounded-full bg-champagne"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* 3. Panel de detalle del proveedor seleccionado */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activePartner.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="rounded-xl border hairline bg-surface/90 p-3.5 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b hairline pb-2.5">
            <div>
              <h4 className="font-display text-sm font-bold text-silver flex items-center gap-2">
                <span>{activePartner.fullName}</span>
                <span className="font-mono text-[10px] text-champagne bg-champagne/10 border border-champagne/20 px-2 py-0.5 rounded-full font-normal">
                  {activePartner.badge}
                </span>
              </h4>
              <p className="mt-1 text-xs text-silver-muted leading-relaxed font-sans">
                {activePartner.description}
              </p>
            </div>
          </div>

          {/* Componentes y microservicios desplegados */}
          <div className="space-y-1.5">
            <span className="font-mono text-[10px] text-silver-muted block">
              Servicios que desplegamos y gestionamos:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {activePartner.stack.map((service, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-mono text-[10px] bg-obsidian/80 border hairline text-silver"
                >
                  <CheckCircle2 size={11} className="text-emerald-400 shrink-0" />
                  {service}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* 4. Barra de garantías de ingeniería al pie */}
      <div className="border-t hairline pt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-silver-muted">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-silver">
            <Server size={11} className="text-champagne" />
            Uptime SLA: <strong className="text-emerald-400 font-semibold">{activePartner.metrics.uptime}</strong>
          </span>
          <span className="flex items-center gap-1 text-silver">
            <Lock size={11} className="text-champagne" />
            Cifrado: {activePartner.metrics.encryption}
          </span>
        </div>

        <span className="text-champagne font-semibold flex items-center gap-1">
          <ShieldCheck size={12} className="text-emerald-400" />
          Multi-Región y Respaldos Diarios
        </span>
      </div>
    </div>
  )
}
