import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, Send, Github, Linkedin, Twitter, MessageCircle } from 'lucide-react'
// Using direct fetch to Formspree; no external Formspree lib required

/**
 * Contact section with animated form and social links
 * Features smooth animations on form interactions
 */
const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [succeeded, setSucceeded] = useState(false)

  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

  // Handler for form fields
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  // Submit to Formspree endpoint
  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const res = await fetch('https://formspree.io/f/mkoowevb', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await res.json()
      if (res.ok) {
        setSucceeded(true)
        setFormData({ name: '', email: '', message: '' })
      } else {
        console.error('Formspree error', data)
        alert(data?.error || 'Failed to send message')
      }
    } catch (err) {
      console.error(err)
      alert('Failed to send message. Please try again later.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const socialLinks = [
    { icon: Github, href: 'https://github.com/SahilVijaySingh28', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/sahil-vijay-singh-897242285/', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:sahilvijaysingh28@gmail.com', label: 'Email' },
    { icon: MessageCircle, href: 'https://www.instagram.com/btwitxsahil/', label: 'Instagram' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  return (
    <section
      id="contact"
      ref={ref}
      className="py-20 md:py-32 relative"
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h2 className="section-title-fluid font-bold mb-4">
              <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
                Get In Touch
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto rounded-full mb-4" />
            <p className="text-gray-400 text-base max-w-2xl mx-auto">
              I'm open to opportunities and collaborations — send a message and I'll respond shortly.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Left: Contact Info */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
                  <MessageCircle className="text-neon-blue" size={28} />
                  Let's Connect
                </h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Whether you have a question, want to collaborate, or want to chat about a project,
                  drop a message and I’ll get back to you soon.
                </p>
              </div>

              {/* Social Links */}
              <div>
                <h4 className="text-lg font-semibold mb-3 text-white">Find me on</h4>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => {
                    const Icon = social.icon
                    return (
                      <motion.a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center gap-2 px-3 py-2 bg-gray-800 rounded-md"
                      >
                        <Icon className="text-gray-400" size={20} />
                        <span className="text-gray-300 text-sm">{social.label}</span>
                      </motion.a>
                    )
                  })}
                </div>
              </div>

              {/* Email Direct */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="glass glass-hover p-6 rounded-xl"
              >
                <Mail className="text-neon-blue mb-3" size={28} />
                <h4 className="text-lg font-semibold mb-2 text-white">Email</h4>
                <a
                  href="mailto:your.email@example.com"
                  className="text-gray-300 hover:text-neon-blue transition-colors"
                >
                  sahilvijaysingh28.@email.com
                </a>
              </motion.div>
            </motion.div>

            {/* Right: Contact Form */}
            <motion.div variants={itemVariants} className="card">
              {succeeded ? (
                <div className="p-8 text-center">
                  <h3 className="text-2xl font-bold mb-2">Thanks — I received your message!</h3>
                  <p className="text-gray-400">I'll reply within 24–48 hours. Thanks for reaching out!</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 }}
                >
                  <label htmlFor="name" className="block text-gray-300 mb-2 font-medium">
                    Name
                  </label>
                  <motion.input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    whileFocus={{ scale: 1.02, borderColor: "rgba(0, 240, 255, 1)" }}
                    className="w-full px-4 py-3 rounded-md bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-neon-blue transition-all"
                    placeholder="Your Name"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 }}
                >
                  <label htmlFor="email" className="block text-gray-300 mb-2 font-medium">
                    Email
                  </label>
                  <motion.input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    whileFocus={{ scale: 1.02, borderColor: "rgba(0, 240, 255, 1)" }}
                    className="w-full px-4 py-3 rounded-md bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-neon-blue transition-all"
                    placeholder="your.email@example.com"
                  />
                  
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 }}
                >
                  <label htmlFor="message" className="block text-gray-300 mb-2 font-medium">
                    Message
                  </label>
                  <motion.textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    whileFocus={{ scale: 1.01, borderColor: "rgba(0, 240, 255, 1)" }}
                    className="w-full px-4 py-3 rounded-md bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-neon-blue transition-all resize-none"
                    placeholder="Your message here..."
                  />
                  
                </motion.div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 0 30px rgba(0, 240, 255, 0.5)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full btn btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact

