import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

/**
 * Responsive navigation bar with scroll highlighting
 * Features animated hamburger menu for mobile
 */
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ]

  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'glass py-4 shadow-lg backdrop-blur-md border-b border-gray-700/30'
          : 'bg-transparent py-6'
      }`}
      style={{
        boxShadow: '0 10px 40px rgba(0, 240, 255, 0.15), 0 0 30px rgba(168, 85, 247, 0.15), 0 0 60px rgba(0, 240, 255, 0.05)',
      }}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo with constant glow */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative"
            style={{
              filter: 'drop-shadow(0 0 10px rgba(0, 240, 255, 0.6)) drop-shadow(0 0 20px rgba(168, 85, 247, 0.4))',
            }}
          >
            <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-neon-blue via-cyan-400 to-neon-purple bg-clip-text text-transparent relative">
              Portfolio
              {/* Constant glow effect */}
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent blur-sm"
                animate={{
                  opacity: [0.4, 0.7, 0.4],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{
                  filter: 'drop-shadow(0 0 8px rgba(0, 240, 255, 0.8))',
                }}
              >
                Portfolio
              </motion.span>
            </h1>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-3 lg:gap-4">
            {navItems.map((item, index) => (
              <motion.div
                key={item.name}
                className="relative"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {/* Expanding Shadow Effect - Shadow of lines expanding outward */}
                <motion.div
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  animate={{
                    scale: [1, 1.15, 1.3],
                    opacity: [0, 0.6, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    delay: index * 0.25,
                    repeat: Infinity,
                    repeatDelay: navItems.length * 0.25 + 1,
                    ease: 'easeOut',
                  }}
                  style={{
                    boxShadow: '0 0 0px rgba(0, 240, 255, 0)',
                  }}
                >
                  <motion.div
                    className="absolute inset-0 rounded-2xl"
                    animate={{
                      boxShadow: [
                        'inset 0 0 0px rgba(0, 240, 255, 0), 0 0 0px rgba(0, 240, 255, 0)',
                        'inset 0 0 15px rgba(0, 240, 255, 0.4), 0 0 20px rgba(0, 240, 255, 0.3)',
                        'inset 0 0 0px rgba(0, 240, 255, 0), 0 0 0px rgba(0, 240, 255, 0)',
                      ],
                    }}
                    transition={{
                      duration: 1.5,
                      delay: index * 0.25,
                      repeat: Infinity,
                      repeatDelay: navItems.length * 0.25 + 1,
                      ease: 'easeOut',
                    }}
                  />
                </motion.div>
                
                {/* Contracting Shadow Effect - Shadow of lines contracting inward */}
                <motion.div
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  animate={{
                    scale: [1.3, 1.15, 1],
                    opacity: [0, 0.6, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    delay: index * 0.25 + 0.75,
                    repeat: Infinity,
                    repeatDelay: navItems.length * 0.25 + 1,
                    ease: 'easeIn',
                  }}
                  style={{
                    boxShadow: '0 0 0px rgba(0, 240, 255, 0)',
                  }}
                >
                  <motion.div
                    className="absolute inset-0 rounded-2xl"
                    animate={{
                      boxShadow: [
                        'inset 0 0 0px rgba(0, 240, 255, 0), 0 0 0px rgba(0, 240, 255, 0)',
                        'inset 0 0 15px rgba(0, 240, 255, 0.4), 0 0 20px rgba(0, 240, 255, 0.3)',
                        'inset 0 0 0px rgba(0, 240, 255, 0), 0 0 0px rgba(0, 240, 255, 0)',
                      ],
                    }}
                    transition={{
                      duration: 1.5,
                      delay: index * 0.25 + 0.75,
                      repeat: Infinity,
                      repeatDelay: navItems.length * 0.25 + 1,
                      ease: 'easeIn',
                    }}
                  />
                </motion.div>
                
                {/* Button - Bold outline, no glow */}
                <motion.button
                  whileHover={{ 
                    scale: 1.05,
                    y: -2,
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection(item.href)}
                  className="relative text-white transition-all duration-300 group px-3 py-2 sm:px-5 sm:py-3 rounded-2xl bg-gray-900/80 backdrop-blur-sm min-w-[70px] sm:min-w-[90px] border-2 border-gray-500/70 text-sm sm:text-base"
                  style={{
                    borderRadius: '1rem',
                  }}
                >
                  <span className="relative z-10 font-medium">{item.name}</span>
                </motion.button>
              </motion.div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileHover={{ 
              scale: 1.1,
              filter: 'drop-shadow(0 0 8px rgba(0, 240, 255, 0.5))',
            }}
            whileTap={{ scale: 0.9 }}
            className="md:hidden text-gray-300 hover:text-neon-blue transition-all duration-300 p-2 rounded-lg active:bg-gray-800/50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <motion.div
              animate={isMobileMenuOpen ? { rotate: 90 } : { rotate: 0 }}
              transition={{ duration: 0.3 }}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.div>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden"
          >
            <div className="glass border-t border-gray-700/50 py-4 backdrop-blur-md" style={{ boxShadow: '0 10px 40px rgba(0, 240, 255, 0.1)' }}>
              <div className="container mx-auto px-4 flex flex-col space-y-2">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.name}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ 
                      x: 5, 
                      scale: 1.05,
                      textShadow: '0 0 8px rgba(0, 240, 255, 0.4)',
                    }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => scrollToSection(item.href)}
                    className="text-left text-gray-300 hover:text-white transition-all duration-300 py-3 px-4 rounded-lg hover:bg-gradient-to-r hover:from-neon-blue/10 hover:to-neon-purple/10 active:bg-gray-700/50 relative group"
                  >
                    <span className="relative z-10">{item.name}</span>
                    <motion.div
                      className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-neon-blue to-neon-purple rounded-r-full opacity-0 group-hover:opacity-100"
                      initial={{ scaleY: 0 }}
                      whileHover={{ scaleY: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar

