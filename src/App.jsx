import { useEffect } from 'react'
import { useRoute } from './router'
import { useAppSettings } from './context/AppSettings'
import ScrollProgress from './components/ScrollProgress'
import ScrollToTop from './components/ScrollToTop'
import Navbar from './components/Navbar'
import WhatsAppFloat from './components/WhatsAppFloat'
import TermsPage from './components/TermsPage'
import PrivacyPage from './components/PrivacyPage'
import ParallaxBackdrop from './components/reactbits/ParallaxBackdrop'
import Hero from './components/Hero'
import TechStack from './components/sections/TechStack'
import AboutSynx from './components/sections/AboutSynx'
import Solutions from './components/sections/Solutions'
import VideoShowcase from './components/sections/VideoShowcase'
import Projects from './components/Projects'
import CallToAction from './components/CallToAction'
import HelloSteps from './components/sections/HelloSteps'
import Footer from './components/Footer'
import ServicePage from './pages/ServicePage'
import MentoriasPage from './pages/MentoriasPage'
import { SERVICE_PAGES } from './content/servicePages'

function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="h-px w-full max-w-6xl mx-auto bg-gradient-to-r from-transparent via-white/10 to-transparent"
    />
  )
}

const BASE_TITLE = 'Software a la medida en Jiutepec y Cuernavaca | SYNX LAB'
const PAGE_TITLES = {
  '/servicios': { es: 'Servicios', en: 'Services' },
  '/portafolio': { es: 'Proyectos', en: 'Projects' },
  '/contacto': { es: 'Contacto', en: 'Contact' },
  '/mentorias': { es: 'Mentorías', en: 'Mentoring' },
  '/terminos': { es: 'Términos y condiciones', en: 'Terms and conditions' },
  '/privacidad': { es: 'Aviso de privacidad', en: 'Privacy notice' },
}

// Título de la pestaña por ruta e idioma (SEO y pestañas del navegador).
function useDocumentTitle(path) {
  const { language } = useAppSettings()
  useEffect(() => {
    const lang = language === 'en' ? 'en' : 'es'
    const service = SERVICE_PAGES[path]
    const name = service?.[lang]?.breadcrumbName ?? PAGE_TITLES[path]?.[lang]
    document.title = name ? `${name} | SYNX LAB` : BASE_TITLE
  }, [path, language])
}

export default function App() {
  const path = useRoute()
  useDocumentTitle(path)

  if (path === '/terminos') return <TermsPage />
  if (path === '/privacidad') return <PrivacyPage />

  const isServicePage = Boolean(SERVICE_PAGES[path])
  const isServicesIndex = path === '/servicios'
  const isPortfolioPage = path === '/portafolio'
  const isContactPage = path === '/contacto'
  const isMentoriasPage = path === '/mentorias'

  return (
    <div className="relative min-h-svh overflow-x-clip bg-[#06060e] text-silver">
      <ParallaxBackdrop />
      <ScrollProgress />
      <ScrollToTop />
      <Navbar />

      <main className="relative z-10">
        {isServicePage ? (
          <ServicePage key={path} path={path} />
        ) : isServicesIndex ? (
          <div className="pt-20">
            <Solutions />
            <SectionDivider />
            <AboutSynx />
            <SectionDivider />
            <CallToAction />
          </div>
        ) : isPortfolioPage ? (
          <div className="pt-20">
            <Projects showAllDefault />
            <SectionDivider />
            <CallToAction />
          </div>
        ) : isContactPage ? (
          <div className="pt-20">
            <CallToAction />
          </div>
        ) : isMentoriasPage ? (
          <MentoriasPage />
        ) : (
          <>
            <Hero />
            <TechStack />
            <AboutSynx />
            <SectionDivider />
            <Solutions />
            <SectionDivider />
            <VideoShowcase />
            <SectionDivider />
            <Projects />
            <SectionDivider />
            <HelloSteps />
            <SectionDivider />
            <CallToAction />
          </>
        )}
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
