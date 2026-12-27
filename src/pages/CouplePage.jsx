import React from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw } from 'lucide-react';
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

        {/* Circular Real Couple Photo Frame with Twin Counter-Rotating Star-Studded Antique Gold Halos */}
        <motion.div
          className="couple-circle-stage"
          initial={{ opacity: 0, scale: 0.78, filter: 'blur(6px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="couple-aura-pulse"
            animate={{ scale: [0.96, 1.12, 0.96], opacity: [0.45, 0.85, 0.45] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          />

          {/* Outer ring rotating clockwise with golden pearl dots */}
          <motion.svg
            viewBox="0 0 300 300"
            fill="none"
            className="couple-orbit-svg couple-orbit-outer"
            animate={{ rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
            aria-hidden="true"
          >
            <circle cx="150" cy="150" r="142" stroke="url(#goldOrbit)" strokeWidth="1.5" strokeDasharray="6 9" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <circle
                key={deg}
                cx={150 + Math.cos((deg * Math.PI) / 180) * 142}
                cy={150 + Math.sin((deg * Math.PI) / 180) * 142}
                r="3.2"
                fill="#FFF4CE"
              />
            ))}
            <defs>
              <linearGradient id="goldOrbit" x1="0" y1="0" x2="300" y2="300" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFF4CE" />
                <stop offset="50%" stopColor="#C99636" />
                <stop offset="100%" stopColor="#FFF4CE" />
              </linearGradient>
            </defs>
          </motion.svg>

          {/* Inner delicate ring rotating counter-clockwise */}
          <motion.svg
            viewBox="0 0 280 280"
            fill="none"
            className="couple-orbit-svg"
            animate={{ rotate: -360 }}
            transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
            aria-hidden="true"
          >
            <circle cx="140" cy="140" r="127" stroke="rgba(246, 227, 170, 0.56)" strokeWidth="1.1" strokeDasharray="2 7" />
          </motion.svg>

          <motion.div
            className="couple-circle-frame"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <motion.img
              src={WEDDING_CONFIG.couplePhoto}
              alt={`${WEDDING_CONFIG.brideName} and ${WEDDING_CONFIG.groomName}`}
              className="couple-real-photo"
              animate={{ scale: [1.7, 1.78, 1.7] }}
              transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            />
            <span className="couple-photo-sheen" aria-hidden="true" />
          </motion.div>
        </motion.div>

        {/* Anjali weds Suyasha — unclipped flowing gold script reveal */}
        <motion.div
          className="couple-names-block"
          initial={{ opacity: 0, y: 20, filter: 'blur(5px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.45, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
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

        {/* Unique Royal Velvet-and-Gold Medallion Trigger (no plain blocky yellow button!) */}
        <motion.div
          className="couple-cta-group"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.15, delay: 1.1 }}
        >
          <motion.button
            type="button"
            className="royal-film-crest-btn"
            onClick={onOpenVideo}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            aria-label="Begin Our Royal Wedding Film"
          >
            <span className="rfc-diamond rfc-left" aria-hidden="true" />
            <span className="rfc-play-medallion" aria-hidden="true">
              <span className="rfc-pulse-ring" />
              <Play size={14} fill="currentColor" style={{ marginLeft: 2 }} />
            </span>
            <span className="rfc-text-stack">
              <span className="rfc-eyebrow">Tap to Experience</span>
              <span className="rfc-title">Begin Our Royal Film</span>
            </span>
            <span className="rfc-diamond rfc-right" aria-hidden="true" />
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
