import { motion } from 'framer-motion'
import { GraduationCap, Code, BookOpen, Trophy, Target } from 'lucide-react'
import { useInView } from 'react-intersection-observer'

/**
 * About Me section with education and technologies
 * Features fade and slide animations on scroll
 */
const About = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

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

  const skillCategories = [
    {
      title: 'Programming',
      items: ['C++', 'Java', 'JavaScript', 'React'],
      gradient: 'from-purple-600 to-pink-600',
    },
    {
      title: 'Core Skills',
      items: ['Data Structures', 'Algorithms', 'DSA'],
      gradient: 'from-blue-600 to-indigo-600',
    },
    {
      title: 'Problem Solving',
      items: ['Competitive Coding', 'LeetCode', 'Codeforces'],
      gradient: 'from-blue-800 to-gray-700',
    },
    {
      title: 'Other Tools',
      items: ['Git', 'VS Code', 'Teamwork'],
      gradient: 'from-red-600 to-red-800',
    },
  ]

  return (
    <section
      id="about"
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
                About Me
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-purple mx-auto rounded-full" />
          </motion.div>

          {/* Main Content */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Introduction */}
            <motion.div variants={itemVariants} className="space-y-6">
              <motion.p 
                className="text-gray-300 text-base sm:text-lg leading-relaxed"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                I'm a passionate B.Tech student with a strong foundation in <span className="text-neon-blue font-semibold">C++</span>, <span className="text-neon-blue font-semibold">Data Structures</span>, and <span className="text-neon-blue font-semibold">Algorithms</span>. I love solving challenging problems and building efficient, scalable solutions. My journey is driven by curiosity and a desire to master core computer science concepts.
              </motion.p>
              
              {/* LeetCode Achievement */}
              <motion.div
                whileHover={{ scale: 1.02, y: -3 }}
                className="glass glass-hover rounded-xl p-4 border-l-4 border-neon-blue"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-neon-blue to-neon-purple rounded-lg">
                    <Trophy className="text-white" size={20} />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-lg">
                      🚀 I have solved <span className="text-neon-blue">300+ problems</span> on LeetCode!
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.p 
                className="text-gray-300 text-base sm:text-lg leading-relaxed"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                My expertise includes <span className="text-neon-purple font-semibold">C++</span> programming, <span className="text-neon-purple font-semibold">DSA</span>, and modern web technologies like <span className="text-neon-purple font-semibold">React</span> and <span className="text-neon-purple font-semibold">JavaScript</span>. I enjoy participating in coding competitions and constantly strive to improve my problem-solving skills.
              </motion.p>
            </motion.div>

            {/* Right: Education & Info Cards */}
            <motion.div variants={itemVariants} className="space-y-6">
              {/* Education Card */}
              <motion.div
                whileHover={{ scale: 1.02, y: -5, rotateX: 2 }}
                whileTap={{ scale: 0.98 }}
                className="glass glass-hover rounded-xl p-4 sm:p-6 cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-br from-neon-blue to-neon-purple rounded-lg">
                    <GraduationCap className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-white">Education</h3>
                    <p className="text-gray-300 mb-1">
                      <span className="font-semibold">B.Tech in Computer Science</span>
                    </p>
                    <p className="text-gray-400 text-sm">Sharda University • 2023 - Present</p>
                    <p className="text-gray-400 text-sm mt-2">Current CGPA: <span className="text-neon-blue font-semibold">8.3/10</span></p>
                  </div>
                </div>
              </motion.div>

              {/* Learning Card */}
              <motion.div
                whileHover={{ scale: 1.02, y: -5, rotateX: 2 }}
                whileTap={{ scale: 0.98 }}
                className="glass glass-hover rounded-xl p-4 sm:p-6 cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-br from-neon-purple to-neon-pink rounded-lg">
                    <BookOpen className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-white">Currently Learning</h3>
                    <p className="text-gray-300">
                      Advanced React patterns, System Design, Cloud Architecture, and
                      Machine Learning fundamentals.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Skills Grid - Card Layout */}
          <motion.div variants={itemVariants} className="mt-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              {skillCategories.map((category, index) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="rounded-2xl p-6 glass relative overflow-hidden"
                >
                  {/* Transparent gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-30 rounded-2xl`} />
                  
                  <h3 className="text-xl sm:text-2xl font-semibold text-white mb-4 relative z-10">
                    {category.title}
                  </h3>
                  <ul className="space-y-2 relative z-10">
                    {category.items.map((item, itemIndex) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: -10 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: index * 0.1 + itemIndex * 0.05 + 0.2 }}
                        className="text-white/95 text-base sm:text-lg font-normal"
                      >
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                  {/* Decorative overlay */}
                  <div className="absolute inset-0 bg-black/10 opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About

