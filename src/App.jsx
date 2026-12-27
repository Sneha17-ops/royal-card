import React, { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CHAPTERS } from './config/wedding';
import { shehnaiEngine } from './audio/shehnaiEngine';
import { PetalCanvas } from './components/PetalCanvas';
import { RoyalDoors } from './components/RoyalDoors';
import { FloatingControls } from './components/FloatingControls';
import { OpeningPage } from './pages/AnnouncementPage';
import { CouplePage } from './pages/CouplePage';
import { NightVideoStudio } from './pages/NightVideoStudio';

const PAGE1_MS = 7500; // Ganesh Vandana -> Anjali weds Suyasha
const PAGE2_MS = 6800; // Couple photo admiration -> automatically starts 7-scene Wedding Film!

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

  const showToast = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2600);
  }, []);

  useEffect(() => {
    return shehnaiEngine.subscribe((playing) => setIsPlaying(playing));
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

  // Seamless end-to-end auto-journey: Page 1 -> Page 2 -> Auto-starts 7-Scene Royal Wedding Film!
  useEffect(() => {
    if (!doorsOpen || showVideoStudio) return;
    if (pageIndex === 0) {
      const timer = setTimeout(() => goToPage(1), PAGE1_MS);
      return () => clearTimeout(timer);
    }
    if (pageIndex === 1) {
      const timer = setTimeout(() => {
        shehnaiEngine.pause();
        setAutoPlayVideo(true);
        setShowVideoStudio(true);
      }, PAGE2_MS);
      return () => clearTimeout(timer);
    }
  }, [doorsOpen, showVideoStudio, pageIndex, goToPage]);

  const handleOpenDoors = () => {
    setDoorsOpen(true);
    setPageState([0, 1]);
    shehnaiEngine.playFromStart(); // Vakratunda Mahakaya on Page 1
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
              {currentChapter.id === 'opening' ? (
                <OpeningPage onNext={handleNext} />
              ) : (
                <CouplePage onOpenVideo={handleOpenVideoStudio} onReplay={handleReplayDoors} />
              )}
            </motion.section>
          </AnimatePresence>
        </main>

        {/* Subtle gold auto-advance hairline on BOTH Page 1 and Page 2 */}
        {doorsOpen && (
          <div className="auto-progress-track" aria-hidden="true">
            <motion.div
              key={`auto-${pageIndex}`}
              className="auto-progress-fill"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: (pageIndex === 0 ? PAGE1_MS : PAGE2_MS) / 1000, ease: 'linear' }}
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
