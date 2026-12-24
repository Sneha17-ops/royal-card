import React from 'react';
import { motion } from 'framer-motion';

export function LotusDivider({ light = false, delay = 0.2 }) {
  const strokeMain = light ? '#F6E3AA' : '#B68B35';
  const strokeAccent = light ? '#F6E3AA' : '#8C1D35';
  const id = light ? 'goldLineLight' : 'goldLineDark';

  return (
    <motion.div
      className="lotus-divider"
      aria-hidden="true"
      initial={{ opacity: 0, scaleX: 0.6 }}
      animate={{ opacity: 1, scaleX: 1 }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <svg viewBox="0 0 240 32" fill="none">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="240" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={strokeMain} stopOpacity="0" />
            <stop offset="35%" stopColor={strokeMain} stopOpacity="0.95" />
            <stop offset="65%" stopColor={strokeMain} stopOpacity="0.95" />
            <stop offset="100%" stopColor={strokeMain} stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M10 16h82M148 16h82"
          stroke={`url(#${id})`}
          strokeWidth="1.1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, delay: delay + 0.1, ease: 'easeOut' }}
        />
        <circle cx="96" cy="16" r="2.2" fill={strokeMain} />
        <circle cx="144" cy="16" r="2.2" fill={strokeMain} />
        <motion.path
          d="M120 4c3.2 4.8 4.8 9.2 4.8 13.5-2.2-1.1-3.6-1.4-4.8-1.4s-2.6.3-4.8 1.4C115.2 13.2 116.8 8.8 120 4Z"
          fill={strokeMain}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: delay + 0.25 }}
          style={{ transformOrigin: '120px 14px' }}
        />
        <motion.path
          d="M113 17.5c-4.5-3.2-8-7.4-9.5-10.5 4.8 1.4 8.2 4 10.6 8.2"
          stroke={strokeAccent}
          strokeWidth="1.3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, delay: delay + 0.3 }}
        />
        <motion.path
          d="M127 17.5c4.5-3.2 8-7.4 9.5-10.5-4.8 1.4-8.2 4-10.6 8.2"
          stroke={strokeAccent}
          strokeWidth="1.3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.7, delay: delay + 0.3 }}
        />
        <path
          d="M102 22c6-2 12-1.5 18 1.8 6-3.3 12-3.8 18-1.8"
          stroke={strokeMain}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}

export function DiyaLamp({ size = 40, delay = 0 }) {
  return (
    <motion.div
      className="diya-lamp"
      style={{ width: size, height: size * 0.9 }}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay }}
      aria-hidden="true"
    >
      <div className="diya-glow" style={{ animationDelay: `${delay}s` }} />
      <svg viewBox="0 0 60 54" fill="none" className="diya-svg">
        {/* Flickering Golden Flame */}
        <motion.path
          d="M30 5C25 13 22 19 22 24a8 8 0 0 0 16 0c0-5-3-11-8-19Z"
          fill="url(#flameOuter)"
          animate={{ scaleY: [1, 1.09, 0.94, 1.06, 1], scaleX: [1, 0.95, 1.04, 0.97, 1], rotate: [0, -2, 2.5, -1.5, 0] }}
          transition={{ duration: 2.2 + (delay % 0.7), repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '30px 29px' }}
        />
        <motion.path
          d="M30 14c-2.6 4.2-4 7.5-4 10a4 4 0 0 0 8 0c0-2.5-1.4-5.8-4-10Z"
          fill="#FFF8DC"
          animate={{ scaleY: [1, 1.12, 0.92, 1] }}
          transition={{ duration: 1.8 + (delay % 0.5), repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '30px 27px' }}
        />
        {/* Brass Diya Bowl */}
        <path
          d="M8 31h44c-2.4 10.5-11 16-22 16S10.4 41.5 8 31Z"
          fill="url(#brassBowl)"
          stroke="#F6E3AA"
          strokeWidth="1.2"
        />
        <ellipse cx="30" cy="31" rx="22" ry="3.2" fill="#4D2614" stroke="#E2BA64" strokeWidth="0.9" />
        <path d="M22 47h16l2 3H20l2-3Z" fill="#9E7423" />
        <defs>
          <linearGradient id="flameOuter" x1="30" y1="5" x2="30" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF5CC" />
            <stop offset="45%" stopColor="#FFB845" />
            <stop offset="100%" stopColor="#E65D1C" />
          </linearGradient>
          <linearGradient id="brassBowl" x1="8" y1="31" x2="52" y2="47" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F0CE7D" />
            <stop offset="48%" stopColor="#B8862D" />
            <stop offset="100%" stopColor="#7C5314" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  );
}

export function RotatingMandala({ size = 280, light = true, opacity = 0.16, className = '' }) {
  const stroke = light ? '#F6E3AA' : '#9D7426';
  return (
    <motion.svg
      viewBox="0 0 240 240"
      fill="none"
      className={`mandala-bg ${className}`}
      style={{ width: size, height: size, opacity }}
      aria-hidden="true"
      animate={{ rotate: 360 }}
      transition={{ duration: 72, repeat: Infinity, ease: 'linear' }}
    >
      <circle cx="120" cy="120" r="112" stroke={stroke} strokeWidth="0.7" strokeDasharray="3 5" />
      <circle cx="120" cy="120" r="96" stroke={stroke} strokeWidth="0.9" />
      <circle cx="120" cy="120" r="68" stroke={stroke} strokeWidth="0.7" />
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 30} 120 120)`}>
          <path
            d="M120 24 C132 52 132 76 120 96 C108 76 108 52 120 24 Z"
            stroke={stroke}
            strokeWidth="0.85"
            fill="none"
          />
          <circle cx="120" cy="16" r="2.2" fill={stroke} />
          <path
            d="M120 68 C126 84 126 98 120 108 C114 98 114 84 120 68 Z"
            stroke={stroke}
            strokeWidth="0.65"
          />
        </g>
      ))}
    </motion.svg>
  );
}

export function CornerFiligree() {
  return (
    <>
      <span className="corner-filigree cf-tl" aria-hidden="true" />
      <span className="corner-filigree cf-tr" aria-hidden="true" />
      <span className="corner-filigree cf-bl" aria-hidden="true" />
      <span className="corner-filigree cf-br" aria-hidden="true" />
    </>
  );
}
