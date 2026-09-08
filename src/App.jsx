import { useRoute } from './router'
import GlowBackground from './components/GlowBackground'
import NetworkBackground from './components/NetworkBackground'
import ScrollProgress from './components/ScrollProgress'
import ScrollToTop from './components/ScrollToTop'
import Navbar from './components/Navbar'
import WhatsAppFloat from './components/WhatsAppFloat'
import TermsPage from './components/TermsPage'
import PrivacyPage from './components/PrivacyPage'
import Hero from './components/Hero'
import TechStack from './components/TechStack'
import About from './components/About'
import Services from './components/Services'
import QuoteBar from './components/QuoteBar'
import IndustriesCompliance from './components/IndustriesCompliance'
import WhyNexoCore from './components/WhyNexoCore'
import Projects from './components/Projects'
import Process from './components/Process'
import ArchitectureStack from './components/ArchitectureStack'
import Pricing from './components/Pricing'
import CapstoneAdvisory from './components/CapstoneAdvisory'
import OnSiteInfrastructure from './components/OnSiteInfrastructure'
import CallToAction from './components/CallToAction'
import Connect from './components/Connect'
import Footer from './components/Footer'

export default function App() {
  const path = useRoute()

  if (path === '/terminos') return <TermsPage />
  if (path === '/privacidad') return <PrivacyPage />

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white transition-colors duration-300 dark:bg-[#050505]">
      <GlowBackground />
      <NetworkBackground />
      <ScrollProgress />
      <ScrollToTop />
      <Navbar />
      <main>
        <Hero />
        <TechStack />
        <About />
        <WhyNexoCore />
        <Services />
        <CapstoneAdvisory />
        <OnSiteInfrastructure />
        <IndustriesCompliance />
        <Process />
        <ArchitectureStack />
        <Projects />
        <QuoteBar />
        <Pricing />
        <CallToAction />
        <Connect />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
