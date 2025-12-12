'use client'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'

const faqs = [
  {
    question: 'Do I need finance experience?',
    answer: 'No! This is beginner-friendly and focuses on mindset and behavior patterns, not complex financial strategies. If you\'ve ever felt stress or uncertainty around money, this is for you.',
  },
  {
    question: 'Is this "magic" or manifestation woo-woo?',
    answer: 'No. This is practical psychology and behavior change. You\'ll identify limiting beliefs, break patterns, and recondition through repetition—proven methods grounded in cognitive science and habit formation.',
  },
  {
    question: 'How do I receive the materials?',
    answer: 'Instant digital download immediately after purchase. You\'ll receive a PDF eBook, spreadsheet file (compatible with Google Sheets and Excel), and the 7-Day Protocol guide—all accessible on any device.',
  },
  {
    question: 'How much time does the 7-Day Protocol require?',
    answer: '10-15 minutes per day. It\'s designed to fit into a busy schedule while still creating meaningful shifts. Consistency matters more than duration.',
  },
  {
    question: 'What format is the spreadsheet?',
    answer: 'Excel (.xlsx) format, fully compatible with Microsoft Excel, Google Sheets, and other spreadsheet apps. No special software required.',
  },
  {
    question: 'What if it doesn\'t work for me?',
    answer: 'You have 7 days to try everything risk-free. If you don\'t find value or clarity, just request a refund—no questions asked.',
  },
]

export default function FAQ() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" ref={ref} className="relative py-20 md:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="gradient-text">Frequently Asked</span>
            <span className="text-white"> Questions</span>
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full glass-panel rounded-lg p-6 text-left hover:border-gold-500/40 transition-all duration-300"
              >
                <div className="flex items-start justify-between">
                  <h3 className="text-lg font-semibold text-white pr-8">
                    {faq.question}
                  </h3>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0 text-gold-400 text-2xl"
                  >
                    ↓
                  </motion.div>
                </div>

                <motion.div
                  initial={false}
                  animate={{
                    height: openIndex === index ? 'auto' : 0,
                    opacity: openIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="text-gray-400 mt-4 leading-relaxed">
                    {faq.answer}
                  </p>
                </motion.div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
