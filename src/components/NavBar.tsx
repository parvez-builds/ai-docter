import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Phone, Menu, X } from 'lucide-react'

export default function NavBar({ onDemo }: { onDemo: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-strong py-3' : 'py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #00d4ff, #00ff88)' }}>
              <Phone size={16} className="text-[#050d1a]" strokeWidth={2.5} />
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#00ff88] animate-blink border-2 border-[#050d1a]"></div>
          </div>
          <div>
            <span className="font-display font-800 text-lg" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>
              <span className="text-gradient">Vaidya</span>
              <span className="text-white">AI</span>
            </span>
            <div className="text-[10px] text-[#6b8cae] tracking-widest uppercase" style={{ fontFamily: 'DM Sans' }}>Rural Health</div>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {['How It Works', 'Features', 'Languages', 'Emergency'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/ /g, '-')}`}
              className="text-sm text-[#6b8cae] hover:text-[#00d4ff] transition-colors duration-200"
              style={{ fontFamily: 'DM Sans', fontWeight: 500 }}
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <button
            onClick={onDemo}
            className="hidden md:flex items-center gap-2 btn-primary text-sm"
            style={{ padding: '10px 24px' }}
          >
            <Phone size={14} />
            Try Demo
          </button>
          <button className="md:hidden text-[#6b8cae]" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden glass-strong border-t border-[#1a3060] px-6 py-4 space-y-3"
        >
          {['How It Works', 'Features', 'Languages', 'Emergency'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(/ /g, '-')}`} className="block text-[#6b8cae] py-2">{item}</a>
          ))}
          <button onClick={onDemo} className="btn-primary w-full text-sm mt-2">Try Demo</button>
        </motion.div>
      )}
    </motion.nav>
  )
}
