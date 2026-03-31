import { motion } from 'framer-motion'
import { Phone, Mic, Heart, Shield, ArrowDown } from 'lucide-react'

export default function HeroSection({ onDemo }: { onDemo: () => void }) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0">
        <img src="/images/hero-bg.png" alt="" className="w-full h-full object-cover opacity-20" />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(0,212,255,0.08) 0%, transparent 70%)' }}></div>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(5,13,26,0.3) 0%, rgba(5,13,26,0.7) 60%, #050d1a 100%)' }}></div>
      </div>

      {/* Animated grid */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'linear-gradient(rgba(0,212,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.5) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }}></div>

      {/* Floating orbs */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full opacity-10 blur-3xl animate-float" style={{ background: 'radial-gradient(circle, #00d4ff, transparent)' }}></div>
      <div className="absolute bottom-1/3 left-1/5 w-48 h-48 rounded-full opacity-8 blur-3xl" style={{ background: 'radial-gradient(circle, #00ff88, transparent)', animation: 'float 6s ease-in-out infinite reverse' }}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 mb-8"
            >
              <div className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-[#00d4ff]/20">
                <div className="w-2 h-2 rounded-full bg-[#00ff88] animate-blink"></div>
                <span className="text-xs font-semibold text-[#00d4ff] tracking-widest uppercase" style={{ fontFamily: 'Syne' }}>AI-Powered Healthcare</span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-5xl lg:text-7xl font-black leading-tight mb-6"
              style={{ fontFamily: 'Syne' }}
            >
              <span className="text-white">Doctor in</span>
              <br />
              <span className="text-gradient">Your Pocket</span>
              <br />
              <span className="text-white">No App</span>
              <span className="text-[#6b8cae]"> Needed</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-lg text-[#6b8cae] leading-relaxed mb-8 max-w-lg"
              style={{ fontFamily: 'DM Sans' }}
            >
              Bas ek call karo — AI Doctor sunega, samjhega, aur Hindi/Telugu mein
              jawab dega. Rural areas ke liye designed, simple phone se kaam karta hai.
            </motion.p>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <button onClick={onDemo} className="btn-primary flex items-center gap-3 text-base">
                <div className="w-8 h-8 rounded-full bg-[#050d1a]/30 flex items-center justify-center">
                  <Phone size={14} />
                </div>
                Call AI Doctor Now
              </button>
              <button className="flex items-center gap-2 px-6 py-3 rounded-full border border-[#1a3060] text-[#6b8cae] hover:border-[#00d4ff]/50 hover:text-[#00d4ff] transition-all" style={{ fontFamily: 'DM Sans', fontWeight: 500 }}>
                Watch Demo
                <ArrowDown size={16} />
              </button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-6"
            >
              {[
                { icon: Shield, label: 'HIPAA Compliant', color: '#00ff88' },
                { icon: Heart, label: '24/7 Available', color: '#00d4ff' },
                { icon: Mic, label: 'Voice Only', color: '#7c3aed' },
              ].map(({ icon: Icon, label, color }) => (
                <div key={label} className="flex items-center gap-2">
                  <Icon size={14} style={{ color }} />
                  <span className="text-xs text-[#6b8cae]" style={{ fontFamily: 'DM Sans' }}>{label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Phone mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            className="flex justify-center lg:justify-end"
          >
            <PhoneMockup onDemo={onDemo} />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function PhoneMockup({ onDemo }: { onDemo: () => void }) {
  return (
    <div className="relative">
      {/* Outer glow rings */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-80 h-80 rounded-full border border-[#00d4ff]/10 animate-pulse"></div>
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-96 h-96 rounded-full border border-[#00d4ff]/5" style={{ animation: 'rotate-slow 30s linear infinite' }}></div>
      </div>

      {/* Phone */}
      <div className="relative w-72 mx-auto">
        <div className="relative rounded-[3rem] overflow-hidden border-4 border-[#1a3060] animate-float" style={{
          background: 'linear-gradient(180deg, #0a1628 0%, #050d1a 100%)',
          boxShadow: '0 40px 80px rgba(0,0,0,0.8), 0 0 60px rgba(0,212,255,0.2), inset 0 1px 0 rgba(255,255,255,0.1)'
        }}>
          {/* Notch */}
          <div className="flex justify-center pt-3 pb-1">
            <div className="w-24 h-6 rounded-full bg-[#0a1628] border border-[#1a3060]"></div>
          </div>

          {/* Screen content */}
          <div className="px-5 py-4 space-y-4">
            {/* Status */}
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#6b8cae]">VaidyaAI</span>
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00ff88] animate-blink"></div>
                <span className="text-xs text-[#00ff88]">Connected</span>
              </div>
            </div>

            {/* AI Avatar */}
            <div className="flex justify-center py-4">
              <div className="relative">
                <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.2), rgba(0,255,136,0.2))', border: '2px solid rgba(0,212,255,0.4)' }}>
                  <Heart size={32} className="text-[#00d4ff] animate-heartbeat" />
                </div>
                {/* Pulse rings */}
                <div className="absolute inset-0 rounded-full border border-[#00d4ff]/30 animate-ping"></div>
              </div>
            </div>

            {/* Conversation */}
            <div className="space-y-2">
              <div className="rounded-2xl rounded-tl-sm p-3 text-xs" style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.2)' }}>
                <p className="text-[#00d4ff] font-semibold text-[10px] mb-1">VaidyaAI</p>
                <p className="text-[#e8f4fd]">Namaste! Mujhe batao — aapko kya takleef hai?</p>
              </div>
              <div className="rounded-2xl rounded-tr-sm p-3 text-xs ml-4" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <p className="text-[#e8f4fd]">Sar dard aur bukhaar hai...</p>
              </div>
              <div className="rounded-2xl rounded-tl-sm p-3 text-xs" style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.2)' }}>
                <p className="text-[#00d4ff] font-semibold text-[10px] mb-1">VaidyaAI</p>
                <p className="text-[#e8f4fd]">Kitne din se hai? Temperature check kiya?</p>
              </div>
            </div>

            {/* Wave indicator */}
            <div className="flex items-center justify-center gap-1 py-2">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="wave-bar"></div>
              ))}
            </div>

            {/* Call button */}
            <button onClick={onDemo} className="w-full py-3 rounded-2xl text-xs font-bold text-[#050d1a]" style={{ background: 'linear-gradient(135deg, #00d4ff, #00ff88)', fontFamily: 'Syne' }}>
              🎙️ Speak Now
            </button>
          </div>

          {/* Home indicator */}
          <div className="flex justify-center py-3">
            <div className="w-24 h-1 rounded-full bg-[#1a3060]"></div>
          </div>
        </div>
      </div>
    </div>
  )
}
