'use client'
import { motion } from 'framer-motion'

export default function CircuitBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
      <svg
        className="w-full h-full"
        viewBox="0 0 1200 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Grid pattern */}
        <pattern
          id="grid"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 40 0 L 0 0 0 40"
            fill="none"
            stroke="rgba(212, 175, 55, 0.1)"
            strokeWidth="0.5"
          />
        </pattern>
        <rect width="1200" height="800" fill="url(#grid)" />

        {/* Circuit traces */}
        <g stroke="#D4AF37" strokeWidth="2" fill="none">
          {/* Horizontal lines */}
          <motion.path
            d="M 100 150 L 300 150 L 320 170 L 500 170"
            strokeDasharray="500"
            initial={{ strokeDashoffset: 500 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
          />
          <motion.path
            d="M 700 250 L 900 250 L 920 270 L 1100 270"
            strokeDasharray="500"
            initial={{ strokeDashoffset: 500 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 3, delay: 0.5, repeat: Infinity, repeatDelay: 2 }}
          />
          <motion.path
            d="M 200 450 L 400 450 L 420 430 L 600 430"
            strokeDasharray="500"
            initial={{ strokeDashoffset: 500 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 3, delay: 1, repeat: Infinity, repeatDelay: 2 }}
          />

          {/* Vertical lines */}
          <motion.path
            d="M 350 100 L 350 250 L 370 270 L 370 400"
            strokeDasharray="400"
            initial={{ strokeDashoffset: 400 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 2.5, delay: 1.5, repeat: Infinity, repeatDelay: 2 }}
          />
          <motion.path
            d="M 850 200 L 850 350 L 870 370 L 870 500"
            strokeDasharray="400"
            initial={{ strokeDashoffset: 400 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 2.5, delay: 2, repeat: Infinity, repeatDelay: 2 }}
          />
        </g>

        {/* Circuit nodes */}
        {[
          { cx: 300, cy: 150 },
          { cx: 500, cy: 170 },
          { cx: 900, cy: 250 },
          { cx: 400, cy: 450 },
          { cx: 350, cy: 250 },
          { cx: 850, cy: 350 },
        ].map((node, i) => (
          <g key={i}>
            <circle cx={node.cx} cy={node.cy} r="5" fill="#D4AF37" />
            <motion.circle
              cx={node.cx}
              cy={node.cy}
              r="8"
              fill="none"
              stroke="#FFB700"
              strokeWidth="1"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1.5, opacity: [0, 1, 0] }}
              transition={{ duration: 2, delay: i * 0.3, repeat: Infinity, repeatDelay: 1 }}
            />
          </g>
        ))}

        {/* Floating particles */}
        {[...Array(15)].map((_, i) => (
          <motion.circle
            key={`bg-particle-${i}`}
            r="1.5"
            fill="#FFB700"
            initial={{
              cx: Math.random() * 1200,
              cy: Math.random() * 800,
              opacity: 0,
            }}
            animate={{
              cy: [null, Math.random() * 800],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 5 + Math.random() * 3,
              delay: Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>
    </div>
  )
}
