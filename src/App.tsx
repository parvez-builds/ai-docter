import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import HeroSection from './components/HeroSection'
import DemoSection from './components/DemoSection'
import HowItWorks from './components/HowItWorks'
import FeaturesSection from './components/FeaturesSection'
import LanguageSection from './components/LanguageSection'
import StatsSection from './components/StatsSection'
import EmergencySection from './components/EmergencySection'
import TechStack from './components/TechStack'
import CTASection from './components/CTASection'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import LiveDemo from './components/LiveDemo'

export default function App() {
  const [showLiveDemo, setShowLiveDemo] = useState(false)

  return (
    <div className="min-h-screen" style={{ background: '#050d1a' }}>
      <NavBar onDemo={() => setShowLiveDemo(true)} />
      <HeroSection onDemo={() => setShowLiveDemo(true)} />
      <StatsSection />
      <HowItWorks />
      <FeaturesSection />
      <LanguageSection />
      <DemoSection onDemo={() => setShowLiveDemo(true)} />
      <EmergencySection />
      <TechStack />
      <CTASection onDemo={() => setShowLiveDemo(true)} />
      <Footer />

      <AnimatePresence>
        {showLiveDemo && (
          <LiveDemo onClose={() => setShowLiveDemo(false)} />
        )}
      </AnimatePresence>
    </div>
  )
}
