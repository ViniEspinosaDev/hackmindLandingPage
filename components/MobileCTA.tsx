'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const handleCTAClick = (product: 'bundle' | 'ebook') => {
  console.log(`Mobile CTA clicked: ${product}`)

  if (product === 'ebook') {
    window.open('https://pay.kiwify.com/DzJ8gq2', '_blank')
  } else {
    window.open('https://pay.kiwify.com/LnTfh75', '_blank')
  }
}

export default function MobileCTA() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show CTA after scrolling past hero (roughly 100vh)
      setIsVisible(window.scrollY > window.innerHeight * 0.5)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
        >
          <div className="bg-dark-900/95 backdrop-blur-lg border-t border-gold-500/20 p-4 shadow-2xl">
            <div className="flex items-center justify-between gap-3">
              {/* Primary CTA */}
              <button
                onClick={() => handleCTAClick('bundle')}
                className="btn-primary flex-1 text-sm py-3 px-4"
              >
                Get Kit $19.90
              </button>

              {/* Secondary link */}
              <button
                onClick={() => handleCTAClick('ebook')}
                className="text-gold-400 text-sm font-semibold whitespace-nowrap"
              >
                eBook $9.90
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
