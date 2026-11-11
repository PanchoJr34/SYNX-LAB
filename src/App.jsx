import { useRoute } from './router'
import ScrollProgress from './components/ScrollProgress'
import ScrollToTop from './components/ScrollToTop'
import Navbar from './components/Navbar'
import WhatsAppFloat from './components/WhatsAppFloat'
import TermsPage from './components/TermsPage'
import PrivacyPage from './components/PrivacyPage'
import ParallaxBackdrop from './components/reactbits/ParallaxBackdrop'
import ThreeDTextReveal from './components/reactbits/ThreeDTextReveal'
import Hero from './components/Hero'
import Solutions from './components/sections/Solutions'
import Showcase from './components/sections/Showcase'
import TechStack from './components/sections/TechStack'
import Projects from './components/Projects'
import TeamLanyard from './components/sections/TeamLanyard'
import Lab3D from './components/sections/Lab3D'
import Mentorias from './components/sections/Mentorias'
import Method from './components/sections/Method'
import Impact from './components/sections/Impact'
import Pricing from './components/Pricing'
import CallToAction from './components/CallToAction'
import Footer from './components/Footer'

export default function App() {
  const path = useRoute()

  if (path === '/terminos') return <TermsPage />
  if (path === '/privacidad') return <PrivacyPage />

  return (
    <div className="relative min-h-screen overflow-x-clip bg-obsidian text-silver">
      <ParallaxBackdrop />
      <ScrollProgress />
      <ScrollToTop />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Solutions />
        <Showcase />
        <TechStack />
        <ThreeDTextReveal />
        <TeamLanyard />
        <Projects />
        <Lab3D />
        <Mentorias />
        <Method />
        <Impact />
        <Pricing />
        <CallToAction />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
