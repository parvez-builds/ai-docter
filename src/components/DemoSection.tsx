import { motion } from 'framer-motion'
import { Play, Phone } from 'lucide-react'

export default function DemoSection({ onDemo }: { onDemo: () => void }) {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #050d1a 0%, #0a1628 50%, #050d1a 100%)' }}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden" style={{ border: '1px solid rgba(0,212,255,0.2)' }}>
              <img src="/images/rural-scene.png" alt="Rural Healthcare" className="w-full h-80 object-cover" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(5,13,26,0.8) 0%, transparent 60%)' }}></div>

              {/* Play button overlay */}
              <button
                onClick={onDemo}
                className="absolute inset-0 flex items-center justify-center group"
              >
                <div className="w-16 h-16 rounded-full flex items-center justify-center transition-transform group-hover:scale-110" style={{ background: 'rgba(0,212,255,0.9)', boxShadow: '0 0 40px rgba(0,212,255,0.5)' }}>
                  <Play size={24} className="text-[#050d1a] ml-1" />
                </div>
              </button>

              {/* Caption */}
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white font-semibold text-sm" style={{ fontFamily: 'Syne' }}>Rural India — 650M people without easy healthcare access</p>
                <p className="text-[#6b8cae] text-xs mt-1">VaidyaAI bridges this gap with a simple phone call</p>
              </div>
            </div>

            {/* Floating stats */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 glass rounded-xl p-3"
              style={{ border: '1px solid rgba(0,255,136,0.3)' }}
            >
              <div className="text-[#00ff88] font-black text-xl" style={{ fontFamily: 'Syne' }}>98%</div>
              <div className="text-xs text-[#6b8cae]">Accuracy Rate</div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-4 -left-4 glass rounded-xl p-3"
              style={{ border: '1px solid rgba(0,212,255,0.3)' }}
            >
              <div className="text-[#00d4ff] font-black text-xl" style={{ fontFamily: 'Syne' }}>3s</div>
              <div className="text-xs text-[#6b8cae]">Response Time</div>
            </motion.div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-[#00d4ff]/20 mb-6">
              <span className="text-xs font-semibold text-[#00d4ff] tracking-widest uppercase" style={{ fontFamily: 'Syne' }}>Live Demo</span>
            </div>

            <h2 className="text-4xl lg:text-5xl font-black text-white mb-6" style={{ fontFamily: 'Syne' }}>
              Sunno Doctor Ko,
              <span className="text-gradient"> Bina Doctor Ke</span>
            </h2>

            <p className="text-[#6b8cae] text-lg leading-relaxed mb-8" style={{ fontFamily: 'DM Sans' }}>
              VaidyaAI ek AI-powered voice doctor hai jo rural areas mein healthcare access provide karta hai.
              Koi smartphone nahi chahiye, koi internet nahi chahiye — sirf ek basic phone call.
            </p>

            <div className="space-y-4 mb-8">
              {[
                'Basic feature phone se bhi kaam karta hai',
                '2G network pe bhi perfectly work karta hai',
                'Anpadh users ke liye bhi easy — sirf bolna hai',
                'Emergency mein automatic ambulance alert',
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: 'rgba(0,255,136,0.2)', border: '1px solid rgba(0,255,136,0.4)' }}>
                    <div className="w-2 h-2 rounded-full bg-[#00ff88]"></div>
                  </div>
                  <p className="text-[#e8f4fd] text-sm" style={{ fontFamily: 'DM Sans' }}>{point}</p>
                </div>
              ))}
            </div>

            <button onClick={onDemo} className="btn-primary flex items-center gap-3">
              <Phone size={16} />
              Try Interactive Demo
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
