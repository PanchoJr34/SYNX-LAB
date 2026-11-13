import { useRoute } from './router'
import ScrollProgress from './components/ScrollProgress'
import ScrollToTop from './components/ScrollToTop'
import Navbar from './components/Navbar'
import WhatsAppFloat from './components/WhatsAppFloat'
import TermsPage from './components/TermsPage'
import PrivacyPage from './components/PrivacyPage'
import ParallaxBackdrop from './components/reactbits/ParallaxBackdrop'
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
        <TeamLanyard />
        <Projects />
        <Lab3D />
        <Method />
        <Impact />
        <Pricing />
        {/* Separación editorial clara entre consultoría B2B corporativa y mentoría técnica 1 a 1 */}
        <div className="relative border-t border-white/[0.08] bg-gradient-to-b from-[#0b0916] via-[#07060e] to-obsidian">
          <Mentorias />
        </div>
        <CallToAction />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
