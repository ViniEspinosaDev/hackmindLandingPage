'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { CheckIcon } from './svg/Icons'

const benefits = [
  'Identify hidden money beliefs shaping daily decisions',
  'Break self-sabotage loops and rewrite the story',
  'Build repetition routines that actually stick',
  'Install empowering scripts (mindset + action)',
  'Create a stable "prosperity default" over time',
]

export default function Benefits() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative py-20 md:py-32 bg-dark-800/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-white">Inside the eBook, </span>
            <span className="gradient-text">you&apos;ll learn to:</span>
          </h2>
        </motion.div>

        <div className="space-y-4">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-panel p-6 rounded-lg flex items-start space-x-4 group hover:border-gold-500/40 transition-all duration-300"
            >
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gold-500/20 flex items-center justify-center group-hover:bg-gold-500/30 transition-colors">
                <CheckIcon className="text-gold-400 w-4 h-4" />
              </div>
              <p className="text-lg text-gray-300 group-hover:text-white transition-colors">
                {benefit}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
