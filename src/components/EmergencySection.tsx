import { motion } from 'framer-motion'
import { AlertTriangle, Phone, Heart, Zap, MapPin, Clock } from 'lucide-react'

const emergencies = [
  { symptom: 'Chest Pain', hindi: 'Seene mein dard', action: 'Ambulance alert + nearest cardiac center', severity: 'CRITICAL', color: '#ff4757' },
  { symptom: 'High Fever (104°F+)', hindi: 'Tez bukhaar', action: 'Immediate doctor consultation recommended', severity: 'HIGH', color: '#ffa502' },
  { symptom: 'Difficulty Breathing', hindi: 'Saans lene mein takleef', action: 'Emergency services + oxygen guidance', severity: 'CRITICAL', color: '#ff4757' },
  { symptom: 'Stroke Symptoms', hindi: 'Paralysis signs', action: 'FAST protocol + ambulance dispatch', severity: 'CRITICAL', color: '#ff4757' },
  { symptom: 'Snake Bite', hindi: 'Saanp ka daank', action: 'Anti-venom center location + first aid', severity: 'HIGH', color: '#ffa502' },
  { symptom: 'Severe Dehydration', hindi: 'Pani ki kami', action: 'ORS guidance + hospital if severe', severity: 'MEDIUM', color: '#00d4ff' },
]

export default function EmergencySection() {
  return (
    <section id="emergency" className="py-24 relative overflow-hidden">
      {/* Red glow background */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(255,71,87,0.05) 0%, transparent 70%)' }}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#ff4757]/30 mb-6" style={{ background: 'rgba(255,71,87,0.1)' }}>
            <AlertTriangle size={12} className="text-[#ff4757] animate-blink" />
            <span className="text-xs font-semibold text-[#ff4757] tracking-widest uppercase" style={{ fontFamily: 'Syne' }}>Emergency System</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4" style={{ fontFamily: 'Syne' }}>
            Emergency Detection
            <span style={{ color: '#ff4757' }}> Auto-Alert</span>
          </h2>
          <p className="text-[#6b8cae] text-lg max-w-2xl mx-auto" style={{ fontFamily: 'DM Sans' }}>
            AI serious symptoms detect karta hai aur automatically emergency services ko alert karta hai
          </p>
        </motion.div>

        {/* Emergency flow */}
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {[
            { icon: Zap, title: 'Instant Detection', desc: 'AI real-time mein critical symptoms identify karta hai conversation ke dauran', color: '#ff4757' },
            { icon: MapPin, title: 'Location Tracking', desc: 'Caller ki location automatically detect karke nearest hospital find karta hai', color: '#ffa502' },
            { icon: Phone, title: 'Auto Dispatch', desc: 'Emergency services ko automatic call aur patient details forward karta hai', color: '#00d4ff' },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass rounded-2xl p-6 text-center"
              style={{ border: `1px solid ${item.color}25` }}
            >
              <div className="w-14 h-14 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ background: `${item.color}15`, border: `2px solid ${item.color}40` }}>
                <item.icon size={24} style={{ color: item.color }} />
              </div>
              <h3 className="font-bold text-white mb-2" style={{ fontFamily: 'Syne' }}>{item.title}</h3>
              <p className="text-sm text-[#6b8cae]" style={{ fontFamily: 'DM Sans' }}>{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Emergency scenarios */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-6"
          style={{ border: '1px solid rgba(255,71,87,0.2)' }}
        >
          <div className="flex items-center gap-3 mb-6">
            <Heart size={18} className="text-[#ff4757] animate-heartbeat" />
            <h3 className="font-bold text-white" style={{ fontFamily: 'Syne' }}>Emergency Scenarios Handled</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {emergencies.map((em, i) => (
              <motion.div
                key={em.symptom}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-xl p-4"
                style={{ background: `${em.color}08`, border: `1px solid ${em.color}20` }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-white text-sm" style={{ fontFamily: 'Syne' }}>{em.symptom}</span>
                  <span className="tag text-[10px]" style={{ background: `${em.color}20`, color: em.color }}>
                    {em.severity}
                  </span>
                </div>
                <p className="text-xs text-[#6b8cae] mb-2">{em.hindi}</p>
                <p className="text-xs" style={{ color: em.color }}>{em.action}</p>
              </motion.div>
            ))}
          </div>

          {/* Response time */}
          <div className="mt-6 flex items-center gap-3 p-4 rounded-xl" style={{ background: 'rgba(255,71,87,0.08)', border: '1px solid rgba(255,71,87,0.2)' }}>
            <Clock size={16} className="text-[#ff4757]" />
            <p className="text-sm text-[#e8f4fd]" style={{ fontFamily: 'DM Sans' }}>
              <strong className="text-[#ff4757]">Average emergency response time:</strong> 45 seconds from symptom detection to ambulance dispatch
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
