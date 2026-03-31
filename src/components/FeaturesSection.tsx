import { motion } from 'framer-motion'
import { Mic, Globe, Zap, Shield, Clock, Users, Brain, Heart } from 'lucide-react'

const features = [
  {
    icon: Mic,
    title: 'Voice-First Design',
    desc: 'No typing, no reading — sirf bolna. Illiterate users ke liye bhi perfect.',
    color: '#00d4ff',
    tag: 'Core',
  },
  {
    icon: Globe,
    title: 'Multi-Language AI',
    desc: 'Hindi, Telugu, Tamil, Bengali, Marathi — 12+ Indian languages support.',
    color: '#00ff88',
    tag: 'Language',
  },
  {
    icon: Zap,
    title: 'Instant Response',
    desc: '3 seconds mein AI response. Rural network pe bhi fast kaam karta hai.',
    color: '#ffa502',
    tag: 'Speed',
  },
  {
    icon: Shield,
    title: 'Privacy First',
    desc: 'HIPAA compliant. Koi data store nahi, koi third-party sharing nahi.',
    color: '#7c3aed',
    tag: 'Security',
  },
  {
    icon: Clock,
    title: '24/7 Availability',
    desc: 'Raat 2 baje bhi available. Kabhi busy signal nahi, kabhi wait nahi.',
    color: '#00d4ff',
    tag: 'Always On',
  },
  {
    icon: Users,
    title: 'Family Health Profiles',
    desc: 'Poore family ka health record ek number pe. Children, elderly sab.',
    color: '#00ff88',
    tag: 'Family',
  },
  {
    icon: Brain,
    title: 'Smart Triage',
    desc: 'AI decide karta hai — ghar pe ilaj hoga ya doctor ke paas jaana padega.',
    color: '#ff4757',
    tag: 'AI',
  },
  {
    icon: Heart,
    title: 'Chronic Disease Monitor',
    desc: 'Diabetes, BP patients ke liye daily check-in. Medication reminders bhi.',
    color: '#ffa502',
    tag: 'Monitor',
  },
]

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #050d1a 0%, #0a1628 50%, #050d1a 100%)' }}></div>
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-[#00ff88]/20 mb-6">
            <span className="text-xs font-semibold text-[#00ff88] tracking-widest uppercase" style={{ fontFamily: 'Syne' }}>Features</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4" style={{ fontFamily: 'Syne' }}>
            Powerful Features,
            <span className="text-gradient"> Simple Interface</span>
          </h2>
          <p className="text-[#6b8cae] text-lg max-w-2xl mx-auto" style={{ fontFamily: 'DM Sans' }}>
            Technology complex hai, lekin use karna bilkul simple
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="glass rounded-2xl p-5 card-hover group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110" style={{ background: `${feat.color}15`, border: `1px solid ${feat.color}30` }}>
                  <feat.icon size={18} style={{ color: feat.color }} />
                </div>
                <span className="tag text-[10px]" style={{ background: `${feat.color}15`, color: feat.color, border: `1px solid ${feat.color}25` }}>
                  {feat.tag}
                </span>
              </div>
              <h3 className="font-bold text-white text-sm mb-2" style={{ fontFamily: 'Syne' }}>{feat.title}</h3>
              <p className="text-xs text-[#6b8cae] leading-relaxed" style={{ fontFamily: 'DM Sans' }}>{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
