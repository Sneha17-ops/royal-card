import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CHAPTERS } from '../config/wedding';

export function PageNavigator({ pageIndex, onPrev, onNext, onGoTo, isDarkPage }) {
  const isFirst = pageIndex === 0;
  const isLast = pageIndex === CHAPTERS.length - 1;
  const nextTitle = !isLast ? CHAPTERS[pageIndex + 1].label : '';

  return (
    <nav
      className={`page-nav-bar ${isDarkPage ? 'nav-dark' : 'nav-light'}`}
      aria-label="Chapter navigation"
    >
      <button
        type="button"
        className="nav-arrow-btn"
        onClick={onPrev}
        disabled={isFirst}
        aria-label="Previous page"
      >
        <ChevronLeft size={18} />
        <span className="nav-btn-label">Back</span>
      </button>

      <div className="nav-dots" role="tablist" aria-label="Invitation chapters">
        {CHAPTERS.map((ch, idx) => {
          const active = idx === pageIndex;
          return (
            <button
              key={ch.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`Go to chapter ${idx + 1}: ${ch.title}`}
              className={`nav-dot ${active ? 'is-active' : ''}`}
              onClick={() => onGoTo(idx)}
            >
              {active && (
                <motion.span
                  layoutId="activeDotGlow"
                  className="nav-dot-glow"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {!isLast ? (
        <motion.button
          type="button"
          className="nav-arrow-btn nav-next-btn"
          onClick={onNext}
          aria-label={`Next page: ${nextTitle}`}
          whileTap={{ scale: 0.94 }}
        >
          <span className="nav-btn-label">{nextTitle}</span>
          <ChevronRight size={18} />
        </motion.button>
      ) : (
        <span className="nav-end-spacer" aria-hidden="true" />
      )}
    </nav>
  );
}
