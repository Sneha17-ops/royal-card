import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/wedding';
import { DiyaLamp, LotusDivider, RotatingMandala } from '../components/RoyalOrnaments';

/**
 * Page 1 (01 / 02): Sacred Ganesh Vandana Opening Card with Vakratunda Mahakaya song.
 */
export function OpeningPage({ onNext }) {
  return (
    <div className="page-card page-velvet page-opening-ganesh">
      <div className="couple-bg-texture" aria-hidden="true" />
      <RotatingMandala size={390} light opacity={0.14} className="mandala-centered" />

      <div className="twinkle-field" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className="twinkle-star"
            style={{
              left: `${(i * 23 + 11) % 90}%`,
              top: `${(i * 17 + 7) % 80}%`,
              animationDelay: `${(i * 0.4) % 3.2}s`,
            }}
          />
        ))}
      </div>

      <div className="page-inner opening-inner">
        <motion.p
          className="opening-mantra-top"
          lang="hi"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.15 }}
        >
          {WEDDING_CONFIG.mantra}
        </motion.p>

        <LotusDivider light delay={0.28} />

        {/* Radiant Golden Lord Ganesha Emblem */}
        <motion.div
          className="ganesh-emblem-wrap"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.35, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg viewBox="0 0 220 220" width="150" height="150" fill="none" aria-hidden="true">
            <defs>
              <radialGradient id="gHalo" cx="50%" cy="46%" r="50%">
                <stop offset="0%" stopColor="rgba(255, 240, 186, 0.42)" />
                <stop offset="65%" stopColor="rgba(218, 158, 52, 0.12)" />
                <stop offset="100%" stopColor="rgba(42, 8, 18, 0)" />
              </radialGradient>
              <linearGradient id="gGold" x1="60" y1="30" x2="160" y2="190" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFF5CC" />
                <stop offset="45%" stopColor="#F2C866" />
                <stop offset="100%" stopColor="#C18626" />
              </linearGradient>
            </defs>
            <circle cx="110" cy="105" r="98" fill="url(#gHalo)" />
            {/* Crown */}
            <path d="M84 68 Q78 44 110 22 Q142 44 136 68Z" fill="url(#gGold)" />
            <circle cx="110" cy="18" r="5" fill="#FFF4CC" />
            <circle cx="110" cy="48" r="5" fill="#A61C38" />
            {/* Ears */}
            <path d="M84 78 C36 64 32 134 78 136 C60 120 66 90 84 94Z" fill="rgba(242,200,102,0.25)" stroke="url(#gGold)" strokeWidth="4" />
            <path d="M136 78 C184 64 188 134 142 136 C160 120 154 90 136 94Z" fill="rgba(242,200,102,0.25)" stroke="url(#gGold)" strokeWidth="4" />
            {/* Head */}
            <ellipse cx="110" cy="88" rx="30" ry="27" fill="url(#gGold)" />
            {/* Curved trunk */}
            <path d="M110 96 C112 130 122 156 96 168 C78 176 70 162 80 150" stroke="url(#gGold)" strokeWidth="14" strokeLinecap="round" fill="none" />
            {/* Tilak */}
            <path d="M98 76 Q110 82 122 76" stroke="#7D162C" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="110" cy="86" r="3.4" fill="#B61C38" />
            {/* Serene eyes */}
            <path d="M95 94 Q101 99 107 94" stroke="#4D1A18" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M113 94 Q119 99 125 94" stroke="#4D1A18" strokeWidth="2.5" strokeLinecap="round" />
            {/* Lotus base */}
            <path d="M56 188 Q110 202 164 188" stroke="url(#gGold)" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </motion.div>

        <motion.p
          className="opening-shlok"
          lang="hi"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.15, delay: 0.65 }}
        >
          वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।
          <br />
          निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥
        </motion.p>

        <LotusDivider light delay={0.85} />

        <motion.p
          className="opening-family-kicker"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.0, delay: 1.0 }}
        >
          {WEDDING_CONFIG.kicker}
        </motion.p>

        <motion.h1
          className="opening-family-title"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.1 }}
        >
          {WEDDING_CONFIG.familyName}
        </motion.h1>

        <motion.button
          type="button"
          className="opening-next-btn"
          onClick={onNext}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.3 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          <span>Meet The Couple</span>
          <ChevronRight size={16} />
        </motion.button>

        <div className="diya-row diya-row-couple" aria-hidden="true">
          <DiyaLamp size={26} delay={0.4} />
          <DiyaLamp size={34} delay={0.6} />
          <DiyaLamp size={26} delay={0.8} />
        </div>
      </div>
    </div>
  );
}
