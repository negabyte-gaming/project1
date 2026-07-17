import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const steps = [
  {
    number: '01',
    title: 'Describe Your Idea',
    description: 'Tell us what you want to build in plain English. No technical jargon, no constraints. Just your vision.',
    icon: '💡',
    color: 'primary',
  },
  {
    number: '02',
    title: 'Watch It Take Shape',
    description: 'Our AI translates your words into code in real-time. See your app materialize as you type.',
    icon: '🔮',
    color: 'secondary',
  },
  {
    number: '03',
    title: 'Refine & Publish',
    description: 'Tweak, iterate, or deploy instantly. Your app is production-ready from the first line of code.',
    icon: '🚀',
    color: 'accent',
  },
]

const colorMap: Record<string, string> = {
  primary: 'var(--color-primary)',
  secondary: 'var(--color-secondary)',
  accent: 'var(--color-accent)',
}

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  // Sticky scroll effect
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  return (
    <section 
      ref={ref}
      className="relative min-h-[300vh] py-20 px-4"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-light to-charcoal" />
      
      {/* Section Header */}
      <div className="sticky top-0 z-20 py-8 bg-charcoal/80 backdrop-blur-lg">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2 
            className="text-4xl md:text-6xl font-bold font-display text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              How It Works
            </span>
          </motion.h2>
          <motion.p 
            className="text-center text-gray-400 mt-4 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Three simple steps from idea to production
          </motion.p>
        </div>
      </div>

      {/* Steps - Sticky Scrollytelling */}
      <div className="sticky top-1/4 h-screen flex items-center justify-center">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const progress = useTransform(
              scrollYProgress,
              [index / steps.length, (index + 1) / steps.length],
              [0, 1]
            )
            const stepScale = useTransform(progress, [0, 0.5, 1], [0.7, 1, 0.7])
            const stepOpacity = useTransform(progress, [0, 0.3, 0.7, 1], [0.3, 1, 1, 0.3])
            const stepY = useTransform(progress, [0, 0.5, 1], [50, 0, -50])
            const color = colorMap[step.color]

            return (
              <motion.div
                key={index}
                className="relative p-8 rounded-3xl glass border border-white/10"
                style={{
                  scale: stepScale,
                  opacity: stepOpacity,
                  y: stepY,
                }}
                whileHover={{ scale: 1.05, borderColor: color }}
                transition={{ duration: 0.5 }}
              >
                {/* Step Number */}
                <motion.div 
                  className="text-6xl font-black text-white/10 mb-4"
                  style={{ color }}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                >
                  {step.number}
                </motion.div>

                {/* Icon */}
                <motion.div 
                  className="text-4xl mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.1 }}
                >
                  {step.icon}
                </motion.div>

                {/* Title */}
                <motion.h3 
                  className="text-2xl font-bold mb-4"
                  style={{ color }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.2 }}
                >
                  {step.title}
                </motion.h3>

                {/* Description */}
                <motion.p 
                  className="text-gray-400 leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.3 }}
                >
                  {step.description}
                </motion.p>

                {/* Decorative element */}
                <motion.div 
                  className="absolute bottom-0 right-0 w-24 h-24 border border-white/5 rounded-full"
                  style={{ borderColor: color + '33' }}
                  animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                />
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
        <motion.p 
          className="text-gray-500 text-sm"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Keep scrolling to see the magic
        </motion.p>
      </div>
    </section>
  )
}
