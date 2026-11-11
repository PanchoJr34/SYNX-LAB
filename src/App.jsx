import { useRoute } from './router'
import ScrollProgress from './components/ScrollProgress'
import ScrollToTop from './components/ScrollToTop'
import Navbar from './components/Navbar'
import WhatsAppFloat from './components/WhatsAppFloat'
import TermsPage from './components/TermsPage'
import PrivacyPage from './components/PrivacyPage'
import Backdrop from './components/backdrop/Backdrop'
import Hero from './components/Hero'
import Showcase from './components/sections/Showcase'
import Solutions from './components/sections/Solutions'
import TechStack from './components/sections/TechStack'
import Projects from './components/Projects'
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
    <div className="relative min-h-screen overflow-x-clip text-silver">
      <Backdrop />
      <ScrollProgress />
      <ScrollToTop />
      <Navbar />
      <main>
        <Hero />
        <Showcase />
        <Solutions />
        <TechStack />
        <Projects />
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

