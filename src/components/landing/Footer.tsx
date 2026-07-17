import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const socialLinks = [
  { name: 'GitHub', icon: '🐙', href: '#' },
  { name: 'Twitter', icon: '🐦', href: '#' },
  { name: 'Discord', icon: '💬', href: '#' },
  { name: 'LinkedIn', icon: '🔗', href: '#' },
]

const navLinks = [
  { name: 'Features', href: '#features' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Docs', href: '#docs' },
  { name: 'Blog', href: '#blog' },
  { name: 'Contact', href: '#contact' },
]

export function Footer() {
  const [time, setTime] = useState(new Date())
  const { scrollYProgress } = useScroll()

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Glow intensity based on scroll position
  const glowIntensity = useTransform(scrollYProgress, [0.8, 1], [0, 1])

  // Easter egg: Hidden message in footer
  const [showEasterEgg, setShowEasterEgg] = useState(false)
  const easterEggMessage = "Built with the AI model you're reading about 🤯"

  return (
    <footer className="relative min-h-screen py-20 px-4 flex flex-col items-center justify-center">
      {/* Background Mesh */}
      <div 
        className="absolute inset-0 bg-mesh opacity-30"
        style={{ 
          backgroundSize: '300% 300%',
          animation: 'mesh 20s ease-in-out infinite',
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-charcoal/50 to-charcoal" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto w-full">
        {/* Main CTA */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="text-5xl md:text-7xl font-black font-display mb-8"
            style={{ 
              background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary), var(--color-accent))',
              backgroundSize: '200% 200%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
            animate={{ 
              backgroundPosition: ['0% 0%', '100% 100%', '0% 0%']
            }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            Start Building Today
          </motion.h2>

          <motion.p 
            className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Turn your ideas into reality with AI-powered development
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.button
              className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-full hover:scale-105 transition-transform duration-300 shadow-lg shadow-primary/30"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started Free
            </motion.button>
            
            <motion.button
              className="px-8 py-4 bg-white/10 text-white font-semibold rounded-full border border-white/20 hover:bg-white/20 transition-colors duration-300 backdrop-blur-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Documentation
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <motion.div 
          className="border-t border-white/10 my-16"
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        />

        {/* Footer Content */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          {/* Brand */}
          <div className="md:col-span-1">
            <motion.h3 
              className="text-2xl font-bold font-display mb-4"
              style={{ 
                background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              AI MODEL
            </motion.h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Building the future of software development, one conversation at a time.
            </p>
            
            {/* Easter egg trigger */}
            <motion.button
              onClick={() => setShowEasterEgg(!showEasterEgg)}
              className="mt-4 text-gray-500 text-xs hover:text-white transition-colors"
              whileHover={{ scale: 1.1 }}
            >
              What is this?
            </motion.button>
            
            <AnimatePresence>
              {showEasterEgg && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-gray-400 text-xs mt-2 overflow-hidden"
                >
                  {easterEggMessage}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              {navLinks.map((link, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1 + index * 0.1 }}
                >
                  <a 
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-semibold mb-4">Social</h4>
            <ul className="space-y-2">
              {socialLinks.map((link, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.2 + index * 0.1 }}
                >
                  <a 
                    href={link.href}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-300 text-sm"
                  >
                    <span>{link.icon}</span>
                    <span>{link.name}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.4 }}
              >
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
                  Privacy Policy
                </a>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.5 }}
              >
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
                  Terms of Service
                </a>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.6 }}
              >
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
                  Cookie Policy
                </a>
              </motion.li>
            </ul>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div 
          className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
          <p>© {new Date().getFullYear()} AI Model. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">
            Made with ❤️ and AI at {time.toLocaleTimeString()}
          </p>
        </motion.div>
      </div>

      {/* Floating particles */}
      <motion.div 
        className="absolute top-20 left-20 w-4 h-4 rounded-full bg-primary"
        animate={{ 
          y: [0, -100, 0],
          x: [0, 50, 0],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div 
        className="absolute top-40 right-20 w-6 h-6 rounded-full bg-secondary"
        animate={{ 
          y: [0, -80, 0],
          x: [0, -40, 0],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
      />
      <motion.div 
        className="absolute bottom-40 left-1/4 w-5 h-5 rounded-full bg-accent"
        animate={{ 
          y: [0, 60, 0],
          x: [0, 30, 0],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{ duration: 6, repeat: Infinity, delay: 0.5 }}
      />

      {/* Glow effect at bottom */}
      <motion.div 
        className="absolute bottom-0 left-0 right-0 h-64"
        style={{ 
          background: 'radial-gradient(ellipse at center, var(--color-primary)11, transparent 70%)',
          opacity: glowIntensity,
        }}
      />
    </footer>
  )
}
