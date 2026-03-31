import { Phone, Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-[#1a3060] py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #00d4ff, #00ff88)' }}>
                <Phone size={14} className="text-[#050d1a]" />
              </div>
              <span className="font-black text-xl" style={{ fontFamily: 'Syne' }}>
                <span className="text-gradient">Vaidya</span>
                <span className="text-white">AI</span>
              </span>
            </div>
            <p className="text-sm text-[#6b8cae] leading-relaxed max-w-xs" style={{ fontFamily: 'DM Sans' }}>
              AI-powered voice doctor for rural India. Making healthcare accessible to every Indian, regardless of literacy, smartphone access, or internet connectivity.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-white text-sm mb-4" style={{ fontFamily: 'Syne' }}>Product</h4>
            <ul className="space-y-2">
              {['How It Works', 'Features', 'Languages', 'Emergency', 'Tech Stack'].map(l => (
                <li key={l}><a href="#" className="text-sm text-[#6b8cae] hover:text-[#00d4ff] transition-colors" style={{ fontFamily: 'DM Sans' }}>{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white text-sm mb-4" style={{ fontFamily: 'Syne' }}>Company</h4>
            <ul className="space-y-2">
              {['About Us', 'Mission', 'Partners', 'Press', 'Contact'].map(l => (
                <li key={l}><a href="#" className="text-sm text-[#6b8cae] hover:text-[#00d4ff] transition-colors" style={{ fontFamily: 'DM Sans' }}>{l}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[#1a3060] pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#6b8cae]" style={{ fontFamily: 'DM Sans' }}>© 2025 VaidyaAI. Made with <Heart size={10} className="inline text-[#ff4757]" /> for Rural India.</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#00ff88] animate-blink"></div>
            <span className="text-xs text-[#00ff88]" style={{ fontFamily: 'DM Sans' }}>System Operational — 99.9% Uptime</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
