import React, { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CHAPTERS } from './config/wedding';
import { shehnaiEngine } from './audio/shehnaiEngine';
import { PetalCanvas } from './components/PetalCanvas';
import { RoyalDoors } from './components/RoyalDoors';
import { FloatingControls } from './components/FloatingControls';
import { WelcomeInvitePage } from './pages/WelcomeInvitePage';
import { OpeningPage } from './pages/AnnouncementPage';
import { CouplePage } from './pages/CouplePage';
import { NightVideoStudio } from './pages/NightVideoStudio';

// Ganesh song (vakratunda-mahakaya.mp3) is ~20s:
// Page 1 (Singh Family Invite): 6.5s -> Page 2 (Ganesh Vandana): 6.0s -> Page 3 (Couple): ~7.5s -> film auto-launches!
const AUTO_ADVANCE_MS = {
  0: 6500,
  1: 6000,
};

const PAGE_VARIANTS = {
  enter: (dir) => ({
    opacity: 0,
    x: dir > 0 ? '14%' : '-14%',
    scale: 0.96,
    filter: 'blur(4px)',
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: (dir) => ({
    opacity: 0,
    x: dir > 0 ? '-12%' : '12%',
    scale: 0.97,
    filter: 'blur(4px)',
    transition: {
      duration: 0.9,
      ease: [0.4, 0, 0.6, 1],
    },
  }),
};

export default function App() {
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [showVideoStudio, setShowVideoStudio] = useState(() => {
    try {
      return new URLSearchParams(window.location.search).get('video') === '1';
    } catch {
      return false;
    }
  });
  const [autoPlayVideo, setAutoPlayVideo] = useState(false);
  const [[pageIndex, direction], setPageState] = useState([0, 1]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [toast, setToast] = useState(null);
  const [veilKey, setVeilKey] = useState(0);

  const petalRef = useRef(null);
  const toastTimerRef = useRef(null);
  const touchStartRef = useRef(null);
  const wheelLockRef = useRef(false);
  const autoUnsealedRef = useRef(false);

  // Auto-unseal directly when opened via the Royal PDF button (?unseal=1) — NO AS seal click needed!
  useEffect(() => {
    let wantUnseal = false;
    try {
      wantUnseal = new URLSearchParams(window.location.search).get('unseal') === '1';
    } catch {
      wantUnseal = false;
    }
    if (!wantUnseal || showVideoStudio || autoUnsealedRef.current) return;
    autoUnsealedRef.current = true;

    let unlocked = false;
    const removeUnlockListeners = () => {
      window.removeEventListener('pointerdown', unlockAudioOnFirstTouch);
      window.removeEventListener('touchstart', unlockAudioOnFirstTouch);
      window.removeEventListener('click', unlockAudioOnFirstTouch);
      window.removeEventListener('keydown', unlockAudioOnFirstTouch);
    };
    const unlockAudioOnFirstTouch = () => {
      if (unlocked) return;
      unlocked = true;
      removeUnlockListeners();
      if (!shehnaiEngine.isPlaying && !shehnaiEngine.ended) {
        shehnaiEngine.playFromStart();
      }
    };
    const unsubAudioCheck = shehnaiEngine.subscribe((playing) => {
      if (playing) {
        unlocked = true;
        removeUnlockListeners();
      }
    });

    const timer = setTimeout(() => {
      setDoorsOpen(true);
      setPageState([0, 1]);
      shehnaiEngine.playFromStart();
      setTimeout(() => {
        petalRef.current?.burst(window.innerWidth / 2, window.innerHeight * 0.45, 48);
      }, 850);

      // If browser blocks unmuted autoplay on initial load, start Ganesh song on first tap anywhere
      if (!unlocked) {
        window.addEventListener('pointerdown', unlockAudioOnFirstTouch, { passive: true });
        window.addEventListener('touchstart', unlockAudioOnFirstTouch, { passive: true });
        window.addEventListener('click', unlockAudioOnFirstTouch, { passive: true });
        window.addEventListener('keydown', unlockAudioOnFirstTouch, { passive: true });
      }
    }, 450);

    return () => {
      clearTimeout(timer);
      unsubAudioCheck();
      removeUnlockListeners();
    };
  }, [showVideoStudio]);

  const showToast = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2600);
  }, []);

  useEffect(() => {
    const unsubPlay = shehnaiEngine.subscribe((playing) => setIsPlaying(playing));
    const unsubEnd = shehnaiEngine.subscribeEnded(() => {
      // As soon as Ganesh ji song completes, launch the Royal Wedding Film DIRECTLY!
      setAutoPlayVideo(true);
      setShowVideoStudio(true);
    });
    return () => {
      unsubPlay();
      unsubEnd();
    };
  }, []);

  const goToPage = useCallback(
    (nextIndex) => {
      const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, nextIndex));
      if (clamped === pageIndex) return;
      const dir = clamped > pageIndex ? 1 : -1;
      setPageState([clamped, dir]);
      setVeilKey((k) => k + 1);
    },
    [pageIndex]
  );

  const handleNext = useCallback(() => goToPage(pageIndex + 1), [goToPage, pageIndex]);
  const handlePrev = useCallback(() => goToPage(pageIndex - 1), [goToPage, pageIndex]);

  // Page 1 & Page 2 auto-advance smoothly while Ganesh ji song keeps playing in full!
  useEffect(() => {
    if (!doorsOpen || showVideoStudio) return;
    const delayMs = AUTO_ADVANCE_MS[pageIndex];
    if (!delayMs) return;
    const timer = setTimeout(() => goToPage(pageIndex + 1), delayMs);
    return () => clearTimeout(timer);
  }, [doorsOpen, showVideoStudio, pageIndex, goToPage]);

  const handleOpenDoors = () => {
    setDoorsOpen(true);
    setPageState([0, 1]);
    shehnaiEngine.playFromStart(); // Vakratunda Mahakaya plays in FULL -> launches film directly!
    setTimeout(() => {
      petalRef.current?.burst(window.innerWidth / 2, window.innerHeight * 0.45, 48);
    }, 850);
  };

  const handleReplayDoors = () => {
    setDoorsOpen(false);
    setPageState([0, -1]);
  };

  const handleToggleMusic = () => {
    const nowPlaying = shehnaiEngine.toggle();
    showToast(nowPlaying ? 'Music playing' : 'Music paused');
  };

  const handleOpenVideoStudio = () => {
    shehnaiEngine.pause();
    setAutoPlayVideo(true);
    setShowVideoStudio(true);
  };

  // Keyboard navigation
  useEffect(() => {
    if (!doorsOpen || showVideoStudio) return;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [doorsOpen, showVideoStudio, handleNext, handlePrev]);

  const handleWheel = (e) => {
    if (!doorsOpen || showVideoStudio || wheelLockRef.current) return;
    const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(delta) < 32) return;
    wheelLockRef.current = true;
    if (delta > 0) handleNext();
    else handlePrev();
    setTimeout(() => {
      wheelLockRef.current = false;
    }, 950);
  };

  const handleTouchStart = (e) => {
    if (!doorsOpen || showVideoStudio) return;
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e) => {
    if (!doorsOpen || showVideoStudio || !touchStartRef.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartRef.current.x;
    const dy = t.clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      if (dx < 0) handleNext();
      else handlePrev();
    } else if (Math.abs(dy) > 72 && Math.abs(dy) > Math.abs(dx) * 1.3) {
      if (dy < 0) handleNext();
      else handlePrev();
    }
  };

  if (showVideoStudio) {
    return (
      <NightVideoStudio
        autoPlay={autoPlayVideo}
        onBack={() => {
          setAutoPlayVideo(false);
          setShowVideoStudio(false);
        }}
      />
    );
  }

  const currentChapter = CHAPTERS[pageIndex];

  return (
    <div
      className="app-viewport"
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="ambient-backdrop" aria-hidden="true" />
      <PetalCanvas ref={petalRef} active={doorsOpen} density={14} />

      <FloatingControls
        isPlaying={isPlaying}
        onToggleMusic={handleToggleMusic}
        onReplay={handleReplayDoors}
        onOpenVideo={doorsOpen ? handleOpenVideoStudio : null}
        showReplay={doorsOpen}
        chapterTitle={currentChapter.title}
        pageIndex={pageIndex}
        totalPages={CHAPTERS.length}
      />

      <div className="folio-shell">
        <RoyalDoors isOpen={doorsOpen} onOpen={handleOpenDoors} />

        <motion.div
          key={`veil-${veilKey}`}
          className="page-transition-shimmer"
          initial={{ x: direction > 0 ? '110%' : '-110%', opacity: 0.45 }}
          animate={{ x: direction > 0 ? '-120%' : '120%', opacity: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        />

        <main className="folio-stage" aria-live="polite">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.section
              key={currentChapter.id}
              className="page-motion-wrap"
              custom={direction}
              variants={PAGE_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              aria-label={currentChapter.title}
            >
              {currentChapter.id === 'invite' ? (
                <WelcomeInvitePage onNext={handleNext} />
              ) : currentChapter.id === 'opening' ? (
                <OpeningPage onNext={handleNext} />
              ) : (
                <CouplePage onOpenVideo={handleOpenVideoStudio} onReplay={handleReplayDoors} />
              )}
            </motion.section>
          </AnimatePresence>
        </main>

        {/* Subtle gold hairline progress bar on auto-advancing pages */}
        {doorsOpen && AUTO_ADVANCE_MS[pageIndex] && (
          <div className="auto-progress-track" aria-hidden="true">
            <motion.div
              key={`auto-${pageIndex}`}
              className="auto-progress-fill"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: AUTO_ADVANCE_MS[pageIndex] / 1000, ease: 'linear' }}
            />
          </div>
        )}

        {/* Minimal translucent gold dots */}
        {doorsOpen && (
          <div className="minimal-page-dots" aria-label="Invitation pages">
            {CHAPTERS.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                className={`minimal-dot ${idx === pageIndex ? 'is-active' : ''}`}
                onClick={() => goToPage(idx)}
                aria-label={`Go to ${ch.title}`}
              />
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="royal-toast"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 18, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 14, x: '-50%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
