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
      type: 'internship',
      title: 'Software Development Intern',
      company: 'Tech Company Inc.',
      location: 'Remote',
      period: 'Summer 2024',
      description:
        'Worked on frontend development using React.js, collaborated with senior developers on feature implementation, and participated in code reviews. Gained experience in agile methodologies and version control.',
      icon: Briefcase,
      color: 'from-neon-blue to-cyan-500',
    },
    {
      type: 'certification',
      title: 'AWS Certified Cloud Practitioner',
      company: 'Amazon Web Services',
      location: 'Online',
      period: 'Spring 2024',
      description:
        'Earned certification demonstrating foundational knowledge of AWS cloud services, architecture, and best practices.',
      icon: Award,
      color: 'from-neon-purple to-pink-500',
    },
    {
      type: 'hackathon',
      title: '1st Place - University Hackathon',
      company: 'Tech Innovation Challenge',
      location: 'University Campus',
      period: 'Fall 2023',
      description:
        'Led a team of 4 developers to build a real-time collaboration tool. Implemented WebSocket connections, real-time synchronization, and won first place among 30+ teams.',
      icon: Trophy,
      color: 'from-neon-pink to-purple-500',
    },
    {
      type: 'certification',
      title: 'Meta Frontend Developer Certificate',
      company: 'Meta (Coursera)',
      location: 'Online',
      period: 'Winter 2023',
      description:
        'Completed comprehensive frontend development course covering React, JavaScript, HTML/CSS, and modern web development practices.',
      icon: Award,
      color: 'from-neon-purple to-pink-500',
    },
    {
      type: 'internship',
      title: 'Web Development Intern',
      company: 'StartupXYZ',
      location: 'Hybrid',
      period: 'Summer 2023',
      description:
        'Developed responsive web applications, worked with REST APIs, and contributed to database design. Improved application performance by 30% through optimization techniques.',
      icon: Briefcase,
      color: 'from-neon-blue to-cyan-500',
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

