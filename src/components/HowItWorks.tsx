import { motion } from 'framer-motion'
import { Phone, Mic, Brain, MessageCircle, AlertTriangle, CheckCircle } from 'lucide-react'

const steps = [
  {
    step: '01',
    icon: Phone,
    title: 'Dial Karo',
    titleEn: 'Simple Call',
    desc: 'Koi app download nahi, koi internet nahi — sirf ek missed call ya dial karo. Basic phone se kaam karta hai.',
    color: '#00d4ff',
    bg: 'rgba(0,212,255,0.1)',
  },
  {
    step: '02',
    icon: Mic,
    title: 'Bolo Apni Baat',
    titleEn: 'Speak Freely',
    desc: 'Hindi, Telugu, ya kisi bhi regional language mein apne symptoms batao. AI samjhega bilkul.',
    color: '#00ff88',
    bg: 'rgba(0,255,136,0.1)',
  },
  {
    step: '03',
    icon: Brain,
    title: 'AI Analysis',
    titleEn: 'Smart Diagnosis',
    desc: 'Advanced LLM model symptoms analyze karta hai, medical history consider karta hai, aur accurate assessment deta hai.',
    color: '#7c3aed',
    bg: 'rgba(124,58,237,0.1)',
  },
  {
    step: '04',
    icon: MessageCircle,
    title: 'Jawab Suno',
    titleEn: 'Voice Response',
    desc: 'AI apni local language mein clear voice response deta hai — diagnosis, remedies, aur next steps ke saath.',
    color: '#ffa502',
    bg: 'rgba(255,165,2,0.1)',
  },
  {
    step: '05',
    icon: AlertTriangle,
    title: 'Emergency Alert',
    titleEn: 'Instant Alert',
    desc: 'Agar situation serious hai, AI automatically ambulance ya nearest doctor ko alert karta hai.',
    color: '#ff4757',
    bg: 'rgba(255,71,87,0.1)',
  },
  {
    step: '06',
    icon: CheckCircle,
    title: 'Follow Up',
    titleEn: 'Care Continues',
    desc: 'Treatment ke baad AI follow-up call karta hai. Recovery track karta hai aur zaroori hone par doctor refer karta hai.',
    color: '#00ff88',
    bg: 'rgba(0,255,136,0.1)',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-[#00d4ff]/20 mb-6">
            <span className="text-xs font-semibold text-[#00d4ff] tracking-widest uppercase" style={{ fontFamily: 'Syne' }}>Process</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4" style={{ fontFamily: 'Syne' }}>
            Kaise Kaam Karta Hai?
          </h2>
          <p className="text-[#6b8cae] text-lg max-w-2xl mx-auto" style={{ fontFamily: 'DM Sans' }}>
            6 simple steps mein world-class healthcare — sirf ek phone call se
          </p>
        </motion.div>

        {/* Steps grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="glass rounded-2xl p-6 card-hover relative overflow-hidden"
            >
              {/* Step number watermark */}
              <div className="absolute -top-4 -right-2 text-8xl font-black opacity-5" style={{ color: step.color, fontFamily: 'Syne' }}>
                {step.step}
              </div>

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: step.bg, border: `1px solid ${step.color}30` }}>
                <step.icon size={22} style={{ color: step.color }} />
              </div>

              {/* Content */}
              <div className="text-xs font-bold tracking-widest uppercase mb-1" style={{ color: step.color, fontFamily: 'Syne' }}>
                Step {step.step}
              </div>
              <h3 className="text-lg font-bold text-white mb-1" style={{ fontFamily: 'Syne' }}>{step.title}</h3>
              <div className="text-xs text-[#6b8cae] mb-3" style={{ fontFamily: 'DM Sans' }}>{step.titleEn}</div>
              <p className="text-sm text-[#6b8cae] leading-relaxed" style={{ fontFamily: 'DM Sans' }}>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
