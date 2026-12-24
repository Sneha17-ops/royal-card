import React from 'react';
import { motion } from 'framer-motion';

/**
 * Animated Royal Indian Bride & Groom Medallion.
 * Pass `photoSrc="/assets/couple.jpg"` later to replace the animated silhouette
 * with the real approved couple photograph in one line!
 */
export function RoyalCoupleMotif({ size = 186, photoSrc = null, className = '' }) {
  return (
    <motion.div
      className={`royal-couple-medallion ${className}`}
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'relative',
        width: size,
        height: size,
        margin: '0 auto 14px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      aria-label="Royal Bride and Groom portrait frame"
    >
      {/* Slowly rotating outer antique-gold halo ring */}
      <motion.svg
        viewBox="0 0 220 220"
        fill="none"
        style={{ position: 'absolute', inset: -10, width: size + 20, height: size + 20, pointerEvents: 'none' }}
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        aria-hidden="true"
      >
        <circle cx="110" cy="110" r="102" stroke="url(#coupleGoldRing)" strokeWidth="1.4" strokeDasharray="5 7" />
        <circle cx="110" cy="110" r="93" stroke="rgba(235, 197, 116, 0.52)" strokeWidth="1" />
        <defs>
          <linearGradient id="coupleGoldRing" x1="0" y1="0" x2="220" y2="220" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF3CE" />
            <stop offset="50%" stopColor="#C9983A" />
            <stop offset="100%" stopColor="#FFF3CE" />
          </linearGradient>
        </defs>
      </motion.svg>

      {/* Portrait medallion frame (ready for real photo drop-in!) */}
      <div
        style={{
          position: 'relative',
          width: size,
          height: size,
          borderRadius: '50%',
          overflow: 'hidden',
          border: '2.5px solid #EBC574',
          background: 'radial-gradient(circle at 50% 34%, #6D1429 0%, #3E0917 62%, #22040C 100%)',
          boxShadow: '0 14px 36px rgba(42, 8, 18, 0.5), inset 0 0 26px rgba(246, 224, 152, 0.25)',
        }}
      >
        {photoSrc ? (
          <img
            src={photoSrc}
            alt="Bride and Groom"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        ) : (
          <motion.svg
            viewBox="0 0 220 220"
            fill="none"
            style={{ width: '100%', height: '100%', display: 'block' }}
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Warm golden backlit moon halo behind couple */}
            <circle cx="110" cy="108" r="68" fill="url(#coupleAura)" />

            {/* Groom (Left) — Royal Safa Turban + Kalgi + Embroidered Sherwani */}
            <g>
              {/* Shoulders / Sherwani */}
              <path
                d="M36 218 C36 168 48 142 82 138 L94 146 C106 162 110 185 112 218Z"
                fill="url(#coupleGoldFill)"
                stroke="#FFF3CE"
                strokeWidth="1.2"
              />
              {/* Sherwani pearl kantha mala */}
              <path
                d="M66 144 Q82 172 98 148"
                stroke="#FFF8E6"
                strokeWidth="2.2"
                strokeDasharray="2 3"
                strokeLinecap="round"
              />
              {/* Neck */}
              <rect x="74" y="122" width="16" height="19" rx="6" fill="#F2CE82" />
              {/* Head profile turned warmly toward Bride */}
              <ellipse cx="83" cy="102" rx="17" ry="21" fill="#F5D793" />
              {/* Royal Safa / Turban */}
              <path
                d="M62 96 C62 70 84 62 103 74 C109 80 107 93 102 98 C90 92 74 91 62 96Z"
                fill="url(#safaGrad)"
                stroke="#FFF2C8"
                strokeWidth="1.4"
              />
              {/* Safa Kalgi plume */}
              <path
                d="M90 71 Q98 52 108 48 Q104 62 94 72Z"
                fill="#FFF5D6"
              />
              <circle cx="91" cy="73" r="3.4" fill="#FFF8E2" />
            </g>

            {/* Bride (Right) — Flowing Dupatta Veil + Maang Tikka + Embellished Lehenga */}
            <g>
              {/* Drifting animated royal veil / dupatta */}
              <motion.path
                d="M126 76 C158 76 184 102 188 158 C192 186 186 208 178 218 L112 218 C118 178 118 140 118 106Z"
                fill="rgba(244, 212, 137, 0.24)"
                stroke="#F5D488"
                strokeWidth="1.4"
                style={{ transformOrigin: '126px 76px' }}
                animate={{ rotate: [0, -2.5, 0], scaleX: [1, 1.04, 1] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              />
              {/* Lehenga silhouette */}
              <path
                d="M108 218 C110 182 118 152 134 142 C156 144 170 172 174 218Z"
                fill="url(#coupleGoldFill)"
                stroke="#FFF3CE"
                strokeWidth="1.2"
              />
              {/* Necklace */}
              <path
                d="M126 144 Q138 158 150 144"
                stroke="#FFF9EA"
                strokeWidth="2.4"
                strokeDasharray="2 2.5"
                strokeLinecap="round"
              />
              {/* Neck */}
              <rect x="131" y="124" width="13" height="19" rx="5" fill="#F2CE82" />
              {/* Head gently tilted toward Groom */}
              <ellipse cx="136" cy="104" rx="15" ry="19" fill="#F5D793" />
              {/* Bridals veil arch over crown */}
              <path
                d="M119 96 C122 76 144 74 154 90 C158 98 156 112 152 122"
                stroke="#FFF4D2"
                strokeWidth="2.2"
                fill="rgba(255, 240, 198, 0.2)"
              />
              {/* Delicate Maang Tikka */}
              <line x1="130" y1="81" x2="128" y2="91" stroke="#FFF9E6" strokeWidth="1.4" />
              <circle cx="128" cy="92" r="2.6" fill="#FFF9E6" />
              {/* Tiny Jhumka */}
              <circle cx="147" cy="112" r="2.4" fill="#FFF5D4" />
            </g>

            {/* Shared subtle golden sparkle heart above couple */}
            <motion.path
              d="M110 56 C106 49 97 50 98 58 C99 64 110 70 110 70 C110 70 121 64 122 58 C123 50 114 49 110 56Z"
              fill="#FFF3C8"
              animate={{ scale: [0.92, 1.12, 0.92], opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '110px 60px' }}
            />

            <defs>
              <radialGradient id="coupleAura" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(255, 232, 168, 0.42)" />
                <stop offset="65%" stopColor="rgba(204, 152, 62, 0.14)" />
                <stop offset="100%" stopColor="rgba(13, 31, 66, 0)" />
              </radialGradient>
              <linearGradient id="coupleGoldFill" x1="0" y1="140" x2="0" y2="218" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F8DC92" />
                <stop offset="55%" stopColor="#C89334" />
                <stop offset="100%" stopColor="#845B18" />
              </linearGradient>
              <linearGradient id="safaGrad" x1="62" y1="68" x2="108" y2="98" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFE8AE" />
                <stop offset="100%" stopColor="#B88228" />
              </linearGradient>
            </defs>
          </motion.svg>
        )}
      </div>
    </motion.div>
  );
}
