import React, { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';

const PETAL_COLORS = [
  { fill: 'rgba(148, 22, 48, 0.78)', stroke: 'rgba(92, 10, 26, 0.3)' },   // Royal crimson rose
  { fill: 'rgba(189, 64, 84, 0.72)', stroke: 'rgba(128, 28, 46, 0.25)' },  // Heirloom rose
  { fill: 'rgba(222, 168, 66, 0.76)', stroke: 'rgba(145, 98, 24, 0.28)' }, // Antique gold leaf
  { fill: 'rgba(240, 178, 176, 0.66)', stroke: 'rgba(176, 102, 104, 0.2)' },// Blush peony
  { fill: 'rgba(246, 227, 170, 0.72)', stroke: 'rgba(180, 134, 42, 0.25)' },// Warm champagne gold
];

const BURST_COLORS = ['#F6E3AA', '#D4AA4B', '#9E1F39', '#E6A7AC', '#FFF5D9', '#E59A3A'];

export const PetalCanvas = forwardRef(function PetalCanvas({ active = true, density = 18 }, ref) {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    petals: [],
    confetti: [],
    sparkles: [],
    raf: null,
    active: true,
  });

  useImperativeHandle(ref, () => ({
    burst(cx, cy, count = 52) {
      const s = stateRef.current;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.6 + Math.random() * 6.8;
        s.confetti.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 3.2,
          size: 5 + Math.random() * 7.5,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.24,
          life: 1,
          decay: 0.0085 + Math.random() * 0.009,
          color: BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)],
          kind: Math.random() > 0.35 ? 'petal' : 'spark',
        });
      }
    },
    flowerShower(count = 75) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const w = canvas.width;
      const s = stateRef.current;
      for (let i = 0; i < count; i++) {
        const angle = Math.PI * 0.5 + (Math.random() - 0.5) * 0.65;
        const speed = 1.4 + Math.random() * 4.2;
        s.confetti.push({
          x: Math.random() * w,
          y: -18 - Math.random() * 140,
          vx: Math.cos(angle) * speed * (Math.random() > 0.5 ? 1 : -1) * 0.6,
          vy: Math.sin(angle) * speed,
          size: 7 + Math.random() * 8,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.14,
          life: 1.4,
          decay: 0.0055 + Math.random() * 0.004,
          color: BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)],
          kind: Math.random() > 0.22 ? 'petal' : 'spark',
        });
      }
    },
  }));

  useEffect(() => {
    stateRef.current.active = active;
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const s = stateRef.current;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const makePetal = (top = true) => {
      const palette = PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];
      return {
        x: Math.random() * canvas.width,
        y: top ? -24 - Math.random() * canvas.height * 0.35 : Math.random() * canvas.height,
        size: 6 + Math.random() * 8,
        vx: -0.2 + Math.random() * 0.4,
        vy: 0.32 + Math.random() * 0.56, // silky slow-motion fall
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.014,
        sway: Math.random() * Math.PI * 2,
        wobble: Math.random() * Math.PI * 2,
        palette,
      };
    };

    const makeSparkle = () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 0.9 + Math.random() * 1.8,
      vy: -0.15 - Math.random() * 0.28,
      vx: (Math.random() - 0.5) * 0.2,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.22 + Math.random() * 0.55,
    });

    s.petals = Array.from({ length: density }, (_, i) => makePetal(i > 5));
    s.sparkles = Array.from({ length: 24 }, () => makeSparkle());

    const drawPetalShape = (size, wobble) => {
      const scaleY = 0.45 + 0.22 * Math.sin(wobble);
      ctx.beginPath();
      ctx.moveTo(-size, 0);
      ctx.bezierCurveTo(-size * 0.6, -size * scaleY * 1.6, size * 0.7, -size * scaleY * 1.3, size, 0);
      ctx.bezierCurveTo(size * 0.7, size * scaleY * 1.2, -size * 0.6, size * scaleY * 1.3, -size, 0);
      ctx.closePath();
    };

    const render = (t) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Ambient drifting gold dust sparkles
      if (s.active) {
        for (const sp of s.sparkles) {
          sp.x += sp.vx + Math.sin(t * 0.001 + sp.phase) * 0.14;
          sp.y += sp.vy;
          if (sp.y < -8) {
            sp.y = canvas.height + 8;
            sp.x = Math.random() * canvas.width;
          }
          const glow = 0.4 + 0.6 * Math.sin(t * 0.0028 + sp.phase);
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(246, 227, 170, ${(sp.alpha * glow).toFixed(3)})`;
          ctx.fill();
        }

        // Falling rose petals & marigold leaf
        for (const p of s.petals) {
          p.x += p.vx + Math.sin(t * 0.0011 + p.sway) * 0.52;
          p.y += p.vy;
          p.rot += p.vrot;
          p.wobble += 0.025;
          if (p.y > canvas.height + 28) {
            Object.assign(p, makePetal(true));
          }
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          drawPetalShape(p.size, p.wobble);
          ctx.fillStyle = p.palette.fill;
          ctx.fill();
          ctx.strokeStyle = p.palette.stroke;
          ctx.lineWidth = 0.7;
          ctx.stroke();
          ctx.restore();
        }
      }

      // Celebratory bursts & flower showers
      for (let i = s.confetti.length - 1; i >= 0; i--) {
        const c = s.confetti[i];
        c.x += c.vx + Math.sin(t * 0.003 + i) * 0.35;
        c.y += c.vy;
        c.vy += 0.1;
        c.vx *= 0.992;
        c.rot += c.vrot;
        c.life -= c.decay;
        if (c.life <= 0 || c.y > canvas.height + 40) {
          s.confetti.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.min(Math.max(c.life, 0), 1);
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        if (c.kind === 'spark') {
          ctx.fillStyle = c.color;
          ctx.beginPath();
          ctx.moveTo(0, -c.size * 0.55);
          ctx.lineTo(c.size * 0.22, -c.size * 0.22);
          ctx.lineTo(c.size * 0.55, 0);
          ctx.lineTo(c.size * 0.22, c.size * 0.22);
          ctx.lineTo(0, c.size * 0.55);
          ctx.lineTo(-c.size * 0.22, c.size * 0.22);
          ctx.lineTo(-c.size * 0.55, 0);
          ctx.lineTo(-c.size * 0.22, -c.size * 0.22);
          ctx.closePath();
          ctx.fill();
        } else {
          drawPetalShape(c.size, c.rot * 0.7);
          ctx.fillStyle = c.color;
          ctx.fill();
        }
        ctx.restore();
      }

      s.raf = requestAnimationFrame(render);
    };

    s.raf = requestAnimationFrame(render);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(s.raf);
      window.removeEventListener('resize', resize);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className="petal-canvas"
      aria-hidden="true"
    />
  );
});
