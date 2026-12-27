import React from 'react';
import { motion } from 'framer-motion';
import { Film, RotateCcw } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/wedding';
import { DiyaLamp, LotusDivider, RotatingMandala } from '../components/RoyalOrnaments';

/**
 * Page 2 (02 / 02): Real Couple Photo in Circular Gold Frame + "Anjali weds Suyasha"
 * leading straight into the 7-Scene Downloadable Royal Wedding Video!
 */
export function CouplePage({ onOpenVideo, onReplay }) {
  return (
    <div className="page-card page-velvet page-couple-finale">
      <div className="couple-bg-texture" aria-hidden="true" />
      <RotatingMandala size={420} light opacity={0.12} className="mandala-centered" />

      <div className="twinkle-field" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className="twinkle-star"
            style={{
              left: `${(i * 29 + 9) % 92}%`,
              top: `${(i * 19 + 8) % 82}%`,
              animationDelay: `${(i * 0.45) % 3.5}s`,
            }}
          />
        ))}
      </div>

      <div className="page-inner couple-page-inner">
        <motion.p
          className="couple-eyebrow"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.15 }}
        >
          Two Hearts &bull; One Forever
        </motion.p>

        <LotusDivider light delay={0.25} />

        {/* Circular Real Couple Photo Frame with Rotating Antique Gold Halo */}
        <motion.div
          className="couple-circle-stage"
          initial={{ opacity: 0, scale: 0.82 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.35, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.svg
            viewBox="0 0 280 280"
            fill="none"
            className="couple-orbit-svg"
            animate={{ rotate: 360 }}
            transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
            aria-hidden="true"
          >
            <circle cx="140" cy="140" r="134" stroke="url(#goldOrbit)" strokeWidth="1.4" strokeDasharray="6 8" />
            <circle cx="140" cy="140" r="126" stroke="rgba(246, 227, 170, 0.42)" strokeWidth="1" />
            <defs>
              <linearGradient id="goldOrbit" x1="0" y1="0" x2="280" y2="280" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFF4CE" />
                <stop offset="50%" stopColor="#C99636" />
                <stop offset="100%" stopColor="#FFF4CE" />
              </linearGradient>
            </defs>
          </motion.svg>

          <motion.div
            className="couple-circle-frame"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img
              src={WEDDING_CONFIG.couplePhoto}
              alt={`${WEDDING_CONFIG.brideName} and ${WEDDING_CONFIG.groomName}`}
              className="couple-real-photo"
            />
          </motion.div>
        </motion.div>

        {/* Anjali weds Suyasha */}
        <motion.div
          className="couple-names-block"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.15, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="couple-script-name">{WEDDING_CONFIG.brideName}</span>
          <span className="couple-weds-word">weds</span>
          <span className="couple-script-name">{WEDDING_CONFIG.groomName}</span>
        </motion.div>

        <motion.p
          className="couple-date-line"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.0, delay: 0.95 }}
        >
          {WEDDING_CONFIG.day} {WEDDING_CONFIG.monthYear} &bull; {WEDDING_CONFIG.weddingVenue}
        </motion.p>

        {/* Direct CTA into the 7-Scene Downloadable Royal Wedding Video */}
        <motion.div
          className="couple-cta-group"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 1.1 }}
        >
          <motion.button
            type="button"
            className="royal-btn royal-btn-gold-shimmer couple-video-btn"
            onClick={onOpenVideo}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <Film size={17} />
            <span>Watch &amp; Download Wedding Video</span>
          </motion.button>

          <button type="button" className="finale-replay-link" onClick={onReplay}>
            <RotateCcw size={13} />
            <span>Replay Opening</span>
          </button>
        </motion.div>

        <div className="diya-row diya-row-couple" aria-hidden="true">
          <DiyaLamp size={26} delay={0.5} />
          <DiyaLamp size={34} delay={0.7} />
          <DiyaLamp size={26} delay={0.9} />
        </div>
      </div>
    </div>
  );
}
