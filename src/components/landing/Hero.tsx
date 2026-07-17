import { useEffect, useState, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useAnimation } from 'framer-motion'

interface HeroProps {
  onLogoClick: () => void
  logoClicks: number
}

export function Hero({ onLogoClick, logoClicks }: HeroProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [cursorText, setCursorText] = useState('')
  const cursorRef = useRef<HTMLDivElement>(null)
  
  // Magnetic CTA animation
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { damping: 50, stiffness: 500 })
  const mouseYSpring = useSpring(y, { damping: 50, stiffness: 500 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg'])

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
    setIsHovered(false)
  }

  // Text scramble effect for tagline
  const tagline = "Idea → App, in one chat"
  const [displayedText, setDisplayedText] = useState('')
  const [isScrambling, setIsScrambling] = useState(false)

  useEffect(() => {
    let timeout: NodeJS.Timeout
    
    if (isScrambling) {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789→'
      let iterations = 0
      const maxIterations = 15
      
      const scrambleInterval = setInterval(() => {
        iterations++
        const scrambled = tagline.split('').map((char, i) => {
          if (i < iterations) {
            return char
          }
          return chars[Math.floor(Math.random() * chars.length)]
        }).join('')
        
        setDisplayedText(scrambled)
        
        if (iterations >= tagline.length + maxIterations) {
          clearInterval(scrambleInterval)
          setDisplayedText(tagline)
          setIsScrambling(false)
        }
      }, 80)
      
      return () => clearInterval(scrambleInterval)
    }
    
    return () => clearTimeout(timeout)
  }, [isScrambling, tagline])

  useEffect(() => {
    // Start scramble after initial render
    const timer = setTimeout(() => {
      setIsScrambling(true)
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  // Logo click animation
  const logoControls = useAnimation()
  
  useEffect(() => {
    if (logoClicks > 0) {
      logoControls.start({
        scale: [1, 1.2, 1, 0.9, 1],
        rotate: [0, -10, 10, -5, 0],
        transition: { duration: 0.5 }
      })
    }
  }, [logoClicks, logoControls])

  // Cursor trail effect
  useEffect(() => {
    const mouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`
        cursorRef.current.style.top = `${e.clientY}px`
      }
    }
    
    window.addEventListener('mousemove', mouseMove)
    return () => window.removeEventListener('mousemove', mouseMove)
  }, [])

  // Floating particles
  const particles = Array.from({ length: 20 }).map((_, i) => {
    const size = Math.random() * 4 + 2
    const left = Math.random() * 100
    const top = Math.random() * 100
    const delay = Math.random() * 5
    const duration = Math.random() * 10 + 10
    
    return (
      <motion.div
        key={i}
        className="absolute rounded-full bg-primary/20"
        style={{ width: size, height: size }}
        initial={{ x: `${left}%`, y: `${top}%`, opacity: 0 }}
        animate={{ 
          x: [`${left}%`, `${left + Math.sin(i) * 10}%`],
          y: [`${top}%`, `${top + Math.cos(i) * 10}%`],
          opacity: [0, 0.5, 0]
        }}
        transition={{ 
          duration,
          delay,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      />
    )
  })

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-mesh opacity-20" />
      
      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles}
      </div>

      {/* Cursor Trail */}
      <div 
        ref={cursorRef}
        className="fixed w-20 h-20 rounded-full border border-primary/30 pointer-events-none z-0 transition-all duration-100"
        style={{ 
          transform: 'translate(-50%, -50%)',
          opacity: isHovered ? 0.5 : 0.2
        }}
      />

      {/* Hero Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto">
        {/* Logo / Wordmark */}
        <motion.button
          onClick={onLogoClick}
          whileTap={{ scale: 0.95 }}
          animate={logoControls}
          className="mb-8"
        >
          <motion.h1 
            className="text-6xl md:text-8xl lg:text-9xl font-black font-display tracking-tight"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              AI MODEL
            </span>
          </motion.h1>
        </motion.button>

        {/* Tagline */}
        <motion.p 
          className="text-2xl md:text-4xl font-light text-gray-300 mb-12 tracking-wide"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {displayedText || tagline}
        </motion.p>

        {/* CTA Button */}
        <motion.button
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
          style={{ rotateX, rotateY }}
          className="relative magnetic mb-16"
        >
          <span className="relative z-10 flex items-center gap-2">
            <span>Start Building</span>
            <motion.span 
              className="text-lg"
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </span>
          
          {/* Button glow */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full opacity-0"
            whileHover={{ opacity: 0.2 }}
            transition={{ duration: 0.3 }}
          />
          
          {/* Ripple effect */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-primary/30"
            style={{ scale: 1.1 }}
            animate={{ scale: [1.1, 1.2, 1.1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.button>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
          <div className="w-6 h-10 border-2 border-gray-600 rounded-full relative">
            <motion.div 
              className="w-1 h-2 bg-primary rounded-full absolute top-2 left-1/2 -translate-x-1/2"
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <motion.div 
        className="absolute top-20 left-10 w-32 h-32 border border-primary/20 rounded-full opacity-30"
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div 
        className="absolute bottom-20 right-10 w-48 h-48 border border-secondary/20 rounded-full opacity-30"
        animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.3, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
      />
    </section>
  )
}
