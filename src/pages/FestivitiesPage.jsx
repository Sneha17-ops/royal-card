import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Sparkles, Music, Sun, Heart } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/wedding';
import { CornerFiligree, LotusDivider } from '../components/RoyalOrnaments';

const ICONS = {
  haldi: Sun,
  sangeet: Music,
  wedding: Heart,
  reception: Sparkles,
};

export function FestivitiesPage() {
  const [activeId, setActiveId] = useState('wedding');

  return (
    <div className="page-card page-parchment">
      <CornerFiligree />

      <div className="page-inner">
        <LotusDivider delay={0.14} />

        <motion.p
          className="section-eyebrow"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22 }}
        >
          A Glimpse of What Awaits
        </motion.p>

        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          The Royal Festivities
        </motion.h2>

        <motion.p
          className="section-subtitle subtitle-tight"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.38 }}
        >
          Tap any ceremony below to unveil its spirit. Full schedule coming soon.
        </motion.p>

        <div className="festivities-stack">
          {WEDDING_CONFIG.festivities.map((event, idx) => {
            const isOpen = activeId === event.id;
            const Icon = ICONS[event.id] || Sparkles;

            return (
              <motion.button
                key={event.id}
                type="button"
                className={`event-card event-accent-${event.accent} ${event.featured ? 'event-featured' : ''} ${isOpen ? 'is-open' : ''}`}
                onClick={() => setActiveId(isOpen ? null : event.id)}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -24 : 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.36 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                layout
              >
                <div className="event-header">
                  <div className={`event-medallion ${event.featured ? 'medallion-gold' : ''}`}>
                    <Icon size={15} />
                  </div>
                  <div className="event-heading">
                    <span className="event-title-line">
                      <span className="event-name">{event.title}</span>
                      <span className={`event-badge ${event.featured ? 'badge-gold' : ''}`}>{event.badge}</span>
                    </span>
                    <span className="event-tagline">{event.tagline}</span>
                  </div>
                  <motion.span
                    className="event-chevron"
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.28 }}
                  >
                    <ChevronDown size={16} />
                  </motion.span>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="event-detail-wrap"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="event-detail-text">{event.detail}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
