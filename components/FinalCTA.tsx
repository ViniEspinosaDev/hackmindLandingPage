'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const handleCTAClick = (product: 'bundle' | 'ebook') => {
  console.log(`Final CTA clicked: ${product}`)

  if (product === 'ebook') {
    window.open('https://pay.kiwify.com/DzJ8gq2', '_blank')
  } else {
    window.open('https://pay.kiwify.com/LnTfh75', '_blank')
  }
}

export default function FinalCTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative py-20 md:py-32 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800/50 to-dark-900" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold-500/20 blur-[150px] rounded-full" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          {/* Headline */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            <span className="gradient-text">Rewrite the script.</span>
            <br />
            <span className="text-white">Build the system.</span>
            <br />
            <span className="text-white">Start today.</span>
          </h2>

          {/* Supporting text */}
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Your mind is programmable. Your money patterns are learnable.
            <br className="hidden md:block" />
            Everything you need is one click away.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <motion.button
              onClick={() => handleCTAClick('bundle')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary group w-full sm:w-auto"
            >
              <span className="flex items-center justify-center space-x-2">
                <span>Get the Complete Kit ($19.90)</span>
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </span>
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </motion.button>

            <motion.button
              onClick={() => handleCTAClick('ebook')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary group w-full sm:w-auto"
            >
              <span>Get the eBook Only ($9.90)</span>
              <div className="absolute inset-0 -z-10 bg-gold-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.button>
          </div>

          {/* Trust line */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-sm text-gray-500 pt-4"
          >
            Instant access • Secure checkout • 7-day money-back guarantee
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
