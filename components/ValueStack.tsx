'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { BookIcon, SpreadsheetIcon, CalendarIcon } from './svg/Icons'

const valueItems = [
  {
    icon: BookIcon,
    title: 'Complete eBook',
    description: 'Deep-dive guide covering belief identification, detachment techniques, and reconditioning protocols',
    features: ['80+ pages', 'Actionable exercises', 'Real-world examples'],
  },
  {
    icon: SpreadsheetIcon,
    title: 'Money Belief Tracker',
    description: 'Interactive spreadsheet to map your patterns, track triggers, and measure progress',
    features: ['Pre-built templates', 'Progress tracking', 'Google Sheets/Excel'],
  },
  {
    icon: CalendarIcon,
    title: '7-Day Protocol',
    description: 'Step-by-step daily routine to install new patterns and build consistency',
    features: ['10-15 min/day', 'Guided prompts', 'Habit formation'],
  },
]

export default function ValueStack() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="value" ref={ref} className="relative py-20 md:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 blur-[120px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="gradient-text">What You Get</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A complete system designed to create lasting change
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {valueItems.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="relative group"
              >
                <div className="glass-panel p-8 rounded-2xl h-full hover:border-gold-500/50 transition-all duration-300">
                  {/* Icon */}
                  <div className="mb-6">
                    <div className="w-16 h-16 rounded-xl bg-gold-500/10 flex items-center justify-center group-hover:bg-gold-500/20 transition-colors">
                      <Icon className="text-gold-400 w-8 h-8" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 mb-6">
                    {item.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {item.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-sm text-gray-500">
                        <span className="w-1 h-1 bg-gold-500 rounded-full mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Glow effect on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-gold-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl -z-10 blur-xl"
                />
              </motion.div>
            )
          })}
        </div>

        {/* Bottom message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-xl text-gray-400">
            <span className="text-gold-400 font-semibold">Everything</span> works together as a system—
            <br className="hidden md:block" />
            not just information, but a complete transformation toolkit.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
