import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WEDDING_CONFIG } from '../config/wedding';
import { DiyaLamp, LotusDivider, RotatingMandala } from '../components/RoyalOrnaments';

function getTimeLeft(targetMs) {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { done: true, days: '00', hours: '00', minutes: '00', seconds: '00', daysPast: Math.floor(Math.abs(diff) / 86400000) };
  }
  const pad = (n) => String(n).padStart(2, '0');
  return {
    done: false,
    days: pad(Math.floor(diff / 86400000)),
    hours: pad(Math.floor((diff % 86400000) / 3600000)),
    minutes: pad(Math.floor((diff % 3600000) / 60000)),
    seconds: pad(Math.floor((diff % 60000) / 1000)),
  };
}

function ArchTile({ value, label, index, pulse }) {
  return (
    <motion.div
      className={`arch-tile ${pulse ? 'arch-tile-pulse' : ''}`}
      initial={{ opacity: 0, y: 24, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.35 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="tile-sheen" aria-hidden="true" />
      <div className="tile-value-wrap">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            className="tile-value"
            initial={{ y: -14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 14, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="tile-label">{label}</span>
    </motion.div>
  );
}

export function CountdownPage() {
  const targetMs = new Date(WEDDING_CONFIG.eventDateISO).getTime();
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(targetMs));

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft(targetMs)), 1000);
    return () => clearInterval(id);
  }, [targetMs]);

  return (
    <div className="page-card page-velvet">
      <div className="velvet-pattern" aria-hidden="true" />
      <RotatingMandala size={380} light opacity={0.11} className="mandala-centered" />

      <div className="twinkle-field" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className="twinkle-star"
            style={{
              left: `${(i * 23 + 9) % 92}%`,
              top: `${(i * 19 + 8) % 62}%`,
              animationDelay: `${(i * 0.37) % 3}s`,
            }}
          />
        ))}
      </div>

      <div className="page-inner page-inner-velvet">
        <LotusDivider light delay={0.15} />

        <motion.p
          className="section-eyebrow eyebrow-gold"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22 }}
        >
          Counting Every Golden Moment
        </motion.p>

        <motion.h2
          className="section-title title-ivory"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          The Royal Countdown
        </motion.h2>

        <motion.p
          className="countdown-date-badge"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.38 }}
        >
          {WEDDING_CONFIG.day} {WEDDING_CONFIG.monthYear} &bull; {WEDDING_CONFIG.city}
        </motion.p>

        <div className="countdown-grid" role="timer" aria-live="off">
          <ArchTile value={timeLeft.days} label="Days" index={0} />
          <ArchTile value={timeLeft.hours} label="Hours" index={1} />
          <ArchTile value={timeLeft.minutes} label="Minutes" index={2} />
          <ArchTile value={timeLeft.seconds} label="Seconds" index={3} pulse />
        </div>

        <motion.p
          className="countdown-caption"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85 }}
        >
          {timeLeft.done
            ? timeLeft.daysPast === 0
              ? 'Today is the Royal Celebration in Saharanpur!'
              : `A timeless union celebrated on ${WEDDING_CONFIG.day} January 2027 • ${WEDDING_CONFIG.city}`
            : `Until the ${WEDDING_CONFIG.familySignOff} celebrates in ${WEDDING_CONFIG.city}`}
        </motion.p>

        <div className="diya-row" aria-hidden="true">
          <DiyaLamp size={36} delay={0.5} />
          <DiyaLamp size={46} delay={0.65} />
          <DiyaLamp size={36} delay={0.8} />
        </div>
      </div>
    </div>
  );
}
