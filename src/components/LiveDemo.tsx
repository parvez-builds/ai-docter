import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Mic, MicOff, Phone, Volume2, AlertTriangle, CheckCircle } from 'lucide-react'

type Message = {
  role: 'ai' | 'user'
  text: string
  time: string
}

type Language = 'hindi' | 'telugu' | 'english'

const symptomFlows: Record<string, { responses: string[], emergency: boolean }> = {
  'sar dard': {
    responses: [
      'Sar dard ke baare mein bata rahe hain. Kitne time se hai yeh dard? Aur koi aur symptoms hain jaise bukhaar ya chakkar?',
      'Samajh gaya. Kya aapne paani piya aaj? Dehydration se bhi sar dard hota hai. Paracetamol 500mg le sakte hain aur ek ghante mein aaram milna chahiye.',
      'Agar dard bahut tez hai ya aankhon ke saamne andhera aata hai, toh turant doctor ke paas jayen. Warna ghar pe aaram karein aur paani piyen.',
    ],
    emergency: false,
  },
  'seene mein dard': {
    responses: [
      '⚠️ EMERGENCY DETECTED! Seene mein dard bahut serious symptom hai. Abhi ambulance call kar raha hoon!',
      'Kripya abhi lait jayen. Tight kapde dhile karein. Koi aspirin available hai toh le sakte hain.',
      '🚨 Ambulance dispatch ho gayi hai. Nearest cardiac center: 8 km door. ETA: 12 minutes. Calm rahein!',
    ],
    emergency: true,
  },
  'bukhaar': {
    responses: [
      'Bukhaar ke baare mein puch rahe hain. Temperature kitna hai? Thermometer hai aapke paas?',
      'Agar 102°F se kam hai toh paracetamol 500mg lete rahein har 6 ghante mein. Zyada paani piyen — ORS bhi de sakte hain.',
      '3 din mein agar theek nahi hua ya temperature 104°F se zyada ho, toh doctor se zaroor milein. Malaria test bhi karwa sakte hain.',
    ],
    emergency: false,
  },
  'default': {
    responses: [
      'Aapki baat sun li. Thoda aur detail mein batayein — yeh symptoms kitne din se hain?',
      'Samajh gaya. Filhaal ghabrane ki zaroorat nahi. Kuch basic precautions lein aur aaram karein.',
      'Agar symptoms badh rahe hain, toh mujhe dobara call karein ya nearest PHC (Primary Health Center) jayen.',
    ],
    emergency: false,
  },
}

const teluguResponses = [
  'నమస్కారం! మీకు ఏమి అనిపిస్తుందో చెప్పండి.',
  'మీ లక్షణాలు అర్థమయ్యాయి. ఇప్పుడు పారాసిటమాల్ తీసుకోండి మరియు ఎక్కువ నీళ్ళు తాగండి.',
  'మూడు రోజులలో నయం కాకపోతే, దయచేసి డాక్టర్ దగ్గరకు వెళ్ళండి.',
]

const greetings: Record<Language, string> = {
  hindi: 'Namaste! Main VaidyaAI hoon — aapka AI doctor. Aaj aapko kya takleef hai? Bilkul khulke batayein, main sunne ke liye hoon.',
  telugu: 'నమస్కారం! నేను VaidyaAI — మీ AI డాక్టర్. ఈరోజు మీకు ఏమి అనిపిస్తుందో చెప్పండి.',
  english: 'Hello! I am VaidyaAI, your AI health assistant. Please describe your symptoms and I will help you understand what to do.',
}

const sampleInputs: Record<Language, string[]> = {
  hindi: ['Sar dard hai', 'Bukhaar aur khasi', 'Seene mein dard', 'Pet dard hai', 'Chakkar aa raha hai'],
  telugu: ['తలనొప్పి ఉంది', 'జ్వరం వచ్చింది', 'దగ్గు ఉంది', 'కడుపు నొప్పి', 'తలతిరుగుతోంది'],
  english: ['I have headache', 'Fever and cough', 'Chest pain', 'Stomach ache', 'Feeling dizzy'],
}

export default function LiveDemo({ onClose }: { onClose: () => void }) {
  const [lang, setLang] = useState<Language>('hindi')
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [isConnected, setIsConnected] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isEmergency, setIsEmergency] = useState(false)
  const [callDuration, setCallDuration] = useState(0)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    // Auto-connect
    setTimeout(() => {
      setIsConnected(true)
      addAIMessage(greetings[lang])
    }, 1500)
  }, [])

  useEffect(() => {
    if (isConnected) {
      timerRef.current = setInterval(() => setCallDuration(d => d + 1), 1000)
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [isConnected])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const formatTime = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

  const addAIMessage = (text: string) => {
    setIsSpeaking(true)
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    setMessages(prev => [...prev, { role: 'ai', text, time }])
    setTimeout(() => setIsSpeaking(false), 2000)
  }

  const handleSend = (text?: string) => {
    const msg = text || input
    if (!msg.trim()) return

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    setMessages(prev => [...prev, { role: 'user', text: msg, time }])
    setInput('')

    // Determine response
    setTimeout(() => {
      if (lang === 'telugu') {
        const idx = Math.min(messages.filter(m => m.role === 'ai').length, teluguResponses.length - 1)
        addAIMessage(teluguResponses[idx])
        return
      }

      const lowerMsg = msg.toLowerCase()
      let flow = symptomFlows.default
      for (const key of Object.keys(symptomFlows)) {
        if (lowerMsg.includes(key)) {
          flow = symptomFlows[key]
          break
        }
      }

      if (flow.emergency) setIsEmergency(true)

      const aiMsgCount = messages.filter(m => m.role === 'ai').length
      const respIdx = Math.min(aiMsgCount, flow.responses.length - 1)
      addAIMessage(flow.responses[respIdx])
    }, 1200)
  }

  const handleVoice = () => {
    setIsListening(!isListening)
    if (!isListening) {
      setTimeout(() => {
        setIsListening(false)
        const sample = sampleInputs[lang][Math.floor(Math.random() * sampleInputs[lang].length)]
        setInput(sample)
      }, 2000)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(5,13,26,0.95)', backdropFilter: 'blur(20px)' }}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="w-full max-w-lg glass-strong rounded-3xl overflow-hidden"
        style={{ border: isEmergency ? '1px solid rgba(255,71,87,0.5)' : '1px solid rgba(0,212,255,0.3)', maxHeight: '90vh' }}
      >
        {/* Header */}
        <div className="p-5 border-b border-[#1a3060]" style={{ background: isEmergency ? 'rgba(255,71,87,0.1)' : 'rgba(0,212,255,0.05)' }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* AI Avatar */}
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: isEmergency ? 'rgba(255,71,87,0.2)' : 'rgba(0,212,255,0.2)', border: `2px solid ${isEmergency ? '#ff4757' : '#00d4ff'}50` }}>
                  {isEmergency ? <AlertTriangle size={20} className="text-[#ff4757]" /> : <Volume2 size={20} className="text-[#00d4ff]" />}
                </div>
                {isSpeaking && (
                  <div className="absolute -inset-1 rounded-2xl border border-[#00d4ff]/40 animate-ping"></div>
                )}
              </div>
              <div>
                <div className="font-bold text-white" style={{ fontFamily: 'Syne' }}>
                  {isEmergency ? '🚨 EMERGENCY MODE' : 'VaidyaAI'}
                </div>
                <div className="flex items-center gap-2">
                  {isConnected ? (
                    <>
                      <div className="w-1.5 h-1.5 rounded-full bg-[#00ff88] animate-blink"></div>
                      <span className="text-xs text-[#00ff88]">Connected • {formatTime(callDuration)}</span>
                    </>
                  ) : (
                    <span className="text-xs text-[#6b8cae]">Connecting...</span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Language switcher */}
              <div className="flex gap-1">
                {(['hindi', 'telugu', 'english'] as Language[]).map(l => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    className="px-2 py-1 rounded-lg text-[10px] font-bold transition-all"
                    style={{
                      background: lang === l ? 'rgba(0,212,255,0.2)' : 'transparent',
                      color: lang === l ? '#00d4ff' : '#6b8cae',
                      border: lang === l ? '1px solid rgba(0,212,255,0.4)' : '1px solid transparent',
                      fontFamily: 'Syne',
                    }}
                  >
                    {l === 'hindi' ? 'HI' : l === 'telugu' ? 'TE' : 'EN'}
                  </button>
                ))}
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#1a3060] transition-colors">
                <X size={16} className="text-[#6b8cae]" />
              </button>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="h-80 overflow-y-auto p-4 space-y-3">
          <AnimatePresence>
            {!isConnected && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center justify-center h-full"
              >
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center animate-pulse" style={{ background: 'rgba(0,212,255,0.1)', border: '2px solid rgba(0,212,255,0.3)' }}>
                    <Phone size={24} className="text-[#00d4ff]" />
                  </div>
                  <p className="text-[#6b8cae] text-sm">Connecting to VaidyaAI...</p>
                </div>
              </motion.div>
            )}

            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs flex-shrink-0 ${
                  msg.role === 'ai' ? 'bg-[#00d4ff]/20' : 'bg-[#1a3060]'
                }`}>
                  {msg.role === 'ai' ? '🤖' : '👤'}
                </div>
                <div className={`max-w-[80%] rounded-2xl p-3 ${
                  msg.role === 'ai'
                    ? msg.text.includes('EMERGENCY') || msg.text.includes('🚨')
                      ? 'rounded-tl-sm'
                      : 'rounded-tl-sm'
                    : 'rounded-tr-sm'
                }`} style={{
                  background: msg.role === 'ai'
                    ? msg.text.includes('EMERGENCY') || msg.text.includes('🚨')
                      ? 'rgba(255,71,87,0.15)'
                      : 'rgba(0,212,255,0.1)'
                    : 'rgba(255,255,255,0.05)',
                  border: msg.role === 'ai'
                    ? msg.text.includes('EMERGENCY') || msg.text.includes('🚨')
                      ? '1px solid rgba(255,71,87,0.3)'
                      : '1px solid rgba(0,212,255,0.2)'
                    : '1px solid rgba(255,255,255,0.08)',
                }}>
                  <p className="text-sm text-[#e8f4fd] leading-relaxed" style={{ fontFamily: 'DM Sans' }}>{msg.text}</p>
                  <p className="text-[10px] text-[#6b8cae] mt-1 text-right">{msg.time}</p>
                </div>
              </motion.div>
            ))}

            {isSpeaking && messages.length > 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2">
                <div className="w-7 h-7 rounded-xl flex items-center justify-center text-xs bg-[#00d4ff]/20">🤖</div>
                <div className="rounded-2xl rounded-tl-sm p-3" style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.2)' }}>
                  <div className="flex gap-1 items-center">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#00d4ff]" style={{ animation: `wave 1s ease-in-out infinite ${i * 0.2}s` }}></div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Quick suggestions */}
        {messages.length <= 1 && isConnected && (
          <div className="px-4 pb-2">
            <p className="text-[10px] text-[#6b8cae] mb-2 uppercase tracking-widest" style={{ fontFamily: 'Syne' }}>Quick Symptoms</p>
            <div className="flex flex-wrap gap-2">
              {sampleInputs[lang].map(s => (
                <button
                  key={s}
                  onClick={() => handleSend(s)}
                  className="px-3 py-1.5 rounded-full text-xs transition-all hover:scale-105"
                  style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.2)', color: '#00d4ff', fontFamily: 'DM Sans' }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-4 border-t border-[#1a3060]">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder={lang === 'hindi' ? 'Apne symptoms batayein...' : lang === 'telugu' ? 'మీ లక్షణాలు చెప్పండి...' : 'Describe your symptoms...'}
              className="flex-1 rounded-xl px-4 py-3 text-sm text-[#e8f4fd] outline-none transition-all"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(0,212,255,0.2)', fontFamily: 'DM Sans' }}
            />
            <button
              onClick={handleVoice}
              className="w-11 h-11 rounded-xl flex items-center justify-center transition-all"
              style={{
                background: isListening ? 'rgba(255,71,87,0.2)' : 'rgba(0,212,255,0.15)',
                border: `1px solid ${isListening ? 'rgba(255,71,87,0.5)' : 'rgba(0,212,255,0.3)'}`,
              }}
            >
              {isListening ? (
                <MicOff size={16} className="text-[#ff4757]" />
              ) : (
                <Mic size={16} className="text-[#00d4ff]" />
              )}
            </button>
            <button
              onClick={() => handleSend()}
              className="w-11 h-11 rounded-xl flex items-center justify-center transition-all"
              style={{ background: 'linear-gradient(135deg, #00d4ff, #00ff88)' }}
            >
              <Phone size={16} className="text-[#050d1a]" />
            </button>
          </div>

          {isListening && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 flex items-center justify-center gap-2">
              <div className="flex gap-1">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="wave-bar" style={{ height: `${Math.random() * 20 + 8}px` }}></div>
                ))}
              </div>
              <span className="text-xs text-[#ff4757]" style={{ fontFamily: 'DM Sans' }}>Listening...</span>
            </motion.div>
          )}
        </div>

        {/* Emergency banner */}
        {isEmergency && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            className="px-4 pb-4"
          >
            <div className="rounded-xl p-3 flex items-center gap-3" style={{ background: 'rgba(255,71,87,0.15)', border: '1px solid rgba(255,71,87,0.4)' }}>
              <AlertTriangle size={16} className="text-[#ff4757] animate-blink flex-shrink-0" />
              <div>
                <p className="text-xs font-bold text-[#ff4757]" style={{ fontFamily: 'Syne' }}>EMERGENCY SERVICES ALERTED</p>
                <p className="text-xs text-[#6b8cae]">Ambulance dispatched • ETA: 12 min</p>
              </div>
              <CheckCircle size={16} className="text-[#00ff88] ml-auto flex-shrink-0" />
            </div>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  )
}
