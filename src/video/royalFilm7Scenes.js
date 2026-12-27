/**
 * 70-Second Vertical Portrait (1080x1920 — 9:16) Royal Indian Wedding Film.
 * Perfect for WhatsApp Status, Instagram Reels, Mobile Portrait & Laptop preview.
 * Real downloadable MP4/WebM with embedded "Din Shagna Da" chorus audio!
 *
 * 7 Exact Scenes:
 *  00:00 – 00:10  Scene 1: Velvet Zari Doors Opening → "THE MOST AWAITED WEDDING OF THE SINGH FAMILY"
 *  00:10 – 00:20  Scene 2: Lord Ganesha Sanctum & Hindi Mantra (Vakratunda Mahakaya)
 *  00:20 – 00:30  Scene 3: Real Couple Photo (Circle Frame) + "COMING TOGETHER OF TWO HEARTS" + quote
 *  00:30 – 00:40  Scene 4: Parents' Names (D/o & S/o)
 *  00:40 – 00:51  Scene 5: All Pre-Wedding Functions (24, 25, 26 Jan — Chandra Vihar Colony)
 *  00:51 – 01:01  Scene 6: Wedding Date (27 January 2027) & Venue (Swasthik Club & Resort)
 *  01:01 – 01:10  Scene 7: With Folded Hands — Final Royal Invitation (Singh Family)
 */

import {
  W,
  H,
  clamp,
  easeOutCubic,
  easeInOutCubic,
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

export const FW = W; // 1080
export const FH = H; // 1920
export const FILM_DURATION = 70; // seconds

const R = seededRand(27012027);

const PETALS = Array.from({ length: 48 }, () => ({
  x: R() * W,
  y: R() * H,
  vx: -12 + R() * 24,
  vy: 24 + R() * 38,
  size: 7 + R() * 11,
  rot: R() * Math.PI * 2,
  rotSpeed: (R() - 0.5) * 0.9,
  flipPhase: R() * Math.PI * 2,
  flipSpeed: 0.7 + R() * 1.1,
  kind: R() < 0.6 ? 'rose' : R() < 0.85 ? 'gold' : 'ivory',
  alpha: 0.48 + R() * 0.4,
}));

const BOKEH = Array.from({ length: 30 }, () => ({
  x: R() * W,
  y: R() * H,
  r: 22 + R() * 60,
  vx: (R() - 0.5) * 8,
  vy: -6 - R() * 14,
  phase: R() * Math.PI * 2,
  alpha: 0.05 + R() * 0.13,
}));

const LANTERNS = Array.from({ length: 12 }, (_, i) => ({
  x: 80 + (i / 11) * (W - 160) + (R() - 0.5) * 60,
  baseY: H + 80 + i * 110 + R() * 140,
  speed: 16 + R() * 14,
  scale: 0.45 + R() * 0.5,
  swayAmp: 10 + R() * 16,
  swaySpeed: 0.25 + R() * 0.2,
  phase: R() * Math.PI * 2,
}));

const FIREWORKS = [
  { t0: 52.0, x: 225, y: 310, r: 190, n: 48 },
  { t0: 54.4, x: 855, y: 275, r: 205, n: 50 },
  { t0: 57.1, x: 540, y: 220, r: 230, n: 56 },
  { t0: 62.5, x: 245, y: 290, r: 175, n: 44 },
  { t0: 65.0, x: 835, y: 265, r: 185, n: 46 },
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

function drawCover(ctx, img, { scale = 1, panX = 0, panY = 0, filter = 'none', alpha = 1 } = {}) {
  if (!img || !img.complete || !img.naturalWidth) return false;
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
  ctx.drawImage(img, (W - dw) * 0.5 + panX, (H - dh) * 0.5 + panY, dw, dh);
  ctx.filter = 'none';
  ctx.restore();
  return true;
}

function drawRoyalMaroonBackdrop(ctx, t, assets, { textureAlpha = 0.28 } = {}) {
  const bg = ctx.createRadialGradient(W * 0.5, H * 0.44, 60, W * 0.5, H * 0.5, H * 0.72);
  bg.addColorStop(0, '#5B0E23');
  bg.addColorStop(0.45, '#340614');
  bg.addColorStop(0.8, '#1B030B');
  bg.addColorStop(1, '#0E0206');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  if (assets.doors) {
    drawCover(ctx, assets.doors, {
      scale: 1.03,
      filter: 'brightness(0.48) saturate(1.16)',
      alpha: textureAlpha,
    });
  }

  for (const c of [
    { x: 0, y: 0, d: 1 },
    { x: W, y: 0, d: -1 },
    { x: 0, y: H, d: -1 },
    { x: W, y: H, d: 1 },
  ]) {
    drawDetailedMandala(ctx, c.x, c.y, 235, t * 0.03 * c.d, {
      alpha: 0.34,
      color: '#F4CE74',
      rings: 4,
    });
  }
}

function drawPalaceCourtyardNight(ctx, t, assets, { scale = 1.04, dim = 0.54 } = {}) {
  drawCover(ctx, assets.courtyard, {
    scale,
    filter: 'brightness(0.62) contrast(1.16) saturate(1.15) sepia(0.12)',
  });
  const ov = ctx.createLinearGradient(0, 0, 0, H);
  ov.addColorStop(0, `rgba(18, 4, 14, ${(dim + 0.18).toFixed(3)})`);
  ov.addColorStop(0.48, `rgba(38, 8, 20, ${(dim * 0.76).toFixed(3)})`);
  ov.addColorStop(1, `rgba(12, 2, 8, ${(dim + 0.25).toFixed(3)})`);
  ctx.fillStyle = ov;
  ctx.fillRect(0, 0, W, H);
}

function drawAtmosphere(ctx, t, { petals = 0.8, centerCalm = true } = {}) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (const b of BOKEH) {
    const y = (((b.y + t * b.vy) % (H + 120)) + (H + 120)) % (H + 120) - 60;
    const x = (((b.x + Math.sin(t * 0.3 + b.phase) * 20 + t * b.vx) % (W + 120)) + (W + 120)) % (W + 120) - 60;
    const tw = 0.65 + 0.35 * Math.sin(t * 0.9 + b.phase);
    const rg = ctx.createRadialGradient(x, y, 2, x, y, b.r);
    rg.addColorStop(0, `rgba(255, 228, 150, ${(b.alpha * tw).toFixed(3)})`);
    rg.addColorStop(1, 'rgba(232, 168, 72, 0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(x, y, b.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  if (petals > 0.01) {
    for (const p of PETALS) {
      const y = (((p.y + t * p.vy) % (H + 80)) + (H + 80)) % (H + 80) - 40;
      const x = (((p.x + Math.sin(t * 0.65 + p.flipPhase) * 30 + t * p.vx) % (W + 80)) + (W + 80)) % (W + 80) - 40;
      const calm = centerCalm && Math.abs(x - W * 0.5) < 340 && y > 320 && y < 1450 ? 0.28 : 1;
      const flip = Math.cos(t * p.flipSpeed + p.flipPhase);

      ctx.save();
      ctx.globalAlpha = p.alpha * petals * calm;
      ctx.translate(x, y);
      ctx.rotate(p.rot + t * p.rotSpeed);
      ctx.scale(Math.max(0.24, Math.abs(flip)), 1);

      if (p.kind === 'rose') {
        const rg = ctx.createRadialGradient(-2, -2, 1, 0, 0, p.size);
        rg.addColorStop(0, '#E3395B');
        rg.addColorStop(0.6, '#9B112E');
        rg.addColorStop(1, '#58071B');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.55, p.size * 0.85, p.size * 0.65, 0, p.size);
        ctx.bezierCurveTo(-p.size * 0.85, p.size * 0.65, -p.size * 0.9, -p.size * 0.55, 0, -p.size);
        ctx.fill();
      } else if (p.kind === 'gold') {
        ctx.fillStyle = '#FFE49B';
        ctx.beginPath();
        ctx.moveTo(0, -p.size * 0.72);
        ctx.lineTo(p.size * 0.44, 0);
        ctx.lineTo(0, p.size * 0.72);
        ctx.lineTo(-p.size * 0.44, 0);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillStyle = 'rgba(255, 240, 224, 0.78)';
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 0.68, p.size * 0.44, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }
}

function drawLanterns(ctx, t, alpha = 0.88) {
  ctx.save();
  for (const l of LANTERNS) {
    const travel = H + 260;
    const y = (((l.baseY - t * l.speed) % travel) + travel) % travel - 130;
    const x = l.x + Math.sin(t * l.swaySpeed + l.phase) * l.swayAmp;
    ctx.save();
    ctx.globalAlpha = alpha * clamp(1 - Math.max(0, 140 - y) / 180, 0.25, 0.94);
    ctx.translate(x, y);
    ctx.scale(l.scale, l.scale);
    const hg = ctx.createRadialGradient(0, 6, 3, 0, 4, 52);
    hg.addColorStop(0, 'rgba(255, 228, 146, 0.52)');
    hg.addColorStop(1, 'rgba(244, 158, 54, 0)');
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.arc(0, 4, 52, 0, Math.PI * 2);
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

function drawFireworks(ctx, t, alpha = 0.95) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (const fw of FIREWORKS) {
    const dt = t - fw.t0;
    if (dt < 0 || dt > 3.5) continue;
    if (dt < 0.55) {
      const p = easeOutCubic(dt / 0.55);
      const y = fw.y + 300 - 300 * p;
      const tg = ctx.createLinearGradient(fw.x, y, fw.x, y + 65);
      tg.addColorStop(0, '#FFF8DC');
      tg.addColorStop(1, 'rgba(255, 200, 90, 0)');
      ctx.strokeStyle = tg;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(fw.x, y);
      ctx.lineTo(fw.x, y + 65);
      ctx.stroke();
      continue;
    }
    const p = (dt - 0.55) / 2.95;
    if (p > 1) continue;
    const spread = easeOutQuart(clamp(p * 1.1));
    const fade = Math.pow(1 - p, 1.35) * alpha;
    for (let ring = 0; ring < 2; ring++) {
      const count = ring === 0 ? fw.n : Math.floor(fw.n * 0.55);
      const rs = ring === 0 ? 1 : 0.55;
      const col = ring === 0 ? '#FFE28D' : '#FFF4CF';
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + ring * 0.14;
        const dist = fw.r * rs * spread * (0.88 + 0.22 * Math.sin(i * 11.7 + fw.x));
        const grav = p * p * 62 * rs;
        const sx = fw.x + Math.cos(ang) * dist;
        const sy = fw.y + Math.sin(ang) * dist + grav;
        const px = fw.x + Math.cos(ang) * dist * 0.72;
        const py = fw.y + Math.sin(ang) * dist * 0.72 + grav * 0.65;
        ctx.globalAlpha = fade * (0.65 + 0.35 * Math.sin(t * 10 + i * 2));
        ctx.strokeStyle = col;
        ctx.lineWidth = ring === 0 ? 2.2 : 1.6;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      }
    }
  }
  ctx.restore();
}

/** Circular Antique-Gold Portrait Frame drawing Anjali & Suyasha's REAL photo cleanly cropped on their smiling faces! */
function drawRealCoupleCircle(ctx, img, cx, cy, r, t = 0, alpha = 1) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.globalAlpha = alpha;

  // Radiant golden halo
  const halo = ctx.createRadialGradient(0, 0, r * 0.5, 0, 0, r * 1.48);
  halo.addColorStop(0, 'rgba(255, 224, 146, 0.42)');
  halo.addColorStop(0.55, 'rgba(208, 142, 48, 0.14)');
  halo.addColorStop(1, 'rgba(42, 8, 18, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.48, 0, Math.PI * 2);
  ctx.fill();

  // Slowly rotating dashed outer gold ring
  ctx.save();
  ctx.rotate(t * 0.09);
  ctx.strokeStyle = 'rgba(248, 214, 134, 0.78)';
  ctx.lineWidth = 2.6;
  ctx.setLineDash([8, 10]);
  ctx.beginPath();
  ctx.arc(0, 0, r + 20, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // Inner circle clipped photo
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.clip();

  if (img && img.complete && img.naturalWidth > 0) {
    // Tight waist-up square crop centered directly on Anjali & Suyasha's faces
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const side = iw * 0.62;
    const sx = iw * 0.22;
    const sy = ih * 0.22;
    const breathe = 1 + 0.025 * Math.sin(t * 0.75);
    const drawSize = r * 2 * breathe;
    ctx.drawImage(img, sx, sy, side, side, -drawSize * 0.5, -drawSize * 0.5, drawSize, drawSize);
  } else {
    ctx.fillStyle = '#4A0C1D';
    ctx.fillRect(-r, -r, r * 2, r * 2);
  }
  ctx.restore();

  // Crisp double antique-gold rim
  ctx.strokeStyle = '#F7DA88';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 244, 204, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, r - 9, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

function drawVignette(ctx, strength = 0.4) {
  const g = ctx.createRadialGradient(W * 0.5, H * 0.5, W * 0.26, W * 0.5, H * 0.5, H * 0.68);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, `rgba(10, 2, 6, ${strength})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

/* =========================================================================
   SCENE 1 (0:00–0:10): Doors Open → THE MOST AWAITED WEDDING OF THE SINGH FAMILY
   ========================================================================= */
function renderScene1(ctx, t, assets) {
  drawPalaceCourtyardNight(ctx, t, assets, { scale: 1.04 + 0.04 * seg(t, 0, 10), dim: 0.56 });
  drawLanterns(ctx, t, 0.78);

  const openP = easeInOutCubic(seg(t, 1.0, 4.2));
  const tIn = easeOutCubic(seg(t, 3.0, 4.8));
  const tA = tIn * (1 - seg(t, 9.0, 10.0));

  if (tA > 0.01) {
    drawBaroqueScrollFrame(ctx, W * 0.5, 920, 880, 680, easeOutCubic(seg(t, 2.8, 4.5)), tA * 0.96, { fill: true, cornerSize: 108 });
    const yOff = (1 - tIn) * 20;
    drawGoldText(ctx, '॥ श्री गणेशाय नमः ॥', W * 0.5, 675 + yOff, '600 42px "Noto Serif Devanagari", serif', { alpha: tA, t, color: 'ivory', sheen: false });
    drawLotusDivider(ctx, W * 0.5, 738 + yOff, 190, tA);
    drawGoldText(ctx, 'THE MOST AWAITED', W * 0.5, 815 + yOff, '600 40px "Cinzel", serif', { alpha: tA, t, color: 'ivory', letterSpacing: 7 });
    drawGoldText(ctx, 'WEDDING', W * 0.5, 932 + yOff, '700 108px "Cinzel Decorative", serif', { alpha: tA, t, color: 'gold', shadowBlur: 38, maxWidth: 780 });
    drawGoldText(ctx, 'OF THE', W * 0.5, 1030 + yOff, 'italic 500 42px "Cormorant Garamond", serif', { alpha: tA, t, color: 'ivory', sheen: false, maxWidth: 760 });
    drawGoldText(ctx, 'SINGH FAMILY', W * 0.5, 1118 + yOff, '700 62px "Cinzel Decorative", serif', { alpha: tA, t, color: 'gold', letterSpacing: 4, maxWidth: 780 });

    drawOrnateScrollCartouche(ctx, W * 0.5, 1345 + yOff, 610, 68, tA);
    drawGoldText(ctx, 'Anjali  ♡  Suyasha', W * 0.5, 1347 + yOff, '400 50px "Great Vibes", cursive', { alpha: tA, t, color: 'gold' });
  }

  // Real embroidered crimson-velvet doors swinging open in 3D perspective
  if (openP < 0.996) {
    const hw = W * 0.5;
    const scaleX = Math.max(0.02, Math.cos(openP * Math.PI * 0.49));
    const slide = openP * hw * 0.22;

    for (const isLeft of [true, false]) {
      ctx.save();
      ctx.translate(isLeft ? -slide : W + slide, 0);
      ctx.scale(scaleX, 1);
      const x0 = isLeft ? 0 : -hw;
      ctx.fillStyle = '#2B0611';
      ctx.fillRect(x0, 0, hw, H);
      if (assets.doors?.complete && assets.doors.naturalWidth > 0) {
        const iw = assets.doors.naturalWidth;
        const ih = assets.doors.naturalHeight;
        ctx.drawImage(assets.doors, isLeft ? 0 : iw * 0.5, 0, iw * 0.5, ih, x0, 0, hw, H);
      }
      ctx.fillStyle = `rgba(14, 2, 8, ${(0.22 + openP * 0.52).toFixed(3)})`;
      ctx.fillRect(x0, 0, hw, H);
      const sx = isLeft ? x0 + hw - 8 : x0;
      ctx.fillStyle = '#F6D884';
      ctx.fillRect(sx, 0, 8, H);
      ctx.restore();
    }

    const sA = 1 - easeOutCubic(seg(t, 0.9, 1.8));
    if (sA > 0.01) {
      ctx.save();
      ctx.globalAlpha = sA;
      ctx.translate(W * 0.5, H * 0.5);
      drawGoldText(ctx, '॥ श्री गणेशाय नमः ॥', 0, -230, '600 44px "Noto Serif Devanagari", serif', { t, color: 'ivory', sheen: false });
      ctx.fillStyle = '#6A0E24';
      ctx.strokeStyle = '#F6D884';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 0, 122, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawGoldText(ctx, 'AS', 0, -10, '700 84px "Cinzel Decorative", serif', { t, color: 'gold' });
      drawGoldText(ctx, 'ANJALI & SUYASHA', 0, 56, '600 16px "Cinzel", serif', { t, color: 'ivory', letterSpacing: 3.5, sheen: false, maxWidth: 210 });
      drawGoldText(ctx, '27 JANUARY 2027', 0, 210, '600 32px "Cinzel", serif', { t, color: 'gold', letterSpacing: 7, maxWidth: 880 });
      ctx.restore();
    }
  }

  drawAtmosphere(ctx, t, { petals: 0.85 });
  drawVignette(ctx, 0.36);
}

/* =========================================================================
   SCENE 2 (0:10–0:20): Lord Ganesha Mantra
   ========================================================================= */
function renderScene2(ctx, t, assets) {
  const lt = t - 10;
  drawRoyalMaroonBackdrop(ctx, t, assets, { textureAlpha: 0.24 });

  const fp = easeOutCubic(seg(lt, 0.2, 1.6));
  drawBaroqueScrollFrame(ctx, W * 0.5, 960, 880, 1480, fp, 0.96, { fill: true, cornerSize: 112 });

  const gRev = easeOutCubic(seg(lt, 0.4, 2.0));
  drawDetailedMandala(ctx, W * 0.5, 610, 250, t * 0.045, { alpha: 0.3 * gRev, color: '#F6D884', rings: 3 });
  drawLordGanesha(ctx, W * 0.5, 600, 1.28 + 0.025 * Math.sin(t * 0.7), t, gRev);
  drawDiya(ctx, 250, 890, 0.78, t, 0.3);
  drawDiya(ctx, W - 250, 890, 0.78, t, 1.7);

  const l0 = easeOutCubic(seg(lt, 1.0, 2.2));
  const l1 = easeOutCubic(seg(lt, 2.1, 3.3));
  const l2 = easeOutCubic(seg(lt, 3.2, 4.4));
  const l3 = easeOutCubic(seg(lt, 4.4, 5.8));

  drawGoldText(ctx, '॥ श्री गणेशाय नमः ॥', W * 0.5, 1020, '700 54px "Noto Serif Devanagari", serif', { alpha: l0, t, color: 'gold' });
  drawLotusDivider(ctx, W * 0.5, 1086, 210, l0);
  drawGoldText(ctx, 'वक्रतुण्ड महाकाय', W * 0.5, 1175, '600 58px "Noto Serif Devanagari", serif', { alpha: l1, t, color: 'ivory' });
  drawGoldText(ctx, 'सूर्यकोटि समप्रभ।', W * 0.5, 1260, '600 58px "Noto Serif Devanagari", serif', { alpha: l2, t, color: 'ivory' });
  drawGoldText(ctx, 'निर्विघ्नं कुरु मे देव', W * 0.5, 1352, '600 56px "Noto Serif Devanagari", serif', { alpha: l3, t, color: 'gold' });
  drawGoldText(ctx, 'सर्वकार्येषु सर्वदा॥', W * 0.5, 1435, '600 56px "Noto Serif Devanagari", serif', { alpha: l3, t, color: 'gold' });
  drawLotusDivider(ctx, W * 0.5, 1510, 175, l3);
  drawGoldText(ctx, '“May Lord Ganesha bless this sacred union forever.”', W * 0.5, 1572, 'italic 600 32px "Cormorant Garamond", serif', { alpha: l3, t, color: 'ivory', sheen: false });

  drawAtmosphere(ctx, t, { petals: 0.58 });
  drawVignette(ctx, 0.34);
}

/* =========================================================================
   SCENE 3 (0:20–0:30): Real Couple Photo + "COMING TOGETHER OF TWO HEARTS"
   ========================================================================= */
function renderScene3(ctx, t, assets) {
  const lt = t - 20;
  drawPalaceCourtyardNight(ctx, t, assets, { scale: 1.04 + 0.04 * seg(lt, 0, 10), dim: 0.58 });
  drawLanterns(ctx, t, 0.8);

  const fp = easeOutCubic(seg(lt, 0.2, 1.6));
  drawBaroqueScrollFrame(ctx, W * 0.5, 960, 880, 1480, fp, 0.96, { fill: true, cornerSize: 112 });

  const hA = easeOutCubic(seg(lt, 0.6, 2.0));
  const pA = easeOutCubic(seg(lt, 1.1, 2.6));
  const nA = easeOutCubic(seg(lt, 2.2, 3.6));

  drawRingsWreath(ctx, W * 0.5, 365, 1.05, t, hA);
  drawGoldText(ctx, 'COMING TOGETHER', W * 0.5, 488, '600 38px "Cinzel", serif', { alpha: hA, t, color: 'ivory', letterSpacing: 7 });
  drawGoldText(ctx, 'OF TWO HEARTS', W * 0.5, 548, '700 44px "Cinzel", serif', { alpha: hA, t, color: 'gold', letterSpacing: 7 });

  // REAL Couple Photo inside circular antique-gold frame!
  drawRealCoupleCircle(ctx, assets.couple, W * 0.5, 910, 268, t, pA);

  drawGoldText(ctx, 'Anjali', W * 0.5, 1280, '400 104px "Great Vibes", cursive', { alpha: nA, t, color: 'gold' });
  drawGoldText(ctx, 'weds', W * 0.5, 1362, 'italic 500 42px "Cormorant Garamond", serif', { alpha: nA, t, color: 'ivory', sheen: false });
  drawGoldText(ctx, 'Suyasha', W * 0.5, 1444, '400 104px "Great Vibes", cursive', { alpha: nA, t, color: 'gold' });

  drawLotusDivider(ctx, W * 0.5, 1524, 195, nA);
  drawGoldText(ctx, '“Two souls, one timeless journey —', W * 0.5, 1580, 'italic 600 34px "Cormorant Garamond", serif', { alpha: nA, t, color: 'ivory', sheen: false });
  drawGoldText(ctx, 'woven with love, laughter & blessings.”', W * 0.5, 1626, 'italic 600 34px "Cormorant Garamond", serif', { alpha: nA, t, color: 'ivory', sheen: false });

  drawAtmosphere(ctx, t, { petals: 0.72 });
  drawVignette(ctx, 0.34);
}

/* =========================================================================
   SCENE 4 (0:30–0:40): Parents' Names (D/o & S/o)
   ========================================================================= */
function renderScene4(ctx, t, assets) {
  const lt = t - 30;
  drawRoyalMaroonBackdrop(ctx, t, assets, { textureAlpha: 0.24 });

  const fp = easeOutCubic(seg(lt, 0.2, 1.6));
  drawBaroqueScrollFrame(ctx, W * 0.5, 960, 880, 1420, fp, 0.96, { fill: true, cornerSize: 112 });

  const a1 = easeOutCubic(seg(lt, 0.8, 2.2));
  const a2 = easeOutCubic(seg(lt, 2.0, 3.4));
  const a3 = easeOutCubic(seg(lt, 3.2, 4.6));

  drawGoldText(ctx, 'WITH THE BLESSINGS OF', W * 0.5, 430, '600 30px "Cinzel", serif', { alpha: a1, t, color: 'ivory', letterSpacing: 7, sheen: false });
  drawGoldText(ctx, 'Our Beloved Parents', W * 0.5, 515, '400 84px "Great Vibes", cursive', { alpha: a1, t, color: 'gold' });
  drawLotusDivider(ctx, W * 0.5, 595, 220, a1);

  // Bride & Parents
  drawGoldText(ctx, 'Anjali', W * 0.5, 725, '400 120px "Great Vibes", cursive', { alpha: a2, t, color: 'gold', shadowBlur: 32 });
  drawGoldText(ctx, 'DAUGHTER OF', W * 0.5, 818, '600 24px "Cinzel", serif', { alpha: a2, t, color: 'ivory', letterSpacing: 8, sheen: false });
  drawGoldText(ctx, 'Smt. Neera Singh', W * 0.5, 878, '600 42px "Cormorant Garamond", serif', { alpha: a2, t, color: 'ivory', sheen: false });
  drawGoldText(ctx, '& Mr. Vijay Bahadur Singh', W * 0.5, 932, '600 42px "Cormorant Garamond", serif', { alpha: a2, t, color: 'ivory', sheen: false });

  drawOrnateScrollCartouche(ctx, W * 0.5, 1055, 240, 70, a2);
  drawGoldText(ctx, 'weds', W * 0.5, 1057, 'italic 600 42px "Cormorant Garamond", serif', { alpha: a2, t, color: 'gold', sheen: false });

  // Groom & Parents
  drawGoldText(ctx, 'Suyasha', W * 0.5, 1205, '400 120px "Great Vibes", cursive', { alpha: a3, t, color: 'gold', shadowBlur: 32 });
  drawGoldText(ctx, 'SON OF', W * 0.5, 1298, '600 24px "Cinzel", serif', { alpha: a3, t, color: 'ivory', letterSpacing: 8, sheen: false });
  drawGoldText(ctx, 'Smt. Sandhya Singh', W * 0.5, 1358, '600 42px "Cormorant Garamond", serif', { alpha: a3, t, color: 'ivory', sheen: false });
  drawGoldText(ctx, '& Mr. Satyendra Singh', W * 0.5, 1412, '600 42px "Cormorant Garamond", serif', { alpha: a3, t, color: 'ivory', sheen: false });

  drawDiya(ctx, 270, 1555, 0.72, t, 0.4);
  drawDiya(ctx, W - 270, 1555, 0.72, t, 1.9);

  drawAtmosphere(ctx, t, { petals: 0.55 });
  drawVignette(ctx, 0.34);
}

/* =========================================================================
   SCENE 5 (0:40–0:51): All Pre-Wedding Functions (24, 25, 26 Jan)
   ========================================================================= */
function renderScene5(ctx, t, assets) {
  const lt = t - 40;
  drawRoyalMaroonBackdrop(ctx, t, assets, { textureAlpha: 0.22 });

  const fp = easeOutCubic(seg(lt, 0.2, 1.5));
  drawBaroqueScrollFrame(ctx, W * 0.5, 960, 895, 1520, fp, 0.96, { fill: true, cornerSize: 108 });

  const hA = easeOutCubic(seg(lt, 0.5, 1.8));
  drawGoldText(ctx, 'WEDDING CELEBRATIONS', W * 0.5, 360, '600 32px "Cinzel", serif', { alpha: hA, t, color: 'ivory', letterSpacing: 7, sheen: false });
  drawGoldText(ctx, 'Royal Festivities', W * 0.5, 448, '400 94px "Great Vibes", cursive', { alpha: hA, t, color: 'gold' });
  drawLotusDivider(ctx, W * 0.5, 526, 220, hA);

  const cards = [
    { y: 715, date: '24 JANUARY 2027', title: 'Khatu Shyam Jagran', color: '#8A1630', border: '#F6D884', d: 1.4 },
    { y: 985, date: '25 JANUARY 2027', title: 'Matikod & Haldi', color: '#99640E', border: '#FFE58A', d: 2.7 },
    { y: 1255, date: '26 JANUARY 2027', title: 'Mehendi & Ladies Sangeet', color: '#0F523B', border: '#8FE0BD', d: 4.0 },
  ];

  for (const c of cards) {
    const a = easeOutCubic(seg(lt, c.d, c.d + 1.4));
    if (a <= 0.01) continue;
    ctx.save();
    ctx.globalAlpha = a;
    const cw = 760;
    const ch = 200;
    const cx = W * 0.5;
    const cy = c.y + (1 - a) * 22;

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

    drawGoldText(ctx, c.date, cx, cy - 42, '700 28px "Cinzel", serif', { alpha: a, t, color: c.border, letterSpacing: 5, sheen: false, maxWidth: 680 });
    drawGoldText(ctx, c.title, cx, cy + 28, '700 42px "Cormorant Garamond", serif', { alpha: a, t, color: 'ivory', sheen: false, maxWidth: 680 });
    ctx.restore();
  }

  const vA = easeOutCubic(seg(lt, 5.2, 6.6));
  drawOrnateScrollCartouche(ctx, W * 0.5, 1505, 700, 118, vA);
  drawGoldText(ctx, 'VENUE FOR ABOVE FUNCTIONS', W * 0.5, 1480, '600 20px "Cinzel", serif', { alpha: vA, t, color: 'gold', letterSpacing: 5, sheen: false });
  drawGoldText(ctx, 'Chandra Vihar Colony', W * 0.5, 1528, 'italic 700 40px "Cormorant Garamond", serif', { alpha: vA, t, color: 'ivory', sheen: false });

  drawAtmosphere(ctx, t, { petals: 0.5 });
  drawVignette(ctx, 0.34);
}

/* =========================================================================
   SCENE 6 (0:51–1:01): Wedding Date (27 Jan 2027) & Venue (Swasthik Club & Resort)
   ========================================================================= */
function renderScene6(ctx, t, assets) {
  const lt = t - 51;
  drawPalaceCourtyardNight(ctx, t, assets, { scale: 1.05 + 0.04 * seg(lt, 0, 10), dim: 0.5 });
  drawFireworks(ctx, t, 1.0);
  drawLanterns(ctx, t, 0.88);

  const fp = easeOutCubic(seg(lt, 0.2, 1.6));
  drawBaroqueScrollFrame(ctx, W * 0.5, 920, 860, 860, fp, 0.96, { fill: true, cornerSize: 112 });

  const r1 = easeOutCubic(seg(lt, 0.9, 2.2));
  const r2 = easeOutQuart(seg(lt, 1.6, 3.0));
  const r3 = easeOutCubic(seg(lt, 2.5, 3.8));
  const r4 = easeOutCubic(seg(lt, 3.4, 4.7));

  drawGoldText(ctx, 'The Wedding Day', W * 0.5, 610, '400 84px "Great Vibes", cursive', { alpha: r1, t, color: 'ivory', sheen: false });
  drawLotusDivider(ctx, W * 0.5, 688, 210, r1);

  ctx.save();
  ctx.translate(W * 0.5, 835);
  const ns = 0.84 + 0.16 * r2;
  ctx.scale(ns, ns);
  drawGoldText(ctx, '27', 0, 0, '700 230px "Cinzel Decorative", serif', { alpha: r2, t, color: 'gold', shadowBlur: 44 });
  ctx.restore();

  drawGoldText(ctx, 'JANUARY 2027', W * 0.5, 985, '700 62px "Cinzel", serif', { alpha: r3, t, color: 'gold', letterSpacing: 9 });
  drawGoldText(ctx, 'WEDNESDAY', W * 0.5, 1058, 'italic 600 40px "Cormorant Garamond", serif', { alpha: r3, t, color: 'ivory', letterSpacing: 6, sheen: false });

  drawLotusDivider(ctx, W * 0.5, 1125, 180, r4);
  drawGoldText(ctx, 'VENUE', W * 0.5, 1180, '600 24px "Cinzel", serif', { alpha: r4, t, color: 'gold', letterSpacing: 8, sheen: false });
  drawGoldText(ctx, 'Swasthik Club & Resort', W * 0.5, 1242, 'italic 700 50px "Cormorant Garamond", serif', { alpha: r4, t, color: 'ivory', sheen: false });

  drawAtmosphere(ctx, t, { petals: 0.78 });
  drawVignette(ctx, 0.34);
}

/* =========================================================================
   SCENE 7 (1:01–1:10): Closing Invitation — With Folded Hands
   ========================================================================= */
function renderScene7(ctx, t, assets) {
  const lt = t - 61;
  drawRoyalMaroonBackdrop(ctx, t, assets, { textureAlpha: 0.28 });
  drawFireworks(ctx, t, 0.72);

  const fp = easeOutCubic(seg(lt, 0.2, 1.6));
  drawBaroqueScrollFrame(ctx, W * 0.5, 960, 880, 1400, fp, 0.96, { fill: true, cornerSize: 112 });

  const hA = easeOutCubic(seg(lt, 0.4, 1.8));
  const tA = easeOutCubic(seg(lt, 1.1, 2.5));
  const bA = easeOutCubic(seg(lt, 2.0, 3.4));
  const sA = easeOutCubic(seg(lt, 3.0, 4.4));

  drawFoldedHands(ctx, W * 0.5, 515, 1.48, t, hA);
  drawGoldText(ctx, '॥ सादर निमंत्रण ॥', W * 0.5, 710, '600 40px "Noto Serif Devanagari", serif', { alpha: tA, t, color: 'ivory', sheen: false });
  drawGoldText(ctx, 'With Folded Hands', W * 0.5, 808, '400 100px "Great Vibes", cursive', { alpha: tA, t, color: 'gold' });
  drawLotusDivider(ctx, W * 0.5, 888, 210, tA);

  drawGoldText(ctx, 'With folded hands and heartfelt joy,', W * 0.5, 990, 'italic 600 44px "Cormorant Garamond", serif', { alpha: bA, t, color: 'ivory', sheen: false });
  drawGoldText(ctx, 'the Singh Family warmly invites you', W * 0.5, 1068, '600 38px "Cinzel", serif', { alpha: bA, t, color: 'gold' });
  drawGoldText(ctx, 'to be a part of our happiness', W * 0.5, 1146, 'italic 700 48px "Cormorant Garamond", serif', { alpha: bA, t, color: 'gold' });
  drawGoldText(ctx, 'and shower your blessings upon', W * 0.5, 1220, 'italic 600 42px "Cormorant Garamond", serif', { alpha: bA, t, color: 'ivory', sheen: false });
  drawGoldText(ctx, 'Anjali  ♡  Suyasha', W * 0.5, 1308, '400 68px "Great Vibes", cursive', { alpha: sA, t, color: 'gold' });

  drawOrnateScrollCartouche(ctx, W * 0.5, 1435, 620, 68, sA);
  drawGoldText(ctx, 'THE SINGH FAMILY', W * 0.5, 1437, '700 30px "Cinzel Decorative", serif', { alpha: sA, t, color: 'gold', letterSpacing: 4 });

  drawDiya(ctx, 270, 1570, 0.72, t, 0.5);
  drawDiya(ctx, 540, 1585, 0.84, t, 1.2);
  drawDiya(ctx, W - 270, 1570, 0.72, t, 2.0);

  drawAtmosphere(ctx, t, { petals: 0.65 });
  drawVignette(ctx, 0.36);

  const endFade = easeInOutCubic(seg(t, 68.4, 70.0));
  if (endFade > 0.005) {
    ctx.fillStyle = `rgba(10, 2, 6, ${endFade.toFixed(3)})`;
    ctx.fillRect(0, 0, W, H);
  }
}

/** Golden stardust sparkle burst peaking mid-transition for cinematic richness */
function drawTransitionSparks(ctx, t, progress) {
  const peak = Math.sin(progress * Math.PI);
  if (peak <= 0.02) return;
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const count = 26;
  for (let i = 0; i < count; i++) {
    const ang = (i / count) * Math.PI * 2 + progress * 0.9;
    const dist = (120 + (i % 5) * 95) * easeOutCubic(progress);
    const sx = W * 0.5 + Math.cos(ang) * dist;
    const sy = H * 0.5 + Math.sin(ang) * dist * 1.18;
    const r = (2.5 + (i % 3) * 2.2) * peak;
    ctx.globalAlpha = peak * (0.65 + 0.35 * Math.sin(t * 14 + i));
    ctx.fillStyle = i % 2 === 0 ? '#FFF4C8' : '#F2C15A';
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/** 6 Distinct Royal Cinema Slide Transitions — each scene change feels handcrafted! */
function renderSlideTransition(ctx, prevFn, currFn, time, assets, idx, rawP) {
  const e = easeInOutCubic(rawP);
  const peak = Math.sin(rawP * Math.PI);

  if (idx === 1) {
    // 1→2: Expanding Golden Mandala Circular Iris revealing Lord Ganesha
    prevFn(ctx, time, assets);
    const maxR = Math.hypot(W * 0.5, H * 0.5) * 1.08;
    const r = maxR * e;
    ctx.save();
    ctx.beginPath();
    ctx.arc(W * 0.5, H * 0.5, Math.max(1, r), 0, Math.PI * 2);
    ctx.clip();
    currFn(ctx, time, assets);
    ctx.restore();
    // Glowing antique-gold expanding iris ring
    ctx.save();
    ctx.strokeStyle = `rgba(255, 232, 162, ${(0.88 * peak).toFixed(3)})`;
    ctx.lineWidth = 8 + 14 * peak;
    ctx.shadowColor = '#FFD97D';
    ctx.shadowBlur = 28;
    ctx.beginPath();
    ctx.arc(W * 0.5, H * 0.5, Math.max(1, r), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    drawTransitionSparks(ctx, time, rawP);
  } else if (idx === 2) {
    // 2→3: Symmetrical Parting Vertical Curtain Wipe revealing Anjali & Suyasha
    prevFn(ctx, time, assets);
    const halfW = W * 0.5 * e;
    ctx.save();
    ctx.beginPath();
    ctx.rect(W * 0.5 - halfW, 0, halfW * 2, H);
    ctx.clip();
    const sc = 1.06 - 0.06 * e;
    ctx.translate(W * 0.5, H * 0.5);
    ctx.scale(sc, sc);
    ctx.translate(-W * 0.5, -H * 0.5);
    currFn(ctx, time, assets);
    ctx.restore();
    // Gleaming vertical gold curtain trim lines
    ctx.save();
    ctx.fillStyle = `rgba(255, 236, 174, ${(0.9 * peak).toFixed(3)})`;
    ctx.shadowColor = '#FFD97D';
    ctx.shadowBlur = 24;
    ctx.fillRect(W * 0.5 - halfW - 4, 0, 8, H);
    ctx.fillRect(W * 0.5 + halfW - 4, 0, 8, H);
    ctx.restore();
    drawTransitionSparks(ctx, time, rawP);
  } else if (idx === 3) {
    // 3→4: Diagonal Champagne-Gold Shutter Sweep into Parents' Names
    prevFn(ctx, time, assets);
    const offset = -H + (H * 2.2) * e;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(W, 0);
    ctx.lineTo(W, offset + 280);
    ctx.lineTo(0, offset - 280);
    ctx.closePath();
    ctx.clip();
    currFn(ctx, time, assets);
    ctx.restore();
    ctx.save();
    ctx.strokeStyle = `rgba(255, 238, 182, ${(0.92 * peak).toFixed(3)})`;
    ctx.lineWidth = 10;
    ctx.shadowColor = '#FFE18B';
    ctx.shadowBlur = 32;
    ctx.beginPath();
    ctx.moveTo(0, offset - 280);
    ctx.lineTo(W, offset + 280);
    ctx.stroke();
    ctx.restore();
    drawTransitionSparks(ctx, time, rawP);
  } else if (idx === 4) {
    // 4→5: Royal Vertical Silk Scroll Unroll unveiling Pre-Wedding Festivities
    prevFn(ctx, time, assets);
    const curY = H * e;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, curY);
    ctx.clip();
    currFn(ctx, time, assets);
    ctx.restore();
    // Ornate golden scroll bar gliding down
    ctx.save();
    const bg = ctx.createLinearGradient(0, curY - 12, 0, curY + 12);
    bg.addColorStop(0, '#9E6E1C');
    bg.addColorStop(0.5, '#FFF2C2');
    bg.addColorStop(1, '#9E6E1C');
    ctx.globalAlpha = clamp(peak * 1.35);
    ctx.fillStyle = bg;
    ctx.fillRect(0, curY - 7, W, 14);
    ctx.restore();
    drawTransitionSparks(ctx, time, rawP);
  } else if (idx === 5) {
    // 5→6: Starburst Radial Zoom Reveal into Wedding Day 27 Jan 2027
    ctx.save();
    ctx.globalAlpha = 1 - e * 0.7;
    const outS = 1 + e * 0.14;
    ctx.translate(W * 0.5, H * 0.5);
    ctx.scale(outS, outS);
    ctx.translate(-W * 0.5, -H * 0.5);
    prevFn(ctx, time, assets);
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = e;
    const inS = 0.88 + 0.12 * e;
    ctx.translate(W * 0.5, H * 0.5);
    ctx.scale(inS, inS);
    ctx.translate(-W * 0.5, -H * 0.5);
    currFn(ctx, time, assets);
    ctx.restore();

    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const flash = ctx.createRadialGradient(W * 0.5, H * 0.5, 10, W * 0.5, H * 0.5, 920);
    flash.addColorStop(0, `rgba(255, 244, 198, ${(peak * 0.55).toFixed(3)})`);
    flash.addColorStop(0.5, `rgba(244, 190, 76, ${(peak * 0.22).toFixed(3)})`);
    flash.addColorStop(1, 'rgba(244, 190, 76, 0)');
    ctx.fillStyle = flash;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
    drawTransitionSparks(ctx, time, rawP);
  } else {
    // 6→7: Bottom-to-Top Golden Mist Rise into With Folded Hands Finale
    prevFn(ctx, time, assets);
    const riseTop = H * (1 - e);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, riseTop, W, H - riseTop);
    ctx.clip();
    currFn(ctx, time, assets);
    ctx.restore();
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const mist = ctx.createLinearGradient(0, riseTop - 110, 0, riseTop + 110);
    mist.addColorStop(0, 'rgba(255, 224, 146, 0)');
    mist.addColorStop(0.5, `rgba(255, 232, 162, ${(peak * 0.65).toFixed(3)})`);
    mist.addColorStop(1, 'rgba(255, 224, 146, 0)');
    ctx.fillStyle = mist;
    ctx.fillRect(0, riseTop - 110, W, 220);
    ctx.restore();
    drawTransitionSparks(ctx, time, rawP);
  }
}

export function renderFilmFrame(ctx, t, assets) {
  const time = clamp(t, 0, FILM_DURATION);
  ctx.clearRect(0, 0, W, H);

  const fadeDur = 1.65;
  const scenes = [
    { start: 0, end: 10, fn: renderScene1 },
    { start: 10, end: 20, fn: renderScene2 },
    { start: 20, end: 30, fn: renderScene3 },
    { start: 30, end: 40, fn: renderScene4 },
    { start: 40, end: 51, fn: renderScene5 },
    { start: 51, end: 61, fn: renderScene6 },
    { start: 61, end: 70.01, fn: renderScene7 },
  ];

  let idx = scenes.findIndex((s) => time >= s.start && time < s.end);
  if (idx < 0) idx = scenes.length - 1;
  const current = scenes[idx];
  const inFade = idx > 0 ? clamp((time - current.start) / fadeDur) : 1;

  if (inFade < 1 && idx > 0) {
    renderSlideTransition(ctx, scenes[idx - 1].fn, current.fn, time, assets, idx, inFade);
  } else {
    current.fn(ctx, time, assets);
  }

  if (time < 0.75) {
    ctx.fillStyle = `rgba(10, 2, 6, ${(1 - easeOutCubic(time / 0.75)).toFixed(3)})`;
    ctx.fillRect(0, 0, W, H);
  }
}
