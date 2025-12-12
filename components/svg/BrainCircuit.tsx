'use client'
import { motion } from 'framer-motion'

export default function BrainCircuit() {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      {/* Brain outline with circuit elements */}
      <motion.path
        d="M200 80 C250 80, 280 100, 290 130 C300 160, 295 190, 280 210 C290 230, 285 260, 270 280 C250 305, 220 315, 200 315 C180 315, 150 305, 130 280 C115 260, 110 230, 120 210 C105 190, 100 160, 110 130 C120 100, 150 80, 200 80 Z"
        stroke="url(#goldGradient)"
        strokeWidth="2"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />

      {/* Circuit paths - animated */}
      <motion.path
        d="M200 80 L200 60 M200 315 L200 340 M110 130 L85 115 M290 130 L315 115 M130 280 L110 300 M270 280 L290 300"
        stroke="url(#goldGradient)"
        strokeWidth="2"
        strokeDasharray="5,5"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.5 }}
      />

      {/* Circuit nodes */}
      {[
        { cx: 200, cy: 80 },
        { cx: 290, cy: 130 },
        { cx: 280, cy: 210 },
        { cx: 270, cy: 280 },
        { cx: 200, cy: 315 },
        { cx: 130, cy: 280 },
        { cx: 120, cy: 210 },
        { cx: 110, cy: 130 },
      ].map((node, i) => (
        <motion.circle
          key={i}
          cx={node.cx}
          cy={node.cy}
          r="4"
          fill="#D4AF37"
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.2, 1] }}
          transition={{ duration: 0.5, delay: 1 + i * 0.1 }}
        />
      ))}

      {/* Inner neural connections */}
      <motion.g
        stroke="url(#goldGradientFaint)"
        strokeWidth="1"
        opacity="0.6"
      >
        <motion.path
          d="M150 150 Q200 180 250 150"
          fill="none"
          strokeDasharray="200"
          strokeDashoffset="200"
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 2, delay: 1.5, repeat: Infinity, repeatDelay: 1 }}
        />
        <motion.path
          d="M160 200 Q200 220 240 200"
          fill="none"
          strokeDasharray="200"
          strokeDashoffset="200"
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 2, delay: 2, repeat: Infinity, repeatDelay: 1 }}
        />
        <motion.path
          d="M170 250 Q200 270 230 250"
          fill="none"
          strokeDasharray="200"
          strokeDashoffset="200"
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 2, delay: 2.5, repeat: Infinity, repeatDelay: 1 }}
        />
      </motion.g>

      {/* Glowing particles */}
      {[...Array(8)].map((_, i) => (
        <motion.circle
          key={`particle-${i}`}
          r="2"
          fill="#FFB700"
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 1, 0],
            cx: [200, 200 + Math.cos(i * Math.PI / 4) * 80],
            cy: [200, 200 + Math.sin(i * Math.PI / 4) * 80],
          }}
          transition={{
            duration: 3,
            delay: i * 0.3,
            repeat: Infinity,
            repeatDelay: 1,
          }}
        />
      ))}

      {/* Gradients */}
      <defs>
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D4AF37" />
          <stop offset="50%" stopColor="#E8C547" />
          <stop offset="100%" stopColor="#FFB700" />
        </linearGradient>
        <linearGradient id="goldGradientFaint" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#FFB700" stopOpacity="0.6" />
        </linearGradient>
      </defs>
    </svg>
  )
}
