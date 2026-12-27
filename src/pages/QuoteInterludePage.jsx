import React from 'react';
import { motion } from 'framer-motion';
import { DiyaLamp, LotusDivider, RotatingMandala } from '../components/RoyalOrnaments';
import { WEDDING_CONFIG } from '../config/wedding';

/** Animated Golden Folded Hands (Namaste) SVG emblem with soft breathing halo */
function FoldedHandsEmblem() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.84, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'relative',
        width: 96,
        height: 96,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 2px',
      }}
      aria-hidden="true"
    >
      <motion.div
        animate={{ scale: [0.92, 1.15, 0.92], opacity: [0.35, 0.72, 0.35] }}
        transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          inset: -14,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 224, 146, 0.45) 0%, transparent 70%)',
        }}
      />
      <motion.svg
        viewBox="0 0 120 120"
        width="84"
        height="84"
        fill="none"
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <defs>
          <linearGradient id="qiGoldHands" x1="25" y1="15" x2="95" y2="105" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF6D6" />
            <stop offset="50%" stopColor="#F0C45C" />
            <stop offset="100%" stopColor="#C88D26" />
          </linearGradient>
        </defs>
        {/* Subtle halo rays */}
        {[-3, -2, -1, 0, 1, 2, 3].map((i) => {
          const a = -Math.PI / 2 + i * 0.28;
          return (
            <line
              key={i}
              x1={60 + Math.cos(a) * 40}
              y1={56 + Math.sin(a) * 40}
              x2={60 + Math.cos(a) * 51}
              y2={56 + Math.sin(a) * 51}
              stroke="rgba(255, 226, 146, 0.58)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          );
        })}
        {/* Left palm */}
        <motion.path
          d="M60 18 C54 34 46 50 38 66 C34 75 38 86 48 90 L58 86 L58 18Z"
          fill="rgba(245, 200, 102, 0.22)"
          stroke="url(#qiGoldHands)"
          strokeWidth="2.8"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.8, delay: 0.35, ease: 'easeInOut' }}
        />
        {/* Right palm */}
        <motion.path
          d="M60 18 C66 34 74 50 82 66 C86 75 82 86 72 90 L62 86 L62 18Z"
          fill="rgba(245, 200, 102, 0.22)"
          stroke="url(#qiGoldHands)"
          strokeWidth="2.8"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.8, delay: 0.35, ease: 'easeInOut' }}
        />
        {/* Royal wrist bangles */}
        <path d="M44 92 Q51 89 56 96 M76 92 Q69 89 64 96" stroke="url(#qiGoldHands)" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M40 99 L48 106 M80 99 L72 106" stroke="url(#qiGoldHands)" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M28 110 Q60 116 92 110" stroke="url(#qiGoldHands)" strokeWidth="1.6" strokeLinecap="round" opacity="0.72" />
      </motion.svg>
    </motion.div>
  );
}

/**
 * Silky Slow-Motion Invitation Quote Interlude with Folded Hands Emblem.
 * Appears right after Ganesh ji's song finishes, holds smoothly for 9.5s,
 * then flows seamlessly into the dual-aspect 7-scene Wedding Film!
 */
export function QuoteInterludePage({ onSkipToVideo }) {
  const lines = [
    { text: 'Two families united by tradition,', delay: 1.1, cls: 'qi-line-soft' },
    { text: 'two hearts bound by timeless love…', delay: 2.05, cls: 'qi-line-soft' },
    { text: 'With folded hands & joyful hearts,', delay: 3.1, cls: 'qi-line-gold' },
    { text: 'the Singh Family warmly invites you', delay: 4.15, cls: 'qi-line-ivory' },
    { text: 'to celebrate the union of', delay: 5.05, cls: 'qi-line-soft' },
  ];

  return (
    <div
      className="page-card page-velvet page-quote-interlude"
      onClick={onSkipToVideo}
      role="region"
      aria-label="Invitation Quote"
    >
      <div className="couple-bg-texture" aria-hidden="true" />
      <RotatingMandala size={440} light opacity={0.14} className="mandala-centered" />

      <div className="twinkle-field" aria-hidden="true">
        {Array.from({ length: 16 }).map((_, i) => (
          <span
            key={i}
            className="twinkle-star"
            style={{
              left: `${(i * 27 + 8) % 92}%`,
              top: `${(i * 19 + 10) % 82}%`,
              animationDelay: `${(i * 0.45) % 3.6}s`,
            }}
          />
        ))}
      </div>

      <div className="page-inner quote-interlude-inner">
        <FoldedHandsEmblem />

        <motion.p
          className="qi-mantra"
          lang="hi"
          initial={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.4, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          ॥ शुभ विवाह ॥
        </motion.p>

        <LotusDivider light delay={0.85} />

        <div className="qi-lines-wrap">
          {lines.map((line, i) => (
            <motion.p
              key={i}
              className={line.cls}
              initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.55, delay: line.delay, ease: [0.22, 1, 0.36, 1] }}
            >
              {line.text}
            </motion.p>
          ))}

          <motion.p
            className="qi-couple-names"
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(6px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.65, delay: 5.85, ease: [0.22, 1, 0.36, 1] }}
          >
            {WEDDING_CONFIG.brideName} <span className="qi-heart">♡</span> {WEDDING_CONFIG.groomName}
          </motion.p>
        </div>

        <LotusDivider light delay={6.3} />

        <div className="diya-row diya-row-couple" aria-hidden="true">
          <DiyaLamp size={26} delay={0.5} />
          <DiyaLamp size={34} delay={0.75} />
          <DiyaLamp size={26} delay={1.0} />
        </div>
      </div>
    </div>
  );
}
