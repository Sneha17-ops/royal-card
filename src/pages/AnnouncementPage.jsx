import React from 'react';
import { motion } from 'framer-motion';
import { WEDDING_CONFIG } from '../config/wedding';
import { LotusDivider } from '../components/RoyalOrnaments';
import { RoyalCoupleMotif } from '../components/RoyalCoupleMotif';

export function AnnouncementPage({ onNext }) {
  return (
    <div className="page-card page-hero">
      <motion.img
        src="/assets/floral-hero.jpg"
        alt=""
        className="hero-bg-img"
        aria-hidden="true"
        initial={{ scale: 1.09 }}
        animate={{ scale: [1.02, 1.06, 1.02] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="hero-vignette" aria-hidden="true" />
      <div className="hero-shimmer-sweep" aria-hidden="true" />

      <div className="hero-content">
        <motion.p
          className="hero-mantra"
          lang="hi"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {WEDDING_CONFIG.mantra}
        </motion.p>

        <LotusDivider delay={0.22} />

        <RoyalCoupleMotif size={148} />

        <motion.p
          className="hero-kicker"
          initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.75, delay: 0.35 }}
        >
          {WEDDING_CONFIG.kicker}
        </motion.p>

        <h1 className="hero-headline">
          <motion.span
            className="hl-family"
            initial={{ opacity: 0, y: 16, scale: 0.92, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.95, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
          >
            {WEDDING_CONFIG.familyName}
          </motion.span>

          <motion.span
            className="hl-script"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.62 }}
          >
            Invites You To
          </motion.span>

          <motion.span
            className="hl-main"
            initial={{ opacity: 0, letterSpacing: '0.26em' }}
            animate={{ opacity: 1, letterSpacing: '0.16em' }}
            transition={{ duration: 0.85, delay: 0.75 }}
          >
            {WEDDING_CONFIG.headlineTop}
          </motion.span>

          <motion.span
            className="hl-main hl-wedding"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.88, ease: [0.22, 1, 0.36, 1] }}
          >
            {WEDDING_CONFIG.headlineMain}
          </motion.span>

          <motion.span
            className="hl-sub"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 1.0 }}
          >
            {WEDDING_CONFIG.headlineSub}
          </motion.span>
        </h1>

        <motion.div
          className="hero-flourish"
          aria-hidden="true"
          initial={{ opacity: 0, scaleX: 0.5 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.7, delay: 1.1 }}
        >
          <svg viewBox="0 0 180 18" fill="none">
            <path d="M8 9h62M110 9h62" stroke="#C0963E" strokeWidth="0.9" opacity="0.85" />
            <path d="M90 2l4.5 7-4.5 7-4.5-7L90 2Z" fill="#7D162C" stroke="#C0963E" strokeWidth="0.9" />
            <circle cx="76" cy="9" r="1.6" fill="#C0963E" />
            <circle cx="104" cy="9" r="1.6" fill="#C0963E" />
          </svg>
        </motion.div>

        <motion.p
          className="hero-poetic"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.18 }}
        >
          Two traditions, one sacred bond, and a celebration steeped in timeless grace.
          Join us as we unveil the auspicious date.
        </motion.p>

        <motion.button
          type="button"
          className="hero-pill-btn"
          onClick={onNext}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 1.3 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          <span>{WEDDING_CONFIG.saveTheDateLabel}</span>
          <span className="pill-dot">&bull;</span>
          <span>{WEDDING_CONFIG.city}</span>
        </motion.button>
      </div>
    </div>
  );
}
