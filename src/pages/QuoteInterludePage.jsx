import React from 'react';
import { motion } from 'framer-motion';
import { DiyaLamp, LotusDivider, RotatingMandala } from '../components/RoyalOrnaments';
import { WEDDING_CONFIG } from '../config/wedding';

/**
 * Animated Royal Invitation Quote Interlude.
 * Appears right after the Ganesh ji song (vakratunda-mahakaya.mp3) finishes playing,
 * gently sets the emotional mood, and then auto-launches the 7-scene Wedding Film!
 */
export function QuoteInterludePage({ onSkipToVideo }) {
  const lines = [
    { text: 'Two families united by tradition,', delay: 0.55, cls: 'qi-line-soft' },
    { text: 'two hearts bound by timeless love…', delay: 1.35, cls: 'qi-line-soft' },
    { text: 'With folded hands & joyful hearts,', delay: 2.35, cls: 'qi-line-gold' },
    { text: 'the Singh Family warmly invites you', delay: 3.15, cls: 'qi-line-ivory' },
    { text: 'to celebrate the union of', delay: 3.9, cls: 'qi-line-soft' },
  ];

  return (
    <div
      className="page-card page-velvet page-quote-interlude"
      onClick={onSkipToVideo}
      role="region"
      aria-label="Invitation Quote"
    >
      <div className="couple-bg-texture" aria-hidden="true" />
      <RotatingMandala size={420} light opacity={0.14} className="mandala-centered" />

      <div className="twinkle-field" aria-hidden="true">
        {Array.from({ length: 16 }).map((_, i) => (
          <span
            key={i}
            className="twinkle-star"
            style={{
              left: `${(i * 27 + 8) % 92}%`,
              top: `${(i * 19 + 10) % 82}%`,
              animationDelay: `${(i * 0.38) % 3.2}s`,
            }}
          />
        ))}
      </div>

      <div className="page-inner quote-interlude-inner">
        <motion.p
          className="qi-mantra"
          lang="hi"
          initial={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.0, delay: 0.15 }}
        >
          ॥ शुभ विवाह ॥
        </motion.p>

        <LotusDivider light delay={0.3} />

        <div className="qi-lines-wrap">
          {lines.map((line, i) => (
            <motion.p
              key={i}
              className={line.cls}
              initial={{ opacity: 0, y: 16, filter: 'blur(5px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.1, delay: line.delay, ease: [0.22, 1, 0.36, 1] }}
            >
              {line.text}
            </motion.p>
          ))}

          <motion.p
            className="qi-couple-names"
            initial={{ opacity: 0, scale: 0.88, filter: 'blur(6px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.25, delay: 4.55, ease: [0.22, 1, 0.36, 1] }}
          >
            {WEDDING_CONFIG.brideName} <span className="qi-heart">♡</span> {WEDDING_CONFIG.groomName}
          </motion.p>
        </div>

        <LotusDivider light delay={5.0} />

        <div className="diya-row diya-row-couple" aria-hidden="true">
          <DiyaLamp size={26} delay={0.4} />
          <DiyaLamp size={34} delay={0.65} />
          <DiyaLamp size={26} delay={0.9} />
        </div>
      </div>
    </div>
  );
}
