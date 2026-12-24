/**
 * 60-Second Traditional Royal Indian Night Wedding Film — Widescreen 16:9 (1920x1080).
 *
 * Uses the project's real high-resolution traditional heritage artworks:
 *  - /assets/velvet-doors.jpg      (Deep crimson velvet with 3D antique-gold zari embroidery)
 *  - /assets/palace-courtyard.jpg  (Rajasthani heritage sandstone palace courtyard with lotus pool, diyas & floral garlands)
 *  - /assets/floral-hero.jpg       (Traditional Mughal arch with heirloom crimson roses, peonies & gold filigree)
 *
 * Layered with:
 *  - Rich Udaipur-style deep royal crimson-maroon, antique 24K gold & warm candlelit twilight grading
 *  - True 3D-perspective swinging zari velvet palace doors with golden god-rays
 *  - Slow-motion Ken Burns cinema camera pans, warm golden bokeh, flickering diya flames,
 *    sky lanterns, subtle champagne fireworks, falling crimson rose petals & sparkling gold dust
 *  - Traditional ornate rotating gold mandalas, baroque zari scroll frames & cartouches
 *  - Zero peacocks, zero teal/cyan, zero bride/groom names, zero extra functions (ONLY 27 January 2027!)
 *
 * Timeline (60.0s exact — majestic slow-motion pacing):
 *  00:00 – 00:11  Scene 1: Embroidered Crimson Velvet Doors Opening → Grand Singh Family Announcement
 *  00:11 – 00:23  Scene 2: Divine Lord Ganesha & Crisp Hindi Shlok (Vakratunda Mahakaya)
 *  00:23 – 00:35  Scene 3: Grand Traditional Royal Palace Courtyard (Bride's Side Elegance)
 *  00:35 – 00:46  Scene 4: Royal Starlit Courtyard & Date Reveal (27 January 2027 ONLY)
 *  00:46 – 00:55  Scene 5: With Folded Hands — Singh Family Traditional Invitation
 *  00:55 – 01:00  Scene 6: Grand Illuminated Royal Finale Crest
 */

import {
  clamp,
  easeOutCubic,
  easeInOutCubic,
  easeOutQuart,
  seg,
  seededRand,
  drawLordGanesha,
  drawFoldedHands,
  drawDiya,
  drawLotusDivider,
} from './royalArtwork';
import {
  drawDetailedMandala,
  drawBaroqueScrollFrame,
  drawOrnateScrollCartouche,
  drawRingsWreath,
} from './luxuryMotifs';
import { drawRoyalCoupleMedallion } from './coupleArtwork';

export const VW = 1920;
export const VH = 1080;

const R = seededRand(270120279);

const PETALS = Array.from({ length: 58 }, () => ({
  x: R() * VW,
  y: R() * VH,
  vx: -14 + R() * 28,
  vy: 22 + R() * 38, // graceful slow motion
  size: 7 + R() * 11,
  rot: R() * Math.PI * 2,
  rotSpeed: (R() - 0.5) * 0.9,
  flipPhase: R() * Math.PI * 2,
  flipSpeed: 0.7 + R() * 1.1,
  kind: R() < 0.62 ? 'rose' : R() < 0.85 ? 'gold' : 'ivory',
  alpha: 0.52 + R() * 0.42,
}));

const BOKEH = Array.from({ length: 42 }, () => ({
  x: R() * VW,
  y: R() * VH,
  r: 18 + R() * 68,
  vx: (R() - 0.5) * 10,
  vy: -6 - R() * 14,
  phase: R() * Math.PI * 2,
  alpha: 0.05 + R() * 0.14,
}));

const SPARKS = Array.from({ length: 110 }, () => ({
  x: R() * VW,
  y: R() * VH,
  r: 1.0 + R() * 2.8,
  vy: -9 - R() * 18,
  vx: (R() - 0.5) * 8,
  phase: R() * Math.PI * 2,
  speed: 0.9 + R() * 1.8,
  alpha: 0.3 + R() * 0.65,
}));

const LANTERNS = Array.from({ length: 14 }, (_, i) => ({
  x: 110 + (i / 13) * (VW - 220) + (R() - 0.5) * 90,
  baseY: VH + 80 + i * 75 + R() * 140,
  speed: 14 + R() * 13,
  scale: 0.42 + R() * 0.52,
  swayAmp: 10 + R() * 18,
  swaySpeed: 0.25 + R() * 0.22,
  phase: R() * Math.PI * 2,
}));

const FIREWORKS = [
  { t0: 25.4, x: 330, y: 215, r: 165, n: 44 },
  { t0: 29.0, x: 1580, y: 195, r: 175, n: 46 },
  { t0: 35.6, x: 300, y: 240, r: 195, n: 50 },
  { t0: 38.4, x: 1620, y: 225, r: 205, n: 52 },
  { t0: 41.6, x: 960, y: 165, r: 220, n: 56 },
  { t0: 55.3, x: 360, y: 215, r: 185, n: 48 },
  { t0: 56.9, x: 1560, y: 205, r: 195, n: 48 },
];

export function loadCinemaAssets() {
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
    loadImg('/assets/floral-hero.jpg'),
  ]).then(([doors, courtyard, floral]) => ({ doors, courtyard, floral }));
}

/** Cover-fit draw helper with smooth Ken Burns zoom/pan */
function drawCover(ctx, img, { scale = 1, panX = 0, panY = 0, filter = 'none', alpha = 1 } = {}) {
  if (!img || !img.complete || !img.naturalWidth) return false;
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = VW / VH;
  let dw, dh;
  if (imgRatio > canvasRatio) {
    dh = VH * scale;
    dw = dh * imgRatio;
  } else {
    dw = VW * scale;
    dh = dw / imgRatio;
  }
  const dx = (VW - dw) * 0.5 + panX;
  const dy = (VH - dh) * 0.5 + panY;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.filter = filter;
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.filter = 'none';
  ctx.restore();
  return true;
}

/** Luxury royal crimson-wine velvet backdrop with subtle embroidered texture */
function drawRoyalCrimsonVelvet(ctx, t, assets, { intensity = 0.24 } = {}) {
  const bg = ctx.createRadialGradient(VW * 0.5, VH * 0.45, 80, VW * 0.5, VH * 0.5, VW * 0.65);
  bg.addColorStop(0, '#5A0E22');
  bg.addColorStop(0.45, '#340614');
  bg.addColorStop(0.82, '#1C030B');
  bg.addColorStop(1, '#0F0207');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, VW, VH);

  // Subtle gold zari embroidery texture in rich Royal Maroon
  if (assets.doors) {
    drawCover(ctx, assets.doors, {
      scale: 1.04,
      filter: 'brightness(0.48) saturate(1.18)',
      alpha: intensity,
    });
  }

  // Soft champagne-gold inner radiance
  const glow = ctx.createRadialGradient(VW * 0.5, VH * 0.46, 50, VW * 0.5, VH * 0.46, 780);
  glow.addColorStop(0, 'rgba(255, 222, 138, 0.16)');
  glow.addColorStop(0.55, 'rgba(180, 48, 62, 0.10)');
  glow.addColorStop(1, 'rgba(18, 2, 8, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, VW, VH);

  // 4 stately rotating antique-gold corner mandalas
  const corners = [
    { x: 0, y: 0, d: 1 },
    { x: VW, y: 0, d: -1 },
    { x: 0, y: VH, d: -1 },
    { x: VW, y: VH, d: 1 },
  ];
  for (const c of corners) {
    drawDetailedMandala(ctx, c.x, c.y, 260, t * 0.032 * c.d, {
      alpha: 0.36,
      color: '#F2C96B',
      rings: 4,
    });
  }
}

/** Rich night-graded traditional Rajasthani palace courtyard backdrop */
function drawNightPalaceBackdrop(ctx, t, assets, { scale = 1.02, panX = 0, panY = 0, dim = 0.52 } = {}) {
  const ok = drawCover(ctx, assets.courtyard, {
    scale,
    panX,
    panY,
    filter: 'brightness(0.62) contrast(1.16) saturate(1.18) sepia(0.14)',
  });
  if (!ok) {
    drawRoyalCrimsonVelvet(ctx, t, assets, { intensity: 0.25 });
    return;
  }

  // Traditional candlelit twilight/night atmosphere grading
  const grad = ctx.createLinearGradient(0, 0, 0, VH);
  grad.addColorStop(0, `rgba(18, 6, 22, ${(dim + 0.16).toFixed(3)})`);
  grad.addColorStop(0.45, `rgba(34, 8, 20, ${(dim * 0.72).toFixed(3)})`);
  grad.addColorStop(0.85, `rgba(22, 6, 14, ${(dim * 0.88).toFixed(3)})`);
  grad.addColorStop(1, `rgba(10, 2, 7, ${(dim + 0.26).toFixed(3)})`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, VW, VH);

  // Warm chandelier glow pulse in center courtyard arch
  const p = 0.9 + 0.1 * Math.sin(t * 1.1);
  const wg = ctx.createRadialGradient(VW * 0.5, VH * 0.44, 40, VW * 0.5, VH * 0.44, 720 * p);
  wg.addColorStop(0, 'rgba(255, 220, 140, 0.2)');
  wg.addColorStop(0.55, 'rgba(232, 146, 54, 0.08)');
  wg.addColorStop(1, 'rgba(20, 4, 12, 0)');
  ctx.fillStyle = wg;
  ctx.fillRect(0, 0, VW, VH);
}

/** Widescreen royal outer zari filigree hairline border */
function drawOuterRoyalBorder(ctx, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = 'rgba(246, 214, 134, 0.72)';
  ctx.lineWidth = 2.6;
  ctx.strokeRect(28, 28, VW - 56, VH - 56);
  ctx.strokeStyle = 'rgba(255, 240, 196, 0.34)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(40, 40, VW - 80, VH - 80);

  // Ornate gold diamond rosettes at corners
  ctx.fillStyle = '#F7DA88';
  for (const [x, y] of [[28, 28], [VW - 28, 28], [28, VH - 28], [VW - 28, VH - 28]]) {
    ctx.beginPath();
    ctx.moveTo(x, y - 11);
    ctx.lineTo(x + 11, y);
    ctx.lineTo(x, y + 11);
    ctx.lineTo(x - 11, y);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

/** Gold metallic embossed text helper */
function drawRoyalText(ctx, text, x, y, font, {
  alpha = 1,
  t = 0,
  color = 'gold',
  letterSpacing = 0,
  shadowBlur = 24,
  sheen = true,
} = {}) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${letterSpacing}px`;

  if (color === 'gold') {
    const sh = sheen ? Math.sin(t * 0.7) * 200 : 0;
    const g = ctx.createLinearGradient(x - 360 + sh, y - 35, x + 360 + sh, y + 35);
    g.addColorStop(0, '#C88D2A');
    g.addColorStop(0.28, '#FFF4C8');
    g.addColorStop(0.5, '#F2C362');
    g.addColorStop(0.74, '#FFF9E4');
    g.addColorStop(1, '#B47B1E');
    ctx.fillStyle = g;
  } else if (color === 'ivory') {
    ctx.fillStyle = '#FFF6E6';
  } else {
    ctx.fillStyle = color;
  }

  ctx.shadowColor = 'rgba(0, 0, 0, 0.82)';
  ctx.shadowBlur = shadowBlur;
  ctx.shadowOffsetY = 5;
  ctx.fillText(text, x, y);

  if (color === 'gold') {
    ctx.shadowBlur = 14;
    ctx.shadowColor = 'rgba(255, 206, 98, 0.35)';
    ctx.shadowOffsetY = 0;
    ctx.fillText(text, x, y);
  }
  ctx.restore();
}

/** Graceful slow-motion bokeh, gold sparks & crimson rose petals */
function drawRoyalAtmosphere(ctx, t, { petals = 1, bokeh = 1, centerCalm = true } = {}) {
  // Golden bokeh orbs
  if (bokeh > 0.01) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (const b of BOKEH) {
      const y = (((b.y + t * b.vy) % (VH + 140)) + (VH + 140)) % (VH + 140) - 70;
      const x = (((b.x + Math.sin(t * 0.3 + b.phase) * 24 + t * b.vx) % (VW + 140)) + (VW + 140)) % (VW + 140) - 70;
      const tw = 0.65 + 0.35 * Math.sin(t * 0.9 + b.phase);
      const rg = ctx.createRadialGradient(x, y, 2, x, y, b.r);
      rg.addColorStop(0, `rgba(255, 226, 146, ${(b.alpha * tw * bokeh).toFixed(3)})`);
      rg.addColorStop(1, 'rgba(240, 178, 72, 0)');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(x, y, b.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Sparkling gold dust motes
  ctx.save();
  for (const s of SPARKS) {
    const y = (((s.y + t * s.vy) % VH) + VH) % VH;
    const x = (((s.x + Math.sin(t * 0.4 + s.phase) * 22 + t * s.vx) % VW) + VW) % VW;
    const tw = 0.35 + 0.65 * Math.sin(t * s.speed + s.phase);
    ctx.globalAlpha = s.alpha * tw * 0.8;
    ctx.fillStyle = '#FFF0BE';
    ctx.beginPath();
    ctx.arc(x, y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Falling crimson rose petals (softly faded near center text column so typography stays 100% crisp)
  if (petals > 0.01) {
    for (const p of PETALS) {
      const y = (((p.y + t * p.vy) % (VH + 80)) + (VH + 80)) % (VH + 80) - 40;
      const x = (((p.x + Math.sin(t * 0.65 + p.flipPhase) * 32 + t * p.vx) % (VW + 80)) + (VW + 80)) % (VW + 80) - 40;
      const calm = centerCalm && Math.abs(x - VW * 0.5) < 420 && y > 180 && y < 900 ? 0.32 : 1.0;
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
        ctx.fillStyle = 'rgba(255, 240, 224, 0.8)';
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 0.7, p.size * 0.45, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }
}

function drawSlowLanternsWide(ctx, t, alpha = 1) {
  ctx.save();
  for (const l of LANTERNS) {
    const travel = VH + 240;
    const y = (((l.baseY - t * l.speed) % travel) + travel) % travel - 120;
    const x = l.x + Math.sin(t * l.swaySpeed + l.phase) * l.swayAmp;
    const flick = 0.86 + 0.14 * Math.sin(t * 2.8 + l.phase);

    ctx.save();
    ctx.globalAlpha = alpha * clamp(1 - Math.max(0, 120 - y) / 160, 0.25, 0.92);
    ctx.translate(x, y);
    ctx.scale(l.scale, l.scale);
    const hg = ctx.createRadialGradient(0, 6, 3, 0, 4, 48 * flick);
    hg.addColorStop(0, 'rgba(255, 228, 146, 0.52)');
    hg.addColorStop(1, 'rgba(244, 158, 54, 0)');
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.arc(0, 4, 48 * flick, 0, Math.PI * 2);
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

function drawRoyalFireworksWide(ctx, t, alpha = 1) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (const fw of FIREWORKS) {
    const dt = t - fw.t0;
    if (dt < 0 || dt > 3.5) continue;
    if (dt < 0.55) {
      const p = easeOutCubic(dt / 0.55);
      const y = fw.y + 280 - 280 * p;
      const tg = ctx.createLinearGradient(fw.x, y, fw.x, y + 60);
      tg.addColorStop(0, '#FFF8DC');
      tg.addColorStop(1, 'rgba(255, 200, 90, 0)');
      ctx.strokeStyle = tg;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(fw.x, y);
      ctx.lineTo(fw.x, y + 60);
      ctx.stroke();
      continue;
    }
    const bd = dt - 0.55;
    const p = bd / 2.95;
    if (p > 1) continue;
    const spread = easeOutQuart(clamp(p * 1.1));
    const fade = Math.pow(1 - p, 1.35) * alpha;
    for (let ring = 0; ring < 2; ring++) {
      const count = ring === 0 ? fw.n : Math.floor(fw.n * 0.55);
      const rs = ring === 0 ? 1 : 0.55;
      const col = ring === 0 ? '#FFE28D' : '#FFF4CF';
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + ring * 0.14;
        const jit = 0.88 + 0.22 * Math.sin(i * 11.7 + fw.x);
        const dist = fw.r * rs * spread * jit;
        const grav = p * p * 60 * rs;
        const sx = fw.x + Math.cos(ang) * dist;
        const sy = fw.y + Math.sin(ang) * dist + grav;
        const px = fw.x + Math.cos(ang) * dist * 0.72;
        const py = fw.y + Math.sin(ang) * dist * 0.72 + grav * 0.65;
        ctx.globalAlpha = fade * (0.65 + 0.35 * Math.sin(t * 10 + i * 2));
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

function drawVignetteWide(ctx, strength = 0.42) {
  const g = ctx.createRadialGradient(VW * 0.5, VH * 0.5, VW * 0.28, VW * 0.5, VH * 0.5, VW * 0.68);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, `rgba(8, 2, 6, ${strength})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VW, VH);
}

/* =========================================================================
   SCENE 1 (0:00–0:11): Embroidered Crimson Velvet Doors Opening → Announcement
   ========================================================================= */
function renderScene1Doors(ctx, t, assets) {
  const camScale = 1.02 + 0.06 * easeInOutCubic(seg(t, 0, 11));
  drawNightPalaceBackdrop(ctx, t, assets, { scale: camScale, dim: 0.56 });
  drawSlowLanternsWide(ctx, t, 0.75);

  const openP = easeInOutCubic(seg(t, 1.3, 4.9));

  // Volumetric golden light spilling through the opening zari velvet doors
  const rayA = openP > 0.01 ? clamp(Math.sin(clamp(openP * 1.1) * Math.PI) * 0.68) : 0;
  if (rayA > 0.01) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const rg = ctx.createRadialGradient(VW * 0.5, VH * 0.5, 40, VW * 0.5, VH * 0.5, 980);
    rg.addColorStop(0, `rgba(255, 240, 190, ${rayA.toFixed(3)})`);
    rg.addColorStop(0.5, `rgba(235, 168, 66, ${(rayA * 0.35).toFixed(3)})`);
    rg.addColorStop(1, 'rgba(200, 120, 40, 0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, VW, VH);
    ctx.restore();
  }

  // Grand Traditional Royal Announcement framed cleanly in center widescreen
  const tIn = easeOutCubic(seg(t, 3.6, 5.6));
  const tOut = 1 - seg(t, 9.8, 11.0);
  const tA = tIn * tOut;
  if (tA > 0.01) {
    const fp = easeOutCubic(seg(t, 3.2, 5.2));
    drawBaroqueScrollFrame(ctx, VW * 0.5, 515, 1140, 620, fp, tA * 0.96, { fill: true, cornerSize: 112 });
    const yOff = (1 - tIn) * 20;

    drawRoyalText(ctx, '॥ श्री गणेशाय नमः ॥', VW * 0.5, 315 + yOff, '600 44px "Noto Serif Devanagari", serif', { alpha: tA, t, color: 'ivory', sheen: false });
    drawLotusDivider(ctx, VW * 0.5, 372 + yOff, 220, tA);
    drawRoyalText(ctx, 'THE MOST AWAITED', VW * 0.5, 438 + yOff, '600 38px "Cinzel", serif', { alpha: tA, t, color: 'ivory', letterSpacing: 9 });
    drawRoyalText(ctx, 'Wedding', VW * 0.5, 538 + yOff, '400 142px "Great Vibes", cursive', { alpha: tA, t, color: 'gold', shadowBlur: 36 });
    drawRoyalText(ctx, 'OF THE', VW * 0.5, 636 + yOff, 'italic 500 40px "Cormorant Garamond", serif', { alpha: tA * 0.94, t, color: 'ivory', sheen: false });
    drawRoyalText(ctx, 'SINGH FAMILY', VW * 0.5, 712 + yOff, '700 72px "Cinzel Decorative", serif', { alpha: tA, t, color: 'gold', letterSpacing: 6 });

    drawOrnateScrollCartouche(ctx, VW * 0.5, 892 + yOff, 680, 66, tA);
    drawRoyalText(ctx, 'BRIDE’S FAMILY INVITATION', VW * 0.5, 894 + yOff, '600 28px "Cinzel", serif', { alpha: tA, t, color: 'gold', letterSpacing: 7, shadowBlur: 10 });
  }

  // Real Embroidered Crimson Velvet Doors (`velvet-doors.jpg`) swinging open in 3D perspective!
  if (openP < 0.996) {
    const hw = VW * 0.5;
    const scaleX = Math.max(0.02, Math.cos(openP * Math.PI * 0.49));
    const slide = openP * hw * 0.22;

    const drawHalf = (isLeft) => {
      ctx.save();
      ctx.translate(isLeft ? -slide : VW + slide, 0);
      ctx.scale(scaleX, 1);
      const x0 = isLeft ? 0 : -hw;

      ctx.fillStyle = '#2B0611';
      ctx.fillRect(x0, 0, hw, VH);

      if (assets.doors && assets.doors.complete && assets.doors.naturalWidth > 0) {
        const iw = assets.doors.naturalWidth;
        const ih = assets.doors.naturalHeight;
        ctx.save();
        ctx.filter = 'brightness(0.92) saturate(1.12)';
        ctx.drawImage(assets.doors, isLeft ? 0 : iw * 0.5, 0, iw * 0.5, ih, x0, 0, hw, VH);
        ctx.filter = 'none';
        ctx.restore();
      }

      ctx.fillStyle = `rgba(14, 2, 8, ${(0.22 + openP * 0.52).toFixed(3)})`;
      ctx.fillRect(x0, 0, hw, VH);

      // Center gleaming antique-brass vertical door seam
      const seamX = isLeft ? x0 + hw - 8 : x0;
      const tr = ctx.createLinearGradient(seamX, 0, seamX + 8, 0);
      tr.addColorStop(0, '#8C5E18');
      tr.addColorStop(0.5, '#FFE8A3');
      tr.addColorStop(1, '#784E10');
      ctx.fillStyle = tr;
      ctx.fillRect(seamX, 0, 8, VH);

      // Outer brass panel border frame
      ctx.strokeStyle = 'rgba(245, 206, 118, 0.55)';
      ctx.lineWidth = 3;
      ctx.strokeRect(x0 + 36, 44, hw - 72, VH - 88);
      ctx.restore();
    };

    drawHalf(true);
    drawHalf(false);

    // Warm golden seam light glowing before doors swing open
    const seamA = clamp(seg(t, 0.2, 1.4)) * (1 - seg(t, 2.4, 4.0));
    if (seamA > 0.01) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const sg = ctx.createLinearGradient(VW * 0.5 - 70, 0, VW * 0.5 + 70, 0);
      sg.addColorStop(0, 'rgba(255, 200, 90, 0)');
      sg.addColorStop(0.5, `rgba(255, 240, 190, ${(0.9 * seamA).toFixed(3)})`);
      sg.addColorStop(1, 'rgba(255, 200, 90, 0)');
      ctx.fillStyle = sg;
      ctx.fillRect(VW * 0.5 - 70, 0, 140, VH);
      ctx.restore();
    }

    // Center royal wax seal emblem on closed embroidered doors
    const sA = 1 - easeOutCubic(seg(t, 1.15, 2.0));
    if (sA > 0.01) {
      ctx.save();
      ctx.globalAlpha = sA;
      ctx.translate(VW * 0.5, VH * 0.5);
      const scaleS = 1 + (1 - sA) * 0.22;
      ctx.scale(scaleS, scaleS);

      // Subtle glowing halo
      const hg = ctx.createRadialGradient(0, 0, 50, 0, 0, 210);
      hg.addColorStop(0, 'rgba(255, 224, 142, 0.34)');
      hg.addColorStop(1, 'rgba(255, 180, 72, 0)');
      ctx.fillStyle = hg;
      ctx.beginPath();
      ctx.arc(0, 0, 210, 0, Math.PI * 2);
      ctx.fill();

      // Header calligraphy over doors
      drawRoyalText(ctx, '॥ श्री गणेशाय नमः ॥', 0, -255, '600 44px "Noto Serif Devanagari", serif', { t, color: 'ivory', sheen: false });
      drawRoyalText(ctx, 'A Royal Wedding Invitation', 0, -190, 'italic 500 38px "Cormorant Garamond", serif', { t, color: 'gold', letterSpacing: 3, sheen: false });

      // Deep Royal Maroon wax seal disc
      const sg = ctx.createRadialGradient(-28, -28, 12, 0, 0, 124);
      sg.addColorStop(0, '#9E1E3C');
      sg.addColorStop(0.55, '#660E24');
      sg.addColorStop(1, '#360613');
      ctx.fillStyle = sg;
      ctx.strokeStyle = '#F6D884';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 0, 122, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 240, 196, 0.65)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, 104, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      drawRoyalText(ctx, 'SF', 0, -12, '700 84px "Cinzel Decorative", serif', { t, color: 'gold', shadowBlur: 16 });
      drawRoyalText(ctx, 'SINGH FAMILY', 0, 52, '600 18px "Cinzel", serif', { t, color: 'ivory', letterSpacing: 4, sheen: false });

      drawRoyalText(ctx, '27 JANUARY 2027', 0, 200, '600 32px "Cinzel", serif', { t, color: 'gold', letterSpacing: 8 });
      drawRoyalText(ctx, 'Bride’s Family Invitation', 0, 250, 'italic 500 34px "Cormorant Garamond", serif', { t, color: 'ivory', sheen: false });
      ctx.restore();
    }
  }

  drawOuterRoyalBorder(ctx, 0.85);
  drawRoyalAtmosphere(ctx, t, { petals: 0.9, bokeh: 0.95 });
  drawVignetteWide(ctx, 0.36);
}

/* =========================================================================
   SCENE 2 (0:11–0:23): Divine Lord Ganesha & Hindi Shlok (Traditional Widescreen)
   ========================================================================= */
function renderScene2Ganesha(ctx, t, assets) {
  const lt = t - 11;
  drawRoyalCrimsonVelvet(ctx, t, assets, { intensity: 0.24 });
  drawOuterRoyalBorder(ctx, 0.9);

  // Full widescreen baroque scroll frame — Ganesha gracefully on LEFT, Hindi Shlok on RIGHT!
  const fp = easeOutCubic(seg(lt, 0.3, 2.0));
  drawBaroqueScrollFrame(ctx, VW * 0.5, VH * 0.5, 1660, 860, fp, 0.96, { fill: true, cornerSize: 120 });

  // Vertical ornate hairline divider separating Ganesha & Shlok elegantly
  const divA = easeOutCubic(seg(lt, 1.0, 2.4));
  ctx.save();
  ctx.globalAlpha = divA * 0.55;
  const dg = ctx.createLinearGradient(0, 200, 0, VH - 200);
  dg.addColorStop(0, 'rgba(245, 208, 122, 0)');
  dg.addColorStop(0.5, 'rgba(245, 208, 122, 0.9)');
  dg.addColorStop(1, 'rgba(245, 208, 122, 0)');
  ctx.strokeStyle = dg;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(760, 200);
  ctx.lineTo(760, VH - 200);
  ctx.stroke();
  ctx.restore();

  // Left Sanctum: Lord Ganesha with rotating mandala halo & glowing brass diyas
  const gRev = easeOutCubic(seg(lt, 0.5, 2.3));
  drawDetailedMandala(ctx, 455, 515, 240, t * 0.045, { alpha: 0.32 * gRev, color: '#F6D884', rings: 3 });
  drawLordGanesha(ctx, 455, 515, 1.32 + 0.025 * Math.sin(t * 0.7), t, gRev);
  drawDiya(ctx, 260, 825, 0.85, t, 0.4);
  drawDiya(ctx, 645, 825, 0.85, t, 1.8);

  // Right Panel: Crisp Hindi Wedding Shlok
  const tx = 1280;
  const l0 = easeOutCubic(seg(lt, 1.2, 2.7));
  const l1 = easeOutCubic(seg(lt, 2.4, 3.9));
  const l2 = easeOutCubic(seg(lt, 3.8, 5.3));
  const l3 = easeOutCubic(seg(lt, 5.3, 6.8));
  const l4 = easeOutCubic(seg(lt, 6.9, 8.4));

  drawRoyalText(ctx, '॥ श्री गणेशाय नमः ॥', tx, 305 + (1 - l0) * 14, '700 58px "Noto Serif Devanagari", serif', { alpha: l0, t, color: 'gold' });
  drawLotusDivider(ctx, tx, 376, 240, l0);
  drawRoyalText(ctx, 'वक्रतुण्ड महाकाय', tx, 468 + (1 - l1) * 14, '600 58px "Noto Serif Devanagari", serif', { alpha: l1, t, color: 'ivory' });
  drawRoyalText(ctx, 'सूर्यकोटि समप्रभ।', tx, 554 + (1 - l2) * 14, '600 58px "Noto Serif Devanagari", serif', { alpha: l2, t, color: 'ivory' });
  drawRoyalText(ctx, 'निर्विघ्नं कुरु मे देव', tx, 648 + (1 - l3) * 14, '600 56px "Noto Serif Devanagari", serif', { alpha: l3, t, color: 'gold' });
  drawRoyalText(ctx, 'सर्वकार्येषु सर्वदा॥', tx, 732 + (1 - l3) * 14, '600 56px "Noto Serif Devanagari", serif', { alpha: l3, t, color: 'gold' });
  drawLotusDivider(ctx, tx, 804, 180, l4);
  drawRoyalText(ctx, '“May Lord Ganesha bless this sacred union with eternal joy & grace.”', tx, 862, 'italic 600 32px "Cormorant Garamond", serif', { alpha: l4, t, color: 'ivory', sheen: false });

  drawRoyalAtmosphere(ctx, t, { petals: 0.6, bokeh: 0.9, centerCalm: false });
  drawVignetteWide(ctx, 0.34);
}

/* =========================================================================
   SCENE 3 (0:23–0:35): Grand Traditional Royal Palace Courtyard
   ========================================================================= */
function renderScene3Palace(ctx, t, assets) {
  const lt = t - 23;
  const p = easeInOutCubic(seg(lt, 0, 12));
  drawNightPalaceBackdrop(ctx, t, assets, {
    scale: 1.0 + 0.08 * p,
    panX: Math.sin(p * Math.PI) * -24,
    panY: -12 * p,
    dim: 0.42,
  });
  drawRoyalFireworksWide(ctx, t, 0.88);
  drawSlowLanternsWide(ctx, t, 0.88);

  const bIn = easeOutCubic(seg(lt, 1.2, 3.0));
  const bOut = 1 - seg(lt, 10.6, 12.0);
  const bA = bIn * bOut;

  if (bA > 0.01) {
    drawBaroqueScrollFrame(ctx, VW * 0.5, 505, 1380, 620, easeOutCubic(seg(lt, 0.9, 2.5)), bA * 0.94, { fill: true, cornerSize: 108 });
    // Left side: Animated Royal Bride & Groom Medallion (ready for real couple photo!)
    drawRoyalCoupleMedallion(ctx, 560, 505, 185, t, bA);

    // Right side: Romantic heading & rings wreath
    const rx = 1140;
    drawRingsWreath(ctx, rx, 345, 0.92, t, bA);
    drawRoyalText(ctx, 'A COMING TOGETHER OF TWO HEARTS', rx, 456, '600 24px "Cinzel", serif', { alpha: bA, t, color: 'ivory', letterSpacing: 5, sheen: false });
    drawRoyalText(ctx, 'Celebration of Love', rx, 548, '400 104px "Great Vibes", cursive', { alpha: bA, t, color: 'gold', shadowBlur: 34 });
    drawLotusDivider(ctx, rx, 626, 200, bA);
    drawRoyalText(ctx, 'With the blessings of Almighty & Elders', rx, 680, 'italic 600 34px "Cormorant Garamond", serif', { alpha: bA, t, color: 'ivory', sheen: false });

    drawOrnateScrollCartouche(ctx, VW * 0.5, 895, 660, 66, bA);
    drawRoyalText(ctx, 'FROM THE BRIDE’S FAMILY', VW * 0.5, 897, '600 28px "Cinzel", serif', { alpha: bA, t, color: 'gold', letterSpacing: 7, shadowBlur: 10 });
  }

  drawOuterRoyalBorder(ctx, 0.85);
  drawRoyalAtmosphere(ctx, t, { petals: 0.95, bokeh: 0.95 });
  drawVignetteWide(ctx, 0.34);
}

/* =========================================================================
   SCENE 4 (0:35–0:46): Starlit Fireworks & Royal Date Reveal (27 January 2027)
   ========================================================================= */
function renderScene4Date(ctx, t, assets) {
  const lt = t - 35;
  drawNightPalaceBackdrop(ctx, t, assets, { scale: 1.04 + 0.05 * easeInOutCubic(seg(lt, 0, 11)), dim: 0.52 });
  drawRoyalFireworksWide(ctx, t, 1.0);
  drawSlowLanternsWide(ctx, t, 0.85);

  const fp = easeOutCubic(seg(lt, 0.5, 2.4));
  const r1 = easeOutCubic(seg(lt, 1.4, 2.8));
  const r2 = easeOutQuart(seg(lt, 2.2, 3.8));
  const r3 = easeOutCubic(seg(lt, 3.2, 4.6));
  const r4 = easeOutCubic(seg(lt, 4.0, 5.4));

  drawBaroqueScrollFrame(ctx, VW * 0.5, 505, 1080, 615, fp, fp * 0.96, { fill: true, cornerSize: 112 });

  drawRoyalText(ctx, 'Save the Date', VW * 0.5, 308 + (1 - r1) * 14, '400 88px "Great Vibes", cursive', { alpha: r1, t, color: 'ivory', sheen: false });
  drawLotusDivider(ctx, VW * 0.5, 382, 220, r1);

  ctx.save();
  ctx.translate(VW * 0.5, 512);
  const ns = 0.86 + 0.14 * r2;
  ctx.scale(ns, ns);
  drawRoyalText(ctx, '27', 0, 0, '700 225px "Cinzel Decorative", serif', { alpha: r2, t, color: 'gold', shadowBlur: 44 });
  ctx.restore();

  drawRoyalText(ctx, 'JANUARY 2027', VW * 0.5, 654 + (1 - r3) * 14, '700 66px "Cinzel", serif', { alpha: r3, t, color: 'gold', letterSpacing: 11 });
  drawRoyalText(ctx, 'WEDNESDAY', VW * 0.5, 728 + (1 - r4) * 12, 'italic 600 40px "Cormorant Garamond", serif', { alpha: r4, t, color: 'ivory', letterSpacing: 8, sheen: false });

  drawOrnateScrollCartouche(ctx, VW * 0.5, 895, 580, 66, r4);
  drawRoyalText(ctx, 'THE WEDDING NIGHT', VW * 0.5, 897, '600 28px "Cinzel", serif', { alpha: r4, t, color: 'ivory', letterSpacing: 8, sheen: false, shadowBlur: 10 });

  drawOuterRoyalBorder(ctx, 0.9);
  drawRoyalAtmosphere(ctx, t, { petals: 0.78, bokeh: 0.95 });
  drawVignetteWide(ctx, 0.34);
}

/* =========================================================================
   SCENE 5 (0:46–0:55): With Folded Hands — Singh Family Traditional Invite
   ========================================================================= */
function renderScene5Invite(ctx, t, assets) {
  const lt = t - 46;
  drawRoyalCrimsonVelvet(ctx, t, assets, { intensity: 0.24 });
  drawOuterRoyalBorder(ctx, 0.9);

  const fp = easeOutCubic(seg(lt, 0.3, 1.9));
  drawBaroqueScrollFrame(ctx, VW * 0.5, VH * 0.5, 1480, 840, fp, 0.96, { fill: true, cornerSize: 120 });

  drawDiya(ctx, 340, 825, 0.78, t, 0.5);
  drawDiya(ctx, VW - 340, 825, 0.78, t, 2.0);

  const pHands = easeOutCubic(seg(lt, 0.4, 2.0));
  const pTitle = easeOutCubic(seg(lt, 1.2, 2.6));
  const pL1 = easeOutCubic(seg(lt, 2.1, 3.3));
  const pL2 = easeOutCubic(seg(lt, 3.0, 4.2));
  const pL3 = easeOutCubic(seg(lt, 3.9, 5.1));
  const pFoot = easeOutCubic(seg(lt, 5.0, 6.2));

  drawFoldedHands(ctx, VW * 0.5, 250, 1.22, t, pHands);
  drawRoyalText(ctx, '॥ सादर निमंत्रण ॥', VW * 0.5, 382, '600 38px "Noto Serif Devanagari", serif', { alpha: pTitle, t, color: 'ivory', sheen: false });
  drawRoyalText(ctx, 'With Folded Hands', VW * 0.5, 466, '400 104px "Great Vibes", cursive', { alpha: pTitle, t, color: 'gold', shadowBlur: 28 });
  drawLotusDivider(ctx, VW * 0.5, 536, 220, pTitle);

  drawRoyalText(ctx, 'With folded hands and heartfelt joy,', VW * 0.5, 608, 'italic 600 44px "Cormorant Garamond", serif', { alpha: pL1, t, color: 'ivory', sheen: false });
  drawRoyalText(ctx, 'the Singh Family warmly invites you', VW * 0.5, 676, '700 48px "Cinzel", serif', { alpha: pL2, t, color: 'gold', letterSpacing: 3 });
  drawRoyalText(ctx, 'to be a part of our happiness and bless this sacred union.', VW * 0.5, 746, 'italic 600 42px "Cormorant Garamond", serif', { alpha: pL3, t, color: 'ivory', sheen: false });

  drawOrnateScrollCartouche(ctx, VW * 0.5, 845, 650, 60, pFoot);
  drawRoyalText(ctx, '27 JANUARY 2027  •  SINGH FAMILY', VW * 0.5, 847, '600 25px "Cinzel", serif', { alpha: pFoot, t, color: 'gold', letterSpacing: 5, shadowBlur: 10 });

  drawRoyalAtmosphere(ctx, t, { petals: 0.65, bokeh: 0.9, centerCalm: false });
  drawVignetteWide(ctx, 0.34);
}

/* =========================================================================
   SCENE 6 (0:55–1:00): Grand Illuminated Royal Finale
   ========================================================================= */
function renderScene6Finale(ctx, t, assets) {
  const lt = t - 55;
  drawNightPalaceBackdrop(ctx, t, assets, { scale: 1.09 - 0.05 * easeInOutCubic(seg(lt, 0, 4.8)), dim: 0.46 });
  drawRoyalFireworksWide(ctx, t, 0.95);
  drawSlowLanternsWide(ctx, t, 0.92);

  const fIn = easeOutCubic(seg(lt, 0.35, 1.8));
  drawBaroqueScrollFrame(ctx, VW * 0.5, 515, 1060, 490, fIn, fIn * 0.96, { fill: true, cornerSize: 108 });

  drawRoyalText(ctx, 'AWAITING YOUR BLESSINGS', VW * 0.5, 368, '600 30px "Cinzel", serif', { alpha: fIn, t, color: 'ivory', letterSpacing: 9, sheen: false });
  drawRoyalText(ctx, 'SINGH FAMILY', VW * 0.5, 480, '700 94px "Cinzel Decorative", serif', { alpha: fIn, t, color: 'gold', shadowBlur: 40 });
  drawLotusDivider(ctx, VW * 0.5, 566, 240, fIn);
  drawRoyalText(ctx, '27  ·  01  ·  2027', VW * 0.5, 646, '700 58px "Cinzel", serif', { alpha: fIn, t, color: 'ivory', letterSpacing: 14 });

  drawOrnateScrollCartouche(ctx, VW * 0.5, 868, 490, 66, fIn);
  drawRoyalText(ctx, 'SAVE THE DATE', VW * 0.5, 870, '600 28px "Cinzel", serif', { alpha: fIn, t, color: 'gold', letterSpacing: 8, shadowBlur: 10 });

  drawOuterRoyalBorder(ctx, 0.9);
  drawRoyalAtmosphere(ctx, t, { petals: 0.9, bokeh: 0.95 });
  drawVignetteWide(ctx, 0.36);

  const endFade = easeInOutCubic(seg(t, 58.3, 60.0));
  if (endFade > 0.005) {
    ctx.fillStyle = `rgba(8, 2, 6, ${endFade.toFixed(3)})`;
    ctx.fillRect(0, 0, VW, VH);
  }
}

export function renderCinemaFrame(ctx, t, assets) {
  const time = clamp(t, 0, 60);
  ctx.clearRect(0, 0, VW, VH);

  const fadeDur = 1.4;
  const scenes = [
    { start: 0, end: 11, fn: renderScene1Doors },
    { start: 11, end: 23, fn: renderScene2Ganesha },
    { start: 23, end: 35, fn: renderScene3Palace },
    { start: 35, end: 46, fn: renderScene4Date },
    { start: 46, end: 55, fn: renderScene5Invite },
    { start: 55, end: 60.01, fn: renderScene6Finale },
  ];

  let idx = scenes.findIndex((s) => time >= s.start && time < s.end);
  if (idx < 0) idx = scenes.length - 1;
  const current = scenes[idx];
  const inFade = idx > 0 ? clamp((time - current.start) / fadeDur) : 1;

  if (inFade < 1 && idx > 0) {
    scenes[idx - 1].fn(ctx, time, assets);
    ctx.save();
    ctx.globalAlpha = easeInOutCubic(inFade);
    current.fn(ctx, time, assets);
    ctx.restore();
  } else {
    current.fn(ctx, time, assets);
  }

  if (time < 0.85) {
    ctx.fillStyle = `rgba(8, 2, 6, ${(1 - easeOutCubic(time / 0.85)).toFixed(3)})`;
    ctx.fillRect(0, 0, VW, VH);
  }
}
