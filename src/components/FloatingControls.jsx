import React from 'react';
import { motion } from 'framer-motion';
import { Film, RotateCcw, VolumeX } from 'lucide-react';

export function FloatingControls({ isPlaying, onToggleMusic, onReplay, onOpenVideo, showReplay, chapterTitle, pageIndex, totalPages }) {
  return (
    <header className="floating-topbar" aria-label="Invitation controls">
      {showReplay ? (
        <motion.div
          className="chapter-pill"
          key={pageIndex}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <span className="chapter-num">{String(pageIndex + 1).padStart(2, '0')} / {String(totalPages).padStart(2, '0')}</span>
          <span className="chapter-sep">&bull;</span>
          <span className="chapter-name">{chapterTitle}</span>
        </motion.div>
      ) : <div />}

      <div className="floating-actions">
        {onOpenVideo && (
          <button
            type="button"
            className="icon-btn"
            onClick={onOpenVideo}
            aria-label="Open 60-second Royal Night Wedding Video"
            title="60s Night Video"
            style={{
              width: 'auto',
              padding: '0 12px',
              gap: 6,
              fontSize: '0.66rem',
              letterSpacing: '0.07em',
              textTransform: 'uppercase',
              fontFamily: 'Cinzel, serif',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            <Film size={14} style={{ flexShrink: 0 }} />
            <span>Video</span>
          </button>
        )}

        <button
          type="button"
          className={`icon-btn music-btn ${isPlaying ? 'is-playing' : ''}`}
          onClick={onToggleMusic}
  aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
  aria-pressed={isPlaying}
  title={isPlaying ? 'Mute Music' : 'Play Music'}
        >
          {isPlaying ? (
            <span className="eq-bars" aria-hidden="true">
              <span className="eq-bar" />
              <span className="eq-bar" />
              <span className="eq-bar" />
              <span className="eq-bar" />
            </span>
          ) : (
            <VolumeX size={17} />
          )}
        </button>

        {showReplay && (
          <button
            type="button"
            className="icon-btn"
            onClick={onReplay}
            aria-label="Replay royal door opening"
            title="Replay opening"
          >
            <RotateCcw size={16} />
          </button>
        )}
      </div>
    </header>
  );
}
