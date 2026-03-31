import { motion } from 'framer-motion'
import { Phone, ArrowRight, Heart } from 'lucide-react'

export default function CTASection({ onDemo }: { onDemo: () => void }) {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(0,212,255,0.1) 0%, transparent 60%)' }}></div>

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'linear-gradient(rgba(0,212,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.5) 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }}></div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-12 lg:p-16"
          style={{ border: '1px solid rgba(0,212,255,0.2)', boxShadow: '0 40px 80px rgba(0,0,0,0.4)' }}
        >
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #00d4ff, #00ff88)' }}>
              <Heart size={28} className="text-[#050d1a]" />
            </div>
          </div>

          <h2 className="text-4xl lg:text-6xl font-black text-white mb-6" style={{ fontFamily: 'Syne' }}>
            Healthcare for
            <span className="text-gradient"> Every Indian</span>
          </h2>

          <p className="text-[#6b8cae] text-lg leading-relaxed mb-10 max-w-2xl mx-auto" style={{ fontFamily: 'DM Sans' }}>
            650 million rural Indians deserve quality healthcare. VaidyaAI is bridging this gap —
            one phone call at a time. Join us in this mission.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <button onClick={onDemo} className="btn-primary flex items-center gap-3 text-base">
              <Phone size={18} />
              Try VaidyaAI Free
              <ArrowRight size={16} />
            </button>
            <button className="flex items-center gap-2 px-6 py-3 rounded-full border border-[#1a3060] text-[#6b8cae] hover:border-[#00d4ff]/50 hover:text-[#00d4ff] transition-all" style={{ fontFamily: 'DM Sans' }}>
              Partner With Us
            </button>
          </div>

          <p className="text-xs text-[#6b8cae] mt-6" style={{ fontFamily: 'DM Sans' }}>
            Free for rural users • No app required • Works on any phone
          </p>
        </motion.div>
      </div>
    </section>
  )
}
