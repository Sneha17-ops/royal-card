import React from 'react';
import { motion } from 'framer-motion';

/** Slow-motion swaying iridescent Peacock Feather (Mayur Pankh) SVG */
export function AnimatedPeacockFeather({
  size = 86,
  angle = -18,
  flip = false,
  className = '',
  style = {},
}) {
  return (
    <motion.svg
      viewBox="0 0 90 150"
      fill="none"
      width={size * 0.6}
      height={size}
      className={className}
      aria-hidden="true"
      style={{
        transformOrigin: '50% 92%',
        display: 'block',
        ...style,
      }}
      animate={{ rotate: [angle - 3.5, angle + 3.5, angle - 3.5] }}
      transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <g transform={flip ? 'translate(90 0) scale(-1 1)' : undefined}>
        {/* Fine gold quill */}
        <path
          d="M45 144 Q42 86 46 18"
          stroke="#F5D37E"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        {/* Emerald-turquoise silky plume barbs */}
        <path
          d="M45 126 C18 98 10 56 26 22 C36 6 54 6 64 22 C80 56 72 98 45 126Z"
          fill="url(#mayurBarbGrad)"
          opacity="0.88"
        />
        <path
          d="M45 118 C26 94 22 60 32 30 C39 14 51 14 58 30 C68 60 64 94 45 118Z"
          fill="url(#mayurInnerGrad)"
          opacity="0.85"
        />
        {/* Peacock eye (ocellus) */}
        <ellipse cx="45" cy="40" rx="16" ry="20" fill="#D99E34" />
        <ellipse cx="45" cy="42" rx="12.5" ry="15.5" fill="#18A895" />
        <ellipse cx="45" cy="44" rx="8.5" ry="10.5" fill="#0D4E9E" />
        <ellipse cx="45" cy="45.5" rx="5.2" ry="6.4" fill="#051830" />
        <circle cx="42.5" cy="41.5" r="2.2" fill="#FFF7DA" opacity="0.92" />
      </g>
      <defs>
        <linearGradient id="mayurBarbGrad" x1="15" y1="120" x2="75" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#09403F" />
          <stop offset="50%" stopColor="#168D84" />
          <stop offset="100%" stopColor="#5BE2CE" />
        </linearGradient>
        <linearGradient id="mayurInnerGrad" x1="25" y1="110" x2="65" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0B5A68" />
          <stop offset="100%" stopColor="#35C6B4" />
        </linearGradient>
      </defs>
    </motion.svg>
  );
}

/** Graceful Twin Royal Peacocks crest framing a golden lotus */
export function PeacockPairCrest({ width = 160 }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        width,
        margin: '0 auto 6px',
      }}
    >
      <AnimatedPeacockFeather size={62} angle={-38} />
      <svg viewBox="0 0 64 40" width="44" height="28" fill="none">
        <path
          d="M32 4c4.5 7 7 14 7 20-3.5-1.4-5.6-1.4-7-1.4s-3.5 0-7 1.4C25 18 27.5 11 32 4Z"
          fill="#F6D986"
        />
        <path
          d="M21 25C13 20 8 13 6 7c8 3 13.5 7.5 17 15"
          stroke="#5BE2CE"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M43 25c8-5 13-12 15-18-8 3-13.5 7.5-17 15"
          stroke="#5BE2CE"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path d="M8 31c9-2.8 16.5-1.6 24 2.4 7.5-4 15-5.2 24-2.4" stroke="#F6D986" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <AnimatedPeacockFeather size={62} angle={38} flip />
    </motion.div>
  );
}
