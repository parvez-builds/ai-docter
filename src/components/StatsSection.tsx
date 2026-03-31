import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

const stats = [
  { value: 650, suffix: 'M+', label: 'Rural Population', sublabel: 'Underserved in India', color: '#00d4ff' },
  { value: 74, suffix: '%', label: 'Doctor Shortage', sublabel: 'In rural districts', color: '#00ff88' },
  { value: 3, suffix: 'sec', label: 'Response Time', sublabel: 'AI answers instantly', color: '#7c3aed' },
  { value: 12, suffix: '+', label: 'Languages', sublabel: 'Including Telugu, Hindi', color: '#ffa502' },
]

function AnimatedNumber({ value, suffix, color }: { value: number; suffix: string; color: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 2000
    const step = (value / duration) * 16
    const timer = setInterval(() => {
      start += step
      if (start >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [inView, value])

  return (
    <span ref={ref} className="text-5xl font-black" style={{ color, fontFamily: 'Syne' }}>
      {count}{suffix}
    </span>
  )
}

export default function StatsSection() {
  return (
    <section className="py-20 relative">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #050d1a 0%, #0a1628 50%, #050d1a 100%)' }}></div>
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="glass rounded-2xl p-6 text-center card-hover"
              style={{ borderColor: `${stat.color}20` }}
            >
              <AnimatedNumber value={stat.value} suffix={stat.suffix} color={stat.color} />
              <div className="mt-2 font-semibold text-white text-sm" style={{ fontFamily: 'Syne' }}>{stat.label}</div>
              <div className="text-xs text-[#6b8cae] mt-1" style={{ fontFamily: 'DM Sans' }}>{stat.sublabel}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
