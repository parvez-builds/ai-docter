import { motion } from 'framer-motion'
import { Brain, Mic, Phone, Database, Shield, Zap } from 'lucide-react'

const techs = [
  { name: 'OpenAI GPT-4o', role: 'Medical LLM', desc: 'Clinical-grade language model for symptom analysis and diagnosis support', icon: Brain, color: '#00d4ff' },
  { name: 'Whisper ASR', role: 'Speech-to-Text', desc: 'OpenAI Whisper for accurate Indian language speech recognition', icon: Mic, color: '#00ff88' },
  { name: 'Twilio Voice', role: 'Call Infrastructure', desc: 'Reliable PSTN calling — works on any phone, any network', icon: Phone, color: '#7c3aed' },
  { name: 'ElevenLabs TTS', role: 'Text-to-Speech', desc: 'Natural-sounding voices in Hindi, Telugu, and 10+ Indian languages', icon: Zap, color: '#ffa502' },
  { name: 'FHIR Database', role: 'Health Records', desc: 'HL7 FHIR compliant patient data storage with encryption', icon: Database, color: '#ff4757' },
  { name: 'HIPAA Compliant', role: 'Security Layer', desc: 'End-to-end encryption, zero-knowledge architecture, audit logs', icon: Shield, color: '#00ff88' },
]

export default function TechStack() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #050d1a 0%, #0a1628 50%, #050d1a 100%)' }}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-[#7c3aed]/30 mb-6">
            <span className="text-xs font-semibold text-[#7c3aed] tracking-widest uppercase" style={{ fontFamily: 'Syne' }}>⚙️ Tech Stack</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4" style={{ fontFamily: 'Syne' }}>
            Enterprise-Grade
            <span className="text-gradient"> Infrastructure</span>
          </h2>
          <p className="text-[#6b8cae] text-lg" style={{ fontFamily: 'DM Sans' }}>
            World's best AI technology, rural India ke liye optimize kiya
          </p>
        </motion.div>

        {/* Tech architecture diagram */}
        <div className="relative mb-12">
          {/* Center image */}
          <div className="flex justify-center mb-8">
            <div className="relative w-32 h-32">
              <img src="/images/ai-brain.png" alt="AI" className="w-full h-full object-contain rounded-2xl" />
              <div className="absolute inset-0 rounded-2xl" style={{ boxShadow: '0 0 40px rgba(0,212,255,0.4)' }}></div>
            </div>
          </div>

          {/* Tech cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {techs.map((tech, i) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-5 card-hover"
                style={{ border: `1px solid ${tech.color}20` }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${tech.color}15` }}>
                    <tech.icon size={18} style={{ color: tech.color }} />
                  </div>
                  <div>
                    <div className="font-bold text-white text-sm" style={{ fontFamily: 'Syne' }}>{tech.name}</div>
                    <div className="text-xs" style={{ color: tech.color }}>{tech.role}</div>
                  </div>
                </div>
                <p className="text-xs text-[#6b8cae] leading-relaxed" style={{ fontFamily: 'DM Sans' }}>{tech.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Architecture flow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-6"
          style={{ border: '1px solid rgba(0,212,255,0.15)' }}
        >
          <h3 className="text-center font-bold text-white mb-6" style={{ fontFamily: 'Syne' }}>System Architecture Flow</h3>
          <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
            {[
              { label: 'User Call', color: '#00d4ff' },
              '→',
              { label: 'Twilio PSTN', color: '#7c3aed' },
              '→',
              { label: 'Whisper ASR', color: '#00ff88' },
              '→',
              { label: 'GPT-4o Medical', color: '#00d4ff' },
              '→',
              { label: 'ElevenLabs TTS', color: '#ffa502' },
              '→',
              { label: 'Voice Response', color: '#00ff88' },
            ].map((item, i) => (
              typeof item === 'string' ? (
                <span key={i} className="text-[#6b8cae] text-lg">→</span>
              ) : (
                <span key={i} className="px-3 py-1.5 rounded-lg text-xs font-semibold" style={{ background: `${item.color}15`, color: item.color, border: `1px solid ${item.color}30`, fontFamily: 'Syne' }}>
                  {item.label}
                </span>
              )
            ))}
          </div>
          <div className="text-center mt-4 text-xs text-[#6b8cae]" style={{ fontFamily: 'DM Sans' }}>
            Total latency: ~2.8 seconds end-to-end • Works on 2G networks
          </div>
        </motion.div>
      </div>
    </section>
  )
}
