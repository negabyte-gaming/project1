import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const capabilities = [
  {
    title: 'Full-Stack Apps',
    description: 'Frontend, backend, database - all from a single conversation.',
    icon: '🏗️',
    gradient: 'from-primary to-secondary',
    tags: ['React', 'Node.js', 'PostgreSQL'],
  },
  {
    title: 'Cloud Ready',
    description: 'Built-in DB, Auth, Storage. No infrastructure to manage.',
    icon: '☁️',
    gradient: 'from-secondary to-accent',
    tags: ['Database', 'Authentication', 'Storage'],
  },
  {
    title: 'AI Gateway',
    description: 'Seamlessly integrate any LLM. We handle the complexity.',
    icon: '🤖',
    gradient: 'from-accent to-primary',
    tags: ['OpenAI', 'Anthropic', 'Custom'],
  },
  {
    title: 'Integrations',
    description: 'Connect to Stripe, Slack, GitHub, and 100+ other services.',
    icon: '🔗',
    gradient: 'from-primary to-accent',
    tags: ['Stripe', 'Slack', 'GitHub'],
  },
  {
    title: 'One-Click Deploy',
    description: 'Your app lives on the internet the moment you finish typing.',
    icon: '🌐',
    gradient: 'from-secondary to-primary',
    tags: ['Vercel', 'Netlify', 'Custom'],
  },
  {
    title: 'Collaboration',
    description: 'Share your app, get feedback, iterate together in real-time.',
    icon: '👥',
    gradient: 'from-accent to-secondary',
    tags: ['Teams', 'Feedback', 'Versioning'],
  },
]

export function Capabilities() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 10])

  return (
    <section 
      ref={ref}
      className="relative min-h-screen py-20 px-4"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal to-charcoal-light" />
      
      {/* Section Header */}
      <motion.div 
        className="max-w-6xl mx-auto text-center mb-16"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-6xl font-bold font-display mb-6">
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            What You Get
          </span>
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Everything you need to build production-ready applications
        </p>
      </motion.div>

      {/* Bento Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap, index) => {
            const delay = index * 0.1
            const xOffset = (index % 3) * 20 - 20
            const yOffset = Math.floor(index / 3) * 20 - 20

            return (
              <motion.div
                key={index}
                className="relative p-8 rounded-3xl glass border border-white/10 overflow-hidden group"
                initial={{ opacity: 0, x: xOffset, y: yOffset }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay }}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                {/* Background gradient */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-br ${cap.gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}
                />

                {/* Icon */}
                <motion.div 
                  className="text-5xl mb-6 relative z-10"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: delay + 0.1, type: 'spring', damping: 10 }}
                >
                  {cap.icon}
                </motion.div>

                {/* Title */}
                <motion.h3 
                  className="text-2xl font-bold mb-4 relative z-10"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: delay + 0.2 }}
                >
                  {cap.title}
                </motion.h3>

                {/* Description */}
                <motion.p 
                  className="text-gray-400 mb-6 relative z-10"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: delay + 0.3 }}
                >
                  {cap.description}
                </motion.p>

                {/* Tags */}
                <motion.div 
                  className="flex flex-wrap gap-2 relative z-10"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: delay + 0.4 }}
                >
                  {cap.tags.map((tag, tagIndex) => (
                    <span 
                      key={tagIndex}
                      className="px-3 py-1 bg-white/10 text-white/70 rounded-full text-xs backdrop-blur-sm border border-white/20"
                    >
                      {tag}
                    </span>
                  ))}
                </motion.div>

                {/* Glow effect */}
                <motion.div 
                  className="absolute inset-0 rounded-3xl"
                  style={{
                    background: `radial-gradient(circle at center, ${cap.gradient.replace('to', ',')}, transparent 70%)`,
                    opacity: 0,
                  }}
                  whileHover={{ opacity: 0.1 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Floating particle */}
                <motion.div 
                  className="absolute top-4 right-4 w-3 h-3 rounded-full bg-primary"
                  style={{ 
                    background: cap.gradient.replace('from', '').replace('to', '').split(' ')[1],
                  }}
                  animate={{ 
                    y: [0, -20, 0],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay }}
                />
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Decorative elements */}
      <motion.div 
        className="absolute top-1/4 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl"
        style={{ rotate }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div 
        className="absolute bottom-1/4 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"
        style={{ rotate: -rotate }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 10, repeat: Infinity, delay: 2 }}
      />
    </section>
  )
}
