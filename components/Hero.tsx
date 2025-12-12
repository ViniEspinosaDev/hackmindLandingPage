'use client'
import { motion } from 'framer-motion'
import BrainCircuit from './svg/BrainCircuit'
import CircuitBackground from './svg/CircuitBackground'
import { DownloadIcon, LockIcon, ShieldCheckIcon } from './svg/Icons'

const handleCTAClick = (product: 'bundle' | 'ebook') => {
  // Analytics placeholder
  console.log(`CTA clicked: ${product}`)

  if (product === 'ebook') {
    window.open('https://pay.kiwify.com/DzJ8gq2', '_blank')
  } else {
    window.open('https://pay.kiwify.com/LnTfh75', '_blank')
  }
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background */}
      <CircuitBackground />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-900/50 to-dark-900 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Headline */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
              >
                <span className="gradient-text">Hacking Your Mind</span>
                <br />
                <span className="text-white">to Manifest Money</span>
                <br />
                <span className="text-white">Easily</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl md:text-2xl text-gray-300"
              >
                Turn your mind into your greatest asset—then let your bank account follow.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-base md:text-lg text-gray-400"
              >
                A practical guide to identify money beliefs, break limiting patterns, and install
                empowering &quot;money programming&quot; through repetition-based reconditioning.
              </motion.p>
            </div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="space-y-4"
            >
              {/* Primary CTA */}
              <button
                onClick={() => handleCTAClick('bundle')}
                className="w-full md:w-auto btn-primary group"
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
              </button>
              <p className="text-sm text-gray-400 md:pl-8">
                eBook + Spreadsheet + 7-Day Protocol • Instant access
              </p>

              {/* Secondary CTA */}
              <button
                onClick={() => handleCTAClick('ebook')}
                className="w-full md:w-auto btn-secondary group"
              >
                <span>Get the eBook Only ($9.90)</span>
                <div className="absolute inset-0 -z-10 bg-gold-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
              <p className="text-sm text-gray-400 md:pl-8">
                Instant download • Secure checkout
              </p>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex flex-wrap gap-6 pt-4"
            >
              <div className="flex items-center space-x-2 text-gray-400">
                <DownloadIcon className="text-gold-500" />
                <span className="text-sm">Instant Download</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <LockIcon className="text-gold-500" />
                <span className="text-sm">Secure Checkout</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <ShieldCheckIcon className="text-gold-500" />
                <span className="text-sm">7-Day Guarantee</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative hidden md:block"
          >
            <div className="relative w-full max-w-md mx-auto">
              {/* Glow effect */}
              <motion.div
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                  scale: [1, 1.05, 1],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute inset-0 bg-gold-500/20 blur-3xl rounded-full"
              />

              {/* Brain circuit illustration */}
              <BrainCircuit />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-900 to-transparent pointer-events-none" />
    </section>
  )
}
