import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, RotateCcw } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/wedding';
import { CornerFiligree, LotusDivider, RotatingMandala } from '../components/RoyalOrnaments';

export function DateRevealPage({ onCelebrate, onToast }) {
  const canvasRef = useRef(null);
  const frameRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const moveCountRef = useRef(0);
  const revealedRef = useRef(false);
  const [revealed, setRevealed] = useState(false);

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    const frame = frameRef.current;
    if (!canvas || !frame) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const rect = frame.getBoundingClientRect();
    const w = Math.max(Math.round(rect.width), 280);
    const h = Math.max(Math.round(rect.height), 210);
    canvas.width = w;
    canvas.height = h;
    revealedRef.current = false;
    setRevealed(false);

    // Brushed antique metallic gold foil
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#D4AE55');
    grad.addColorStop(0.24, '#F8E7B2');
    grad.addColorStop(0.48, '#BD9034');
    grad.addColorStop(0.74, '#EDD287');
    grad.addColorStop(1, '#986D1E');
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Fine brushed shimmer lines
    for (let i = 0; i < 70; i++) {
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(255, 250, 228, 0.22)' : 'rgba(102, 68, 16, 0.14)';
      ctx.lineWidth = 1 + Math.random() * 1.4;
      const y = Math.random() * h;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y + (Math.random() - 0.5) * 16);
      ctx.stroke();
    }

    // Ornate inner filigree frame
    ctx.strokeStyle = 'rgba(84, 42, 16, 0.36)';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.strokeStyle = 'rgba(255, 248, 224, 0.5)';
    ctx.strokeRect(16, 16, w - 32, h - 32);

    // Center lotus jewel dot
    ctx.fillStyle = 'rgba(92, 18, 34, 0.78)';
    ctx.beginPath();
    ctx.arc(w / 2, h / 2 - 42, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Embossed call-to-action
    ctx.textAlign = 'center';
    ctx.fillStyle = '#4A121D';
    ctx.font = '700 13px Cinzel, Georgia, serif';
    ctx.fillText('SCRATCH GOLD LEAF', w / 2, h / 2 - 8);

    ctx.font = 'italic 19px "Cormorant Garamond", Georgia, serif';
    ctx.fillStyle = '#5B2528';
    ctx.fillText('unveiling in slow motion…', w / 2, h / 2 + 22);
  }, []);

  useEffect(() => {
    paintFoil();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!revealedRef.current) paintFoil();
      });
    }
    const onResize = () => {
      if (!revealedRef.current) paintFoil();
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [paintFoil]);

  const completeReveal = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    setRevealed(true);
    const canvas = canvasRef.current;
    if (canvas) {
      const r = canvas.getBoundingClientRect();
      onCelebrate?.(r.left + r.width / 2, r.top + r.height / 2);
    }
    onToast?.(`${WEDDING_CONFIG.day} ${WEDDING_CONFIG.monthYear} • ${WEDDING_CONFIG.city}`);
  }, [onCelebrate, onToast]);

  // Slow-motion AUTOMATIC gold-leaf scratch reveal (~1.1s after page enters!)
  useEffect(() => {
    let rafId = null;
    let cancelled = false;
    let startWall = 0;

    const timer = setTimeout(() => {
      const canvas = canvasRef.current;
      if (!canvas || revealedRef.current || cancelled) return;
      const ctx = canvas.getContext('2d');
      const w = canvas.width;
      const h = canvas.height;
      startWall = performance.now();
      const durationMs = 3800; // graceful unhurried slow-motion scratch sweep!

      let prev = null;
      const step = (now) => {
        if (cancelled || revealedRef.current) return;
        const p = Math.min(1, (now - startWall) / durationMs);

        // Smooth diagonal zig-zag brush strokes clearing the gold foil naturally
        const rows = 5;
        const prog = p * rows;
        const row = Math.min(rows - 1, Math.floor(prog));
        const rp = prog - row;
        const x = row % 2 === 0 ? w * (0.08 + rp * 0.84) : w * (0.92 - rp * 0.84);
        const y = h * (0.18 + (row / (rows - 1)) * 0.64) + Math.sin(p * Math.PI * 10) * 8;

        ctx.globalCompositeOperation = 'destination-out';
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = Math.max(52, h * 0.28);
        ctx.beginPath();
        if (prev) {
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(x, y);
          ctx.stroke();
        } else {
          ctx.arc(x, y, 28, 0, Math.PI * 2);
          ctx.fill();
        }
        prev = { x, y };

        if (p < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          completeReveal();
        }
      };

      rafId = requestAnimationFrame(step);
    }, 1100);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [completeReveal]);

  const checkProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealedRef.current) return;
    const ctx = canvas.getContext('2d');
    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    let cleared = 0;
    let total = 0;
    for (let y = 0; y < height; y += 14) {
      for (let x = 0; x < width; x += 14) {
        total++;
        if (data[(y * width + x) * 4 + 3] < 120) cleared++;
      }
    }
    if (total > 0 && cleared / total > 0.34) {
      completeReveal();
    }
  };

  const getPos = (e) => {
    const r = canvasRef.current.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) * (canvasRef.current.width / r.width),
      y: (e.clientY - r.top) * (canvasRef.current.height / r.height),
    };
  };

  const scratch = (pos) => {
    const ctx = canvasRef.current.getContext('2d');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 48;
    ctx.beginPath();
    if (lastPointRef.current) {
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    } else {
      ctx.arc(pos.x, pos.y, 24, 0, Math.PI * 2);
      ctx.fill();
    }
    lastPointRef.current = pos;
  };

  return (
    <div className="page-card page-parchment">
      <CornerFiligree />
      <RotatingMandala size={340} light={false} opacity={0.07} className="mandala-centered" />

      <div className="page-inner">
        <LotusDivider delay={0.15} />

        <motion.p
          className="section-eyebrow"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22 }}
        >
          A Royal Secret
        </motion.p>

        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          Unveil The Auspicious Date
        </motion.h2>

        <motion.p
          className="section-subtitle"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
        >
          Unveiling our auspicious royal wedding date beneath the antique gold leaf.
        </motion.p>

        <motion.div
          className={`scratch-frame ${revealed ? 'is-glowing' : ''}`}
          initial={{ opacity: 0, scale: 0.92, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="scratch-inner-border" ref={frameRef}>
            <div className="revealed-date-card">
              <p className="rd-label">{WEDDING_CONFIG.saveTheDateLabel}</p>
              <div className="rd-day-wrap">
                <span className="rd-wing" aria-hidden="true" />
                <motion.span
                  className="rd-day"
                  animate={revealed ? { scale: [0.85, 1.12, 1] } : { scale: 1 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                >
                  {WEDDING_CONFIG.day}
                </motion.span>
                <span className="rd-wing rd-wing-right" aria-hidden="true" />
              </div>
              <p className="rd-month">{WEDDING_CONFIG.monthYear}</p>
              <p className="rd-meta">
                {WEDDING_CONFIG.weekday} &bull; {WEDDING_CONFIG.city}
              </p>
              <p className="rd-note">Formal invitation &amp; venue details to follow soon</p>
            </div>

            <canvas
              ref={canvasRef}
              className={`scratch-canvas ${revealed ? 'is-revealed' : ''}`}
              aria-label="Gold foil scratch card covering the wedding date"
              onPointerDown={(e) => {
                if (revealed) return;
                e.stopPropagation(); // prevent page swipe while scratching!
                isDrawingRef.current = true;
                lastPointRef.current = null;
                canvasRef.current.setPointerCapture(e.pointerId);
                scratch(getPos(e));
              }}
              onPointerMove={(e) => {
                if (!isDrawingRef.current || revealed) return;
                e.stopPropagation();
                scratch(getPos(e));
                moveCountRef.current += 1;
                if (moveCountRef.current % 5 === 0) checkProgress();
              }}
              onPointerUp={(e) => {
                if (!isDrawingRef.current) return;
                e.stopPropagation();
                isDrawingRef.current = false;
                lastPointRef.current = null;
                checkProgress();
              }}
              onPointerCancel={() => {
                isDrawingRef.current = false;
                lastPointRef.current = null;
              }}
            />
          </div>
        </motion.div>

        <motion.div
          className="scratch-actions"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          {!revealed ? (
            <button type="button" className="royal-link-btn" onClick={completeReveal}>
              <Sparkles size={13} />
              <span>Or tap here to reveal instantly</span>
            </button>
          ) : (
            <button type="button" className="royal-link-btn" onClick={paintFoil}>
              <RotateCcw size={13} />
              <span>Scratch again</span>
            </button>
          )}
        </motion.div>
      </div>
    </div>
  );
}
