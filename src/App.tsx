import { useEffect, useState, useRef, useCallback } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'
import Lenis from 'lenis'

// Components
import { Hero } from './components/landing/Hero'
import { Manifesto } from './components/landing/Manifesto'
import { HowItWorks } from './components/landing/HowItWorks'
import { Capabilities } from './components/landing/Capabilities'
import { Showcase } from './components/landing/Showcase'
import { Stats } from './components/landing/Stats'
import { FAQ } from './components/landing/FAQ'
import { Footer } from './components/landing/Footer'

// Easter Egg Types
type EasterEggState = {
  konami: boolean
  logoClicks: number
  hiddenTheme: boolean
  themeTimer: NodeJS.Timeout | null
}

function App() {
  const [easterEggs, setEasterEggs] = useState<EasterEggState>({
    konami: false,
    logoClicks: 0,
    hiddenTheme: false,
    themeTimer: null,
  })
  const lenisRef = useRef<Lenis | null>(null)
  const konamiKeys = useRef<string[]>([])
  const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

  // Initialize Lenis for smooth scroll
  useEffect(() => {
    lenisRef.current = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 0.8,
    })

    const raf = (time: number) => {
      lenisRef.current?.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => {
      lenisRef.current?.destroy()
    }
  }, [])

  // Konami code easter egg
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      konamiKeys.current.push(e.key)
      if (konamiKeys.current.length > 10) {
        konamiKeys.current.shift()
      }
      
      const isKonami = konamiKeys.current.every((key, i) => key === konamiCode[i])
      if (isKonami && !easterEggs.konami) {
        triggerKonami()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [easterEggs.konami])

  const triggerKonami = useCallback(() => {
    setEasterEggs(prev => ({ ...prev, konami: true }))
    
    // Create confetti
    const confetti = document.createElement('div')
    confetti.style.cssText = `
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 9999;
      overflow: hidden;
    `
    document.body.appendChild(confetti)

    // Generate confetti particles
    for (let i = 0; i < 200; i++) {
      const particle = document.createElement('div')
      const colors = ['#8B5CF6', '#FF6B35', '#84CC16', '#6366F1', '#F59E0B']
      const color = colors[Math.floor(Math.random() * colors.length)]
      
      particle.style.cssText = `
        position: absolute;
        width: ${Math.random() * 10 + 5}px;
        height: ${Math.random() * 10 + 5}px;
        background: ${color};
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        top: -20px;
        animation: confettiFall ${Math.random() * 3 + 2}s linear forwards;
      `
      confetti.appendChild(particle)
    }

    // Add confetti animation
    const style = document.createElement('style')
    style.textContent = `
      @keyframes confettiFall {
        0% {
          transform: translateY(0) rotate(0deg);
          opacity: 1;
        }
        100% {
          transform: translateY(100vh) rotate(720deg);
          opacity: 0;
        }
      }
    `
    document.head.appendChild(style)

    // Remove confetti after animation
    setTimeout(() => {
      confetti.remove()
      style.remove()
      setEasterEggs(prev => ({ ...prev, konami: false }))
    }, 5000)

    // Show secret message
    setTimeout(() => {
      const message = document.createElement('div')
      message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 0, 0, 0.9);
        color: white;
        padding: 2rem;
        border-radius: 1rem;
        font-family: 'Space Grotesk', sans-serif;
        font-size: 1.5rem;
        z-index: 10000;
        text-align: center;
        border: 2px solid #8B5CF6;
        box-shadow: 0 0 40px rgba(139, 92, 246, 0.5);
      `
      message.textContent = '🎮 CHEAT CODE ACTIVATED! 🎮'
      document.body.appendChild(message)
      
      setTimeout(() => {
        message.style.opacity = '0'
        message.style.transition = 'opacity 0.5s'
        setTimeout(() => message.remove(), 500)
      }, 2000)
    }, 1000)
  }, [])

  // Logo click easter egg
  const handleLogoClick = useCallback(() => {
    setEasterEggs(prev => {
      const newClicks = prev.logoClicks + 1
      const newHiddenTheme = newClicks >= 7
      
      // Clear existing timer
      if (prev.themeTimer) {
        clearTimeout(prev.themeTimer)
      }
      
      // Set new timer if activating hidden theme
      const newTimer = newHiddenTheme ? setTimeout(() => {
        setEasterEggs(p => ({ ...p, hiddenTheme: false, themeTimer: null }))
      }, 60000) : null
      
      return {
        ...prev,
        logoClicks: newClicks,
        hiddenTheme: newHiddenTheme,
        themeTimer: newTimer,
      }
    })
  }, [easterEggs])

  // Reset logo clicks after some time
  useEffect(() => {
    if (easterEggs.logoClicks > 0 && !easterEggs.hiddenTheme) {
      const timer = setTimeout(() => {
        setEasterEggs(prev => ({ ...prev, logoClicks: 0 }))
      }, 5000)
      return () => clearTimeout(timer)
    }
  }, [easterEggs.logoClicks, easterEggs.hiddenTheme])

  // Apply hidden theme styles
  useEffect(() => {
    if (easterEggs.hiddenTheme) {
      document.body.style.setProperty('--color-primary', '#FF6B35')
      document.body.style.setProperty('--color-secondary', '#8B5CF6')
      document.body.style.setProperty('--color-accent', '#F59E0B')
      document.body.style.setProperty('background-color', '#0A0A0A')
    } else {
      document.body.style.removeProperty('--color-primary')
      document.body.style.removeProperty('--color-secondary')
      document.body.style.removeProperty('--color-accent')
      document.body.style.removeProperty('background-color')
    }
  }, [easterEggs.hiddenTheme])

  return (
    <div className="min-h-screen bg-charcoal text-white noise">
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-secondary z-50"
        style={{ scaleX: useScroll().scrollYProgress }}
        transformOrigin="left"
      />

      {/* Main Content */}
      <main>
        <Hero onLogoClick={handleLogoClick} logoClicks={easterEggs.logoClicks} />
        <Manifesto />
        <HowItWorks />
        <Capabilities />
        <Showcase />
        <Stats />
        <FAQ />
        <Footer />
      </main>

      {/* Konami Trigger Display (Hidden) */}
      <AnimatePresence>
        {easterEggs.konami && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="fixed bottom-4 right-4 bg-black/80 text-white px-4 py-2 rounded-full text-sm font-mono"
          >
            Konami Activated!
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hidden Theme Indicator */}
      <AnimatePresence>
        {easterEggs.hiddenTheme && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-4 left-4 bg-secondary/20 text-white px-4 py-2 rounded-full text-sm backdrop-blur-md"
          >
            🔥 Hidden Theme Active (60s)
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
