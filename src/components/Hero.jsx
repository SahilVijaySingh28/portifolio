import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Download, Mail } from 'lucide-react'
import { useInView } from 'react-intersection-observer'

/**
 * Hero section with animated typing effect
 * Features CTA buttons for Resume and Contact
 */
const Hero = () => {
  const [displayText, setDisplayText] = useState('')
  const [isTyping, setIsTyping] = useState(true)
  
  const roles = [
    'Frontend Developer',
    'Backend Developer',
    'UI/UX Designer'
  ]
  
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  })

  const typingStateRef = useRef({
    currentIndex: 0,
    isDeleting: false,
    currentRoleIndex: 0,
    isPaused: false,
  })

  useEffect(() => {
    if (!inView) return

    let typingInterval = null
    let pauseTimeout = null

    const typeText = () => {
      const state = typingStateRef.current
      
      // Skip execution if paused
      if (state.isPaused) {
        return
      }

      const currentRole = roles[state.currentRoleIndex]

      if (!state.isDeleting) {
        // Typing phase
        if (state.currentIndex < currentRole.length) {
          setDisplayText(currentRole.slice(0, state.currentIndex + 1))
          state.currentIndex++
          setIsTyping(true)
        } else {
          // Finished typing, pause before deleting
          setIsTyping(false)
          state.isPaused = true
          if (pauseTimeout) clearTimeout(pauseTimeout)
          pauseTimeout = setTimeout(() => {
            state.isDeleting = true
            state.isPaused = false
          }, 1000) // Wait 1 second before deleting
        }
      } else {
        // Deleting phase
        if (state.currentIndex > 0) {
          state.currentIndex--
          setDisplayText(currentRole.slice(0, state.currentIndex))
          setIsTyping(true)
        } else {
          // Finished deleting, move to next role
          state.isDeleting = false
          state.currentRoleIndex = (state.currentRoleIndex + 1) % roles.length
          state.currentIndex = 0
        }
      }
    }

    typingInterval = setInterval(typeText, 50) // Faster typing speed

    return () => {
      if (typingInterval) clearInterval(typingInterval)
      if (pauseTimeout) clearTimeout(pauseTimeout)
    }
  }, [inView])

  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="home"
      ref={ref}
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,240,255,0.1),transparent_50%)]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center pt-8 sm:pt-12"
        >
          {/* Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.1, type: 'spring', stiffness: 100 }}
            className="mb-6 flex justify-center"
          >
            <div className="relative">
              <motion.div
                className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-neon-blue/30 shadow-lg"
                whileHover={{ scale: 1.05, borderColor: 'rgba(0, 240, 255, 0.6)' }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <img
                  src="/profile-photo.jpeg"
                  alt="Sahil Vijay Singh"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop'
                  }}
                />
              </motion.div>
              {/* Animated ring */}
              <motion.div
                className="absolute inset-0 rounded-full border-4 border-neon-blue/20"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </div>
          </motion.div>

          {/* Greeting - Small text above name */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg text-gray-400 mb-2"
          >
            Hi, I'm
          </motion.p>

          {/* Name */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="mb-6"
          >
            <h1 className="fluid-h1 font-bold mb-4 leading-tight break-words">
              <motion.span 
                className="bg-gradient-to-r from-white via-neon-blue to-neon-purple bg-clip-text text-transparent inline-block"
                whileHover={{ 
                  scale: 1.05,
                  backgroundImage: "linear-gradient(to right, #00f0ff, #a855f7, #ec4899)",
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                Sahil Vijay Singh
              </motion.span>
            </h1>
          </motion.div>

          {/* Professional Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="mb-6 flex justify-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 glass glass-hover rounded-full border border-neon-blue/30 backdrop-blur-sm">
              <div className="w-2 h-2 bg-neon-blue rounded-full animate-pulse" />
              <span className="text-sm sm:text-base text-gray-300 font-medium">
                B.Tech Student | C++ & DSA Enthusiast
              </span>
            </div>
          </motion.div>

          {/* Animated typing text */}
          <motion.h2
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-semibold mb-8 text-gray-300 min-h-[40px] sm:min-h-[50px] md:min-h-[60px] lg:min-h-[80px] flex items-center justify-center"
          >
            <span className="inline-block">{displayText}</span>
            {isTyping && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="inline-block ml-2 text-neon-blue"
              >
                |
              </motion.span>
            )}
          </motion.h2>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 0 30px rgba(0, 240, 255, 0.5)",
              }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg font-semibold text-white flex items-center gap-2 shadow-lg hover:shadow-neon-blue/50 transition-all duration-300 overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-neon-purple to-neon-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={false}
              />
              <Download size={20} className="relative z-10" />
              <span className="relative z-10 text-sm sm:text-base">Download Resume</span>
            </motion.button>

            <motion.button
              whileHover={{ 
                scale: 1.05,
                borderColor: "rgba(0, 240, 255, 1)",
                boxShadow: "0 0 20px rgba(0, 240, 255, 0.3)",
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('#contact')}
              className="group px-6 sm:px-8 py-3 sm:py-4 glass glass-hover rounded-lg font-semibold text-gray-100 flex items-center gap-2 border-2 border-neon-blue/50 hover:border-neon-blue transition-all duration-300"
            >
              <Mail size={20} />
              <span className="text-sm sm:text-base">Get In Touch</span>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-3 bg-neon-blue rounded-full mt-2"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero

