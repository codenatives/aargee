"use client";

import { motion } from "framer-motion";

export default function HeroIllustration() {
  return (
    <div className="relative w-full max-w-lg mx-auto">
      <motion.svg
        viewBox="0 0 500 500"
        fill="none"
        className="w-full h-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Central brain/AI node */}
        <motion.circle
          cx="250"
          cy="250"
          r="60"
          stroke="url(#hero-grad)"
          strokeWidth="2"
          fill="url(#hero-grad)"
          fillOpacity="0.05"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
        <motion.circle
          cx="250"
          cy="250"
          r="90"
          stroke="url(#hero-grad)"
          strokeWidth="1"
          strokeDasharray="8 4"
          fillOpacity="0"
          className="pulse-ring"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        />
        <motion.circle
          cx="250"
          cy="250"
          r="120"
          stroke="url(#hero-grad)"
          strokeWidth="0.5"
          strokeDasharray="4 8"
          fillOpacity="0"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        />

        {/* Neural network nodes */}
        {[
          { cx: 150, cy: 150, r: 20 },
          { cx: 350, cy: 150, r: 18 },
          { cx: 130, cy: 300, r: 16 },
          { cx: 370, cy: 300, r: 22 },
          { cx: 200, cy: 400, r: 14 },
          { cx: 300, cy: 400, r: 17 },
          { cx: 100, cy: 200, r: 12 },
          { cx: 400, cy: 200, r: 15 },
        ].map((node, i) => (
          <motion.g key={i}>
            <motion.line
              x1="250"
              y1="250"
              x2={node.cx}
              y2={node.cy}
              stroke="url(#hero-grad)"
              strokeWidth="0.8"
              strokeOpacity="0.3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.8 + i * 0.1 }}
            />
            <motion.circle
              cx={node.cx}
              cy={node.cy}
              r={node.r}
              stroke="url(#hero-grad)"
              strokeWidth="1.5"
              fill="url(#hero-grad)"
              fillOpacity="0.08"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 1 + i * 0.1 }}
            />
            <motion.circle
              cx={node.cx}
              cy={node.cy}
              r={node.r * 0.4}
              fill="url(#hero-grad)"
              fillOpacity="0.5"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4, delay: 1.2 + i * 0.1 }}
            />
          </motion.g>
        ))}

        {/* Central AI text/icon */}
        <motion.text
          x="250"
          y="255"
          textAnchor="middle"
          dominantBaseline="central"
          fill="url(#hero-grad)"
          fontSize="24"
          fontWeight="bold"
          fontFamily="Inter, sans-serif"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          AI
        </motion.text>

        {/* Data flow particles */}
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.circle
            key={`particle-${i}`}
            r="3"
            fill="#00E5FF"
            fillOpacity="0.8"
            initial={{ cx: 250, cy: 250 }}
            animate={{
              cx: [250, 150 + i * 60, 250],
              cy: [250, 100 + i * 80, 250],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.6,
              ease: "easeInOut",
            }}
          />
        ))}

        <defs>
          <linearGradient id="hero-grad" x1="100" y1="100" x2="400" y2="400" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00E5FF" />
            <stop offset="1" stopColor="#00b8cc" />
          </linearGradient>
        </defs>
      </motion.svg>
    </div>
  );
}
