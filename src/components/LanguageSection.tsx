import { motion } from 'framer-motion'

const languages = [
  { name: 'हिंदी', eng: 'Hindi', speakers: '600M', color: '#ff6b35', flag: '🇮🇳' },
  { name: 'తెలుగు', eng: 'Telugu', speakers: '95M', color: '#00d4ff', flag: '🔵' },
  { name: 'தமிழ்', eng: 'Tamil', speakers: '80M', color: '#00ff88', flag: '🟢' },
  { name: 'বাংলা', eng: 'Bengali', speakers: '230M', color: '#7c3aed', flag: '🟣' },
  { name: 'मराठी', eng: 'Marathi', speakers: '83M', color: '#ffa502', flag: '🟡' },
  { name: 'ਪੰਜਾਬੀ', eng: 'Punjabi', speakers: '33M', color: '#ff4757', flag: '🔴' },
  { name: 'ಕನ್ನಡ', eng: 'Kannada', speakers: '45M', color: '#00d4ff', flag: '💙' },
  { name: 'മലയാളം', eng: 'Malayalam', speakers: '38M', color: '#00ff88', flag: '💚' },
  { name: 'ગુજરાતી', eng: 'Gujarati', speakers: '55M', color: '#ffa502', flag: '🧡' },
  { name: 'ओड़िया', eng: 'Odia', speakers: '40M', color: '#7c3aed', flag: '💜' },
  { name: 'অসমীয়া', eng: 'Assamese', speakers: '15M', color: '#00d4ff', flag: '🔵' },
  { name: 'English', eng: 'English', speakers: '125M', color: '#e8f4fd', flag: '🌐' },
]

const conversations = [
  {
    lang: 'Hindi',
    user: 'Mujhe sar dard aur bukhaar hai, kya karun?',
    ai: 'Aapka bukhaar kaafi common lagta hai. Paracetamol 500mg le sakte hain, aur zyada paani piyen. Agar 3 din mein theek na ho, doctor se milein.',
    color: '#ff6b35',
  },
  {
    lang: 'Telugu',
    user: 'నాకు తలనొప్పి మరియు జ్వరం ఉంది',
    ai: 'మీ లక్షణాలు సాధారణ జ్వరం వలె కనిపిస్తున్నాయి. పారాసిటమాల్ తీసుకోండి, ఎక్కువ నీళ్ళు తాగండి.',
    color: '#00d4ff',
  },
]

export default function LanguageSection() {
  return (
    <section id="languages" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(0,212,255,0.05) 0%, transparent 70%)' }}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-[#7c3aed]/30 mb-6">
            <span className="text-xs font-semibold text-[#7c3aed] tracking-widest uppercase" style={{ fontFamily: 'Syne' }}>🌍 Languages</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4" style={{ fontFamily: 'Syne' }}>
            Apni Bhasha Mein
            <span className="text-gradient"> Baat Karo</span>
          </h2>
          <p className="text-[#6b8cae] text-lg" style={{ fontFamily: 'DM Sans' }}>
            12+ Indian languages support — har koi samjhega
          </p>
        </motion.div>

        {/* Language grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3 mb-16">
          {languages.map((lang, i) => (
            <motion.div
              key={lang.eng}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl p-3 text-center card-hover cursor-pointer"
              style={{ borderColor: `${lang.color}20` }}
            >
              <div className="text-2xl mb-1">{lang.flag}</div>
              <div className="font-bold text-sm" style={{ color: lang.color, fontFamily: 'Syne' }}>{lang.name}</div>
              <div className="text-[10px] text-[#6b8cae]">{lang.eng}</div>
              <div className="text-[10px] text-[#6b8cae] mt-0.5">{lang.speakers}</div>
            </motion.div>
          ))}
        </div>

        {/* Live conversation demos */}
        <div className="grid md:grid-cols-2 gap-6">
          {conversations.map((conv, i) => (
            <motion.div
              key={conv.lang}
              initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass rounded-2xl p-6"
              style={{ borderColor: `${conv.color}25` }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full animate-blink" style={{ background: conv.color }}></div>
                <span className="text-xs font-bold tracking-widest uppercase" style={{ color: conv.color, fontFamily: 'Syne' }}>{conv.lang} Demo</span>
              </div>

              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="w-7 h-7 rounded-full bg-[#1a3060] flex items-center justify-center text-xs flex-shrink-0">👤</div>
                  <div className="glass rounded-xl rounded-tl-sm p-3 flex-1">
                    <p className="text-sm text-[#e8f4fd]" style={{ fontFamily: 'DM Sans' }}>{conv.user}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs flex-shrink-0" style={{ background: `${conv.color}20`, border: `1px solid ${conv.color}40` }}>🤖</div>
                  <div className="rounded-xl rounded-tl-sm p-3 flex-1" style={{ background: `${conv.color}10`, border: `1px solid ${conv.color}20` }}>
                    <p className="text-sm" style={{ color: conv.color, fontFamily: 'DM Sans' }}>{conv.ai}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
