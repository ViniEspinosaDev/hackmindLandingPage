'use client'
import { BrainIcon } from './svg/Icons'

export default function Footer() {
  return (
    <footer className="relative border-t border-gold-500/10 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <BrainIcon className="w-8 h-8 text-gold-500" />
              <span className="text-lg font-bold gradient-text">
                Hacking Your Mind
              </span>
            </div>
            <p className="text-gray-500 text-sm">
              Practical tools to transform your money mindset and build lasting prosperity patterns.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#value" className="text-gray-400 hover:text-gold-400 transition-colors text-sm">
                  What You Get
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-gray-400 hover:text-gold-400 transition-colors text-sm">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#faq" className="text-gray-400 hover:text-gold-400 transition-colors text-sm">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors text-sm">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors text-sm">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors text-sm">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gold-500/10 pt-8 space-y-4">
          <p className="text-xs text-gray-500 text-center">
            <strong>Disclaimer:</strong> This product is educational. Results vary and depend on individual actions, consistency, and existing habits.
            No financial outcomes are guaranteed.
          </p>
          <p className="text-xs text-gray-600 text-center">
            © {new Date().getFullYear()} Hacking Your Mind. All rights reserved.
          </p>
        </div>
      </div>

      {/* Easter egg: 888 */}
      <div className="absolute bottom-4 right-4 text-gold-500/5 text-xs font-mono select-none">
        888
      </div>
    </footer>
  )
}
