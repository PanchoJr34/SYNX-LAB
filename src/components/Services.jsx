import { motion } from 'framer-motion'
import { Database, Factory, Cloud, Box, Globe, Megaphone, Bug, Gamepad2, PartyPopper } from 'lucide-react'
import MobileDevCard from './capabilities/MobileDevCard'
import ITInfraCard from './capabilities/ITInfraCard'
import ServiceTile from './ServiceTile'
import HexPattern from './HexPattern'
import { useAppSettings } from '../context/AppSettings'

const COPY = {
  es: {
    heading: 'Lo que Construimos.',
    subheading: 'Múltiples disciplinas de ingeniería. Un solo socio tecnológico.',
    tiles: [
      {
        title: 'Sistemas Empresariales a la Medida',
        description: 'Plataformas ERP y sistemas de negocio diseñados desde cero, alrededor de la forma en que opera tu organización.',
        metrics: [['Módulos', '12 activos'], ['Base de datos', 'Normalizada'], ['Licencias', 'Ninguna'], ['Despliegue', 'On-prem / Cloud']],
      },
      {
        title: 'Automatización Industrial y Cumplimiento',
        description: 'SCADA, IoT, monitoreo de producción, sistemas de planta y entornos tecnológicos diseñados para operaciones industriales exigentes.',
        metrics: [['Producción', '842 u/h'], ['Temperatura', '68.2°C'], ['Presión', '4.1 bar'], ['Lote', '#A-2291']],
        compliance: {
          title: 'NOM-059',
          items: [['Trazabilidad de lote', 'ACTIVA'], ['Registro de temperatura', 'CONFORME'], ['Auditoría de proceso', 'PROGRAMADA']],
        },
      },
      {
        title: 'Infraestructura Cloud',
        description: 'Arquitecturas sobre Firebase y Google Cloud Platform, diseñadas para escalar junto con la operación del negocio.',
        layers: ['Autenticación', 'Capa de Aplicación', 'Base de Datos', 'Almacenamiento', 'Monitoreo'],
      },
      {
        title: '3D, Simulación y XR',
        description: 'Modelado CAD, Blender, desarrollo en Unity, entornos de simulación y experiencias digitales inmersivas.',
        visual: 'nodes',
      },
      {
        title: 'Desarrollo Web',
        description: 'Sitios y plataformas web de alto rendimiento, construidos a la medida con arquitecturas modernas y escalables.',
        visual: 'lines',
      },
      {
        title: 'Marketing Digital con IA',
        description: 'Generación de contenido, copys y automatización de publicaciones usando modelos de IA (Gemini, Claude, ChatGPT) integrados a tu operación.',
        checklist: ['Generación de contenido con IA', 'Automatización de publicaciones', 'Copys y SEO asistidos por IA'],
      },
      {
        title: 'Testing de Software y Sistemas',
        description: 'Pruebas funcionales, de regresión y de carga para software, sistemas internos y páginas web antes de salir a producción.',
        checklist: ['Pruebas funcionales y de regresión', 'Pruebas en sitios y sistemas web', 'Reporte de bugs y validación de fixes'],
      },
      {
        title: 'Desarrollo de Videojuegos',
        description: 'Juegos y experiencias interactivas en Roblox Studio y Unity, desde el concepto hasta la publicación.',
        checklist: ['Roblox Studio', 'Scripting en Lua', 'Publicación y monetización'],
      },
      {
        title: 'Invitaciones Digitales Interactivas',
        description: 'Invitaciones digitales animadas para eventos, con RSVP, cuenta regresiva y detalles totalmente personalizados.',
        checklist: ['Diseño 100% personalizado', 'RSVP y confirmación en línea', 'Animaciones y música'],
      },
    ],
  },
  en: {
    heading: 'What We Build.',
    subheading: 'Multiple engineering disciplines. One technology partner.',
    tiles: [
      {
        title: 'Custom Enterprise Systems',
        description: 'ERP platforms and business systems engineered from the ground up around the way your organization operates.',
        metrics: [['Modules', '12 active'], ['Database', 'Normalized'], ['Licensing', 'None'], ['Deployment', 'On-prem / Cloud']],
      },
      {
        title: 'Industrial Automation & Compliance',
        description: 'SCADA, IoT, production monitoring, plant systems, and technology environments designed for demanding industrial operations.',
        metrics: [['Production', '842 u/hr'], ['Temperature', '68.2°C'], ['Pressure', '4.1 bar'], ['Batch', '#A-2291']],
        compliance: {
          title: 'NOM-059',
          items: [['Batch traceability', 'ACTIVE'], ['Temperature logging', 'COMPLIANT'], ['Process audit', 'SCHEDULED']],
        },
      },
      {
        title: 'Cloud Infrastructure',
        description: 'Architectures built on Firebase and Google Cloud Platform, designed to scale alongside the business.',
        layers: ['Authentication', 'Application Layer', 'Database', 'Storage', 'Monitoring'],
      },
      {
        title: '3D, Simulation & XR',
        description: 'CAD modeling, Blender, Unity development, simulation environments, and immersive digital experiences.',
        visual: 'nodes',
      },
      {
        title: 'Web Development',
        description: 'High-performance websites and web platforms, custom-built with modern, scalable architectures.',
        visual: 'lines',
      },
      {
        title: 'AI-Powered Digital Marketing',
        description: 'Content generation, copywriting, and post automation using AI models (Gemini, Claude, ChatGPT) integrated into your operation.',
        checklist: ['AI content generation', 'Post automation', 'AI-assisted copy & SEO'],
      },
      {
        title: 'Software & Systems Testing',
        description: 'Functional, regression, and load testing for software, internal systems, and websites before they reach production.',
        checklist: ['Functional & regression testing', 'Web site & system testing', 'Bug reporting & fix validation'],
      },
      {
        title: 'Game Development',
        description: 'Games and interactive experiences in Roblox Studio and Unity, from concept to publishing.',
        checklist: ['Roblox Studio', 'Lua scripting', 'Publishing & monetization'],
      },
      {
        title: 'Interactive Digital Invitations',
        description: 'Animated digital invitations for events, with RSVP, countdown, and fully custom details.',
        checklist: ['100% custom design', 'Online RSVP & confirmation', 'Animations & music'],
      },
    ],
  },
}

const ICONS = [Database, Factory, Cloud, Box, Globe, Megaphone, Bug, Gamepad2, PartyPopper]

export default function Services() {
  const { language } = useAppSettings()
  const t = COPY[language]

  return (
    <section id="services" className="relative mx-auto max-w-6xl overflow-hidden px-6 py-24">
      <HexPattern className="[mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_35%,transparent_100%)]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className="mx-auto mb-14 max-w-2xl text-center"
      >
        <h2 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {t.heading}
        </h2>
        <p className="mt-4 text-slate-600 dark:text-slate-400">{t.subheading}</p>
      </motion.div>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-4 lg:auto-rows-[minmax(150px,auto)]">
        <div className="lg:col-span-2 lg:row-span-2">
          <MobileDevCard />
        </div>
        <div className="lg:col-span-2 lg:row-span-2">
          <ITInfraCard />
        </div>

        {t.tiles.map((tile, i) => (
          <ServiceTile
            key={tile.title}
            title={tile.title}
            description={tile.description}
            icon={ICONS[i]}
            visual={tile.visual}
            metrics={tile.metrics}
            layers={tile.layers}
            compliance={tile.compliance}
            className={i === t.tiles.length - 1 ? 'lg:col-span-2' : ''}
            delay={0.1 + i * 0.05}
          />
        ))}
      </div>
    </section>
  )
}
