/**
 * Slow-Motion Royal Peacock (Mayur) Night Wedding Artwork Engine (1080x1920).
 * Palette: Midnight Peacock Teal-Sapphire × Jewel Emerald × Iridescent Turquoise × Antique Champagne Gold.
 * Every motion runs at a serene, regal slow-motion tempo.
 */

import {
  W,
  H,
  clamp,
  easeOutCubic,
  easeInOutCubic,
  easeOutQuart,
  seededRand,
  drawFairyString,
  drawDiya,
} from './royalArtwork';
import { drawDetailedMandala, drawPearlJhumka } from './luxuryMotifs';

const RP = seededRand(270127);

const PEACOCK_STARS = Array.from({ length: 155 }, () => ({
  x: RP() * W,
  y: RP() * H * 0.72,
  r: 0.7 + RP() * 2.1,
  phase: RP() * Math.PI * 2,
  speed: 0.55 + RP() * 1.15, // slow dreamy twinkle
  tint: RP() > 0.68 ? '#C8FFF4' : RP() > 0.35 ? '#FFF3CC' : '#FFFFFF',
}));

const DRIFT_FEATHERS = Array.from({ length: 14 }, (_, i) => ({
  // Keep feathers framing left & right edges so center text stays spotless!
  x: i % 2 === 0 ? 45 + RP() * 195 : W - 240 + RP() * 195,
  y: RP() * H,
  len: 105 + RP() * 75,
  speed: 14 + RP() * 14, // ultra graceful slow-motion drift
  swayAmp: 18 + RP() * 26,
  swaySpeed: 0.25 + RP() * 0.22,
  baseRot: (i % 2 === 0 ? -0.35 : 0.35) + (RP() - 0.5) * 0.3,
  phase: RP() * Math.PI * 2,
  alpha: 0.45 + RP() * 0.38,
}));

const PEACOCK_BOKEH = Array.from({ length: 30 }, () => ({
  x: RP() * W,
  y: RP() * H,
  r: 22 + RP() * 62,
  vx: (RP() - 0.5) * 7,
  vy: -5 - RP() * 11, // silky slow rise
  alpha: 0.05 + RP() * 0.12,
  phase: RP() * Math.PI * 2,
  color: RP() > 0.48 ? 'gold' : RP() > 0.2 ? 'turquoise' : 'sapphire',
}));

const SLOW_LANTERNS = Array.from({ length: 16 }, (_, i) => ({
  x: 70 + RP() * (W - 140),
  baseY: H + 100 + i * 95 + RP() * 180,
  speed: 13 + RP() * 13, // calm slow-motion float upward
  scale: 0.48 + RP() * 0.68,
  swayAmp: 10 + RP() * 18,
  swaySpeed: 0.28 + RP() * 0.24,
  phase: RP() * Math.PI * 2,
}));

const PEACOCK_FIREWORKS = [
  { t0: 25.0, x: 225, y: 295, c1: '#F9DB86', c2: '#5CE5D4', r: 165, n: 40 },
  { t0: 29.2, x: 855, y: 265, c1: '#FFE9A8', c2: '#3DBFB4', r: 175, n: 42 },
  { t0: 35.2, x: 205, y: 310, c1: '#FFE28D', c2: '#68F0DD', r: 215, n: 50 },
  { t0: 38.4, x: 870, y: 275, c1: '#FFD978', c2: '#78E5FF', r: 225, n: 52 },
  { t0: 41.8, x: 540, y: 205, c1: '#FFF0B8', c2: '#4DE0C8', r: 245, n: 56 },
  { t0: 55.4, x: 235, y: 280, c1: '#FFE18B', c2: '#5BE0CE', r: 205, n: 48 },
  { t0: 57.2, x: 845, y: 255, c1: '#FFEAA8', c2: '#62D8FF', r: 210, n: 48 },
];

/** Deep iridescent Midnight Peacock Night Sky with seamless crescent moon & slow-twinkling stars */
export function drawPeacockSky(ctx, t, { moonX = 855, moonY = 205, showMoon = true, glow = 0.72 } = {}) {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#020B14');
  sky.addColorStop(0.28, '#041C2B');
  sky.addColorStop(0.56, '#08333F');
  sky.addColorStop(0.78, '#0A444A');
  sky.addColorStop(1, '#04161D');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft emerald-gold atmospheric aurora glow behind palace
  const aGlow = ctx.createRadialGradient(W * 0.5, H * 0.72, 60, W * 0.5, H * 0.72, 860);
  aGlow.addColorStop(0, `rgba(244, 200, 102, ${(0.22 * glow).toFixed(3)})`);
  aGlow.addColorStop(0.45, `rgba(38, 178, 162, ${(0.22 * glow).toFixed(3)})`);
  aGlow.addColorStop(1, 'rgba(4, 22, 32, 0)');
  ctx.fillStyle = aGlow;
  ctx.fillRect(0, 0, W, H);

  // Slow-twinkling starfield
  for (const s of PEACOCK_STARS) {
    const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
    ctx.globalAlpha = tw;
    ctx.fillStyle = s.tint;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
    if (s.r > 2.0) {
      ctx.strokeStyle = s.tint;
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(s.x - s.r * 3, s.y);
      ctx.lineTo(s.x + s.r * 3, s.y);
      ctx.moveTo(s.x, s.y - s.r * 3);
      ctx.lineTo(s.x, s.y + s.r * 3);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;

  // Seamless glowing crescent moon
  if (showMoon) {
    const mh = ctx.createRadialGradient(moonX, moonY, 16, moonX, moonY, 210);
    mh.addColorStop(0, 'rgba(255, 245, 208, 0.34)');
    mh.addColorStop(0.4, 'rgba(116, 226, 214, 0.10)');
    mh.addColorStop(1, 'rgba(4, 20, 32, 0)');
    ctx.fillStyle = mh;
    ctx.beginPath();
    ctx.arc(moonX, moonY, 210, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(moonX, moonY);
    ctx.rotate(-0.42);
    ctx.fillStyle = '#FFF6D8';
    ctx.shadowColor = 'rgba(255, 232, 160, 0.62)';
    ctx.shadowBlur = 22;
    ctx.beginPath();
    ctx.arc(0, 0, 50, Math.PI * 0.2, Math.PI * 1.8, false);
    ctx.quadraticCurveTo(-8, 0, Math.cos(Math.PI * 0.2) * 50, Math.sin(Math.PI * 0.2) * 50);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

/** Rich Peacock-Emerald Velvet Backdrop for Lord Ganesha & Invitation Scenes */
export function drawPeacockVelvetBackdrop(ctx, t) {
  const bg = ctx.createRadialGradient(W * 0.5, H * 0.42, 60, W * 0.5, H * 0.5, H * 0.74);
  bg.addColorStop(0, '#0D5252');
  bg.addColorStop(0.42, '#07313C');
  bg.addColorStop(0.76, '#041B29');
  bg.addColorStop(1, '#020C14');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Breathing iridescent center glow
  const p = 0.88 + 0.12 * Math.sin(t * 0.48);
  const aura = ctx.createRadialGradient(W * 0.5, H * 0.42, 40, W * 0.5, H * 0.42, 600 * p);
  aura.addColorStop(0, 'rgba(64, 214, 194, 0.15)');
  aura.addColorStop(0.48, 'rgba(244, 200, 102, 0.08)');
  aura.addColorStop(1, 'rgba(2, 12, 20, 0)');
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, W, H);

  // Faint watermarked mandalas
  drawDetailedMandala(ctx, W * 0.5, 110, 320, t * 0.025, { alpha: 0.09, color: '#64DFCC', rings: 3 });
  drawDetailedMandala(ctx, W * 0.5, H - 110, 320, -t * 0.025, { alpha: 0.09, color: '#F0CB72', rings: 3 });

  // Slow drifting iridescent bokeh orbs
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (const b of PEACOCK_BOKEH) {
    const y = (((b.y + t * b.vy) % (H + 140)) + (H + 140)) % (H + 140) - 70;
    const x = (((b.x + Math.sin(t * 0.25 + b.phase) * 24 + t * b.vx) % (W + 140)) + (W + 140)) % (W + 140) - 70;
    const tw = 0.65 + 0.35 * Math.sin(t * 0.9 + b.phase);
    const rg = ctx.createRadialGradient(x, y, 2, x, y, b.r);
    if (b.color === 'gold') {
      rg.addColorStop(0, `rgba(255, 228, 148, ${(b.alpha * tw).toFixed(3)})`);
      rg.addColorStop(1, 'rgba(240, 190, 86, 0)');
    } else if (b.color === 'turquoise') {
      rg.addColorStop(0, `rgba(92, 232, 212, ${(b.alpha * tw).toFixed(3)})`);
      rg.addColorStop(1, 'rgba(32, 168, 152, 0)');
    } else {
      rg.addColorStop(0, `rgba(96, 174, 245, ${(b.alpha * 0.85 * tw).toFixed(3)})`);
      rg.addColorStop(1, 'rgba(24, 88, 168, 0)');
    }
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(x, y, b.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/** Single iridescent Peacock Feather (Mayur Pankh) with glowing sapphire-emerald-gold eye */
export function drawPeacockFeather(ctx, x, y, len = 140, angle = 0, t = 0, alpha = 1) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.globalAlpha = alpha;

  const sway = Math.sin(t * 0.55 + x * 0.01) * 4;
  // Curved champagne-gold quill shaft
  ctx.strokeStyle = '#F5D37E';
  ctx.lineWidth = Math.max(1.6, len * 0.018);
  ctx.beginPath();
  ctx.moveTo(0, len * 0.45);
  ctx.quadraticCurveTo(sway * 0.6, 0, sway, -len * 0.5);
  ctx.stroke();

  // Wispy emerald & iridescent turquoise feather barbs radiating from shaft
  const barbs = 18;
  for (let i = 0; i < barbs; i++) {
    const f = i / barbs;
    const by = len * 0.36 - f * len * 0.72;
    const spread = Math.sin(f * Math.PI) * len * 0.24;
    const bx = sway * (1 - f * 0.6);
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(34, 172, 152, 0.72)' : 'rgba(22, 128, 134, 0.68)';
    ctx.lineWidth = Math.max(1.0, len * 0.012);
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx - spread * 0.7, by - len * 0.04, bx - spread, by - len * 0.11);
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx + spread * 0.7, by - len * 0.04, bx + spread, by - len * 0.11);
    ctx.stroke();
  }

  // Jewel Peacock "Eye" (Ocellus) at feather tip!
  const ex = sway;
  const ey = -len * 0.33;
  const ew = len * 0.19;
  const eh = len * 0.23;

  // Outer antique-gold & copper sheen halo
  ctx.fillStyle = '#D99E34';
  ctx.beginPath();
  ctx.ellipse(ex, ey, ew * 1.1, eh * 1.08, 0, 0, Math.PI * 2);
  ctx.fill();

  // Vibrant emerald-turquoise ring
  ctx.fillStyle = '#18A895';
  ctx.beginPath();
  ctx.ellipse(ex, ey + eh * 0.06, ew * 0.86, eh * 0.85, 0, 0, Math.PI * 2);
  ctx.fill();

  // Royal sapphire-cobalt jewel
  ctx.fillStyle = '#0D4E9E';
  ctx.beginPath();
  ctx.ellipse(ex, ey + eh * 0.14, ew * 0.58, eh * 0.58, 0, 0, Math.PI * 2);
  ctx.fill();

  // Deep midnight-indigo pupil + pinpoint shimmer
  ctx.fillStyle = '#061B38';
  ctx.beginPath();
  ctx.ellipse(ex, ey + eh * 0.2, ew * 0.36, eh * 0.36, 0, 0, Math.PI * 2);
  ctx.fill();

  const glint = 0.65 + 0.35 * Math.sin(t * 1.2 + y * 0.02);
  ctx.fillStyle = `rgba(255, 248, 214, ${glint.toFixed(3)})`;
  ctx.beginPath();
  ctx.arc(ex - ew * 0.12, ey + eh * 0.06, Math.max(1.8, len * 0.02), 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/** Slow-motion drifting peacock feathers along outer left & right margins */
export function drawPeacockFeatherDrift(ctx, t, alpha = 1) {
  if (alpha <= 0.01) return;
  for (const f of DRIFT_FEATHERS) {
    const travel = H + 260;
    const y = (((f.y + t * f.speed) % travel) + travel) % travel - 130;
    const x = f.x + Math.sin(t * f.swaySpeed + f.phase) * f.swayAmp;
    const rot = f.baseRot + Math.sin(t * f.swaySpeed * 0.8 + f.phase) * 0.16;
    drawPeacockFeather(ctx, x, y, f.len, rot, t, f.alpha * alpha);
  }
}

/**
 * Majestic full-bodied Royal Indian Peacock with slow-motion breathing,
 * fanned iridescent plume tail, golden kalgi crown, and sapphire-emerald shimmer!
 */
export function drawRoyalPeacock(ctx, cx, cy, scale = 1, facing = 1, t = 0, alpha = 1) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale * facing, scale);
  ctx.globalAlpha = alpha;

  const breath = Math.sin(t * 0.55) * 0.025;
  const fanSway = Math.sin(t * 0.42) * 0.04;

  // Soft luminous teal-gold halo behind peacock tail fan
  const halo = ctx.createRadialGradient(-30, -20, 20, -30, -20, 210);
  halo.addColorStop(0, 'rgba(62, 222, 202, 0.28)');
  halo.addColorStop(0.55, 'rgba(244, 200, 102, 0.10)');
  halo.addColorStop(1, 'rgba(4, 22, 32, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(-30, -20, 210, 0, Math.PI * 2);
  ctx.fill();

  // Layered Fanned Iridescent Peacock Tail Plumes (slow breathing unfurl!)
  const plumeCount = 11;
  for (let i = 0; i < plumeCount; i++) {
    const f = i / (plumeCount - 1);
    const angle = -2.35 + f * 1.48 + fanSway * (f - 0.5) * 2;
    const plen = 152 + Math.sin(f * Math.PI) * 52;
    const px = -14 + Math.cos(angle) * plen * 0.62;
    const py = 12 + Math.sin(angle) * plen * 0.62;
    drawPeacockFeather(ctx, px, py, plen * 0.72, angle + Math.PI * 0.5, t + i * 0.35, 0.96);
  }

  // Sculpted Royal Peacock Body (sapphire-emerald jewel gradient)
  const bodyGrad = ctx.createLinearGradient(0, -110, 30, 85);
  bodyGrad.addColorStop(0, '#1878C0');
  bodyGrad.addColorStop(0.4, '#0D5E78');
  bodyGrad.addColorStop(0.75, '#0B5A4E');
  bodyGrad.addColorStop(1, '#07353C');
  ctx.fillStyle = bodyGrad;
  ctx.strokeStyle = '#F6D884';
  ctx.lineWidth = 2.4;

  // Gracefully rounded breast & wing silhouette
  ctx.beginPath();
  ctx.ellipse(-6, 26 + breath * 30, 44, 58, -0.32, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Gold embroidered wing contour
  ctx.strokeStyle = 'rgba(255, 224, 146, 0.68)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-42, 16);
  ctx.quadraticCurveTo(-8, -8, 18, 22);
  ctx.quadraticCurveTo(-6, 62, -46, 54);
  ctx.stroke();

  // Graceful S-curved royal peacock neck & head
  ctx.fillStyle = '#0F62A4';
  ctx.strokeStyle = '#F6D884';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-4, -10);
  ctx.bezierCurveTo(22, -46, 18, -88, 36, -108);
  ctx.bezierCurveTo(54, -126, 74, -112, 68, -94);
  ctx.bezierCurveTo(58, -78, 36, -66, 28, -28);
  ctx.bezierCurveTo(26, -2, 24, 18, 12, 34);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Delicate golden beak
  ctx.fillStyle = '#FFE39C';
  ctx.beginPath();
  ctx.moveTo(67, -102);
  ctx.lineTo(90, -96);
  ctx.lineTo(66, -90);
  ctx.closePath();
  ctx.fill();

  // Bright expressive eye + cheek accent
  ctx.fillStyle = '#FFF9E8';
  ctx.beginPath();
  ctx.arc(54, -104, 4.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#041224';
  ctx.beginPath();
  ctx.arc(55, -104, 2.2, 0, Math.PI * 2);
  ctx.fill();

  // Iconic 3-plume golden royal crown (kalgi)
  ctx.strokeStyle = '#F7DA88';
  ctx.fillStyle = '#48E0CC';
  ctx.lineWidth = 1.8;
  for (const ang of [-0.45, -0.1, 0.28]) {
    const cx2 = 46 + Math.sin(ang) * 28;
    const cy2 = -114 - Math.cos(ang) * 32;
    ctx.beginPath();
    ctx.moveTo(46, -114);
    ctx.quadraticCurveTo(46 + Math.sin(ang) * 14, -128, cx2, cy2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx2, cy2, 4.2, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/** 4 counter-rotating Peacock-Gold & Turquoise Corner Mandalas */
export function drawPeacockCornerMandalas(ctx, t, { opacity = 0.45, radius = 230 } = {}) {
  if (opacity <= 0.01) return;
  const pts = [
    { x: 0, y: 0, dir: 1, col: '#F1C86A' },
    { x: W, y: 0, dir: -1, col: '#5CDAC9' },
    { x: 0, y: H, dir: -1, col: '#5CDAC9' },
    { x: W, y: H, dir: 1, col: '#F1C86A' },
  ];
  for (const c of pts) {
    drawDetailedMandala(ctx, c.x, c.y, radius, t * 0.042 * c.dir, {
      alpha: opacity,
      color: c.col,
      rings: 4,
    });
  }
}

/** Neat symmetrical Emerald, Ivory-Mogra & Champagne-Gold Floral Garland */
export function drawPeacockGarland(ctx, x1, y1, x2, y2, sag, count = 16, { scale = 0.78, tassels = true } = {}) {
  ctx.save();
  const cx = (x1 + x2) * 0.5;
  const cy = (y1 + y2) * 0.5 + sag;

  ctx.strokeStyle = '#0D3B32';
  ctx.lineWidth = 7.5 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.stroke();

  for (let i = 0; i <= count; i++) {
    const u = i / count;
    const inv = 1 - u;
    const px = inv * inv * x1 + 2 * inv * u * cx + u * u * x2;
    const py = inv * inv * y1 + 2 * inv * u * cy + u * u * y2;

    if (tassels && i > 1 && i < count - 1 && i % 4 === 0) {
      const tLen = (i % 8 === 0 ? 50 : 36) * scale;
      ctx.strokeStyle = 'rgba(255, 248, 232, 0.58)';
      ctx.lineWidth = 1.4 * scale;
      ctx.beginPath();
      ctx.moveTo(px, py + 5 * scale);
      ctx.lineTo(px, py + tLen);
      ctx.stroke();
      for (let b = 1; b <= 4; b++) {
        ctx.fillStyle = b === 4 ? '#22B8A6' : '#FFF9EF';
        ctx.beginPath();
        ctx.arc(px, py + 6 * scale + (tLen - 6 * scale) * (b / 4), (b === 4 ? 4.8 : 2.9) * scale, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const mod = i % 3;
    if (mod === 0) {
      ctx.fillStyle = '#FFF7E6';
      ctx.beginPath();
      ctx.arc(px, py, 8.2 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#D9A63E';
      ctx.beginPath();
      ctx.arc(px, py, 2.4 * scale, 0, Math.PI * 2);
      ctx.fill();
    } else if (mod === 1) {
      ctx.fillStyle = '#18887E';
      ctx.beginPath();
      ctx.arc(px, py, 8.6 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#7CEEE0';
      ctx.beginPath();
      ctx.arc(px - 1 * scale, py - 1 * scale, 3.2 * scale, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#EBB94E';
      ctx.beginPath();
      ctx.arc(px, py, 8.2 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFF2C2';
      ctx.beginPath();
      ctx.arc(px - 1 * scale, py - 1 * scale, 3.2 * scale, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

/** Single glowing Peacock-Night Dome with gold filigree kalash & pinpoint lights */
function drawPeacockDome(ctx, cx, baseY, rx, ry, t) {
  ctx.save();
  const g = ctx.createLinearGradient(cx - rx, baseY - ry, cx + rx, baseY);
  g.addColorStop(0, '#0E5B5E');
  g.addColorStop(0.5, '#062C3C');
  g.addColorStop(1, '#031624');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(cx - rx, baseY);
  ctx.bezierCurveTo(cx - rx * 1.12, baseY - ry * 0.56, cx - rx * 0.42, baseY - ry * 0.92, cx, baseY - ry * 1.18);
  ctx.bezierCurveTo(cx + rx * 0.42, baseY - ry * 0.92, cx + rx * 1.12, baseY - ry * 0.56, cx + rx, baseY);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(245, 210, 126, 0.78)';
  ctx.lineWidth = 2.1;
  ctx.stroke();

  // Golden spire kalash
  ctx.strokeStyle = '#F7DA88';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(cx, baseY - ry * 1.18);
  ctx.lineTo(cx, baseY - ry * 1.48);
  ctx.stroke();
  ctx.fillStyle = '#FFF2C4';
  ctx.beginPath();
  ctx.arc(cx, baseY - ry * 1.25, Math.max(3.6, rx * 0.07), 0, Math.PI * 2);
  ctx.arc(cx, baseY - ry * 1.38, Math.max(2.6, rx * 0.048), 0, Math.PI * 2);
  ctx.fill();

  // Delicate slow-twinkling dome fairy ribs
  for (const f of [-0.55, 0, 0.55]) {
    for (let d = 1; d <= 6; d++) {
      const p = d / 7;
      const py = baseY - p * ry * 1.02;
      const wP = Math.sin((1 - p) * Math.PI * 0.62) * rx * 0.95;
      const tw = 0.5 + 0.5 * Math.sin(t * 2.0 + d * 0.9 + f * 3);
      ctx.fillStyle = `rgba(255, 236, 174, ${tw.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(cx + f * wP, py, 1.9 + tw * 0.9, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawPeacockArch(ctx, cx, bottomY, w, h, t) {
  const hw = w * 0.5;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - hw, bottomY);
  ctx.lineTo(cx - hw, bottomY - h * 0.56);
  ctx.bezierCurveTo(cx - hw, bottomY - h * 0.86, cx - hw * 0.4, bottomY - h * 0.88, cx, bottomY - h);
  ctx.bezierCurveTo(cx + hw * 0.4, bottomY - h * 0.88, cx + hw, bottomY - h * 0.86, cx + hw, bottomY - h * 0.56);
  ctx.lineTo(cx + hw, bottomY);
  ctx.closePath();

  const flicker = 0.94 + 0.06 * Math.sin(t * 1.6 + cx * 0.04);
  const g = ctx.createRadialGradient(cx, bottomY - h * 0.4, w * 0.04, cx, bottomY - h * 0.35, h * 0.72);
  g.addColorStop(0, `rgba(255, 234, 162, ${(0.82 * flicker).toFixed(3)})`);
  g.addColorStop(0.5, `rgba(220, 152, 56, ${(0.52 * flicker).toFixed(3)})`);
  g.addColorStop(1, 'rgba(10, 56, 62, 0.72)');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = 'rgba(244, 206, 122, 0.78)';
  ctx.lineWidth = 2;
  ctx.stroke();

  if (h > 95) {
    const chY = bottomY - h * 0.68;
    ctx.strokeStyle = '#FFEAA8';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx, bottomY - h * 0.96);
    ctx.lineTo(cx, chY);
    ctx.stroke();
    ctx.fillStyle = '#FFF9DE';
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.arc(cx + i * (w * 0.085), chY + Math.abs(i) * 3, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

/** Grand Neat Royal Peacock Night Palace with mirror-like turquoise-gold lotus pool */
export function drawPeacockNightPalace(ctx, t, { baseY = 1445, poolTop = 1475, showPeacocks = true } = {}) {
  ctx.save();

  // Warm emerald-gold ambient aura behind palace
  const pg = ctx.createRadialGradient(W * 0.5, baseY - 210, 80, W * 0.5, baseY - 120, 620);
  pg.addColorStop(0, 'rgba(54, 198, 182, 0.24)');
  pg.addColorStop(0.48, 'rgba(244, 196, 98, 0.16)');
  pg.addColorStop(1, 'rgba(4, 22, 32, 0)');
  ctx.fillStyle = pg;
  ctx.fillRect(0, baseY - 680, W, 860);

  // Domes
  drawPeacockDome(ctx, 130, baseY - 300, 60, 80, t);
  drawPeacockDome(ctx, 950, baseY - 300, 60, 80, t);
  drawPeacockDome(ctx, 315, baseY - 365, 78, 105, t);
  drawPeacockDome(ctx, 765, baseY - 365, 78, 105, t);
  drawPeacockDome(ctx, 540, baseY - 430, 126, 170, t);

  // Facade walls (jewel peacock emerald-sapphire stone)
  const wg = ctx.createLinearGradient(0, baseY - 430, 0, baseY);
  wg.addColorStop(0, '#0D4B54');
  wg.addColorStop(0.55, '#072F3C');
  wg.addColorStop(1, '#041925');
  ctx.fillStyle = wg;
  ctx.fillRect(0, baseY - 300, W, 305);

  ctx.fillStyle = '#093945';
  ctx.fillRect(195, baseY - 375, 690, 375);
  ctx.strokeStyle = 'rgba(244, 206, 122, 0.72)';
  ctx.lineWidth = 2.2;
  ctx.strokeRect(195, baseY - 375, 690, 375);

  ctx.fillStyle = '#0D4852';
  ctx.fillRect(380, baseY - 435, 320, 72);
  ctx.strokeRect(380, baseY - 435, 320, 72);

  // Champagne-gold cornice molding
  ctx.fillStyle = '#E6BD62';
  ctx.fillRect(0, baseY - 304, W, 5);
  ctx.fillRect(195, baseY - 379, 690, 5);
  ctx.fillRect(376, baseY - 439, 328, 5);

  // Glowing chandelier arches
  for (const ax of [440, 540, 640]) drawPeacockArch(ctx, ax, baseY - 375, 56, 54, t);
  for (const ax of [90, 190, 305, 420, 540, 660, 775, 890, 990]) {
    drawPeacockArch(ctx, ax, baseY - 195, ax === 540 ? 104 : 62, ax === 540 ? 140 : 94, t);
  }
  for (const ax of [88, 225, 375, 540, 705, 855, 992]) {
    drawPeacockArch(ctx, ax, baseY, ax === 540 ? 138 : 92, ax === 540 ? 174 : 136, t);
  }

  // Neat roofline fairy lights
  drawFairyString(ctx, 0, baseY - 300, 195, baseY - 300, 16, 11, t, { drops: false });
  drawFairyString(ctx, 885, baseY - 300, W, baseY - 300, 16, 11, t, { drops: false });
  drawFairyString(ctx, 195, baseY - 375, 540, baseY - 375, 20, 14, t, { drops: true, dropLen: 42 });
  drawFairyString(ctx, 540, baseY - 375, 885, baseY - 375, 20, 14, t, { drops: true, dropLen: 42 });
  drawFairyString(ctx, 376, baseY - 436, 704, baseY - 436, 12, 11, t, { drops: false });

  // Clean symmetrical emerald, ivory-mogra & champagne-gold garlands
  drawPeacockGarland(ctx, 0, baseY - 190, 270, baseY - 190, 24, 14, { scale: 0.72, tassels: true });
  drawPeacockGarland(ctx, 270, baseY - 190, 540, baseY - 190, 28, 14, { scale: 0.76, tassels: true });
  drawPeacockGarland(ctx, 540, baseY - 190, 810, baseY - 190, 28, 14, { scale: 0.76, tassels: true });
  drawPeacockGarland(ctx, 810, baseY - 190, W, baseY - 190, 24, 14, { scale: 0.72, tassels: true });

  // Marble step terrace & Peacock-Teal Lotus Reflection Pool
  const stepGrad = ctx.createLinearGradient(0, baseY, 0, poolTop + 22);
  stepGrad.addColorStop(0, '#0B3E44');
  stepGrad.addColorStop(1, '#041A24');
  ctx.fillStyle = stepGrad;
  ctx.fillRect(0, baseY, W, poolTop - baseY + 22);

  const waterGrad = ctx.createLinearGradient(0, poolTop, 0, H);
  waterGrad.addColorStop(0, '#04222D');
  waterGrad.addColorStop(0.35, '#073640');
  waterGrad.addColorStop(0.75, '#041E2B');
  waterGrad.addColorStop(1, '#020C14');
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, poolTop, W, H - poolTop);

  // Shimmering champagne-gold & turquoise water reflection ripples (slow motion!)
  for (let i = 0; i < 48; i++) {
    const ry = poolTop + 18 + (i / 48) * (H - poolTop - 24);
    const wave = Math.sin(t * 1.15 + i * 0.52) * (8 + i * 0.35);
    const wf = 0.25 + 0.75 * Math.sin((i / 48) * Math.PI);
    const rw = (110 + (i % 6) * 52) * wf;
    const al = (0.24 - (i / 48) * 0.18) * (0.65 + 0.35 * Math.sin(t * 1.6 + i));
    ctx.fillStyle = i % 3 === 0 ? `rgba(104, 234, 218, ${Math.max(0.02, al * 0.8).toFixed(3)})` : `rgba(255, 214, 122, ${Math.max(0.02, al).toFixed(3)})`;
    ctx.fillRect(W * 0.5 - rw * 0.5 + wave, ry, rw, 2.8);
  }

  // Row of glowing brass oil diyas along pool edge
  for (let i = 0; i < 11; i++) {
    const dx = 62 + (i / 10) * (W - 124);
    if (Math.abs(dx - W * 0.5) < 40) continue;
    drawDiya(ctx, dx, poolTop - 2, 0.56, t, i * 0.85);
  }

  // Graceful Twin Royal Peacocks flanking the palace courtyard edge!
  if (showPeacocks) {
    drawRoyalPeacock(ctx, 138, baseY - 22, 0.76, 1, t, 0.94);
    drawRoyalPeacock(ctx, W - 138, baseY - 22, 0.76, -1, t + 1.2, 0.94);
  }

  ctx.restore();
}

/** Slow-motion glowing sky lanterns rising peacefully */
export function drawSlowLanterns(ctx, t, count = 12, opacity = 1) {
  ctx.save();
  for (let i = 0; i < Math.min(count, SLOW_LANTERNS.length); i++) {
    const l = SLOW_LANTERNS[i];
    const travel = H + 300;
    const y = (((l.baseY - t * l.speed) % travel) + travel) % travel - 150;
    const x = l.x + Math.sin(t * l.swaySpeed + l.phase) * l.swayAmp;
    const flick = 0.86 + 0.14 * Math.sin(t * 2.8 + l.phase);

    ctx.save();
    ctx.globalAlpha = opacity * clamp(1 - Math.max(0, 170 - y) / 210, 0.25, 0.94);
    ctx.translate(x, y);
    ctx.scale(l.scale, l.scale);

    const halo = ctx.createRadialGradient(0, 6, 4, 0, 4, 52 * flick);
    halo.addColorStop(0, 'rgba(255, 228, 146, 0.52)');
    halo.addColorStop(0.5, 'rgba(244, 158, 54, 0.16)');
    halo.addColorStop(1, 'rgba(244, 158, 54, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 4, 52 * flick, 0, Math.PI * 2);
    ctx.fill();

    const lg = ctx.createLinearGradient(0, -26, 0, 24);
    lg.addColorStop(0, '#FFE7A8');
    lg.addColorStop(0.5, '#F6B84C');
    lg.addColorStop(1, '#FFF3C4');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.moveTo(-13, 22);
    ctx.bezierCurveTo(-22, 2, -20, -20, 0, -26);
    ctx.bezierCurveTo(20, -20, 22, 2, 13, 22);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

/** Slow-motion Champagne-Gold & Turquoise Wedding Fireworks */
export function drawPeacockFireworks(ctx, t, opacity = 1) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (const fw of PEACOCK_FIREWORKS) {
    const dt = t - fw.t0;
    if (dt < 0 || dt > 3.8) continue;

    if (dt < 0.65) {
      const p = easeOutCubic(dt / 0.65);
      const startY = fw.y + 320;
      const curY = startY + (fw.y - startY) * p;
      const tg = ctx.createLinearGradient(fw.x, curY, fw.x, curY + 75);
      tg.addColorStop(0, '#FFF8D8');
      tg.addColorStop(1, 'rgba(255, 210, 110, 0)');
      ctx.strokeStyle = tg;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(fw.x, curY);
      ctx.lineTo(fw.x, curY + 75);
      ctx.stroke();
      continue;
    }

    const bd = dt - 0.65;
    const life = 3.15; // dreamy slow-motion bloom!
    if (bd > life) continue;

    const p = bd / life;
    const spread = easeOutQuart(clamp(p * 1.1));
    const fade = Math.pow(1 - p, 1.35) * opacity;

    for (let ring = 0; ring < 2; ring++) {
      const count = ring === 0 ? fw.n : Math.floor(fw.n * 0.55);
      const rScale = ring === 0 ? 1 : 0.56;
      const col = ring === 0 ? fw.c1 : fw.c2;
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + ring * 0.14;
        const jit = 0.88 + 0.22 * Math.sin(i * 11.7 + fw.x);
        const dist = fw.r * rScale * spread * jit;
        const grav = p * p * 68 * rScale;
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

        ctx.fillStyle = '#FFFDF0';
        ctx.beginPath();
        ctx.arc(sx, sy, ring === 0 ? 2.5 : 1.9, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.restore();
}

/**
 * SLOW-MOTION 3D Peacock-Emerald Velvet Envelope Opening (from Ref 1!)
 * Scalloped royal sapphire-emerald wax seal (`SF / SINGH FAMILY`),
 * peacock feathers, hanging pearl jhumkas & smooth slow upward hinge!
 */
export function drawPeacockEnvelope(ctx, openP, t) {
  const flapP = easeInOutCubic(clamp(openP / 0.62));
  const pullFade = easeOutCubic(clamp((openP - 0.48) / 0.52));
  const alpha = 1 - pullFade;
  if (alpha <= 0.005) return;

  ctx.save();
  ctx.globalAlpha = alpha;
  const sc = 1 + pullFade * 0.14;
  ctx.translate(W * 0.5, H * 0.5);
  ctx.scale(sc, sc);
  ctx.translate(-W * 0.5, -H * 0.5);

  // Iridescent emerald-sapphire peacock velvet base
  const envGrad = ctx.createLinearGradient(0, 0, W, H);
  envGrad.addColorStop(0, '#042733');
  envGrad.addColorStop(0.5, '#0B4B4A');
  envGrad.addColorStop(1, '#031C2B');
  ctx.fillStyle = envGrad;
  ctx.fillRect(0, 0, W, H);

  const tipY = H * 0.51;

  // Inner golden-turquoise glow revealed as flap lifts slowly
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(W, 0);
  ctx.lineTo(W * 0.5, tipY);
  ctx.closePath();
  const inner = ctx.createRadialGradient(W * 0.5, tipY * 0.65, 25, W * 0.5, tipY * 0.65, 500);
  inner.addColorStop(0, `rgba(255, 236, 174, ${(0.28 + flapP * 0.68).toFixed(3)})`);
  inner.addColorStop(0.5, `rgba(76, 224, 206, ${(0.18 + flapP * 0.36).toFixed(3)})`);
  inner.addColorStop(1, 'rgba(4, 26, 36, 0.96)');
  ctx.fillStyle = inner;
  ctx.fill();
  ctx.restore();

  // Layered envelope pocket flaps
  ctx.fillStyle = 'rgba(4, 34, 44, 0.95)';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(W * 0.5, tipY);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(244, 208, 122, 0.52)';
  ctx.lineWidth = 2.6;
  ctx.stroke();

  ctx.fillStyle = 'rgba(5, 38, 46, 0.95)';
  ctx.beginPath();
  ctx.moveTo(W, 0);
  ctx.lineTo(W * 0.5, tipY);
  ctx.lineTo(W, H);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  const botG = ctx.createLinearGradient(0, tipY, 0, H);
  botG.addColorStop(0, '#0E5B57');
  botG.addColorStop(0.55, '#073B42');
  botG.addColorStop(1, '#041D28');
  ctx.fillStyle = botG;
  ctx.beginPath();
  ctx.moveTo(0, H);
  ctx.lineTo(W * 0.5, tipY - 12);
  ctx.lineTo(W, H);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 226, 148, 0.78)';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Symmetrical corner peacock feathers & mandalas
  drawPeacockCornerMandalas(ctx, t, { opacity: 0.36, radius: 225 });
  drawPeacockFeather(ctx, 130, 1480, 210, 0.42, t, 0.78);
  drawPeacockFeather(ctx, W - 130, 1480, 210, -0.42, t + 1.1, 0.78);

  // Hanging pearl & antique-gold jhumkas swaying in slow motion
  drawPearlJhumka(ctx, 122, 0, 138, t, 0.2, 1.02);
  drawPearlJhumka(ctx, W - 122, 0, 138, t, 1.8, 1.02);

  // Upper 3D hinged triangular flap
  const cosA = Math.cos(flapP * Math.PI * 0.92);
  ctx.save();
  ctx.scale(1, Math.abs(cosA) < 0.04 ? 0.04 : cosA);
  const fg = ctx.createLinearGradient(0, 0, 0, tipY);
  if (cosA >= 0) {
    fg.addColorStop(0, '#0E5E59');
    fg.addColorStop(0.6, '#083E46');
    fg.addColorStop(1, '#042530');
  } else {
    fg.addColorStop(0, '#7B5A1F');
    fg.addColorStop(1, '#EBC46A');
  }
  ctx.fillStyle = fg;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(W, 0);
  ctx.lineTo(W * 0.5, tipY);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#F6D680';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.restore();

  // Flowing calligraphy cover text fading gracefully as flap opens
  const coverA = 1 - clamp(flapP / 0.34);
  if (coverA > 0.02) {
    ctx.save();
    ctx.globalAlpha = alpha * coverA;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.62)';
    ctx.shadowBlur = 18;

    ctx.fillStyle = '#FFF2CC';
    ctx.font = '600 40px "Noto Serif Devanagari", serif';
    ctx.fillText('॥ श्री गणेशाय नमः ॥', W * 0.5, 305);

    ctx.fillStyle = '#F8DD8E';
    ctx.font = '400 138px "Great Vibes", cursive';
    ctx.fillText('Invitation', W * 0.5, 472);

    ctx.fillStyle = '#E8FFFB';
    ctx.font = '600 32px "Cinzel", serif';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '12px';
    ctx.fillText('FOR YOU', W * 0.5, 574);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    ctx.restore();
  }

  // Scalloped Royal Sapphire-Emerald Wax Seal (`SF / SINGH FAMILY`) + pearl turquoise tassel!
  const sealFade = 1 - easeOutCubic(clamp((flapP - 0.08) / 0.4));
  if (sealFade > 0.02) {
    ctx.save();
    ctx.globalAlpha = alpha * sealFade;
    const ss = 1 + (1 - sealFade) * 0.24;
    ctx.translate(W * 0.5, tipY);
    ctx.scale(ss, ss);

    const sway = Math.sin(t * 1.1) * 5;
    ctx.strokeStyle = '#E8BE63';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 96);
    ctx.lineTo(sway, 178);
    ctx.stroke();

    ctx.fillStyle = '#FFF8EE';
    ctx.beginPath();
    ctx.arc(sway * 0.5, 134, 9.5, 0, Math.PI * 2);
    ctx.fill();

    // Silky turquoise-gold tassel
    for (let i = -4; i <= 4; i++) {
      ctx.strokeStyle = i % 2 === 0 ? '#2BBAA6' : '#F3CF76';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(sway, 178);
      ctx.lineTo(sway + i * 5.2, 248 + (4 - Math.abs(i)) * 4);
      ctx.stroke();
    }

    const sg = ctx.createRadialGradient(-22, -22, 10, 0, 0, 112);
    sg.addColorStop(0, '#1B82A8');
    sg.addColorStop(0.55, '#0B496B');
    sg.addColorStop(1, '#06243B');
    ctx.fillStyle = sg;
    ctx.beginPath();
    const lobes = 16;
    for (let i = 0; i <= lobes * 8; i++) {
      const a = (i / (lobes * 8)) * Math.PI * 2;
      const rr = 104 + Math.sin(a * lobes) * 7.5;
      const px = Math.cos(a) * rr;
      const py = Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#F7DA88';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 242, 200, 0.72)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 82, 0, Math.PI * 2);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFE7A3';
    ctx.font = '700 68px "Cinzel Decorative", serif';
    ctx.fillText('SF', 0, -8);

    ctx.fillStyle = '#ECFFFB';
    ctx.font = '600 17px "Cinzel", serif';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '4px';
    ctx.fillText('SINGH FAMILY', 0, 44);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    ctx.restore();
  }

  // Footer
  const fa = 1 - clamp(flapP / 0.34);
  if (fa > 0.02) {
    ctx.save();
    ctx.globalAlpha = alpha * fa * 0.94;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#F7DA8C';
    ctx.font = '600 28px "Cinzel", serif';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '7px';
    ctx.fillText('27 JANUARY 2027', W * 0.5, 1682);
    ctx.fillStyle = '#E6FFFA';
    ctx.font = 'italic 500 32px "Cormorant Garamond", serif';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '2px';
    ctx.fillText('The Singh Family • Bride’s Invitation', W * 0.5, 1736);
    ctx.restore();
  }

  ctx.restore();
}
