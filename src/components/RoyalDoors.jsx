import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WEDDING_CONFIG } from '../config/wedding';

export function RoyalDoors({ isOpen, onOpen }) {
  const [opening, setOpening] = useState(false);
  const dustRef = useRef(null);

  useEffect(() => {
    if (!isOpen) setOpening(false);
  }, [isOpen]);

  // Ambient floating golden dust on closed doors
  useEffect(() => {
    if (isOpen) return;
    const canvas = dustRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;

    const resize = () => {
      canvas.width = canvas.offsetWidth || window.innerWidth;
      canvas.height = canvas.offsetHeight || window.innerHeight;
    };
    resize();

    const motes = Array.from({ length: 48 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 0.9 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -0.2 - Math.random() * 0.36,
      a: 0.22 + Math.random() * 0.65,
      p: Math.random() * Math.PI * 2,
    }));

    const loop = (t) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const m of motes) {
        m.x += m.vx + Math.sin(t * 0.001 + m.p) * 0.16;
        m.y += m.vy;
        if (m.y < -10) {
          m.y = canvas.height + 10;
          m.x = Math.random() * canvas.width;
        }
        const glow = 0.45 + 0.55 * Math.sin(t * 0.0024 + m.p);
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(246, 227, 170, ${(m.a * glow).toFixed(3)})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [isOpen]);

  const handleSealClick = () => {
    if (opening) return;
    setOpening(true);
    onOpen();
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          className="doors-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Open the Singh Family Royal Wedding Invitation"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, delay: 2.1, ease: 'easeInOut' }}
        >
          <div className="doors-stage">
            {/* Radiant golden courtyard light spilling from behind the doors */}
            <motion.div
              className="doors-light-spill"
              animate={opening ? { opacity: [0, 1, 0.55, 0.18], scaleX: [0.04, 1.15, 1.55, 2.0] } : { opacity: [0.16, 0.34, 0.16], scaleX: 0.06 }}
              transition={opening ? { duration: 2.6, ease: [0.22, 1, 0.36, 1] } : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
            />

            {/* Left 3D Crushed Velvet Door */}
            <motion.div
              className="door door-left"
              aria-hidden="true"
              animate={
                opening
                  ? { rotateY: -108, boxShadow: '28px 0 50px rgba(0,0,0,0.72)' }
                  : { rotateY: 0, boxShadow: '0 0 0 rgba(0,0,0,0)' }
              }
              transition={{ duration: 3.4, ease: [0.64, 0.02, 0.22, 1] }}
            >
              <div className="door-edge-trim" />
            </motion.div>

            {/* Right 3D Crushed Velvet Door */}
            <motion.div
              className="door door-right"
              aria-hidden="true"
              animate={
                opening
                  ? { rotateY: 108, boxShadow: '-28px 0 50px rgba(0,0,0,0.72)' }
                  : { rotateY: 0, boxShadow: '0 0 0 rgba(0,0,0,0)' }
              }
              transition={{ duration: 3.4, ease: [0.64, 0.02, 0.22, 1] }}
            >
              <div className="door-edge-trim" />
            </motion.div>

            <canvas ref={dustRef} className="dust-canvas" aria-hidden="true" />

            {/* Center Wax Seal & Royal Prompt */}
            <motion.div
              className="doors-centerpiece"
              animate={opening ? { opacity: 0, scale: 1.32, filter: 'blur(6px)' } : { opacity: 1, scale: 1 }}
              transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.p
                className="doors-mantra"
                lang="hi"
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.15 }}
              >
                {WEDDING_CONFIG.mantra}
              </motion.p>

              <motion.p
                className="doors-overline"
                initial={{ opacity: 0, letterSpacing: '0.4em' }}
                animate={{ opacity: 1, letterSpacing: '0.26em' }}
                transition={{ duration: 1, delay: 0.3 }}
              >
                A Royal Wedding Invitation
              </motion.p>

              <motion.button
                type="button"
                className="wax-seal-btn"
                onClick={handleSealClick}
                aria-label="Tap the royal seal to open invitation"
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.94 }}
                initial={{ opacity: 0, scale: 0.78 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="seal-halo" aria-hidden="true" />
                <span className="seal-halo seal-halo-2" aria-hidden="true" />
                <span className="seal-ring" aria-hidden="true">
                  <svg className="seal-ornament-svg" viewBox="0 0 220 220" fill="none">
                    <circle cx="110" cy="110" r="104" stroke="url(#goldGradSeal)" strokeWidth="1.2" strokeDasharray="4 6" opacity="0.95" />
                    <circle cx="110" cy="110" r="94" stroke="url(#goldGradSeal)" strokeWidth="1.6" />
                    <circle cx="110" cy="110" r="85" stroke="rgba(255, 240, 196, 0.45)" strokeWidth="0.9" strokeDasharray="2 5" />
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                      <circle
                        key={deg}
                        cx={110 + Math.cos((deg * Math.PI) / 180) * 104}
                        cy={110 + Math.sin((deg * Math.PI) / 180) * 104}
                        r="2.6"
                        fill="#FFF2C4"
                      />
                    ))}
                    <defs>
                      <linearGradient id="goldGradSeal" x1="0" y1="0" x2="220" y2="220" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#FFF1C2" />
                        <stop offset="45%" stopColor="#C9A24B" />
                        <stop offset="100%" stopColor="#8F6B24" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
                <span className="seal-disc">
                  <svg className="seal-lotus" viewBox="0 0 64 26" fill="none" aria-hidden="true">
                    <path d="M32 3c3.5 5 5.5 10.5 5.5 15-3-1.2-4.7-1.2-5.5-1.2s-2.5 0-5.5 1.2C26.5 13.5 28.5 8 32 3Z" fill="currentColor" />
                    <path d="M24.5 18.8C19 15 15 10 13.5 5.5c6 2.2 10.2 5.8 12.8 11.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    <path d="M39.5 18.8C45 15 49 10 50.5 5.5c-6 2.2-10.2 5.8-12.8 11.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    <path d="M10 21c7-2.2 14.5-1.4 22 1.8 7.5-3.2 15-4 22-1.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  <span className="seal-monogram">AS</span>
                  <span className="seal-caption">{WEDDING_CONFIG.brideName} &amp; {WEDDING_CONFIG.groomName}</span>
                </span>
              </motion.button>

              <motion.p
                className="doors-cta"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.68, 1, 0.68] }}
                transition={{ duration: 2.6, repeat: Infinity, delay: 0.7 }}
              >
                Tap the Royal Seal to Enter
              </motion.p>

              <p className="doors-submeta">
                {WEDDING_CONFIG.day} January 2027 &bull; {WEDDING_CONFIG.city}
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
