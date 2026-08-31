import GlowBackground from './components/GlowBackground'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TechStack from './components/TechStack'
import About from './components/About'
import Services from './components/Services'
import QuoteBar from './components/QuoteBar'
import IndustriesCompliance from './components/IndustriesCompliance'
import WhyNexoCore from './components/WhyNexoCore'
import CaseStudies from './components/CaseStudies'
import Process from './components/Process'
import Pricing from './components/Pricing'
import CallToAction from './components/CallToAction'
import Connect from './components/Connect'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white transition-colors duration-300 dark:bg-[#050505]">
      <GlowBackground />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <TechStack />
        <About />
        <Services />
        <QuoteBar />
        <IndustriesCompliance />
        <WhyNexoCore />
        <CaseStudies />
        <Process />
        <Pricing />
        <CallToAction />
        <Connect />
      </main>
      <Footer />
    </div>
  )
}
