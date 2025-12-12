'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const painPoints = [
  'You earn... but it doesn\'t stick.',
  'You know what to do... but consistency disappears.',
  'Money triggers stress, guilt, or avoidance.',
]

const solutions = [
  {
    title: 'Awareness',
    description: 'Identify the hidden scripts running your money decisions',
    icon: '🔍',
  },
  {
    title: 'Detach',
    description: 'Break the emotional loops keeping you stuck',
    icon: '🔓',
  },
  {
    title: 'Recondition',
    description: 'Install new programming through proven repetition methods',
    icon: '⚡',
  },
]

export default function PainSolution() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative py-20 md:py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-gold-500 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Pain Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8">
            <span className="text-white">If your mind runs </span>
            <span className="gradient-text">scarcity scripts</span>
            <span className="text-white">, your money follows the script.</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {painPoints.map((pain, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                className="glass-panel p-6 rounded-lg"
              >
                <p className="text-gray-300 text-lg">{pain}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Solution Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              <span className="gradient-text">The Core Method:</span>
              <span className="text-white"> Awareness → Detach → Recondition</span>
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.6 + index * 0.15, duration: 0.5 }}
                className="relative group"
              >
                <div className="glass-panel p-8 rounded-xl hover:border-gold-500/50 transition-all duration-300 h-full">
                  <div className="text-5xl mb-4">{solution.icon}</div>
                  <h4 className="text-xl font-bold text-gold-400 mb-3">
                    {solution.title}
                  </h4>
                  <p className="text-gray-400">
                    {solution.description}
                  </p>
                </div>

                {/* Hover glow */}
                <div className="absolute inset-0 bg-gold-500/5 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 rounded-xl" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
