'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { BrainIcon } from './svg/Icons'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-dark-900/95 backdrop-blur-md border-b border-gold-500/20 shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <BrainIcon className="w-8 h-8 text-gold-500" />
            <span className="text-lg md:text-xl font-bold gradient-text">
              Hacking Your Mind
            </span>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('value')}
              className="text-gray-300 hover:text-gold-400 transition-colors"
            >
              What You Get
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className="text-gray-300 hover:text-gold-400 transition-colors"
            >
              Pricing
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-gray-300 hover:text-gold-400 transition-colors"
            >
              FAQ
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className="btn-primary text-sm px-6 py-2"
            >
              Get Started
            </button>
          </div>

          {/* Mobile CTA */}
          <div className="md:hidden">
            <button
              onClick={() => scrollToSection('pricing')}
              className="text-gold-400 font-semibold text-sm"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}
