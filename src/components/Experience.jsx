import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Briefcase, Award, Trophy, Calendar } from 'lucide-react'

/**
 * Experience/Achievements section with vertical animated timeline
 * Features internships, certifications, and hackathons
 */
const Experience = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const experiences = [
    {
      type: 'hackathon',
      title: '6th Technovation – Hackathon',
      company: 'Sharda University',
      location: 'Sharda University',
      period: 'February 2024',
      description:
        'Designed and developed a working IoT prototype using ESP32 for real-time accident detection and vehicle pollution monitoring.',
      icon: Trophy,
      color: 'from-neon-pink to-purple-500',
    },
    {
      type: 'hackathon',
      title: 'Smart India Hackathon (SIH) – Internal Finalist',
      company: 'Sharda University',
      location: 'Sharda University',
      period: 'September 2025',
      description:
        'Developed a Disaster Management platform with SOS features using the MERN stack and worked as a Frontend Developer, building responsive and user-friendly emergency interfaces.',
      icon: Trophy,
      color: 'from-neon-pink to-purple-500',
    },
    {
      type: 'internship',
      title: 'Full Stack Development Bootcamp Trainee',
      company: '6-Week Intensive Program',
      location: 'Online',
      period: 'May 2025 - June 2025',
      description:
        'Completed structured training in Full Stack Development (HTML, CSS, JavaScript, React, Node.js). Strengthened Data Structures & Algorithms fundamentals, practiced coding problems for interview readiness, gained exposure to REST APIs and backend integration, and improved aptitude and soft skills including communication, teamwork and presentation.',
      icon: Briefcase,
      color: 'from-neon-blue to-cyan-500',
    },
    {
      type: 'certification',
      title: 'Java Core Foundation Certification',
      company: 'Oracle',
      location: 'Online',
      period: 'November 2024',
      description:
        'Earned certification demonstrating foundational knowledge of Java core concepts and programming principles.',
      icon: Award,
      color: 'from-neon-purple to-pink-500',
    },
    {
      type: 'certification',
      title: 'The Complete Full Stack Web Development Bootcamp',
      company: 'Udemy',
      location: 'Online',
      period: 'July 2024',
      description:
        'Completed comprehensive Full Stack Web Development course covering frontend and backend technologies, best practices, and real-world project development.',
      icon: Award,
      color: 'from-neon-purple to-pink-500',
    },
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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        type: 'spring',
        stiffness: 100,
      },
    },
  }

  return (
    <section
      id="experience"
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
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="section-title-fluid font-bold mb-4">
              <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
                Experience & Achievements
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto rounded-full" />
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-neon-blue via-neon-purple to-neon-pink transform md:-translate-x-1/2" />

            {/* Timeline Items */}
            <div className="space-y-12">
              {experiences.map((exp, index) => {
                const Icon = exp.icon
                const isEven = index % 2 === 0

                return (
                  <motion.div
                    key={`${exp.type}-${index}`}
                    variants={itemVariants}
                    className={`relative flex flex-col md:items-center gap-6 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  >
                    {/* Timeline Dot */}
                    <motion.div 
                      className="relative z-10 flex-shrink-0"
                      whileHover={{ scale: 1.1 }}
                    >
                      <div
                        className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br ${exp.color} flex items-center justify-center shadow-lg`}
                      >
                        <Icon className="text-white" size={20} />
                      </div>
                      {/* Pulse animation */}
                      <motion.div
                        className={`absolute inset-0 rounded-full bg-gradient-to-br ${exp.color}`}
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.5, 0, 0.5],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: index * 0.3,
                        }}
                      />
                    </motion.div>

                    {/* Content Card */}
                    <motion.div
                      whileHover={{ 
                        scale: 1.02, 
                        y: -5,
                        rotateX: 2,
                      }}
                      whileTap={{ scale: 0.98 }}
                      className={`flex-1 glass glass-hover rounded-xl p-4 sm:p-6 cursor-pointer ${
                        isEven ? 'md:mr-auto md:max-w-[45%]' : 'md:ml-auto md:max-w-[45%]'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-white mb-1">{exp.title}</h3>
                          <p className="text-neon-blue font-semibold">{exp.company}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                        <div className="flex items-center gap-1">
                          <Calendar size={14} />
                          <span>{exp.period}</span>
                        </div>
                        <span>•</span>
                        <span>{exp.location}</span>
                      </div>

                      <p className="text-gray-300 leading-relaxed">{exp.description}</p>

                      {/* Type Badge */}
                      <div className="mt-4">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${exp.color} text-white`}
                        >
                          {exp.type.charAt(0).toUpperCase() + exp.type.slice(1)}
                        </span>
                      </div>
                    </motion.div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience

