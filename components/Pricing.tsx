'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { CheckIcon } from './svg/Icons'

const handlePurchase = (product: 'bundle' | 'ebook') => {
  console.log(`Purchase clicked: ${product}`)

  if (product === 'ebook') {
    window.open('https://pay.kiwify.com/DzJ8gq2', '_blank')
  } else {
    window.open('https://pay.kiwify.com/LnTfh75', '_blank')
  }
}

const pricingOptions = [
  {
    id: 'ebook',
    name: 'eBook Only',
    price: '$9.90',
    description: 'Essential guide to get started',
    popular: false,
    features: [
      { name: 'Complete eBook (80+ pages)', included: true },
      { name: 'Money Belief Tracker Spreadsheet', included: false },
      { name: '7-Day Protocol Guide', included: false },
      { name: 'Start Here Roadmap', included: false },
      { name: 'Instant Digital Access', included: true },
    ],
    cta: 'Get eBook',
  },
  {
    id: 'bundle',
    name: 'Complete Kit',
    price: '$19.90',
    description: 'Full system for transformation',
    popular: true,
    features: [
      { name: 'Complete eBook (80+ pages)', included: true },
      { name: 'Money Belief Tracker Spreadsheet', included: true },
      { name: '7-Day Protocol Guide', included: true },
      { name: 'Start Here Roadmap', included: true },
      { name: 'Instant Digital Access', included: true },
    ],
    cta: 'Get Complete Kit',
  },
]

export default function Pricing() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="pricing" ref={ref} className="relative py-20 md:py-32 bg-dark-800/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="gradient-text">Choose Your Path</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Start with the eBook, or get the complete system
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {pricingOptions.map((option, index) => (
            <motion.div
              key={option.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="relative"
            >
              {/* Popular badge */}
              {option.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                  <div className="bg-gradient-to-r from-gold-600 to-gold-400 text-dark-900 px-4 py-1 rounded-full text-sm font-bold">
                    MOST POPULAR
                  </div>
                </div>
              )}

              <div
                className={`glass-panel rounded-2xl p-8 h-full flex flex-col ${
                  option.popular
                    ? 'border-gold-500/60 shadow-lg shadow-gold-500/20'
                    : 'border-gold-500/20'
                }`}
              >
                {/* Header */}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {option.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">
                    {option.description}
                  </p>
                  <div className="text-5xl font-bold gradient-text mb-2">
                    {option.price}
                  </div>
                  <p className="text-sm text-gray-500">One-time payment</p>
                </div>

                {/* Features */}
                <div className="flex-grow mb-8">
                  <ul className="space-y-4">
                    {option.features.map((feature, i) => (
                      <li
                        key={i}
                        className={`flex items-start space-x-3 ${
                          !feature.included ? 'opacity-40' : ''
                        }`}
                      >
                        <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                          feature.included ? 'bg-gold-500/20' : 'bg-gray-700/20'
                        }`}>
                          {feature.included ? (
                            <CheckIcon className="text-gold-400 w-3 h-3" />
                          ) : (
                            <span className="text-gray-600 text-xs">✕</span>
                          )}
                        </div>
                        <span className="text-gray-300 text-sm">
                          {feature.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <button
                  onClick={() => handlePurchase(option.id as 'bundle' | 'ebook')}
                  className={`w-full ${
                    option.popular ? 'btn-primary' : 'btn-secondary'
                  } group`}
                >
                  <span className="flex items-center justify-center space-x-2">
                    <span>{option.cta}</span>
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </span>
                  {option.popular && (
                    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  )}
                </button>
              </div>

              {/* Glow effect for popular option */}
              {option.popular && (
                <motion.div
                  animate={{
                    opacity: [0.2, 0.4, 0.2],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute inset-0 bg-gold-500/20 blur-2xl -z-10 rounded-2xl"
                />
              )}
            </motion.div>
          ))}
        </div>

        {/* Value message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-xl text-gray-300">
            <span className="text-gold-400 font-bold">For +$10</span>, you get the full system—
            <span className="text-white font-semibold"> not just information.</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
