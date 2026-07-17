import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const appArchetypes = [
  { name: 'SaaS Platform', icon: '📊', color: 'primary' },
  { name: 'E-commerce', icon: '🛒', color: 'secondary' },
  { name: 'Social Network', icon: '👥', color: 'accent' },
  { name: 'Dashboard', icon: '📈', color: 'primary' },
  { name: 'Marketplace', icon: '🏪', color: 'secondary' },
  { name: 'Chat App', icon: '💬', color: 'accent' },
  { name: 'Portfolio', icon: '🎨', color: 'primary' },
  { name: 'Blog', icon: '✏️', color: 'secondary' },
  { name: 'API Service', icon: '🔌', color: 'accent' },
  { name: 'Mobile App', icon: '📱', color: 'primary' },
  { name: 'Game', icon: '🎮', color: 'secondary' },
  { name: 'AI Tool', icon: '🤖', color: 'accent' },
]

const colorMap: Record<string, string> = {
  primary: 'var(--color-primary)',
  secondary: 'var(--color-secondary)',
  accent: 'var(--color-accent)',
}

export function Showcase() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const x = useTransform(scrollYProgress, [0, 1], [0, -50])

  // Duplicate items for seamless marquee
  const duplicatedItems = [...appArchetypes, ...appArchetypes, ...appArchetypes]

  return (
    <section 
      ref={ref}
      className="relative min-h-screen py-20 px-4 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-light via-charcoal to-charcoal-light" />
      
      {/* Section Header */}
      <motion.div 
        className="max-w-6xl mx-auto text-center mb-16 relative z-10"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-6xl font-bold font-display mb-6">
          <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
            Built With AI
          </span>
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          From simple prototypes to complex applications
        </p>
      </motion.div>

      {/* Marquee Container */}
      <div className="relative">
        {/* Top marquee */}
        <motion.div 
          className="flex gap-8 py-8"
          style={{ x }}
          transition={{ duration: 0.5 }}
        >
          {duplicatedItems.map((item, index) => (
            <motion.div
              key={`top-${index}`}
              className="flex-shrink-0 flex items-center gap-4 px-8 py-4 glass rounded-2xl border border-white/10"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              whileHover={{ scale: 1.05, borderColor: colorMap[item.color] }}
            >
              <span className="text-3xl">{item.icon}</span>
              <span className="text-lg font-semibold">{item.name}</span>
              <motion.div 
                className="w-3 h-3 rounded-full"
                style={{ background: colorMap[item.color] }}
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.1 }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom marquee (reverse) */}
        <motion.div 
          className="flex gap-8 py-8"
          style={{ x: useTransform(scrollYProgress, [0, 1], [-50, 0]) }}
          transition={{ duration: 0.5 }}
        >
          {[...duplicatedItems].reverse().map((item, index) => (
            <motion.div
              key={`bottom-${index}`}
              className="flex-shrink-0 flex items-center gap-4 px-8 py-4 glass rounded-2xl border border-white/10"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 + 1, duration: 0.5 }}
              whileHover={{ scale: 1.05, borderColor: colorMap[item.color] }}
            >
              <span className="text-3xl">{item.icon}</span>
              <span className="text-lg font-semibold">{item.name}</span>
              <motion.div 
                className="w-3 h-3 rounded-full"
                style={{ background: colorMap[item.color] }}
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.1 + 0.5 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Floating showcase cards */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
          className="absolute top-1/4 left-1/4 w-64 h-40 bg-white/5 rounded-2xl backdrop-blur-lg border border-white/10"
          style={{ rotate: -5 }}
          animate={{ y: [0, -20, 0], x: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          <div className="absolute top-4 left-4 w-3 h-3 bg-primary rounded-full" />
          <div className="absolute top-4 right-4 w-3 h-3 bg-secondary rounded-full" />
          <div className="absolute bottom-4 left-4 w-3 h-3 bg-accent rounded-full" />
        </motion.div>
        
        <motion.div 
          className="absolute top-1/3 right-1/4 w-80 h-48 bg-white/5 rounded-2xl backdrop-blur-lg border border-white/10"
          style={{ rotate: 5 }}
          animate={{ y: [0, 20, 0], x: [0, 10, 0] }}
          transition={{ duration: 7, repeat: Infinity, delay: 1 }}
        >
          <div className="absolute top-6 left-6 right-6 h-2 bg-gradient-to-r from-primary to-secondary rounded-full" />
          <div className="absolute bottom-6 left-6 right-6 flex gap-2">
            <div className="w-2 h-2 bg-primary rounded-full" />
            <div className="w-2 h-2 bg-secondary rounded-full" />
            <div className="w-2 h-2 bg-accent rounded-full" />
          </div>
        </motion.div>
        
        <motion.div 
          className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-96 h-56 bg-white/5 rounded-2xl backdrop-blur-lg border border-white/10"
          animate={{ y: [0, -15, 0], scale: [1, 1.02, 1] }}
          transition={{ duration: 8, repeat: Infinity, delay: 0.5 }}
        >
          <div className="absolute inset-4 border border-white/10 rounded-xl" />
          <div className="absolute top-8 left-8 right-8 h-1 bg-gradient-to-r from-accent to-primary rounded-full" />
        </motion.div>
      </div>

      {/* Glow effects */}
      <motion.div 
        className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-primary/10 to-transparent"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div 
        className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-secondary/10 to-transparent"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
      />
    </section>
  )
}
