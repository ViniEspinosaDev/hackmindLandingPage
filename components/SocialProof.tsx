'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const experiences = [
  {
    title: 'More awareness of spending triggers',
    description: 'Readers report catching themselves in the moment and making conscious choices.',
    color: 'from-gold-500/20 to-amber-glow/20',
  },
  {
    title: 'Less guilt, more control',
    description: 'A calmer, more empowered relationship with financial decisions.',
    color: 'from-amber-glow/20 to-gold-400/20',
  },
  {
    title: 'Consistency becomes easier',
    description: 'Repetition-based methods help new patterns stick naturally.',
    color: 'from-gold-400/20 to-gold-600/20',
  },
  {
    title: 'A calmer relationship with money',
    description: 'Less stress, avoidance, and emotional reactivity around finances.',
    color: 'from-gold-600/20 to-gold-500/20',
  },
]

export default function SocialProof() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative py-20 md:py-32 bg-dark-800/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-white">What readers </span>
            <span className="gradient-text">typically experience</span>
          </h2>
          <p className="text-gray-500 text-sm max-w-2xl mx-auto mt-4">
            Preview / Example outcomes based on method implementation
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="relative group"
            >
              <div className="glass-panel rounded-xl p-6 md:p-8 h-full hover:border-gold-500/40 transition-all duration-300">
                <h3 className="text-xl font-bold text-white mb-3">
                  {exp.title}
                </h3>
                <p className="text-gray-400">
                  {exp.description}
                </p>
              </div>

              {/* Gradient glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${exp.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl -z-10 blur-xl`} />
            </motion.div>
          ))}
        </div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-sm text-gray-500 italic">
            Results vary and depend on individual application, consistency, and existing habits.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
