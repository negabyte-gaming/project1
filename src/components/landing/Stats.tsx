import { useEffect, useState, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const stats = [
  { label: 'Apps Created', value: 15000, suffix: '+', color: 'primary' },
  { label: 'Lines of Code', value: 5000000, suffix: '+', color: 'secondary' },
  { label: 'Happy Developers', value: 8000, suffix: '+', color: 'accent' },
  { label: 'Uptime', value: 99.9, suffix: '%', color: 'primary' },
]

const colorMap: Record<string, string> = {
  primary: 'var(--color-primary)',
  secondary: 'var(--color-secondary)',
  accent: 'var(--color-accent)',
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const [animatedValues, setAnimatedValues] = useState<Record<number, number>>({})
  const [hasAnimated, setHasAnimated] = useState(false)

  // Animate numbers on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true)
            stats.forEach((stat, index) => {
              const duration = 2000
              const steps = 30
              const increment = stat.value / steps
              
              let current = 0
              const timer = setInterval(() => {
                current += increment
                if (current >= stat.value) {
                  current = stat.value
                  clearInterval(timer)
                }
                setAnimatedValues(prev => ({ ...prev, [index]: Math.floor(current) }))
              }, duration / steps)
            })
          }
        })
      },
      { threshold: 0.5 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [hasAnimated])

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8])

  return (
    <section 
      ref={ref}
      className="relative min-h-screen py-20 px-4 flex items-center justify-center"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal to-charcoal-light" />
      
      {/* Particle network */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => {
          const size = Math.random() * 2 + 1
          const left = Math.random() * 100
          const top = Math.random() * 100
          const delay = Math.random() * 5
          
          return (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white/10"
              style={{ width: size, height: size, left: `${left}%`, top: `${top}%` }}
              animate={{ 
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.8, 0.3]
              }}
              transition={{ duration: 3, repeat: Infinity, delay }}
            />
          )
        })}
        
        {/* Connecting lines */}
        {Array.from({ length: 10 }).map((_, i) => {
          const left = Math.random() * 100
          const top = Math.random() * 100
          const width = Math.random() * 100 + 50
          const height = Math.random() * 2 + 1
          const rotate = Math.random() * 180
          
          return (
            <motion.div
              key={`line-${i}`}
              className="absolute bg-white/5 rounded-full"
              style={{ 
                left: `${left}%`, 
                top: `${top}%`, 
                width: `${width}px`, 
                height: `${height}px`,
                transform: `rotate(${rotate}deg)`,
                transformOrigin: 'left center'
              }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.3 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 1 }}
            />
          )
        })}
      </div>

      {/* Content */}
      <motion.div 
        className="relative z-10 max-w-6xl mx-auto text-center"
        style={{ scale }}
      >
        {/* Section Header */}
        <motion.h2 
          className="text-4xl md:text-6xl font-bold font-display mb-4"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            By The Numbers
          </span>
        </motion.h2>

        <motion.p 
          className="text-xl text-gray-400 mb-16 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          We've been busy building the future
        </motion.p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="relative p-8 rounded-3xl glass border border-white/10"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ scale: 1.05, borderColor: colorMap[stat.color] }}
            >
              {/* Value */}
              <motion.div 
                className="text-4xl md:text-5xl font-black mb-4"
                style={{ color: colorMap[stat.color] }}
              >
                {hasAnimated ? (
                  <>
                    {animatedValues[index]?.toLocaleString() || stat.value.toLocaleString()}
                    {stat.suffix}
                  </>
                ) : (
                  <>
                    0{stat.suffix}
                  </>
                )}
              </motion.div>

              {/* Label */}
              <motion.p 
                className="text-gray-400 text-lg"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 + 0.3 }}
              >
                {stat.label}
              </motion.p>

              {/* Glow effect */}
              <motion.div 
                className="absolute inset-0 rounded-3xl"
                style={{
                  background: `radial-gradient(circle at center, ${colorMap[stat.color]}33, transparent 70%)`,
                }}
                whileHover={{ opacity: 0.2 }}
                transition={{ duration: 0.3 }}
              />

              {/* Floating particle */}
              <motion.div 
                className="absolute top-4 right-4 w-2 h-2 rounded-full"
                style={{ background: colorMap[stat.color] }}
                animate={{ 
                  y: [0, -30, 0],
                  x: [0, 10, 0],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Decorative elements */}
      <motion.div 
        className="absolute top-1/4 left-10 w-40 h-40 border border-primary/20 rounded-full"
        animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 8, repeat: Infinity }}
        style={{ opacity: 0.3 }}
      />
      <motion.div 
        className="absolute bottom-1/4 right-10 w-56 h-56 border border-secondary/20 rounded-full"
        animate={{ scale: [1, 1.05, 1], rotate: [0, -180, -360] }}
        transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        style={{ opacity: 0.3 }}
      />
    </section>
  )
}
