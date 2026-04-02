import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  Code,
  Target,
  Users,
} from 'lucide-react'

/**
 * Skills section with animated cards and hover glow effects
 * Organized by Frontend, Backend, and Tools categories
 */
const Skills = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  const skillCategories = [
    {
      title: 'Programming Languages & LeetCode Experience',
      icon: Code,
      color: 'from-pink-500 to-purple-600',
      skills: [
        { name: 'Java', level: 90 },
        { name: 'TypeScript', level: 85 },
        { name: 'JavaScript', level: 85 },
        { name: 'Python', level: 75 },
        { name: 'LeetCode (300+)', level: 100 },
      ],
    },
    {
      title: 'Core Computer Science & Problem Solving',
      icon: Target,
      color: 'from-blue-400 to-blue-600',
      skills: [
        { name: 'Data Structures', level: 90 },
        { name: 'Algorithms', level: 85 },
        { name: 'Competitive Coding', level: 85 },
        { name: 'LeetCode', level: 80 },
      ],
    },
    {
      title: 'Tools & Soft Skills',
      icon: Users,
      color: 'from-green-400 to-green-600',
      skills: [
        { name: 'Git', level: 90 },
        { name: 'VS Code', level: 90 },
        { name: 'Teamwork', level: 90 },
        { name: 'Communication', level: 90 },
      ],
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

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        type: 'spring',
        stiffness: 100,
      },
    },
  }

  return (
    <section
      id="skills"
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
          <motion.div variants={cardVariants} className="text-center mb-16">
            <h2 className="section-title-fluid font-bold mb-4">
              <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
                Skills
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto rounded-full" />
          </motion.div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => {
              const Icon = category.icon
              return (
                <motion.div
                  key={category.title}
                  variants={cardVariants}
                  whileHover={{ 
                    y: -10, 
                    scale: 1.02,
                    rotateX: 2,
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="glass glass-hover rounded-2xl p-4 sm:p-6 relative overflow-hidden group cursor-pointer"
                >
                  {/* Gradient background on hover */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                  />

                  {/* Icon */}
                  <div className="relative z-10 mb-6">
                    <div className={`inline-flex p-4 bg-gradient-to-br ${category.color} rounded-xl`}>
                      <Icon className="text-white" size={32} />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold mb-6 text-white relative z-10">
                    {category.title}
                  </h3>

                  {/* Skills List */}
                  <div className="space-y-4 relative z-10">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: categoryIndex * 0.2 + skillIndex * 0.1 }}
                      >
                        <div className="mb-2">
                          <span className="text-gray-300 font-medium">{skill.name}</span>
                        </div>
                        <div className="h-2 sm:h-2.5 bg-gray-700 rounded-full overflow-hidden relative">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={inView ? { width: `${skill.level}%` } : {}}
                            transition={{
                              delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.3,
                              duration: 1,
                              ease: 'easeOut',
                            }}
                            className={`h-full bg-gradient-to-r ${category.color} rounded-full relative`}
                            whileHover={{ scaleY: 1.2 }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills

