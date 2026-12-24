import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Film, Flower2, RotateCcw } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/wedding';
import { DiyaLamp, LotusDivider, RotatingMandala } from '../components/RoyalOrnaments';

export function BlessingsPage({ onShowerFlowers, onReplay, onToast, onOpenVideo }) {
  const [showerCount, setShowerCount] = useState(0);
  const { blessingsMessage } = WEDDING_CONFIG;

  const handleBlessingsShower = () => {
    setShowerCount((c) => c + 1);
    onShowerFlowers?.();
    onToast?.('Thank you for your heartfelt blessings • सादर धन्यवाद');
  };

  return (
    <div className="page-card page-velvet page-finale">
      <div className="velvet-pattern" aria-hidden="true" />
      <RotatingMandala size={380} light opacity={0.14} className="mandala-centered" />

      <div className="twinkle-field" aria-hidden="true">
        {Array.from({ length: 16 }).map((_, i) => (
          <span
            key={i}
            className="twinkle-star"
            style={{
              left: `${(i * 29 + 7) % 94}%`,
              top: `${(i * 17 + 6) % 78}%`,
              animationDelay: `${(i * 0.4) % 3.2}s`,
            }}
          />
        ))}
      </div>

      <div className="page-inner page-inner-finale">
        <motion.p
          className="finale-mantra"
          lang="hi"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12 }}
        >
          {blessingsMessage.mantraHindi}
        </motion.p>

        <LotusDivider light delay={0.2} />

        <motion.div
          className="finale-scroll-card"
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="scroll-gold-top" aria-hidden="true" />

          <motion.h2
            className="finale-title"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.44 }}
          >
            {blessingsMessage.title}
          </motion.h2>

          <motion.p
            className="finale-subtitle-hi"
            lang="hi"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
          >
            {blessingsMessage.subtitleHindi}
          </motion.p>

          <motion.p
            className="finale-body"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
          >
            {blessingsMessage.bodyEnglish}
          </motion.p>

          <motion.blockquote
            className="finale-quote-hi"
            lang="hi"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.8 }}
          >
            “{blessingsMessage.quoteHindi}”
          </motion.blockquote>

          <motion.p
            className="finale-note"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.92 }}
          >
            {blessingsMessage.closingNote}
          </motion.p>

          <div className="finale-signoff">
            <p className="signoff-warmth">{blessingsMessage.signOffTitle}</p>
            <p className="signoff-family">{WEDDING_CONFIG.familySignOff}</p>
            <p className="signoff-meta">
              {WEDDING_CONFIG.city} &bull; {WEDDING_CONFIG.day} January 2027
            </p>
          </div>
        </motion.div>

        <motion.div
          className="finale-actions"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05 }}
        >
          {onOpenVideo && (
            <motion.button
              type="button"
              className="royal-btn royal-btn-gold-shimmer"
              onClick={onOpenVideo}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <Film size={16} />
              <span>Watch Royal Wedding Film</span>
            </motion.button>
          )}

          <motion.button
            type="button"
            className={`royal-btn ${onOpenVideo ? '' : 'royal-btn-gold-shimmer'}`}
            onClick={handleBlessingsShower}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <Flower2 size={16} />
            <span>
              {showerCount > 0 ? 'Shower More Flowers & Blessings' : 'Shower Flowers & Blessings'}
            </span>
          </motion.button>

          <button type="button" className="finale-replay-link" onClick={onReplay}>
            <RotateCcw size={13} />
            <span>Replay Royal Opening</span>
          </button>
        </motion.div>

        <div className="diya-row diya-row-finale" aria-hidden="true">
          <DiyaLamp size={30} delay={0.6} />
          <DiyaLamp size={38} delay={0.72} />
          <DiyaLamp size={30} delay={0.84} />
        </div>
      </div>
    </div>
  );
}
