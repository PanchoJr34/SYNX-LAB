import { useRoute } from './router'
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
import Projects from './components/Projects'
import TeamLanyard from './components/sections/TeamLanyard'
import CallToAction from './components/CallToAction'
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

export default function App() {
  const path = useRoute()

  if (path === '/terminos') return <TermsPage />
  if (path === '/privacidad') return <PrivacyPage />

  const isServicePage = Boolean(SERVICE_PAGES[path])
  const isServicesIndex = path === '/servicios'
  const isPortfolioPage = path === '/portafolio'
  const isContactPage = path === '/contacto'
  const isMentoriasPage = path === '/mentorias'

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#06060e] text-silver">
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
            <Projects />
            <SectionDivider />
            <TeamLanyard />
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
