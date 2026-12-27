import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/wedding';
import { DiyaLamp, LotusDivider, RotatingMandala } from '../components/RoyalOrnaments';

/**
 * Page 1 (01 / 03): Royal Welcome Announcement Card
 * "SINGH FAMILY INVITES YOU • THE MOST AWAITED Wedding OF OUR FAMILY"
 */
export function WelcomeInvitePage({ onNext }) {
  return (
    <div className="page-card page-velvet page-welcome-invite">
      <div className="couple-bg-texture" aria-hidden="true" />
      <RotatingMandala size={410} light opacity={0.13} className="mandala-centered" />

      <div className="twinkle-field" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className="twinkle-star"
            style={{
              left: `${(i * 27 + 8) % 90}%`,
              top: `${(i * 19 + 9) % 80}%`,
              animationDelay: `${(i * 0.42) % 3.2}s`,
            }}
          />
        ))}
      </div>

      <div className="page-inner welcome-inner">
        <motion.p
          className="welcome-mantra"
          lang="hi"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.25 }}
        >
          ॥ शुभ निमंत्रण ॥
        </motion.p>

        <LotusDivider light delay={0.38} />

        {/* Corner-framed Royal Announcement Card Block */}
        <motion.div
          className="welcome-crest-box"
          initial={{ opacity: 0, scale: 0.94, filter: 'blur(4px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.25, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="welcome-corner wc-tl" aria-hidden="true" />
          <span className="welcome-corner wc-tr" aria-hidden="true" />
          <span className="welcome-corner wc-bl" aria-hidden="true" />
          <span className="welcome-corner wc-br" aria-hidden="true" />

          <motion.h1
            className="welcome-family-name"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.65 }}
          >
            {WEDDING_CONFIG.familyName}
          </motion.h1>

          <motion.div
            className="welcome-invites-row"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.95, delay: 0.88 }}
          >
            <span className="welcome-hairline" aria-hidden="true" />
            <span className="welcome-invites-sub">Invites You</span>
            <span className="welcome-hairline welcome-hairline-right" aria-hidden="true" />
          </motion.div>

          <motion.p
            className="welcome-to-line"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.95, delay: 1.06 }}
          >
            to celebrate
          </motion.p>

          <motion.p
            className="welcome-awaited-line"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 1.2 }}
          >
            The Most Awaited
          </motion.p>

          <motion.span
            className="welcome-wedding-script"
            initial={{ opacity: 0, scale: 0.92, filter: 'blur(4px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.35, delay: 1.38, ease: [0.22, 1, 0.36, 1] }}
          >
            Wedding
          </motion.span>

          <motion.p
            className="welcome-of-family"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 1.6 }}
          >
            Of Our Family
          </motion.p>
        </motion.div>

        <motion.p
          className="welcome-date-meta"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.95, delay: 1.85 }}
        >
          {WEDDING_CONFIG.day} {WEDDING_CONFIG.monthYear} &bull; {WEDDING_CONFIG.city}
        </motion.p>

        <motion.button
          type="button"
          className="opening-next-btn"
          onClick={onNext}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 2.0 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          <span>Continue</span>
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
