/**
 * Unified Dual-Aspect Silky-Smooth 7-Scene Royal Wedding Film Engine (V11).
 *  - Laptop / Desktop (landscape): native 1920x1080 (16:9) filling the entire screen!
 *  - Phone / Mobile (portrait):    native 1080x1920 (9:16) filling the entire screen!
 *
 * Calm, emotional, cinema-grade pacing:
 *  - Total duration: 100.0 seconds (7 scenes × ~14.29s) — exact match to trimmed Aaj Sajeya WAV (21s–121s)!
 *  - 6 UNIQUE silky-smooth 2.6s royal transitions (Golden Lotus Bloom, Silk Ribbon Sweep,
 *    Floral Shower Cascade, Palace Parallax Drift, Starburst Bokeh Flare, Swirling Rose-Jasmine Ring)
 *  - Royal Indian Floral Artwork: swaying top marigold/rose/jasmine toran, breathing corner floral
 *    bouquets with emerald leaves, and 4 varieties of gently drifting petals & blossoms!
 */

import {
  clamp,
  easeOutCubic,
  easeOutQuart,
  seg,
  seededRand,
  drawLordGanesha,
  drawFoldedHands,
  drawDiya,
  drawGoldText,
  drawLotusDivider,
} from './royalArtwork';
import {
  drawDetailedMandala,
  drawBaroqueScrollFrame,
  drawOrnateScrollCartouche,
  drawRingsWreath,
} from './luxuryMotifs';

export const FILM_DURATION = 100; // Exact 1:40 match to 21s-121s trimmed Aaj Sajeya WAV
const SCENE_DUR = FILM_DURATION / 7; // ~14.2857s per scene

function easeInOutSine(t) {
  return -(Math.cos(Math.PI * clamp(t)) - 1) / 2;
}

const R = seededRand(27012027);

const PETALS = Array.from({ length: 62 }, () => {
  const pick = R();
  return {
    u: R(),
    v: R(),
    vx: -0.009 + R() * 0.018,
    vy: 0.013 + R() * 0.024, // super slow dreamy drift
    size: 8 + R() * 11,
    rot: R() * Math.PI * 2,
    rotSpeed: (R() - 0.5) * 0.6,
    flipPhase: R() * Math.PI * 2,
    flipSpeed: 0.45 + R() * 0.7,
    kind: pick < 0.44 ? 'rose' : pick < 0.68 ? 'marigold' : pick < 0.84 ? 'jasmine' : 'gold',
    alpha: 0.5 + R() * 0.38,
  };
});

// Dedicated floral cascade array for the Scene 3→4 Floral Shower transition
const SHOWER_FLOWERS = Array.from({ length: 48 }, () => {
  const pick = R();
  return {
    startU: -0.18 + R() * 0.65,
    startV: -0.18 + R() * 1.36,
    spanU: 0.75 + R() * 0.55,
    spanV: -0.18 + R() * 0.36,
    size: 13 + R() * 18,
    rot: R() * Math.PI * 2,
    rotSpeed: (R() - 0.5) * 2.2,
    kind: pick < 0.42 ? 'rose' : pick < 0.72 ? 'marigold' : 'jasmine',
    delay: R() * 0.22,
  };
});

const BOKEH = Array.from({ length: 30 }, () => ({
  u: R(),
  v: R(),
  r: 24 + R() * 68,
  vx: -0.005 + R() * 0.01,
  vy: -0.005 - R() * 0.009,
  phase: R() * Math.PI * 2,
  alpha: 0.045 + R() * 0.11,
}));

const LANTERNS = Array.from({ length: 12 }, (_, i) => ({
  u: 0.08 + (i / 11) * 0.84 + (R() - 0.5) * 0.04,
  baseV: 1.08 + i * 0.09,
  speed: 0.012 + R() * 0.009,
  scale: 0.42 + R() * 0.44,
  swayAmp: 12 + R() * 14,
  swaySpeed: 0.18 + R() * 0.16,
  phase: R() * Math.PI * 2,
}));

const FIREWORKS = [
  { t0: 73.0, u: 0.2, v: 0.24, r: 185, n: 46 },
  { t0: 76.5, u: 0.8, v: 0.22, r: 195, n: 48 },
  { t0: 80.2, u: 0.5, v: 0.18, r: 220, n: 54 },
  { t0: 87.2, u: 0.22, v: 0.24, r: 175, n: 44 },
  { t0: 91.2, u: 0.78, v: 0.22, r: 185, n: 46 },
];

export function loadFilmAssets() {
  const loadImg = (src) =>
    new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });

  return Promise.all([
    loadImg('/assets/velvet-doors.jpg'),
    loadImg('/assets/palace-courtyard.jpg'),
    loadImg('/assets/couple-photo.jpeg'),
  ]).then(([doors, courtyard, couple]) => ({ doors, courtyard, couple }));
}

function drawCover(ctx, img, W, H, { scale = 1, filter = 'none', alpha = 1 } = {}) {
  if (!img || !img.complete || !img.naturalWidth) return;
  const ir = img.naturalWidth / img.naturalHeight;
  const cr = W / H;
  let dw, dh;
  if (ir > cr) {
    dh = H * scale;
    dw = dh * ir;
  } else {
    dw = W * scale;
    dh = dw / ir;
  }
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.filter = filter;
  ctx.drawImage(img, (W - dw) * 0.5, (H - dh) * 0.5, dw, dh);
  ctx.filter = 'none';
  ctx.restore();
}

/* =========================================================================
   ROYAL INDIAN FLORAL ARTWORK (Fast Native Canvas — crisp at 1080p & 9:16!)
   ========================================================================= */
function drawRoseBloom(ctx, x, y, r, rot = 0, alpha = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = alpha;

  // Outer velvet crimson petals
  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((i / 6) * Math.PI * 2);
    const pg = ctx.createRadialGradient(0, -r * 0.45, r * 0.08, 0, -r * 0.42, r * 0.7);
    pg.addColorStop(0, '#E3395B');
    pg.addColorStop(0.55, '#9F1130');
    pg.addColorStop(1, '#58071B');
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.arc(0, -r * 0.45, r * 0.54, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 200, 175, 0.22)';
    ctx.lineWidth = Math.max(0.8, r * 0.04);
    ctx.stroke();
    ctx.restore();
  }

  // Mid whorl
  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.rotate((i / 5) * Math.PI * 2 + 0.35);
    const pg = ctx.createRadialGradient(0, -r * 0.25, r * 0.04, 0, -r * 0.25, r * 0.44);
    pg.addColorStop(0, '#F15B78');
    pg.addColorStop(0.65, '#B2163A');
    pg.addColorStop(1, '#6A0B22');
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.arc(0, -r * 0.26, r * 0.36, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Golden-kissed heart
  const cg = ctx.createRadialGradient(0, 0, 0.5, 0, 0, r * 0.26);
  cg.addColorStop(0, '#FFE4A6');
  cg.addColorStop(0.45, '#C91E43');
  cg.addColorStop(1, '#5A081C');
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.24, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawMarigoldBloom(ctx, x, y, r, rot = 0, alpha = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = alpha;

  const layers = [
    { n: 12, dist: 0.48, pr: 0.36, c0: '#FFD66B', c1: '#E67A14', c2: '#993706' },
    { n: 10, dist: 0.32, pr: 0.28, c0: '#FFE58A', c1: '#F29A1D', c2: '#B84B0A' },
    { n: 7, dist: 0.16, pr: 0.2, c0: '#FFF4BE', c1: '#F6B131', c2: '#D96D12' },
  ];
  layers.forEach((L, li) => {
    for (let i = 0; i < L.n; i++) {
      ctx.save();
      ctx.rotate((i / L.n) * Math.PI * 2 + li * 0.28);
      const mg = ctx.createRadialGradient(0, -r * L.dist, 1, 0, -r * L.dist, r * L.pr * 1.15);
      mg.addColorStop(0, L.c0);
      mg.addColorStop(0.6, L.c1);
      mg.addColorStop(1, L.c2);
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.ellipse(0, -r * L.dist, r * L.pr * 0.85, r * L.pr, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  });
  ctx.restore();
}

function drawJasmineBloom(ctx, x, y, r, rot = 0, alpha = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = alpha;

  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.rotate((i / 5) * Math.PI * 2);
    const jg = ctx.createRadialGradient(0, -r * 0.45, 0.5, 0, -r * 0.45, r * 0.52);
    jg.addColorStop(0, '#FFFDF7');
    jg.addColorStop(0.7, '#F5E7CE');
    jg.addColorStop(1, '#DEC49A');
    ctx.fillStyle = jg;
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.46, r * 0.26, r * 0.48, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = '#F2C15A';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawLeaf(ctx, x, y, len, wid, ang, alpha = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang);
  ctx.globalAlpha = alpha;
  const lg = ctx.createLinearGradient(0, 0, len, 0);
  lg.addColorStop(0, '#0C3526');
  lg.addColorStop(0.55, '#1D5E41');
  lg.addColorStop(1, '#3D7D58');
  ctx.fillStyle = lg;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.5, -wid, len, 0);
  ctx.quadraticCurveTo(len * 0.5, wid, 0, 0);
  ctx.fill();
  ctx.strokeStyle = 'rgba(246, 218, 134, 0.32)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(4, 0);
  ctx.lineTo(len * 0.85, 0);
  ctx.stroke();
  ctx.restore();
}

function drawCornerFloralCluster(ctx, cx, cy, scale, angleBase, t, alpha = 0.88) {
  const sway = Math.sin(t * 0.55 + angleBase) * 0.035;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angleBase + sway);
  ctx.scale(scale, scale);
  ctx.globalAlpha = alpha;

  // Emerald foliage radiating outward
  drawLeaf(ctx, 20, -10, 128, 28, -0.58, 0.92);
  drawLeaf(ctx, 18, 10, 122, 26, 0.62, 0.92);
  drawLeaf(ctx, 24, -22, 104, 22, -1.02, 0.85);
  drawLeaf(ctx, 24, 22, 102, 22, 1.04, 0.85);

  // Delicate jasmine sprigs
  drawJasmineBloom(ctx, 104, -56, 17, t * 0.14, 0.95);
  drawJasmineBloom(ctx, 106, 54, 16, -t * 0.16, 0.95);
  drawJasmineBloom(ctx, 78, -82, 15, t * 0.12, 0.9);
  drawJasmineBloom(ctx, 78, 82, 15, -t * 0.12, 0.9);

  // Golden marigold accents
  drawMarigoldBloom(ctx, 56, -44, 28, t * 0.08, 0.95);
  drawMarigoldBloom(ctx, 56, 44, 26, -t * 0.08, 0.95);

  // Hero velvet crimson roses
  drawRoseBloom(ctx, 26, 0, 42, Math.sin(t * 0.3) * 0.08, 1);
  drawRoseBloom(ctx, 84, 0, 26, -Math.sin(t * 0.35) * 0.1, 0.96);

  ctx.restore();
}

function drawRoyalFloralFrame(ctx, W, H, t, alpha = 0.88) {
  const land = W > H;
  const s = land ? 0.92 : 0.78;
  // Four graceful royal floral bouquets framing outer corners (never touching central text!)
  drawCornerFloralCluster(ctx, -18, -18, s, Math.PI * 0.25, t, alpha);
  drawCornerFloralCluster(ctx, W + 18, -18, s, Math.PI * 0.75, t, alpha);
  drawCornerFloralCluster(ctx, -18, H + 18, s * 0.9, -Math.PI * 0.25, t, alpha * 0.92);
  drawCornerFloralCluster(ctx, W + 18, H + 18, s * 0.9, -Math.PI * 0.75, t, alpha * 0.92);

  // Graceful swaying top toran garland kept tightly in the upper margin
  const swags = land ? 5 : 3;
  const spanW = W * (land ? 0.78 : 0.76);
  const startX = (W - spanW) * 0.5;
  const segW = spanW / swags;
  const topY = land ? 14 : 20;
  const sag = land ? 42 : 48;

  ctx.save();
  ctx.globalAlpha = alpha * 0.92;
  for (let i = 0; i < swags; i++) {
    const x0 = startX + i * segW;
    const x1 = x0 + segW;
    const midX = (x0 + x1) * 0.5;
    const swayY = Math.sin(t * 0.85 + i * 0.9) * 3.5;

    // Gold silk thread
    ctx.strokeStyle = 'rgba(246, 214, 134, 0.6)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x0, topY);
    ctx.quadraticCurveTo(midX, topY + sag * 2 + swayY, x1, topY);
    ctx.stroke();

    // Alternating marigold, rose, and jasmine pearl beads along curve
    const steps = 9;
    for (let k = 1; k < steps; k++) {
      const u = k / steps;
      const bx = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * midX + u * u * x1;
      const by = (1 - u) * (1 - u) * topY + 2 * (1 - u) * u * (topY + sag * 2 + swayY) + u * u * topY;
      if (k === Math.floor(steps / 2)) {
        drawRoseBloom(ctx, bx, by, land ? 16 : 15, t * 0.08 + i, 0.96);
        // Tiny hanging golden bell tassel at lowest center of each swag
        ctx.strokeStyle = 'rgba(246, 214, 134, 0.72)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(bx, by + 13);
        ctx.lineTo(bx + swayY * 0.5, by + 36);
        ctx.stroke();
        ctx.fillStyle = '#FFE39A';
        ctx.beginPath();
        ctx.arc(bx + swayY * 0.5, by + 38, 4.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (k % 2 === 0) {
        drawMarigoldBloom(ctx, bx, by, land ? 12 : 11, -t * 0.1 + k, 0.95);
      } else {
        drawJasmineBloom(ctx, bx, by, land ? 10 : 9.5, t * 0.12 + k, 0.95);
      }
    }
  }
  ctx.restore();
}

function drawMaroonVelvet(ctx, W, H, t, assets, alpha = 0.26) {
  const bg = ctx.createRadialGradient(W * 0.5, H * 0.45, 60, W * 0.5, H * 0.5, Math.max(W, H) * 0.72);
  bg.addColorStop(0, '#5B0E23');
  bg.addColorStop(0.45, '#340614');
  bg.addColorStop(0.8, '#1B030B');
  bg.addColorStop(1, '#0E0206');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  if (assets.doors) {
    drawCover(ctx, assets.doors, W, H, { scale: 1.03, filter: 'brightness(0.48) saturate(1.16)', alpha });
  }

  const mR = Math.min(W, H) * 0.22;
  for (const c of [
    { x: 0, y: 0, d: 1 },
    { x: W, y: 0, d: -1 },
    { x: 0, y: H, d: -1 },
    { x: W, y: H, d: 1 },
  ]) {
    drawDetailedMandala(ctx, c.x, c.y, mR, t * 0.02 * c.d, { alpha: 0.34, color: '#F4CE74', rings: 4 });
  }
}

function drawPalaceNight(ctx, W, H, assets, { scale = 1.04, dim = 0.54 } = {}) {
  drawCover(ctx, assets.courtyard, W, H, {
    scale,
    filter: 'brightness(0.62) contrast(1.16) saturate(1.14) sepia(0.12)',
  });
  const ov = ctx.createLinearGradient(0, 0, 0, H);
  ov.addColorStop(0, `rgba(18, 4, 14, ${(dim + 0.16).toFixed(3)})`);
  ov.addColorStop(0.5, `rgba(38, 8, 20, ${(dim * 0.72).toFixed(3)})`);
  ov.addColorStop(1, `rgba(12, 2, 8, ${(dim + 0.24).toFixed(3)})`);
  ctx.fillStyle = ov;
  ctx.fillRect(0, 0, W, H);
}

function drawAtmosphere(ctx, W, H, t, { petals = 0.85 } = {}) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (const b of BOKEH) {
    const y = (((b.v + t * b.vy) % 1.16) + 1.16) % 1.16 * H - H * 0.08;
    const x = (((b.u + t * b.vx) % 1.12) + 1.12) % 1.12 * W - W * 0.06 + Math.sin(t * 0.22 + b.phase) * 18;
    const tw = 0.68 + 0.32 * Math.sin(t * 0.65 + b.phase);
    const rg = ctx.createRadialGradient(x, y, 2, x, y, b.r);
    rg.addColorStop(0, `rgba(255, 228, 150, ${(b.alpha * tw).toFixed(3)})`);
    rg.addColorStop(1, 'rgba(232, 168, 72, 0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(x, y, b.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  for (const p of PETALS) {
    const y = (((p.v + t * p.vy) % 1.12) + 1.12) % 1.12 * H - H * 0.06;
    const x = (((p.u + t * p.vx) % 1.1) + 1.1) % 1.1 * W - W * 0.05 + Math.sin(t * 0.48 + p.flipPhase) * 28;
    // Keep center text crystal clear by calming petals passing directly behind copy
    const calm = Math.abs(x - W * 0.5) < W * 0.29 && y > H * 0.2 && y < H * 0.8 ? 0.22 : 1;
    const flip = Math.cos(t * p.flipSpeed + p.flipPhase);

    ctx.save();
    ctx.globalAlpha = p.alpha * petals * calm;
    ctx.translate(x, y);
    ctx.rotate(p.rot + t * p.rotSpeed);
    if (p.kind === 'rose') {
      ctx.scale(Math.max(0.28, Math.abs(flip)), 1);
      const rg = ctx.createRadialGradient(-2, -2, 1, 0, 0, p.size);
      rg.addColorStop(0, '#EB4568');
      rg.addColorStop(0.65, '#9F1130');
      rg.addColorStop(1, '#58071B');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.92, -p.size * 0.58, p.size * 0.88, p.size * 0.68, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.88, p.size * 0.68, -p.size * 0.92, -p.size * 0.58, 0, -p.size);
      ctx.fill();
    } else if (p.kind === 'marigold') {
      ctx.scale(Math.max(0.32, Math.abs(flip)), 1);
      const mg = ctx.createRadialGradient(0, -p.size * 0.2, 1, 0, 0, p.size);
      mg.addColorStop(0, '#FFE488');
      mg.addColorStop(0.6, '#EE8A19');
      mg.addColorStop(1, '#A44207');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 0.58, p.size * 0.92, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.kind === 'jasmine') {
      drawJasmineBloom(ctx, 0, 0, p.size * 0.95, 0, 1);
    } else {
      ctx.scale(Math.max(0.26, Math.abs(flip)), 1);
      ctx.fillStyle = '#FFE49B';
      ctx.beginPath();
      ctx.moveTo(0, -p.size * 0.72);
      ctx.lineTo(p.size * 0.44, 0);
      ctx.lineTo(0, p.size * 0.72);
      ctx.lineTo(-p.size * 0.44, 0);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
}

function drawLanterns(ctx, W, H, t, alpha = 0.85) {
  ctx.save();
  for (const l of LANTERNS) {
    const v = (((l.baseV - t * l.speed) % 1.25) + 1.25) % 1.25 - 0.1;
    const x = l.u * W + Math.sin(t * l.swaySpeed + l.phase) * l.swayAmp;
    const y = v * H;
    ctx.save();
    ctx.globalAlpha = alpha * clamp(1 - Math.max(0, 0.1 - v) / 0.12, 0.2, 0.92);
    ctx.translate(x, y);
    ctx.scale(l.scale, l.scale);
    const hg = ctx.createRadialGradient(0, 6, 3, 0, 4, 48);
    hg.addColorStop(0, 'rgba(255, 228, 146, 0.48)');
    hg.addColorStop(1, 'rgba(244, 158, 54, 0)');
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.arc(0, 4, 48, 0, Math.PI * 2);
    ctx.fill();
    const lg = ctx.createLinearGradient(0, -24, 0, 22);
    lg.addColorStop(0, '#FFE8AA');
    lg.addColorStop(0.55, '#F5B44A');
    lg.addColorStop(1, '#FFF3C4');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.moveTo(-12, 20);
    ctx.bezierCurveTo(-20, 2, -18, -18, 0, -24);
    ctx.bezierCurveTo(18, -18, 20, 2, 12, 20);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function drawFireworks(ctx, W, H, t, alpha = 0.9) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (const fw of FIREWORKS) {
    const dt = t - fw.t0;
    if (dt < 0 || dt > 4.2) continue;
    const fx = fw.u * W;
    const fy = fw.v * H;
    if (dt < 0.7) {
      const p = easeOutCubic(dt / 0.7);
      const y = fy + 280 - 280 * p;
      ctx.strokeStyle = 'rgba(255, 238, 180, 0.65)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(fx, y);
      ctx.lineTo(fx, y + 60);
      ctx.stroke();
      continue;
    }
    const p = (dt - 0.7) / 3.5;
    if (p > 1) continue;
    const spread = easeOutQuart(clamp(p * 1.1));
    const fade = Math.pow(1 - p, 1.35) * alpha;
    for (let ring = 0; ring < 2; ring++) {
      const count = ring === 0 ? fw.n : Math.floor(fw.n * 0.55);
      const rs = ring === 0 ? 1 : 0.55;
      const col = ring === 0 ? '#FFE28D' : '#FFF4CF';
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + ring * 0.14;
        const dist = fw.r * rs * spread * (0.88 + 0.22 * Math.sin(i * 11.7 + fx));
        const grav = p * p * 56 * rs;
        const sx = fx + Math.cos(ang) * dist;
        const sy = fy + Math.sin(ang) * dist + grav;
        const px = fx + Math.cos(ang) * dist * 0.72;
        const py = fy + Math.sin(ang) * dist * 0.72 + grav * 0.65;
        ctx.globalAlpha = fade * (0.65 + 0.35 * Math.sin(t * 7 + i * 2));
        ctx.strokeStyle = col;
        ctx.lineWidth = ring === 0 ? 2.2 : 1.5;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      }
    }
  }
  ctx.restore();
}

function drawCoupleCircle(ctx, img, cx, cy, r, t, alpha) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.globalAlpha = alpha;

  const halo = ctx.createRadialGradient(0, 0, r * 0.5, 0, 0, r * 1.48);
  halo.addColorStop(0, 'rgba(255, 224, 146, 0.42)');
  halo.addColorStop(0.55, 'rgba(208, 142, 48, 0.14)');
  halo.addColorStop(1, 'rgba(42, 8, 18, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.48, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.rotate(t * 0.06);
  ctx.strokeStyle = 'rgba(248, 214, 134, 0.78)';
  ctx.lineWidth = 2.4;
  ctx.setLineDash([8, 10]);
  ctx.beginPath();
  ctx.arc(0, 0, r + 18, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.clip();
  if (img?.complete && img.naturalWidth > 0) {
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const side = iw * 0.62;
    const breathe = 1 + 0.024 * Math.sin(t * 0.5);
    const ds = r * 2 * breathe;
    ctx.drawImage(img, iw * 0.22, ih * 0.22, side, side, -ds * 0.5, -ds * 0.5, ds, ds);
  }
  ctx.restore();

  ctx.strokeStyle = '#F7DA88';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  // Delicate rose-jasmine buds crowning top-left & bottom-right of circle frame
  drawRoseBloom(ctx, -r * 0.72, -r * 0.72, 22, t * 0.08, 0.96);
  drawJasmineBloom(ctx, -r * 0.54, -r * 0.86, 13, -t * 0.14, 0.95);
  drawRoseBloom(ctx, r * 0.72, r * 0.72, 22, -t * 0.08, 0.96);
  drawJasmineBloom(ctx, r * 0.54, r * 0.86, 13, t * 0.14, 0.95);

  ctx.restore();
}

function drawVignette(ctx, W, H, s = 0.36) {
  const g = ctx.createRadialGradient(W * 0.5, H * 0.5, Math.min(W, H) * 0.28, W * 0.5, H * 0.5, Math.max(W, H) * 0.68);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, `rgba(10, 2, 6, ${s})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

/* =========================================================================
   7 SCENES — Adapts cleanly to BOTH 1920x1080 (Laptop) & 1080x1920 (Phone)
   ========================================================================= */
function renderScene(ctx, W, H, idx, t, assets) {
  const land = W > H;
  const lt = t - idx * SCENE_DUR;

  if (idx === 0) {
    // Scene 1: Doors open → THE MOST AWAITED WEDDING OF THE SINGH FAMILY
    drawPalaceNight(ctx, W, H, assets, { scale: 1.03 + 0.04 * seg(lt, 0, SCENE_DUR), dim: 0.56 });
    drawLanterns(ctx, W, H, t, 0.78);
    const openP = easeInOutSine(seg(lt, 1.4, 5.6));
    const tIn = easeOutCubic(seg(lt, 4.2, 6.8));
    if (tIn > 0.01) {
      const pw = land ? 1120 : 880;
      const ph = land ? 590 : 680;
      const cy = land ? H * 0.49 : H * 0.48;
      drawBaroqueScrollFrame(ctx, W * 0.5, cy, pw, ph, easeOutCubic(seg(lt, 3.8, 6.2)), tIn * 0.96, { fill: true, cornerSize: 102 });
      const yo = (1 - tIn) * 18;
      drawGoldText(ctx, '॥ श्री गणेशाय नमः ॥', W * 0.5, cy - ph * 0.34 + yo, `600 ${land ? 38 : 42}px "Noto Serif Devanagari", serif`, { alpha: tIn, t, color: 'ivory', sheen: false, maxWidth: pw - 90 });
      drawLotusDivider(ctx, W * 0.5, cy - ph * 0.24 + yo, land ? 210 : 180, tIn);
      drawGoldText(ctx, 'THE MOST AWAITED', W * 0.5, cy - ph * 0.13 + yo, `600 ${land ? 34 : 38}px "Cinzel", serif`, { alpha: tIn, t, color: 'ivory', letterSpacing: 7, maxWidth: pw - 90 });
      drawGoldText(ctx, 'WEDDING', W * 0.5, cy + ph * 0.03 + yo, `700 ${land ? 112 : 106}px "Cinzel Decorative", serif`, { alpha: tIn, t, color: 'gold', maxWidth: pw - 90 });
      drawGoldText(ctx, 'OF THE', W * 0.5, cy + ph * 0.18 + yo, `italic 500 ${land ? 36 : 40}px "Cormorant Garamond", serif`, { alpha: tIn, t, color: 'ivory', sheen: false, maxWidth: pw - 90 });
      drawGoldText(ctx, 'SINGH FAMILY', W * 0.5, cy + ph * 0.31 + yo, `700 ${land ? 64 : 60}px "Cinzel Decorative", serif`, { alpha: tIn, t, color: 'gold', letterSpacing: 4, maxWidth: pw - 90 });
      drawOrnateScrollCartouche(ctx, W * 0.5, cy + ph * 0.58 + yo, land ? 560 : 590, 66, tIn);
      drawGoldText(ctx, 'Anjali  ♡  Suyasha', W * 0.5, cy + ph * 0.58 + 2 + yo, '400 48px "Great Vibes", cursive', { alpha: tIn, t, color: 'gold', maxWidth: 500 });
      drawRoyalFloralFrame(ctx, W, H, t, tIn * 0.88);
    }
    if (openP < 0.996) {
      const hw = W * 0.5;
      const sx = Math.max(0.02, Math.cos(openP * Math.PI * 0.49));
      const slide = openP * hw * 0.22;
      for (const isLeft of [true, false]) {
        ctx.save();
        ctx.translate(isLeft ? -slide : W + slide, 0);
        ctx.scale(sx, 1);
        const x0 = isLeft ? 0 : -hw;
        ctx.fillStyle = '#2B0611';
        ctx.fillRect(x0, 0, hw, H);
        if (assets.doors?.complete && assets.doors.naturalWidth > 0) {
          ctx.drawImage(assets.doors, isLeft ? 0 : assets.doors.naturalWidth * 0.5, 0, assets.doors.naturalWidth * 0.5, assets.doors.naturalHeight, x0, 0, hw, H);
        }
        ctx.fillStyle = `rgba(14, 2, 8, ${(0.22 + openP * 0.52).toFixed(3)})`;
        ctx.fillRect(x0, 0, hw, H);
        ctx.fillStyle = '#F6D884';
        ctx.fillRect(isLeft ? x0 + hw - 6 : x0, 0, 6, H);
        ctx.restore();
      }
      const sA = 1 - easeOutCubic(seg(lt, 1.1, 2.2));
      if (sA > 0.01) {
        ctx.save();
        ctx.globalAlpha = sA;
        ctx.translate(W * 0.5, H * 0.5);
        drawGoldText(ctx, '॥ श्री गणेशाय नमः ॥', 0, -210, '600 42px "Noto Serif Devanagari", serif', { t, color: 'ivory', sheen: false, maxWidth: W - 80 });
        ctx.fillStyle = '#6A0E24';
        ctx.strokeStyle = '#F6D884';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(0, 0, 118, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        drawGoldText(ctx, 'AS', 0, -10, '700 82px "Cinzel Decorative", serif', { t, color: 'gold', maxWidth: 200 });
        drawGoldText(ctx, 'ANJALI & SUYASHA', 0, 52, '600 15px "Cinzel", serif', { t, color: 'ivory', letterSpacing: 3.5, sheen: false, maxWidth: 200 });
        drawGoldText(ctx, '27 JANUARY 2027', 0, 200, '600 30px "Cinzel", serif', { t, color: 'gold', letterSpacing: 7, maxWidth: W - 80 });
        ctx.restore();
      }
    }
    drawAtmosphere(ctx, W, H, t, { petals: 0.9 });
    drawVignette(ctx, W, H, 0.34);
  } else if (idx === 1) {
    // Scene 2: Lord Ganesha Mantra
    drawMaroonVelvet(ctx, W, H, t, assets, 0.24);
    const fp = easeOutCubic(seg(lt, 0.3, 2.2));
    const gx = land ? W * 0.29 : W * 0.5;
    const gy = land ? H * 0.5 : H * 0.33;
    const tx = land ? W * 0.67 : W * 0.5;
    const ty = land ? H * 0.3 : H * 0.55;
    drawBaroqueScrollFrame(ctx, W * 0.5, H * 0.51, land ? 1620 : 880, land ? 820 : 1440, fp, 0.96, { fill: true, cornerSize: 108 });
    const gR = easeOutCubic(seg(lt, 0.6, 2.8));
    drawDetailedMandala(ctx, gx, gy, land ? 235 : 235, t * 0.03, { alpha: 0.32 * gR, color: '#F6D884', rings: 3 });
    drawLordGanesha(ctx, gx, gy, (land ? 1.24 : 1.2) + 0.02 * Math.sin(t * 0.55), t, gR);
    drawDiya(ctx, gx - (land ? 190 : 280), gy + (land ? 280 : 265), 0.78, t, 0.3);
    drawDiya(ctx, gx + (land ? 190 : 280), gy + (land ? 280 : 265), 0.78, t, 1.7);

    const mw = land ? 780 : 760;
    const l0 = easeOutCubic(seg(lt, 1.4, 3.2));
    const l1 = easeOutCubic(seg(lt, 2.8, 4.6));
    const l2 = easeOutCubic(seg(lt, 4.2, 6.0));
    const l3 = easeOutCubic(seg(lt, 5.6, 7.6));
    drawGoldText(ctx, '॥ श्री गणेशाय नमः ॥', tx, ty, '700 54px "Noto Serif Devanagari", serif', { alpha: l0, t, color: 'gold', maxWidth: mw });
    drawLotusDivider(ctx, tx, ty + 68, 200, l0);
    drawGoldText(ctx, 'वक्रतुण्ड महाकाय', tx, ty + 152, '600 56px "Noto Serif Devanagari", serif', { alpha: l1, t, color: 'ivory', maxWidth: mw });
    drawGoldText(ctx, 'सूर्यकोटि समप्रभ।', tx, ty + 234, '600 56px "Noto Serif Devanagari", serif', { alpha: l2, t, color: 'ivory', maxWidth: mw });
    drawGoldText(ctx, 'निर्विघ्नं कुरु मे देव', tx, ty + 322, '600 54px "Noto Serif Devanagari", serif', { alpha: l3, t, color: 'gold', maxWidth: mw });
    drawGoldText(ctx, 'सर्वकार्येषु सर्वदा॥', tx, ty + 402, '600 54px "Noto Serif Devanagari", serif', { alpha: l3, t, color: 'gold', maxWidth: mw });
    drawLotusDivider(ctx, tx, ty + 474, 165, l3);
    drawGoldText(ctx, '“May Lord Ganesha bless this sacred union forever.”', tx, ty + 534, `italic 600 ${land ? 30 : 32}px "Cormorant Garamond", serif`, { alpha: l3, t, color: 'ivory', sheen: false, maxWidth: mw });
    drawRoyalFloralFrame(ctx, W, H, t, 0.88);
    drawAtmosphere(ctx, W, H, t, { petals: 0.72 });
    drawVignette(ctx, W, H, 0.34);
  } else if (idx === 2) {
    // Scene 3: Real Couple Photo Circle + COMING TOGETHER OF TWO HEARTS
    drawPalaceNight(ctx, W, H, assets, { scale: 1.03 + 0.04 * seg(lt, 0, SCENE_DUR), dim: 0.56 });
    drawLanterns(ctx, W, H, t, 0.8);
    drawBaroqueScrollFrame(ctx, W * 0.5, H * 0.51, land ? 1580 : 880, land ? 820 : 1440, easeOutCubic(seg(lt, 0.3, 2.2)), 0.96, { fill: true, cornerSize: 108 });
    const hA = easeOutCubic(seg(lt, 0.9, 2.8));
    const pA = easeOutCubic(seg(lt, 1.5, 3.6));
    const nA = easeOutCubic(seg(lt, 2.9, 4.9));

    if (land) {
      drawCoupleCircle(ctx, assets.couple, W * 0.31, H * 0.51, 252, t, pA);
      const tx = W * 0.67;
      drawRingsWreath(ctx, tx, 285, 0.96, t, hA);
      drawGoldText(ctx, 'COMING TOGETHER OF TWO HEARTS', tx, 402, '600 28px "Cinzel", serif', { alpha: hA, t, color: 'ivory', letterSpacing: 5, sheen: false, maxWidth: 760 });
      drawGoldText(ctx, 'Anjali  weds  Suyasha', tx, 524, '400 88px "Great Vibes", cursive', { alpha: nA, t, color: 'gold', maxWidth: 760 });
      drawLotusDivider(ctx, tx, 618, 210, nA);
      drawGoldText(ctx, '“Two souls, one timeless journey —', tx, 690, 'italic 600 36px "Cormorant Garamond", serif', { alpha: nA, t, color: 'ivory', sheen: false, maxWidth: 740 });
      drawGoldText(ctx, 'woven with love, laughter & blessings.”', tx, 746, 'italic 600 36px "Cormorant Garamond", serif', { alpha: nA, t, color: 'ivory', sheen: false, maxWidth: 740 });
    } else {
      drawRingsWreath(ctx, W * 0.5, 385, 1.02, t, hA);
      drawGoldText(ctx, 'COMING TOGETHER', W * 0.5, 505, '600 38px "Cinzel", serif', { alpha: hA, t, color: 'ivory', letterSpacing: 7, maxWidth: 780 });
      drawGoldText(ctx, 'OF TWO HEARTS', W * 0.5, 565, '700 44px "Cinzel", serif', { alpha: hA, t, color: 'gold', letterSpacing: 7, maxWidth: 780 });
      drawCoupleCircle(ctx, assets.couple, W * 0.5, 920, 260, t, pA);
      drawGoldText(ctx, 'Anjali', W * 0.5, 1285, '400 100px "Great Vibes", cursive', { alpha: nA, t, color: 'gold', maxWidth: 760 });
      drawGoldText(ctx, 'weds', W * 0.5, 1364, 'italic 500 42px "Cormorant Garamond", serif', { alpha: nA, t, color: 'ivory', sheen: false });
      drawGoldText(ctx, 'Suyasha', W * 0.5, 1445, '400 100px "Great Vibes", cursive', { alpha: nA, t, color: 'gold', maxWidth: 760 });
      drawLotusDivider(ctx, W * 0.5, 1526, 195, nA);
      drawGoldText(ctx, '“Two souls, one timeless journey —', W * 0.5, 1580, 'italic 600 34px "Cormorant Garamond", serif', { alpha: nA, t, color: 'ivory', sheen: false, maxWidth: 760 });
      drawGoldText(ctx, 'woven with love, laughter & blessings.”', W * 0.5, 1626, 'italic 600 34px "Cormorant Garamond", serif', { alpha: nA, t, color: 'ivory', sheen: false, maxWidth: 760 });
    }
    drawRoyalFloralFrame(ctx, W, H, t, 0.9);
    drawAtmosphere(ctx, W, H, t, { petals: 0.85 });
    drawVignette(ctx, W, H, 0.34);
  } else if (idx === 3) {
    // Scene 4: Parents' Names (D/o & S/o)
    drawMaroonVelvet(ctx, W, H, t, assets, 0.24);
    drawBaroqueScrollFrame(ctx, W * 0.5, H * 0.51, land ? 1580 : 880, land ? 800 : 1400, easeOutCubic(seg(lt, 0.3, 2.2)), 0.96, { fill: true, cornerSize: 108 });
    const a1 = easeOutCubic(seg(lt, 0.9, 2.8));
    const a2 = easeOutCubic(seg(lt, 2.4, 4.4));
    const a3 = easeOutCubic(seg(lt, 3.8, 5.8));

    if (land) {
      drawGoldText(ctx, 'WITH THE BLESSINGS OF', W * 0.5, 240, '600 28px "Cinzel", serif', { alpha: a1, t, color: 'ivory', letterSpacing: 7, sheen: false });
      drawGoldText(ctx, 'Our Beloved Parents', W * 0.5, 322, '400 84px "Great Vibes", cursive', { alpha: a1, t, color: 'gold' });
      drawLotusDivider(ctx, W * 0.5, 396, 240, a1);

      drawGoldText(ctx, 'Anjali', W * 0.28, 520, '400 108px "Great Vibes", cursive', { alpha: a2, t, color: 'gold', maxWidth: 580 });
      drawGoldText(ctx, 'DAUGHTER OF', W * 0.28, 612, '600 22px "Cinzel", serif', { alpha: a2, t, color: 'ivory', letterSpacing: 7, sheen: false });
      drawGoldText(ctx, 'Smt. Neera Singh', W * 0.28, 672, '600 38px "Cormorant Garamond", serif', { alpha: a2, t, color: 'ivory', sheen: false, maxWidth: 560 });
      drawGoldText(ctx, '& Mr. Vijay Bahadur Singh', W * 0.28, 724, '600 38px "Cormorant Garamond", serif', { alpha: a2, t, color: 'ivory', sheen: false, maxWidth: 560 });

      drawOrnateScrollCartouche(ctx, W * 0.5, 586, 190, 68, a2);
      drawGoldText(ctx, 'weds', W * 0.5, 588, 'italic 600 40px "Cormorant Garamond", serif', { alpha: a2, t, color: 'gold', sheen: false });

      drawGoldText(ctx, 'Suyasha', W * 0.72, 520, '400 108px "Great Vibes", cursive', { alpha: a3, t, color: 'gold', maxWidth: 580 });
      drawGoldText(ctx, 'SON OF', W * 0.72, 612, '600 22px "Cinzel", serif', { alpha: a3, t, color: 'ivory', letterSpacing: 7, sheen: false });
      drawGoldText(ctx, 'Smt. Sandhya Singh', W * 0.72, 672, '600 38px "Cormorant Garamond", serif', { alpha: a3, t, color: 'ivory', sheen: false, maxWidth: 560 });
      drawGoldText(ctx, '& Mr. Satyendra Singh', W * 0.72, 724, '600 38px "Cormorant Garamond", serif', { alpha: a3, t, color: 'ivory', sheen: false, maxWidth: 560 });
    } else {
      drawGoldText(ctx, 'WITH THE BLESSINGS OF', W * 0.5, 442, '600 30px "Cinzel", serif', { alpha: a1, t, color: 'ivory', letterSpacing: 7, sheen: false, maxWidth: 760 });
      drawGoldText(ctx, 'Our Beloved Parents', W * 0.5, 526, '400 84px "Great Vibes", cursive', { alpha: a1, t, color: 'gold', maxWidth: 780 });
      drawLotusDivider(ctx, W * 0.5, 606, 220, a1);
      drawGoldText(ctx, 'Anjali', W * 0.5, 735, '400 116px "Great Vibes", cursive', { alpha: a2, t, color: 'gold', maxWidth: 760 });
      drawGoldText(ctx, 'DAUGHTER OF', W * 0.5, 826, '600 24px "Cinzel", serif', { alpha: a2, t, color: 'ivory', letterSpacing: 8, sheen: false });
      drawGoldText(ctx, 'Smt. Neera Singh', W * 0.5, 886, '600 42px "Cormorant Garamond", serif', { alpha: a2, t, color: 'ivory', sheen: false, maxWidth: 760 });
      drawGoldText(ctx, '& Mr. Vijay Bahadur Singh', W * 0.5, 940, '600 42px "Cormorant Garamond", serif', { alpha: a2, t, color: 'ivory', sheen: false, maxWidth: 760 });
      drawOrnateScrollCartouche(ctx, W * 0.5, 1062, 240, 70, a2);
      drawGoldText(ctx, 'weds', W * 0.5, 1064, 'italic 600 42px "Cormorant Garamond", serif', { alpha: a2, t, color: 'gold', sheen: false });
      drawGoldText(ctx, 'Suyasha', W * 0.5, 1212, '400 116px "Great Vibes", cursive', { alpha: a3, t, color: 'gold', maxWidth: 760 });
      drawGoldText(ctx, 'SON OF', W * 0.5, 1304, '600 24px "Cinzel", serif', { alpha: a3, t, color: 'ivory', letterSpacing: 8, sheen: false });
      drawGoldText(ctx, 'Smt. Sandhya Singh', W * 0.5, 1364, '600 42px "Cormorant Garamond", serif', { alpha: a3, t, color: 'ivory', sheen: false, maxWidth: 760 });
      drawGoldText(ctx, '& Mr. Satyendra Singh', W * 0.5, 1418, '600 42px "Cormorant Garamond", serif', { alpha: a3, t, color: 'ivory', sheen: false, maxWidth: 760 });
    }
    drawRoyalFloralFrame(ctx, W, H, t, 0.88);
    drawAtmosphere(ctx, W, H, t, { petals: 0.7 });
    drawVignette(ctx, W, H, 0.34);
  } else if (idx === 4) {
    // Scene 5: Pre-Wedding Festivities (24, 25, 26 Jan)
    drawMaroonVelvet(ctx, W, H, t, assets, 0.22);
    drawBaroqueScrollFrame(ctx, W * 0.5, H * 0.51, land ? 1660 : 895, land ? 820 : 1480, easeOutCubic(seg(lt, 0.3, 2.2)), 0.96, { fill: true, cornerSize: 108 });
    const hA = easeOutCubic(seg(lt, 0.6, 2.4));
    drawGoldText(ctx, 'WEDDING CELEBRATIONS', W * 0.5, land ? 220 : 380, '600 30px "Cinzel", serif', { alpha: hA, t, color: 'ivory', letterSpacing: 7, sheen: false, maxWidth: 780 });
    drawGoldText(ctx, 'Royal Festivities', W * 0.5, land ? 300 : 466, '400 88px "Great Vibes", cursive', { alpha: hA, t, color: 'gold', maxWidth: 780 });
    drawLotusDivider(ctx, W * 0.5, land ? 368 : 542, 220, hA);

    const items = [
      { date: '24 JANUARY 2027', title: 'Khatu Shyam Jagran', color: '#8A1630', border: '#F6D884', d: 1.8 },
      { date: '25 JANUARY 2027', title: 'Matikod & Haldi', color: '#99640E', border: '#FFE58A', d: 3.4 },
      { date: '26 JANUARY 2027', title: 'Mehendi & Ladies Sangeet', color: '#0F523B', border: '#8FE0BD', d: 5.0 },
    ];
    items.forEach((c, i) => {
      const a = easeOutCubic(seg(lt, c.d, c.d + 2.0));
      if (a <= 0.01) return;
      const cw = land ? 485 : 760;
      const ch = land ? 255 : 200;
      const cx = land ? 430 + i * 530 : W * 0.5;
      const cy = (land ? 556 : 728 + i * 265) + (1 - a) * 18;
      ctx.save();
      ctx.globalAlpha = a;
      const cg = ctx.createLinearGradient(cx - cw * 0.5, cy - ch * 0.5, cx + cw * 0.5, cy + ch * 0.5);
      cg.addColorStop(0, c.color);
      cg.addColorStop(1, '#260612');
      ctx.fillStyle = cg;
      ctx.strokeStyle = c.border;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(cx - cw * 0.5, cy - ch * 0.5, cw, ch, 26);
      ctx.fill();
      ctx.stroke();
      // Subtle floral accents on each celebration card corner
      if (i === 0) drawRoseBloom(ctx, cx - cw * 0.44, cy - ch * 0.4, 15, t * 0.08, 0.9);
      else if (i === 1) drawMarigoldBloom(ctx, cx - cw * 0.44, cy - ch * 0.4, 15, -t * 0.08, 0.92);
      else drawJasmineBloom(ctx, cx - cw * 0.44, cy - ch * 0.4, 14, t * 0.1, 0.92);
      drawGoldText(ctx, c.date, cx, cy - 42, `700 ${land ? 24 : 28}px "Cinzel", serif`, { alpha: a, t, color: c.border, letterSpacing: 4, sheen: false, maxWidth: cw - 48 });
      drawGoldText(ctx, c.title, cx, cy + 28, `700 ${land ? 34 : 42}px "Cormorant Garamond", serif`, { alpha: a, t, color: 'ivory', sheen: false, maxWidth: cw - 48 });
      ctx.restore();
    });

    const vA = easeOutCubic(seg(lt, 6.2, 8.0));
    const vy = land ? 792 : 1510;
    drawOrnateScrollCartouche(ctx, W * 0.5, vy, land ? 740 : 700, 108, vA);
    drawGoldText(ctx, 'VENUE FOR ABOVE FUNCTIONS', W * 0.5, vy - 24, '600 19px "Cinzel", serif', { alpha: vA, t, color: 'gold', letterSpacing: 5, sheen: false, maxWidth: 640 });
    drawGoldText(ctx, 'Chandra Vihar Colony', W * 0.5, vy + 22, 'italic 700 38px "Cormorant Garamond", serif', { alpha: vA, t, color: 'ivory', sheen: false, maxWidth: 640 });
    drawRoyalFloralFrame(ctx, W, H, t, 0.86);
    drawAtmosphere(ctx, W, H, t, { petals: 0.65 });
    drawVignette(ctx, W, H, 0.34);
  } else if (idx === 5) {
    // Scene 6: Wedding Date 27 January 2027 & Venue Swasthik Club & Resort
    drawPalaceNight(ctx, W, H, assets, { scale: 1.04 + 0.04 * seg(lt, 0, SCENE_DUR), dim: 0.5 });
    drawFireworks(ctx, W, H, t, 0.95);
    drawLanterns(ctx, W, H, t, 0.85);
    const pw = land ? 1080 : 860;
    const ph = land ? 640 : 860;
    const cy = H * 0.51;
    drawBaroqueScrollFrame(ctx, W * 0.5, cy, pw, ph, easeOutCubic(seg(lt, 0.3, 2.2)), 0.96, { fill: true, cornerSize: 108 });
    const r1 = easeOutCubic(seg(lt, 1.0, 2.8));
    const r2 = easeOutQuart(seg(lt, 2.0, 4.0));
    const r3 = easeOutCubic(seg(lt, 3.2, 5.0));
    const r4 = easeOutCubic(seg(lt, 4.4, 6.2));
    drawGoldText(ctx, 'The Wedding Day', W * 0.5, cy - ph * 0.34, '400 80px "Great Vibes", cursive', { alpha: r1, t, color: 'ivory', sheen: false, maxWidth: pw - 90 });
    drawLotusDivider(ctx, W * 0.5, cy - ph * 0.24, 210, r1);
    ctx.save();
    ctx.translate(W * 0.5, cy - ph * 0.05);
    const ns = 0.88 + 0.12 * r2;
    ctx.scale(ns, ns);
    drawGoldText(ctx, '27', 0, 0, `700 ${land ? 205 : 225}px "Cinzel Decorative", serif`, { alpha: r2, t, color: 'gold', shadowBlur: 44 });
    ctx.restore();
    drawGoldText(ctx, 'JANUARY 2027', W * 0.5, cy + ph * 0.13, '700 58px "Cinzel", serif', { alpha: r3, t, color: 'gold', letterSpacing: 9, maxWidth: pw - 90 });
    drawGoldText(ctx, 'WEDNESDAY', W * 0.5, cy + ph * 0.21, 'italic 600 38px "Cormorant Garamond", serif', { alpha: r3, t, color: 'ivory', letterSpacing: 6, sheen: false });
    drawLotusDivider(ctx, W * 0.5, cy + ph * 0.28, 175, r4);
    drawGoldText(ctx, 'VENUE', W * 0.5, cy + ph * 0.34, '600 22px "Cinzel", serif', { alpha: r4, t, color: 'gold', letterSpacing: 8, sheen: false });
    drawGoldText(ctx, 'Swasthik Club & Resort', W * 0.5, cy + ph * 0.41, 'italic 700 46px "Cormorant Garamond", serif', { alpha: r4, t, color: 'ivory', sheen: false, maxWidth: pw - 90 });
    drawRoyalFloralFrame(ctx, W, H, t, 0.9);
    drawAtmosphere(ctx, W, H, t, { petals: 0.88 });
    drawVignette(ctx, W, H, 0.34);
  } else {
    // Scene 7: With Folded Hands Closing Invitation
    drawMaroonVelvet(ctx, W, H, t, assets, 0.26);
    drawFireworks(ctx, W, H, t, 0.72);
    const pw = land ? 1480 : 880;
    const ph = land ? 820 : 1380;
    drawBaroqueScrollFrame(ctx, W * 0.5, H * 0.51, pw, ph, easeOutCubic(seg(lt, 0.3, 2.2)), 0.96, { fill: true, cornerSize: 108 });
    const hA = easeOutCubic(seg(lt, 0.6, 2.6));
    const tA = easeOutCubic(seg(lt, 1.5, 3.5));
    const bA = easeOutCubic(seg(lt, 2.8, 4.8));
    const sA = easeOutCubic(seg(lt, 4.2, 6.2));
    drawFoldedHands(ctx, W * 0.5, land ? 248 : 530, land ? 1.16 : 1.4, t, hA);
    drawGoldText(ctx, '॥ सादर निमंत्रण ॥', W * 0.5, land ? 370 : 720, '600 38px "Noto Serif Devanagari", serif', { alpha: tA, t, color: 'ivory', sheen: false });
    drawGoldText(ctx, 'With Folded Hands', W * 0.5, land ? 450 : 816, '400 94px "Great Vibes", cursive', { alpha: tA, t, color: 'gold', maxWidth: pw - 90 });
    drawLotusDivider(ctx, W * 0.5, land ? 518 : 896, 210, tA);
    drawGoldText(ctx, 'With folded hands and heartfelt joy,', W * 0.5, land ? 582 : 996, 'italic 600 42px "Cormorant Garamond", serif', { alpha: bA, t, color: 'ivory', sheen: false, maxWidth: pw - 90 });
    drawGoldText(ctx, 'the Singh Family warmly invites you', W * 0.5, land ? 644 : 1072, '600 36px "Cinzel", serif', { alpha: bA, t, color: 'gold', maxWidth: pw - 90 });
    drawGoldText(ctx, 'to be a part of our happiness and bless', W * 0.5, land ? 706 : 1148, 'italic 600 42px "Cormorant Garamond", serif', { alpha: bA, t, color: 'ivory', sheen: false, maxWidth: pw - 90 });
    drawGoldText(ctx, 'Anjali  ♡  Suyasha', W * 0.5, land ? 778 : 1266, '400 66px "Great Vibes", cursive', { alpha: sA, t, color: 'gold', maxWidth: pw - 90 });
    drawOrnateScrollCartouche(ctx, W * 0.5, land ? 862 : 1406, 560, 62, sA);
    drawGoldText(ctx, 'THE SINGH FAMILY', W * 0.5, land ? 864 : 1408, '700 28px "Cinzel Decorative", serif', { alpha: sA, t, color: 'gold', letterSpacing: 4 });
    drawRoyalFloralFrame(ctx, W, H, t, 0.92);
    drawAtmosphere(ctx, W, H, t, { petals: 0.85 });
    drawVignette(ctx, W, H, 0.36);

    const endFade = easeInOutSine(seg(t, FILM_DURATION - 2.6, FILM_DURATION));
    if (endFade > 0.005) {
      ctx.fillStyle = `rgba(10, 2, 6, ${endFade.toFixed(3)})`;
      ctx.fillRect(0, 0, W, H);
    }
  }
}

/* =========================================================================
   6 BESPOKE SILKY-SMOOTH ROYAL TRANSITIONS (2.6s feathered luxury overlays)
   ========================================================================= */
function renderTransitionOverlay(ctx, W, H, idx, p, t) {
  const pulse = Math.sin(p * Math.PI); // peaks cleanly at 0.5

  if (idx === 1) {
    // 1 → 2: Golden Lotus Mandala Bloom
    ctx.save();
    ctx.translate(W * 0.5, H * 0.5);
    const maxR = Math.max(W, H) * 0.42;
    const bloomR = maxR * (0.25 + 0.85 * easeOutCubic(p));
    drawDetailedMandala(ctx, 0, 0, bloomR, p * 0.9 + t * 0.08, {
      alpha: pulse * 0.55,
      color: '#FFE39B',
      rings: 5,
    });
    const mg = ctx.createRadialGradient(0, 0, 20, 0, 0, bloomR * 1.25);
    mg.addColorStop(0, `rgba(255, 232, 168, ${(pulse * 0.28).toFixed(3)})`);
    mg.addColorStop(0.55, `rgba(235, 178, 72, ${(pulse * 0.1).toFixed(3)})`);
    mg.addColorStop(1, 'rgba(235, 178, 72, 0)');
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.arc(0, 0, bloomR * 1.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (idx === 2) {
    // 2 → 3: Diagonal Champagne Silk Light Ribbon
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const rx = -W * 0.35 + p * (W * 1.7);
    ctx.translate(rx, H * 0.5);
    ctx.rotate(-0.24);
    const rw = W * 0.34;
    const rg = ctx.createLinearGradient(-rw, 0, rw, 0);
    rg.addColorStop(0, 'rgba(255, 224, 150, 0)');
    rg.addColorStop(0.5, `rgba(255, 236, 178, ${(pulse * 0.32).toFixed(3)})`);
    rg.addColorStop(1, 'rgba(255, 224, 150, 0)');
    ctx.fillStyle = rg;
    ctx.fillRect(-rw, -H * 1.1, rw * 2, H * 2.2);
    ctx.restore();
  } else if (idx === 3) {
    // 3 → 4: Lush Royal Floral Shower Sweep (Roses, Marigolds & Jasmine!)
    ctx.save();
    for (const f of SHOWER_FLOWERS) {
      const fp = clamp((p - f.delay) / 0.78);
      if (fp <= 0 || fp >= 1) continue;
      const e = easeInOutSine(fp);
      const fx = (f.startU + e * f.spanU) * W;
      const fy = (f.startV + e * f.spanV) * H + Math.sin(fp * Math.PI * 2 + f.rot) * 26;
      const fa = Math.sin(fp * Math.PI) * 0.92;
      const fr = f.rot + fp * f.rotSpeed;
      if (f.kind === 'rose') drawRoseBloom(ctx, fx, fy, f.size, fr, fa);
      else if (f.kind === 'marigold') drawMarigoldBloom(ctx, fx, fy, f.size * 0.92, fr, fa);
      else drawJasmineBloom(ctx, fx, fy, f.size * 0.85, fr, fa);
    }
    ctx.restore();
  } else if (idx === 4) {
    // 4 → 5: Warm Golden Dust Veil + Amber Kiss
    const mg = ctx.createLinearGradient(0, H, 0, 0);
    mg.addColorStop(0, `rgba(255, 212, 120, ${(pulse * 0.18).toFixed(3)})`);
    mg.addColorStop(0.5, `rgba(255, 236, 178, ${(pulse * 0.2).toFixed(3)})`);
    mg.addColorStop(1, `rgba(180, 92, 24, ${(pulse * 0.12).toFixed(3)})`);
    ctx.fillStyle = mg;
    ctx.fillRect(0, 0, W, H);
  } else if (idx === 5) {
    // 5 → 6: Expanding Starburst Golden Bokeh Flare
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const r = Math.min(W, H) * (0.18 + 0.65 * easeOutCubic(p));
    for (let i = 0; i < 3; i++) {
      const rr = r * (0.48 + i * 0.3);
      ctx.strokeStyle = `rgba(255, 230, 152, ${(pulse * (0.36 - i * 0.08)).toFixed(3)})`;
      ctx.lineWidth = 3 - i * 0.7;
      ctx.beginPath();
      ctx.arc(W * 0.5, H * 0.5, rr, 0, Math.PI * 2);
      ctx.stroke();
    }
    const mg = ctx.createRadialGradient(W * 0.5, H * 0.5, 24, W * 0.5, H * 0.5, Math.max(W, H) * 0.62);
    mg.addColorStop(0, `rgba(255, 238, 182, ${(pulse * 0.3).toFixed(3)})`);
    mg.addColorStop(1, 'rgba(255, 190, 82, 0)');
    ctx.fillStyle = mg;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  } else {
    // 6 → 7: Swirling Royal Rose & Jasmine Garland Halo
    ctx.save();
    ctx.translate(W * 0.5, H * 0.5);
    const ringR = Math.min(W, H) * (0.22 + 0.42 * easeOutCubic(p));
    const count = 16;
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + p * 0.85;
      const fx = Math.cos(ang) * ringR;
      const fy = Math.sin(ang) * ringR;
      if (i % 3 === 0) drawRoseBloom(ctx, fx, fy, 24, ang, pulse * 0.9);
      else if (i % 3 === 1) drawMarigoldBloom(ctx, fx, fy, 20, -ang, pulse * 0.88);
      else drawJasmineBloom(ctx, fx, fy, 17, ang, pulse * 0.9);
    }
    ctx.restore();
  }
}

export function renderFilmFrame(ctx, t, assets, W, H) {
  const time = clamp(t, 0, FILM_DURATION);
  ctx.clearRect(0, 0, W, H);

  const fadeDur = 2.6;
  const idx = Math.min(6, Math.floor(time / SCENE_DUR));
  const localT = time - idx * SCENE_DUR;
  const inFade = idx > 0 ? clamp(localT / fadeDur) : 1;

  if (inFade < 1 && idx > 0) {
    const e = easeInOutSine(inFade);

    // Subtle bespoke parallax motion per transition index
    const slideX = idx === 2 ? (1 - e) * 64 : 0;
    const slideY = idx === 4 ? (1 - e) * 38 : 0;

    // Outgoing scene gently breathes away
    ctx.save();
    ctx.globalAlpha = 1;
    const outS = idx === 6 ? 1 + e * 0.036 : 1 + e * 0.026;
    ctx.translate(W * 0.5 - slideX * 0.45, H * 0.5 - slideY * 0.5);
    ctx.scale(outS, outS);
    ctx.translate(-W * 0.5, -H * 0.5);
    renderScene(ctx, W, H, idx - 1, time, assets);
    ctx.restore();

    // Incoming scene gracefully enters & settles smoothly
    ctx.save();
    ctx.globalAlpha = e;
    const inS = idx === 6 ? 1.045 - 0.045 * e : 1.032 - 0.032 * e;
    ctx.translate(W * 0.5 + slideX, H * 0.5 + slideY);
    ctx.scale(inS, inS);
    ctx.translate(-W * 0.5, -H * 0.5);
    renderScene(ctx, W, H, idx, time, assets);
    ctx.restore();

    // Bespoke royal floral/light overlay at transition peak
    renderTransitionOverlay(ctx, W, H, idx, inFade, time);
  } else {
    renderScene(ctx, W, H, idx, time, assets);
  }

  if (time < 1.2) {
    ctx.fillStyle = `rgba(10, 2, 6, ${(1 - easeOutCubic(time / 1.2)).toFixed(3)})`;
    ctx.fillRect(0, 0, W, H);
  }
}
