import { motion } from 'framer-motion'
import {
  MapPin,
  Video,
  Server,
  CheckCircle2,
  Wifi,
  HardDrive,
  ArrowRight,
} from 'lucide-react'
import { useAppSettings } from '../context/AppSettings'

const COPY = {
  es: {
    badge: 'Cobertura Presencial Exclusiva: Estado de Morelos, México',
    title: 'Infraestructura de TI y Seguridad ',
    titleHighlight: 'en Sitio',
    subtitle:
      'Despliegue presencial de sistemas de videovigilancia IP/CCTV, cableado estructurado e instalación de infraestructura de cómputo para empresas, naves industriales y negocios en Cuernavaca, Jiutepec, CIVAC y zonas industriales de Morelos.',
    capabilities: [
      'Cámaras IP & CCTV de alta definición, con visión nocturna y acceso remoto móvil.',
      'Ensamble, configuración e instalación de equipos de cómputo corporativo y servidores.',
      'Cableado estructurado, canalización y redes locales (LAN / Wi-Fi empresarial).',
      'Pólizas de mantenimiento presencial preventivo y correctivo.',
      'Instalación de racks, sitios de datos y salas de servidores.',
    ],
    stats: [
      { value: '< 24h', label: 'Tiempo de respuesta en visita técnica' },
      { value: '80+', label: 'Sitios instalados en Morelos' },
      { value: '7', label: 'Años de operación en la región' },
    ],
    plansLabel: 'Planes de Servicio',
    plans: [
      { title: 'Instalación', text: 'Levantamiento en sitio, propuesta técnica y despliegue completo de cámaras, red o cómputo.' },
      { title: 'Mantenimiento', text: 'Visitas preventivas programadas y soporte correctivo con tiempo de respuesta garantizado.' },
      { title: 'Monitoreo Remoto', text: 'Acceso móvil a tus cámaras y alertas de estado de red desde cualquier lugar.' },
    ],
    monitorLabel: 'Consola de Videovigilancia',
    cams: [
      { label: 'Cam 01 — Acceso Principal' },
      { label: 'Cam 02 — Planta / Almacén' },
      { label: 'Cam 03 — Servidores' },
      { label: 'Cam 04 — Estacionamiento' },
    ],
    hardwareLabel: 'Hardware & Estado de Red',
    hardware: [
      { name: 'Switch Core 24p', status: 'Online' },
      { name: 'NVR Grabador 4K', status: 'Online' },
      { name: 'Access Point LAN', status: 'Online' },
      { name: 'Estaciones de Cómputo', status: 'Online' },
    ],
    uptimeLabel: 'Disponibilidad de Red',
    cta: 'Solicitar Visita Técnica en Morelos',
    zones: 'Cuernavaca · Jiutepec · CIVAC · Zona Industrial',
  },
  en: {
    badge: 'Exclusive On-Site Coverage: Morelos State, Mexico',
    title: 'On-Site IT & Security ',
    titleHighlight: 'Infrastructure',
    subtitle:
      'In-person deployment of IP/CCTV video surveillance systems, structured cabling, and computer infrastructure installation for businesses, industrial facilities, and warehouses in Cuernavaca, Jiutepec, CIVAC, and Morelos industrial zones.',
    capabilities: [
      'HD IP cameras & CCTV, with night vision and mobile remote access.',
      'Assembly, configuration, and installation of corporate computers and servers.',
      'Structured cabling, conduit routing, and local networks (LAN / enterprise Wi-Fi).',
      'On-site preventive and corrective maintenance service plans.',
      'Rack installation, data closets, and server room build-outs.',
    ],
    stats: [
      { value: '< 24h', label: 'Technical visit response time' },
      { value: '80+', label: 'Sites installed across Morelos' },
      { value: '7', label: 'Years operating in the region' },
    ],
    plansLabel: 'Service Plans',
    plans: [
      { title: 'Installation', text: 'On-site survey, technical proposal, and full deployment of cameras, network, or compute equipment.' },
      { title: 'Maintenance', text: 'Scheduled preventive visits and corrective support with a guaranteed response time.' },
      { title: 'Remote Monitoring', text: 'Mobile access to your cameras and network status alerts from anywhere.' },
    ],
    monitorLabel: 'Surveillance Console',
    cams: [
      { label: 'Cam 01 — Main Entrance' },
      { label: 'Cam 02 — Plant / Warehouse' },
      { label: 'Cam 03 — Server Room' },
      { label: 'Cam 04 — Parking Lot' },
    ],
    hardwareLabel: 'Hardware & Network Status',
    hardware: [
      { name: 'Core Switch 24p', status: 'Online' },
      { name: '4K NVR Recorder', status: 'Online' },
      { name: 'LAN Access Point', status: 'Online' },
      { name: 'Compute Workstations', status: 'Online' },
    ],
    uptimeLabel: 'Network Uptime',
    cta: 'Request a Technical Visit in Morelos',
    zones: 'Cuernavaca · Jiutepec · CIVAC · Industrial Zone',
  },
}

export default function OnSiteInfrastructure() {
  const { language } = useAppSettings()
  const t = COPY[language]

  return (
    <section id="on-site" className="relative overflow-hidden bg-white px-6 py-24 dark:bg-slate-950">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,rgba(16,185,129,0.08),transparent)]" />

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:shadow-2xl dark:shadow-black/40 sm:p-16"
        >
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#00E5FF]/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />

          {/* Header */}
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-gradient-to-r from-[#00E5FF]/10 to-emerald-400/10 px-4 py-1.5 text-[11px] font-medium uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
            <MapPin size={13} />
            {t.badge}
          </span>

          <h2 className="mt-6 max-w-3xl font-display text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            {t.title}
            <span className="bg-gradient-to-r from-[#00E5FF] to-emerald-400 bg-clip-text text-transparent">
              {t.titleHighlight}
            </span>
          </h2>

          <p className="font-body mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
            {t.subtitle}
          </p>

          {/* Body grid */}
          <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_1.15fr]">
            {/* Left: capabilities + CTA */}
            <div>
              <ul className="space-y-4">
                {t.capabilities.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-500 dark:text-emerald-400" />
                    <span className="font-body text-sm leading-relaxed text-slate-700 dark:text-slate-300">{c}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center gap-2 font-mono text-[11px] text-slate-500">
                <MapPin size={12} className="text-cyan-600 dark:text-[#00E5FF]" />
                {t.zones}
              </div>

              {/* Stats row */}
              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6 dark:border-white/10">
                {t.stats.map((s) => (
                  <div key={s.label}>
                    <p className="font-stat text-2xl font-semibold text-slate-900 dark:text-white">{s.value}</p>
                    <p className="mt-1 text-[11px] leading-tight text-slate-500 dark:text-slate-400">{s.label}</p>
                  </div>
                ))}
              </div>

              <a
                href="#contact"
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00E5FF] to-emerald-400 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-emerald-500/25"
              >
                {t.cta}
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>

            {/* Right: fake monitoring console */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a0e17] shadow-2xl shadow-black/60"
            >
              <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                  <span className="ml-2 flex items-center gap-1.5 font-mono text-[10px] text-slate-500">
                    <Video size={11} className="text-slate-500" />
                    {t.monitorLabel}
                  </span>
                </div>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wide text-emerald-400">
                  LIVE
                </span>
              </div>

              {/* Camera grid */}
              <div className="grid grid-cols-2 gap-px bg-white/5 p-px">
                {t.cams.map((cam, i) => (
                  <div key={cam.label} className="relative aspect-video overflow-hidden bg-[#050810] p-2.5">
                    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(0,229,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(0,229,255,0.04)_1px,transparent_1px)] bg-[size:12px_12px]" />
                    <Video size={22} className="absolute inset-0 m-auto text-slate-700" strokeWidth={1.2} />

                    <div className="absolute left-2 top-2 flex items-center gap-1 rounded bg-black/50 px-1.5 py-0.5">
                      <motion.span
                        animate={{ opacity: [1, 0.3, 1] }}
                        transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.2 }}
                        className="h-1.5 w-1.5 rounded-full bg-red-500"
                      />
                      <span className="font-mono text-[8px] font-semibold text-red-400">LIVE</span>
                    </div>
                    <span className="absolute right-2 top-2 rounded bg-black/50 px-1.5 py-0.5 font-mono text-[8px] text-slate-400">
                      1080p HD
                    </span>
                    <span className="absolute inset-x-2 bottom-2 truncate font-mono text-[9px] text-slate-300">
                      {cam.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Hardware status */}
              <div className="border-t border-white/10 bg-white/[0.02] p-4">
                <div className="mb-3 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wide text-slate-500">
                  <Server size={11} className="text-[#00E5FF]" />
                  {t.hardwareLabel}
                </div>
                <ul className="space-y-1.5">
                  {t.hardware.map((h) => (
                    <li key={h.name} className="flex items-center justify-between font-mono text-[10.5px]">
                      <span className="flex items-center gap-1.5 text-slate-400">
                        <HardDrive size={11} className="text-slate-600" />
                        {h.name}
                      </span>
                      <span className="flex items-center gap-1.5 text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        {h.status}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3">
                  <span className="flex items-center gap-1.5 font-mono text-[10px] text-slate-500">
                    <Wifi size={12} className="text-emerald-400" />
                    {t.uptimeLabel}
                  </span>
                  <span className="font-stat text-xs font-semibold text-emerald-400">100% Online</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Service plans */}
          <div className="mt-16 border-t border-slate-200 pt-12 dark:border-white/10">
            <p className="mb-8 text-center font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-500">
              {t.plansLabel}
            </p>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {t.plans.map((plan, i) => (
                <motion.div
                  key={plan.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <span className="font-stat text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    0{i + 1}
                  </span>
                  <h3 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-white">
                    {plan.title}
                  </h3>
                  <p className="font-body mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {plan.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
