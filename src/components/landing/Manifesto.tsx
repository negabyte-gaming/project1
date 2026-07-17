import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  // Parallax effect for text
  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100])
  const y2 = useTransform(scrollYProgress, [0, 1], [150, -50])
  const opacity1 = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0])
  const opacity2 = useTransform(scrollYProgress, [0, 0.7, 1], [0, 1, 0])

  // Text reveal on scroll
  const text = "The future of building is conversational. No more toggling between IDEs, docs, and terminals. Just talk, and watch your app come to life. We handle the plumbing — you focus on the vision."
  const words = text.split(' ')

  return (
    <section 
      ref={ref}
      className="relative min-h-[200vh] py-20 px-4 flex items-center justify-center"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal-light to-charcoal" />
      
      {/* Decorative grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Main Heading */}
        <motion.h2 
          className="text-5xl md:text-7xl font-bold font-display mb-16"
          style={{ y: y1, opacity: opacity1 }}
        >
          <span className="block bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Build Differently
          </span>
        </motion.h2>

        {/* Manifesto Text - Scroll Reveal */}
        <motion.div 
          className="text-xl md:text-2xl lg:text-3xl leading-relaxed text-gray-300"
          style={{ y: y2, opacity: opacity2 }}
        >
          <p className="mb-8">
            {words.map((word, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
              >
                {word}{' '}
              </motion.span>
            ))}
          </p>
        </motion.div>

        {/* Highlight */}
        <motion.p
          className="text-2xl md:text-3xl font-semibold text-primary mt-12"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          This is how software should feel.
        </motion.p>
      </div>

      {/* Floating elements */}
      <motion.div 
        className="absolute top-1/4 left-10 w-16 h-16 bg-primary/10 rounded-lg"
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, -5, 0]
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div 
        className="absolute top-1/3 right-10 w-12 h-12 bg-secondary/10 rounded-lg"
        animate={{ 
          y: [0, 20, 0],
          rotate: [0, -5, 5, 0]
        }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
      />
      <motion.div 
        className="absolute bottom-1/4 left-1/4 w-20 h-20 bg-accent/10 rounded-lg"
        animate={{ 
          x: [0, -15, 0],
          y: [0, 15, 0]
        }}
        transition={{ duration: 6, repeat: Infinity, delay: 0.5 }}
      />
    </section>
  )
}
