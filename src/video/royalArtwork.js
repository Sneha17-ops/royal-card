/**
 * Bespoke Procedural Royal Indian Night Wedding Palace Artwork & Motion Sprites.
 * Painted natively at 1080x1920 vertical cinema resolution so every dome, fairy-light bulb,
 * marigold/rose garland, chandelier, brass diya, reflection ripple, sky lantern,
 * Lord Ganesha emblem, Namaste hands & firework sparkle renders razor-sharp.
 */

export const W = 1080;
export const H = 1920;

export function clamp(v, min = 0, max = 1) {
  return v < min ? min : v > max ? max : v;
}

export function easeOutCubic(t) {
  const x = clamp(t);
  return 1 - Math.pow(1 - x, 3);
}

export function easeInOutCubic(t) {
  const x = clamp(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function easeOutQuart(t) {
  const x = clamp(t);
  return 1 - Math.pow(1 - x, 4);
}

export function seg(time, start, end) {
  return clamp((time - start) / Math.max(0.0001, end - start));
}

export function seededRand(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Pre-generated deterministic scene entities so scrubbing/recording is 100% consistent
const R = seededRand(27012027);

export const STARS = Array.from({ length: 170 }, () => ({
  x: R() * W,
  y: R() * H * 0.72,
  r: 0.7 + R() * 2.2,
  twinkle: R() * Math.PI * 2,
  speed: 1.1 + R() * 2.6,
  tint: R() > 0.75 ? '#FFEEC2' : R() > 0.5 ? '#D8E7FF' : '#FFFFFF',
}));

export const LANTERNS = Array.from({ length: 24 }, (_, i) => ({
  x: 60 + R() * (W - 120),
  baseY: H + 120 + i * 75 + R() * 240,
  speed: 26 + R() * 28,
  scale: 0.46 + R() * 0.82,
  swayAmp: 12 + R() * 24,
  swaySpeed: 0.55 + R() * 0.65,
  phase: R() * Math.PI * 2,
  flicker: R() * Math.PI * 2,
}));

export const PETALS = Array.from({ length: 78 }, () => ({
  x: R() * W,
  y: R() * H,
  vx: -18 + R() * 36,
  vy: 38 + R() * 72,
  size: 7 + R() * 14,
  rot: R() * Math.PI * 2,
  rotSpeed: (R() - 0.5) * 2.2,
  flipPhase: R() * Math.PI * 2,
  flipSpeed: 1.2 + R() * 2.1,
  type: R() < 0.52 ? 'rose' : R() < 0.82 ? 'marigold' : 'gold',
  alpha: 0.58 + R() * 0.4,
}));

export const DUST = Array.from({ length: 95 }, () => ({
  x: R() * W,
  y: R() * H,
  r: 1.2 + R() * 3.4,
  vx: (R() - 0.5) * 14,
  vy: -14 - R() * 32,
  phase: R() * Math.PI * 2,
  speed: 1.2 + R() * 2.8,
  alpha: 0.25 + R() * 0.65,
}));

export const FIREWORK_BURSTS = [
  // Scene 3: subtle distant celebratory bursts behind palace
  { t0: 25.0, x: 230, y: 310, color: '#FFD97D', sec: '#FFF2CC', r: 155, n: 42 },
  { t0: 28.4, x: 855, y: 270, color: '#FFBE76', sec: '#FFE6C4', r: 165, n: 46 },
  { t0: 31.6, x: 540, y: 225, color: '#F7C97E', sec: '#FF9E9E', r: 185, n: 50 },
  // Scene 4: Date Reveal fireworks symphony
  { t0: 34.8, x: 215, y: 345, color: '#FFE18B', sec: '#FFF7DF', r: 210, n: 54 },
  { t0: 36.6, x: 870, y: 300, color: '#F6B88D', sec: '#FFEBC6', r: 225, n: 58 },
  { t0: 38.9, x: 540, y: 225, color: '#FFD66E', sec: '#FFB8B8', r: 255, n: 64 },
  { t0: 41.3, x: 185, y: 505, color: '#FFE39C', sec: '#FFFFFF', r: 175, n: 42 },
  { t0: 43.4, x: 895, y: 475, color: '#FFBE86', sec: '#FFF0C2', r: 195, n: 46 },
  // Scene 6: Finale gentle royal fireworks
  { t0: 55.2, x: 240, y: 295, color: '#FFD87B', sec: '#FFF4CF', r: 205, n: 52 },
  { t0: 56.8, x: 840, y: 275, color: '#F9C692', sec: '#FFE5BD', r: 215, n: 54 },
  { t0: 57.9, x: 540, y: 200, color: '#FFE38C', sec: '#FFFFFF', r: 240, n: 60 },
];

/** Deep luxurious midnight-indigo royal sky with subtle horizon golden bounce */
export function drawNightSky(ctx, t, { moonX = 835, moonY = 235, showMoon = true, horizonGlow = 0.62 } = {}) {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#040615');
  sky.addColorStop(0.28, '#09102C');
  sky.addColorStop(0.55, '#13183A');
  sky.addColorStop(0.76, '#2A1830');
  sky.addColorStop(1, '#1A0B16');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Warm palace illumination bouncing gently up into the clouds
  const hGlow = ctx.createRadialGradient(W * 0.5, H * 0.72, 60, W * 0.5, H * 0.72, 820);
  hGlow.addColorStop(0, `rgba(255, 184, 77, ${(0.28 * horizonGlow).toFixed(3)})`);
  hGlow.addColorStop(0.45, `rgba(186, 78, 62, ${(0.18 * horizonGlow).toFixed(3)})`);
  hGlow.addColorStop(1, 'rgba(10, 12, 34, 0)');
  ctx.fillStyle = hGlow;
  ctx.fillRect(0, 0, W, H);

  // Twinkling starfield
  for (const s of STARS) {
    const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.speed + s.twinkle));
    ctx.globalAlpha = tw;
    ctx.fillStyle = s.tint;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
    if (s.r > 2.05) {
      // subtle 4-point star twinkle flare
      ctx.strokeStyle = s.tint;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(s.x - s.r * 3.1, s.y);
      ctx.lineTo(s.x + s.r * 3.1, s.y);
      ctx.moveTo(s.x, s.y - s.r * 3.1);
      ctx.lineTo(s.x, s.y + s.r * 3.1);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;

  // Crescent Moon with soft atmospheric halo (true crescent path — zero dark circle artifact!)
  if (showMoon) {
    const mHalo = ctx.createRadialGradient(moonX, moonY, 16, moonX, moonY, 220);
    mHalo.addColorStop(0, 'rgba(255, 244, 204, 0.36)');
    mHalo.addColorStop(0.35, 'rgba(235, 210, 148, 0.11)');
    mHalo.addColorStop(1, 'rgba(12, 16, 40, 0)');
    ctx.fillStyle = mHalo;
    ctx.beginPath();
    ctx.arc(moonX, moonY, 220, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(moonX, moonY);
    ctx.rotate(-0.42);
    ctx.fillStyle = '#FFF5D2';
    ctx.shadowColor = 'rgba(255, 232, 160, 0.65)';
    ctx.shadowBlur = 24;
    ctx.beginPath();
    ctx.arc(0, 0, 52, Math.PI * 0.2, Math.PI * 1.8, false);
    ctx.quadraticCurveTo(-8, 0, Math.cos(Math.PI * 0.2) * 52, Math.sin(Math.PI * 0.2) * 52);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

/** Single glowing Mughal onion dome silhouette with spire (kalash) & fairy-light ribs */
function drawLitDome(ctx, cx, baseY, rx, ry, t, fill = '#201020') {
  ctx.save();
  // Dome body
  const grad = ctx.createLinearGradient(cx - rx, baseY - ry, cx + rx, baseY);
  grad.addColorStop(0, '#3C1B2A');
  grad.addColorStop(0.5, fill);
  grad.addColorStop(1, '#120813');
  ctx.fillStyle = grad;

  ctx.beginPath();
  ctx.moveTo(cx - rx, baseY);
  ctx.bezierCurveTo(cx - rx * 1.12, baseY - ry * 0.56, cx - rx * 0.42, baseY - ry * 0.92, cx, baseY - ry * 1.18);
  ctx.bezierCurveTo(cx + rx * 0.42, baseY - ry * 0.92, cx + rx * 1.12, baseY - ry * 0.56, cx + rx, baseY);
  ctx.closePath();
  ctx.fill();

  // Golden rim glow
  ctx.strokeStyle = 'rgba(255, 210, 120, 0.72)';
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Golden spire / kalash finial
  ctx.strokeStyle = '#FFD97D';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(cx, baseY - ry * 1.18);
  ctx.lineTo(cx, baseY - ry * 1.48);
  ctx.stroke();
  ctx.fillStyle = '#FFE8A3';
  ctx.beginPath();
  ctx.arc(cx, baseY - ry * 1.24, Math.max(4, rx * 0.08), 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, baseY - ry * 1.38, Math.max(3, rx * 0.055), 0, Math.PI * 2);
  ctx.fill();

  // Fairy-light ribs draped gracefully across the dome
  const ribs = [-0.62, -0.3, 0, 0.3, 0.62];
  for (let ri = 0; ri < ribs.length; ri++) {
    const f = ribs[ri];
    const dots = 8;
    for (let d = 1; d < dots; d++) {
      const p = d / dots;
      const py = baseY - p * ry * 1.04;
      const widthAtP = Math.sin((1 - p) * Math.PI * 0.62) * rx * 0.98;
      const px = cx + f * widthAtP;
      const tw = 0.55 + 0.45 * Math.sin(t * 4.2 + ri * 1.7 + d * 0.9);
      ctx.fillStyle = `rgba(255, 228, 145, ${tw.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(px, py, 2.2 + tw * 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

/** Draw scalloped glowing arched window or grand palace portal */
function drawGlowArch(ctx, cx, bottomY, w, h, intensity = 1, t = 0) {
  const hw = w * 0.5;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - hw, bottomY);
  ctx.lineTo(cx - hw, bottomY - h * 0.56);
  ctx.bezierCurveTo(cx - hw, bottomY - h * 0.86, cx - hw * 0.4, bottomY - h * 0.88, cx, bottomY - h);
  ctx.bezierCurveTo(cx + hw * 0.4, bottomY - h * 0.88, cx + hw, bottomY - h * 0.86, cx + hw, bottomY - h * 0.56);
  ctx.lineTo(cx + hw, bottomY);
  ctx.closePath();

  // Subtle warm inner amber glow (softer, richer & never washes out foreground text)
  const flicker = 0.94 + 0.06 * Math.sin(t * 2.6 + cx * 0.05);
  const g = ctx.createRadialGradient(cx, bottomY - h * 0.42, w * 0.05, cx, bottomY - h * 0.35, h * 0.72);
  g.addColorStop(0, `rgba(255, 224, 148, ${(0.76 * intensity * flicker).toFixed(3)})`);
  g.addColorStop(0.5, `rgba(218, 128, 42, ${(0.52 * intensity * flicker).toFixed(3)})`);
  g.addColorStop(1, `rgba(74, 18, 20, ${(0.68 * intensity).toFixed(3)})`);
  ctx.fillStyle = g;
  ctx.fill();

  ctx.strokeStyle = 'rgba(242, 200, 112, 0.72)';
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // Tiny chandelier inside tall arches
  if (h > 95) {
    const chY = bottomY - h * 0.68;
    ctx.strokeStyle = '#FFE8A0';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx, bottomY - h * 0.96);
    ctx.lineTo(cx, chY);
    ctx.stroke();
    ctx.fillStyle = '#FFF7D1';
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.arc(cx + i * (w * 0.085), chY + Math.abs(i) * 3.5, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
    const chGlow = ctx.createRadialGradient(cx, chY, 2, cx, chY, w * 0.36);
    chGlow.addColorStop(0, 'rgba(255, 244, 190, 0.75)');
    chGlow.addColorStop(1, 'rgba(255, 180, 70, 0)');
    ctx.fillStyle = chGlow;
    ctx.beginPath();
    ctx.arc(cx, chY, w * 0.36, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/** Catenary fairy-light string (jhalaar) — refined, crisp champagne-gold luxury spacing */
export function drawFairyString(ctx, x1, y1, x2, y2, sag, bulbs, t, { drops = false, dropLen = 68 } = {}) {
  ctx.save();
  // Fine champagne wire
  ctx.strokeStyle = 'rgba(245, 208, 122, 0.34)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) * 0.5, (y1 + y2) * 0.5 + sag, x2, y2);
  ctx.stroke();

  const cx = (x1 + x2) * 0.5;
  const cy = (y1 + y2) * 0.5 + sag;

  for (let i = 0; i <= bulbs; i++) {
    const u = i / bulbs;
    const inv = 1 - u;
    const px = inv * inv * x1 + 2 * inv * u * cx + u * u * x2;
    const py = inv * inv * y1 + 2 * inv * u * cy + u * u * y2;
    const tw = 0.55 + 0.45 * Math.sin(t * 3.1 + i * 0.72 + x1 * 0.015);

    // Subtle controlled halo (never muddy/blob-like)
    const g = ctx.createRadialGradient(px, py, 0.4, px, py, 7.5 + tw * 4.5);
    g.addColorStop(0, `rgba(255, 248, 212, ${(0.82 * tw + 0.14).toFixed(3)})`);
    g.addColorStop(0.5, `rgba(255, 198, 86, ${(0.28 * tw).toFixed(3)})`);
    g.addColorStop(1, 'rgba(255, 160, 40, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(px, py, 7.5 + tw * 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Crisp pinpoint bulb core
    ctx.fillStyle = '#FFF9E2';
    ctx.beginPath();
    ctx.arc(px, py, 2.0 + tw * 0.65, 0, Math.PI * 2);
    ctx.fill();

    // Neat, symmetrical hanging vertical jhalaar drops
    if (drops && i % 3 === 0 && i > 0 && i < bulbs) {
      const len = dropLen * (i % 6 === 0 ? 1.0 : 0.68);
      ctx.strokeStyle = 'rgba(255, 218, 138, 0.2)';
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px, py + len);
      ctx.stroke();

      const subCount = Math.max(3, Math.floor(len / 22));
      for (let s = 1; s <= subCount; s++) {
        const dy = py + (len * s) / subCount;
        const dtw = 0.48 + 0.52 * Math.sin(t * 3.6 + i * 0.9 + s * 0.7);
        ctx.fillStyle = `rgba(255, 238, 178, ${dtw.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, dy, 1.55 + dtw * 0.65, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.restore();
}

/** Refined, neat Indian Wedding Garland (balanced marigold, crimson rose & symmetrical pearl mogra drops) */
export function drawFloralGarland(ctx, x1, y1, x2, y2, sag, count = 20, { scale = 1, tassels = true } = {}) {
  ctx.save();
  const cx = (x1 + x2) * 0.5;
  const cy = (y1 + y2) * 0.5 + sag;

  // Slim dark foliage vine underneath
  ctx.strokeStyle = '#18331D';
  ctx.lineWidth = 8.5 * scale;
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

    // Neat, symmetrical hanging pearl-white mogra jasmine drops
    if (tassels && i > 1 && i < count - 1 && i % 4 === 0) {
      const tLen = (i % 8 === 0 ? 54 : 38) * scale;
      ctx.strokeStyle = 'rgba(255, 248, 236, 0.55)';
      ctx.lineWidth = 1.4 * scale;
      ctx.beginPath();
      ctx.moveTo(px, py + 6 * scale);
      ctx.lineTo(px, py + tLen);
      ctx.stroke();

      for (let b = 1; b <= 4; b++) {
        ctx.fillStyle = b === 4 ? '#9F1B35' : '#FFF9EF';
        ctx.beginPath();
        ctx.arc(px, py + 7 * scale + (tLen - 7 * scale) * (b / 4), (b === 4 ? 4.8 : 3.0) * scale, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Neater, slightly smaller balanced blossoms (marigold gold, deep velvet rose, ivory mogra)
    const mod = i % 4;
    if (mod === 0 || mod === 2) {
      ctx.fillStyle = mod === 0 ? '#E88B28' : '#F3BE42';
      ctx.beginPath();
      ctx.arc(px, py, 8.8 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFE8A3';
      ctx.beginPath();
      ctx.arc(px - 1.5 * scale, py - 1.5 * scale, 3.4 * scale, 0, Math.PI * 2);
      ctx.fill();
    } else if (mod === 1) {
      ctx.fillStyle = '#7E0E27';
      ctx.beginPath();
      ctx.arc(px, py, 9.6 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#B82040';
      ctx.beginPath();
      ctx.arc(px - 1 * scale, py - 1 * scale, 5.4 * scale, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#FAF0DC';
      ctx.beginPath();
      ctx.arc(px, py, 7.6 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#D9A742';
      ctx.beginPath();
      ctx.arc(px, py, 2.2 * scale, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

/** Flickering glowing brass oil diya lamp */
export function drawDiya(ctx, x, y, scale = 1, t = 0, phase = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const flick = 0.88 + 0.16 * Math.sin(t * 9.5 + phase) + 0.08 * Math.sin(t * 17.3 + phase * 2);
  const sway = Math.sin(t * 5.2 + phase) * 2.2;

  // Volumetric warm halo
  const halo = ctx.createRadialGradient(sway, -22, 3, sway, -18, 72 * flick);
  halo.addColorStop(0, 'rgba(255, 240, 175, 0.78)');
  halo.addColorStop(0.35, 'rgba(255, 165, 42, 0.34)');
  halo.addColorStop(1, 'rgba(255, 120, 20, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(sway, -18, 72 * flick, 0, Math.PI * 2);
  ctx.fill();

  // Brass bowl
  const bg = ctx.createLinearGradient(-28, 0, 28, 16);
  bg.addColorStop(0, '#FFE49E');
  bg.addColorStop(0.5, '#C18B2E');
  bg.addColorStop(1, '#6C4510');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(-28, 0);
  ctx.quadraticCurveTo(-18, 22, 0, 22);
  ctx.quadraticCurveTo(18, 22, 28, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#FFF0BE';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Outer flame
  const fg = ctx.createLinearGradient(0, -36 * flick, 0, 2);
  fg.addColorStop(0, '#FFF8D6');
  fg.addColorStop(0.45, '#FFAE2B');
  fg.addColorStop(1, '#E04E18');
  ctx.fillStyle = fg;
  ctx.beginPath();
  ctx.moveTo(0, 2);
  ctx.quadraticCurveTo(-12, -12, sway, -36 * flick);
  ctx.quadraticCurveTo(12, -12, 0, 2);
  ctx.fill();

  // Inner bright core
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(0, -2);
  ctx.quadraticCurveTo(-5, -9, sway * 0.5, -20 * flick);
  ctx.quadraticCurveTo(5, -9, 0, -2);
  ctx.fill();

  ctx.restore();
}

/** Swinging golden brass temple bell with floral tassel */
export function drawBrassBell(ctx, x, y, len = 140, scale = 1, t = 0, phase = 0) {
  ctx.save();
  ctx.translate(x, y);
  const swing = Math.sin(t * 1.45 + phase) * 0.055;
  ctx.rotate(swing);
  ctx.scale(scale, scale);

  // Chain
  ctx.strokeStyle = '#F3CC73';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, len);
  ctx.stroke();

  // Bell body
  ctx.translate(0, len);
  const bg = ctx.createLinearGradient(-34, 0, 34, 0);
  bg.addColorStop(0, '#7F5212');
  bg.addColorStop(0.32, '#FFE69E');
  bg.addColorStop(0.65, '#C8922E');
  bg.addColorStop(1, '#633F0E');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(-12, 0);
  ctx.bezierCurveTo(-18, 22, -32, 48, -38, 62);
  ctx.quadraticCurveTo(0, 74, 38, 62);
  ctx.bezierCurveTo(32, 48, 18, 22, 12, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#FFF2C6';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Clapper & soft glow
  ctx.fillStyle = '#FFE28F';
  ctx.beginPath();
  ctx.arc(0, 68, 8.5, 0, Math.PI * 2);
  ctx.fill();

  const bGlow = ctx.createRadialGradient(0, 42, 4, 0, 42, 58);
  bGlow.addColorStop(0, 'rgba(255, 225, 130, 0.28)');
  bGlow.addColorStop(1, 'rgba(255, 190, 80, 0)');
  ctx.fillStyle = bGlow;
  ctx.beginPath();
  ctx.arc(0, 42, 58, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Full Grand Decorated Rajasthani Heritage Palace at Night
 * with domes, chhatris, fairy-light waterfalls, marigold/rose garlands,
 * glowing arches, chandeliers, lotus reflection pool & brass diyas.
 */
export function drawGrandDecoratedPalace(ctx, t, { courtyardImg = null, baseY = 1290, poolTop = 1320, detailLevel = 1 } = {}) {
  ctx.save();

  // Seamless soft-feathered courtyard texture blended behind the palace (never masks sky lanterns or fireworks!)
  if (courtyardImg && courtyardImg.complete && courtyardImg.naturalWidth > 0) {
    const texH = 540;
    const off = drawGrandDecoratedPalace._texCanvas || (drawGrandDecoratedPalace._texCanvas = document.createElement('canvas'));
    if (off.width !== W || off.height !== texH) {
      off.width = W;
      off.height = texH;
    }
    const octx = off.getContext('2d');
    octx.clearRect(0, 0, W, texH);
    octx.globalCompositeOperation = 'source-over';
    const scale = Math.max(W / courtyardImg.naturalWidth, (H * 0.56) / courtyardImg.naturalHeight);
    const iw = courtyardImg.naturalWidth * scale;
    const ih = courtyardImg.naturalHeight * scale;
    octx.filter = 'brightness(0.42) saturate(1.25) hue-rotate(-14deg)';
    octx.drawImage(courtyardImg, (W - iw) * 0.5, texH - ih * 0.88, iw, ih);
    octx.filter = 'none';
    // True alpha fade mask along top & edges so zero seam ever appears
    octx.globalCompositeOperation = 'destination-in';
    const mask = octx.createLinearGradient(0, 0, 0, texH);
    mask.addColorStop(0, 'rgba(0,0,0,0)');
    mask.addColorStop(0.45, 'rgba(0,0,0,0.45)');
    mask.addColorStop(0.82, 'rgba(0,0,0,1)');
    mask.addColorStop(1, 'rgba(0,0,0,0.9)');
    octx.fillStyle = mask;
    octx.fillRect(0, 0, W, texH);
    octx.globalCompositeOperation = 'source-over';

    ctx.save();
    ctx.globalAlpha = 0.28 * detailLevel;
    ctx.drawImage(off, 0, baseY - texH);
    ctx.restore();
  }

  // Soft warm ambient halo behind the grand palace
  const pGlow = ctx.createRadialGradient(W * 0.5, baseY - 220, 80, W * 0.5, baseY - 120, 650);
  pGlow.addColorStop(0, 'rgba(255, 190, 85, 0.34)');
  pGlow.addColorStop(0.5, 'rgba(182, 58, 62, 0.16)');
  pGlow.addColorStop(1, 'rgba(10, 12, 34, 0)');
  ctx.fillStyle = pGlow;
  ctx.fillRect(0, baseY - 720, W, 920);

  // Far flanking royal wing towers & domes
  drawLitDome(ctx, 130, baseY - 300, 62, 82, t);
  drawLitDome(ctx, 950, baseY - 300, 62, 82, t);
  drawLitDome(ctx, 315, baseY - 365, 80, 108, t);
  drawLitDome(ctx, 765, baseY - 365, 80, 108, t);
  // Central grand Maharaja dome
  drawLitDome(ctx, 540, baseY - 430, 128, 175, t, '#2D1426');

  // Side chhatri pavilions
  ctx.fillStyle = '#241120';
  ctx.strokeStyle = 'rgba(255, 210, 118, 0.65)';
  ctx.lineWidth = 2;

  const mainWallGrad = ctx.createLinearGradient(0, baseY - 430, 0, baseY);
  mainWallGrad.addColorStop(0, '#3D1C2B');
  mainWallGrad.addColorStop(0.55, '#271120');
  mainWallGrad.addColorStop(1, '#160914');

  // Far wings
  ctx.fillStyle = mainWallGrad;
  ctx.fillRect(0, baseY - 300, W, 305);

  // Stepped central royal facade
  ctx.fillStyle = '#311525';
  ctx.fillRect(195, baseY - 375, 690, 375);
  ctx.strokeStyle = 'rgba(255, 210, 122, 0.65)';
  ctx.lineWidth = 2.4;
  ctx.strokeRect(195, baseY - 375, 690, 375);

  // Upper grand central balcony pavilion
  ctx.fillStyle = '#3A192B';
  ctx.fillRect(380, baseY - 435, 320, 72);
  ctx.strokeRect(380, baseY - 435, 320, 72);

  // Glowing golden parapet cornice trim
  ctx.fillStyle = '#D9A74A';
  ctx.fillRect(0, baseY - 304, W, 6);
  ctx.fillRect(195, baseY - 379, 690, 6);
  ctx.fillRect(376, baseY - 439, 328, 6);

  // Upper gallery arches
  const upperArches = [440, 540, 640];
  for (const ax of upperArches) drawGlowArch(ctx, ax, baseY - 375, 58, 56, 0.9, t);

  // Second level ornate jharokha arches
  const midArches = [90, 190, 305, 420, 540, 660, 775, 890, 990];
  for (let i = 0; i < midArches.length; i++) {
    const ax = midArches[i];
    const isCenter = ax === 540;
    drawGlowArch(ctx, ax, baseY - 195, isCenter ? 105 : 64, isCenter ? 142 : 95, isCenter ? 1.1 : 0.88, t);
  }

  // Ground floor grand palace arches with glowing chandeliers
  const lowArches = [88, 225, 375, 540, 705, 855, 992];
  for (const ax of lowArches) {
    const isMain = ax === 540;
    drawGlowArch(ctx, ax, baseY, isMain ? 140 : 94, isMain ? 175 : 138, isMain ? 1.15 : 0.94, t);
  }

  // Symmetrical, clean palace facade fairy-light accents (aligned gently along cornice & outer edges)
  const pillars = [152, 295, 785, 928];
  for (const px of pillars) {
    for (let j = 0; j < 7; j++) {
      const py = baseY - 285 + j * 38;
      const tw = 0.42 + 0.42 * Math.sin(t * 3.2 + px * 0.04 + j * 0.8);
      ctx.fillStyle = `rgba(255, 232, 162, ${tw.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(px, py, 2.0 + tw * 0.9, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Neat architectural roofline fairy lights (less clutter, ultra-classy royal symmetry)
  drawFairyString(ctx, 0, baseY - 300, 195, baseY - 300, 18, 12, t, { drops: false });
  drawFairyString(ctx, 885, baseY - 300, W, baseY - 300, 18, 12, t, { drops: false });
  drawFairyString(ctx, 195, baseY - 375, 540, baseY - 375, 22, 16, t, { drops: true, dropLen: 46 });
  drawFairyString(ctx, 540, baseY - 375, 885, baseY - 375, 22, 16, t, { drops: true, dropLen: 46 });
  drawFairyString(ctx, 376, baseY - 436, 704, baseY - 436, 14, 12, t, { drops: false });

  // Clean, symmetrical cornice floral garland festoons
  if (detailLevel > 0.4) {
    drawFloralGarland(ctx, 0, baseY - 190, 270, baseY - 190, 26, 14, { scale: 0.72, tassels: true });
    drawFloralGarland(ctx, 270, baseY - 190, 540, baseY - 190, 30, 14, { scale: 0.76, tassels: true });
    drawFloralGarland(ctx, 540, baseY - 190, 810, baseY - 190, 30, 14, { scale: 0.76, tassels: true });
    drawFloralGarland(ctx, 810, baseY - 190, W, baseY - 190, 26, 14, { scale: 0.72, tassels: true });
  }

  // Marble courtyard terrace & Mirror-like Lotus Reflection Pool
  const stepGrad = ctx.createLinearGradient(0, baseY, 0, poolTop + 26);
  stepGrad.addColorStop(0, '#3C2228');
  stepGrad.addColorStop(1, '#1A0B14');
  ctx.fillStyle = stepGrad;
  ctx.fillRect(0, baseY, W, poolTop - baseY + 26);

  // Pool water mirror surface
  const waterGrad = ctx.createLinearGradient(0, poolTop, 0, H);
  waterGrad.addColorStop(0, '#120C22');
  waterGrad.addColorStop(0.28, '#2A1826');
  waterGrad.addColorStop(0.65, '#190E22');
  waterGrad.addColorStop(1, '#080510');
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, poolTop, W, H - poolTop);

  // Golden palace reflection shimmering dynamically in the lotus pool
  for (let i = 0; i < 65; i++) {
    const ry = poolTop + 18 + (i / 65) * (H - poolTop - 25);
    const wave = Math.sin(t * 2.4 + i * 0.52) * (10 + i * 0.45);
    const widthFactor = 0.25 + 0.75 * Math.sin((i / 65) * Math.PI);
    const rw = (120 + (i % 7) * 58) * widthFactor;
    const alpha = (0.28 - (i / 65) * 0.22) * (0.65 + 0.35 * Math.sin(t * 3.1 + i * 1.1));
    ctx.fillStyle = `rgba(255, 206, 108, ${Math.max(0.02, alpha).toFixed(3)})`;
    ctx.fillRect(W * 0.5 - rw * 0.5 + wave, ry, rw, 3.2);
  }

  // Row of glowing brass oil diyas lining the reflection pool edge
  const diyaCount = 13;
  for (let i = 0; i < diyaCount; i++) {
    const dx = 42 + (i / (diyaCount - 1)) * (W - 84);
    const isCenterGap = Math.abs(dx - W * 0.5) < 35;
    if (isCenterGap) continue;
    drawDiya(ctx, dx, poolTop - 2, 0.58, t, i * 0.9);
  }

  // Subtle floating lotus candle bowls on the reflection pool
  const floaters = [
    { x: 185, y: poolTop + 125, s: 0.72 },
    { x: 895, y: poolTop + 145, s: 0.68 },
    { x: 345, y: poolTop + 260, s: 0.85 },
    { x: 745, y: poolTop + 275, s: 0.82 },
    { x: 540, y: poolTop + 375, s: 0.92 },
  ];
  for (let i = 0; i < floaters.length; i++) {
    const fl = floaters[i];
    const bob = Math.sin(t * 1.6 + i * 1.9) * 5;
    ctx.save();
    ctx.fillStyle = 'rgba(204, 62, 102, 0.72)';
    ctx.beginPath();
    ctx.ellipse(fl.x, fl.y + bob + 8, 28 * fl.s, 9 * fl.s, 0, 0, Math.PI * 2);
    ctx.fill();
    drawDiya(ctx, fl.x, fl.y + bob, 0.45 * fl.s, t, i * 1.4);
    ctx.restore();
  }

  ctx.restore();
}

/** Graceful floating glowing sky lanterns rising peacefully into the night sky */
export function drawSkyLanterns(ctx, t, count = 14, opacity = 1) {
  ctx.save();
  for (let i = 0; i < Math.min(count, LANTERNS.length); i++) {
    const l = LANTERNS[i];
    const travelH = H + 320;
    const rawY = l.baseY - t * l.speed;
    const y = ((rawY % travelH) + travelH) % travelH - 160;
    const x = l.x + Math.sin(t * l.swaySpeed + l.phase) * l.swayAmp;
    const flick = 0.84 + 0.16 * Math.sin(t * 6.5 + l.flicker);

    ctx.save();
    ctx.globalAlpha = opacity * clamp(1 - Math.max(0, 180 - y) / 220, 0.25, 0.96);
    ctx.translate(x, y);
    ctx.scale(l.scale, l.scale);

    // Warm golden ambient glow
    const halo = ctx.createRadialGradient(0, 8, 4, 0, 4, 58 * flick);
    halo.addColorStop(0, 'rgba(255, 224, 130, 0.55)');
    halo.addColorStop(0.5, 'rgba(255, 148, 46, 0.18)');
    halo.addColorStop(1, 'rgba(255, 120, 20, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 4, 58 * flick, 0, Math.PI * 2);
    ctx.fill();

    // Lantern paper dome
    const lg = ctx.createLinearGradient(0, -28, 0, 26);
    lg.addColorStop(0, '#FFE39D');
    lg.addColorStop(0.45, '#FFB648');
    lg.addColorStop(0.85, '#E47625');
    lg.addColorStop(1, '#FFF3BE');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.moveTo(-14, 24);
    ctx.bezierCurveTo(-24, 2, -22, -22, 0, -28);
    ctx.bezierCurveTo(22, -22, 24, 2, 14, 24);
    ctx.closePath();
    ctx.fill();

    // Bright flame base
    ctx.fillStyle = '#FFFCE6';
    ctx.beginPath();
    ctx.ellipse(0, 22, 9, 4.2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
  ctx.restore();
}

/** Realistic wedding fireworks bursts blooming organically across the starry sky */
export function drawFireworks(ctx, t, globalOpacity = 1) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  for (const fw of FIREWORK_BURSTS) {
    const dt = t - fw.t0;
    if (dt < 0 || dt > 2.9) continue;

    // Launching trail (first 0.45s)
    if (dt < 0.45) {
      const p = easeOutCubic(dt / 0.45);
      const startY = fw.y + 340;
      const curY = startY + (fw.y - startY) * p;
      const tg = ctx.createLinearGradient(fw.x, curY, fw.x, curY + 80);
      tg.addColorStop(0, '#FFF8D6');
      tg.addColorStop(1, 'rgba(255, 190, 90, 0)');
      ctx.strokeStyle = tg;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(fw.x, curY);
      ctx.lineTo(fw.x, curY + 80);
      ctx.stroke();
      continue;
    }

    const bd = dt - 0.45;
    const life = 2.45;
    if (bd > life) continue;

    const p = bd / life;
    const spread = easeOutQuart(clamp(p * 1.15));
    const fade = Math.pow(1 - p, 1.45) * globalOpacity;

    // Flash glow on ignition
    if (bd < 0.32) {
      const fl = (1 - bd / 0.32) * 0.65 * globalOpacity;
      const flash = ctx.createRadialGradient(fw.x, fw.y, 4, fw.x, fw.y, fw.r * 0.72);
      flash.addColorStop(0, `rgba(255, 250, 224, ${fl.toFixed(3)})`);
      flash.addColorStop(1, 'rgba(255, 190, 80, 0)');
      ctx.fillStyle = flash;
      ctx.beginPath();
      ctx.arc(fw.x, fw.y, fw.r * 0.72, 0, Math.PI * 2);
      ctx.fill();
    }

    // Two concentric rings of glittering willow trails
    for (let ring = 0; ring < 2; ring++) {
      const count = ring === 0 ? fw.n : Math.floor(fw.n * 0.55);
      const rScale = ring === 0 ? 1 : 0.56;
      const col = ring === 0 ? fw.color : fw.sec;
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + ring * 0.14;
        const speedJitter = 0.88 + 0.24 * Math.sin(i * 12.7 + fw.x);
        const dist = fw.r * rScale * spread * speedJitter;
        const grav = p * p * 74 * rScale;
        const sx = fw.x + Math.cos(ang) * dist;
        const sy = fw.y + Math.sin(ang) * dist + grav;
        const prevDist = dist * 0.74;
        const px = fw.x + Math.cos(ang) * prevDist;
        const py = fw.y + Math.sin(ang) * prevDist + grav * 0.68;

        ctx.globalAlpha = fade * (0.65 + 0.35 * Math.sin(t * 18 + i * 3));
        ctx.strokeStyle = col;
        ctx.lineWidth = ring === 0 ? 2.4 : 1.7;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.stroke();

        ctx.fillStyle = '#FFFCEE';
        ctx.beginPath();
        ctx.arc(sx, sy, ring === 0 ? 2.8 : 2.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.restore();
}

/** Graceful 3D fluttering crimson rose & saffron marigold petals + shimmering gold dust */
export function drawPetalsAndDust(ctx, t, { petalAlpha = 1, dustAlpha = 1, boost = 0 } = {}) {
  ctx.save();

  // Rising luminous gold dust motes
  if (dustAlpha > 0.01) {
    for (const d of DUST) {
      const y = (((d.y + t * d.vy) % H) + H) % H;
      const x = (((d.x + Math.sin(t * 0.7 + d.phase) * 34 + t * d.vx) % W) + W) % W;
      const tw = 0.35 + 0.65 * Math.sin(t * d.speed + d.phase);
      ctx.globalAlpha = d.alpha * tw * dustAlpha;
      const g = ctx.createRadialGradient(x, y, 0.2, x, y, d.r * 3.1);
      g.addColorStop(0, '#FFF8DC');
      g.addColorStop(0.5, '#F5C463');
      g.addColorStop(1, 'rgba(245, 196, 99, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, d.r * 3.1, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Falling petals kept light, airy, and mostly framing the outer sides so hero text stays spotless!
  if (petalAlpha > 0.01) {
    const count = Math.min(PETALS.length, 28 + Math.floor(boost * 24));
    for (let i = 0; i < count; i++) {
      const p = PETALS[i];
      const y = (((p.y + t * (p.vy * 0.85 + boost * 32)) % (H + 90)) + (H + 90)) % (H + 90) - 45;
      const x = (((p.x + Math.sin(t * 1.1 + p.flipPhase) * 34 + t * p.vx * 0.6) % (W + 80)) + (W + 80)) % (W + 80) - 40;
      const flip = Math.cos(t * p.flipSpeed + p.flipPhase);

      // Softly fade petals crossing the center text column so typography stays 100% crisp
      const distFromCenter = Math.abs(x - W * 0.5);
      const centerCalm = distFromCenter < 300 && y > 300 && y < 1080 ? 0.34 : 1.0;

      ctx.save();
      ctx.globalAlpha = p.alpha * petalAlpha * centerCalm * 0.82;
      ctx.translate(x, y);
      ctx.rotate(p.rot + t * p.rotSpeed);
      ctx.scale(Math.max(0.22, Math.abs(flip)), 1);

      if (p.type === 'rose') {
        const rg = ctx.createRadialGradient(-2, -2, 1, 0, 0, p.size);
        rg.addColorStop(0, '#E33B5E');
        rg.addColorStop(0.6, '#A31231');
        rg.addColorStop(1, '#5F081D');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.95, -p.size * 0.55, p.size * 0.9, p.size * 0.65, 0, p.size);
        ctx.bezierCurveTo(-p.size * 0.9, p.size * 0.65, -p.size * 0.95, -p.size * 0.55, 0, -p.size);
        ctx.fill();
      } else if (p.type === 'marigold') {
        ctx.fillStyle = i % 2 === 0 ? '#FFA526' : '#FFC93A';
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 0.85, p.size * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Gold leaf shimmer confetti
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
  ctx.restore();
}

/** Rotating sacred golden mandala ring */
export function drawMandala(ctx, cx, cy, radius, t, { opacity = 0.35, speed = 0.08, glow = true } = {}) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.globalAlpha = opacity;

  if (glow) {
    const mg = ctx.createRadialGradient(0, 0, radius * 0.1, 0, 0, radius * 1.18);
    mg.addColorStop(0, 'rgba(255, 224, 132, 0.52)');
    mg.addColorStop(0.55, 'rgba(255, 178, 72, 0.16)');
    mg.addColorStop(1, 'rgba(255, 150, 40, 0)');
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 1.18, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.rotate(t * speed);
  ctx.strokeStyle = '#F7DA8C';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.setLineDash([6, 10]);
  ctx.beginPath();
  ctx.arc(0, 0, radius * 1.07, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.72, 0, Math.PI * 2);
  ctx.stroke();

  const petals = 16;
  for (let i = 0; i < petals; i++) {
    ctx.save();
    ctx.rotate((i / petals) * Math.PI * 2);
    ctx.beginPath();
    ctx.moveTo(0, -radius * 0.25);
    ctx.bezierCurveTo(radius * 0.18, -radius * 0.55, radius * 0.16, -radius * 0.85, 0, -radius * 0.99);
    ctx.bezierCurveTo(-radius * 0.16, -radius * 0.85, -radius * 0.18, -radius * 0.55, 0, -radius * 0.25);
    ctx.stroke();

    ctx.fillStyle = '#FFE7A3';
    ctx.beginPath();
    ctx.arc(0, -radius * 1.02, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();
}

/**
 * Radiant, reverent, symmetrical sculpted golden Lord Ganesha emblem
 * seated above a blooming golden lotus with glowing celestial halo.
 */
export function drawLordGanesha(ctx, cx, cy, scale = 1, t = 0, reveal = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.globalAlpha = reveal;

  // Radiant celestial aura pulse
  const pulse = 0.92 + 0.08 * Math.sin(t * 2.2);
  const aura = ctx.createRadialGradient(0, -10, 22, 0, -10, 240 * pulse);
  aura.addColorStop(0, 'rgba(255, 244, 196, 0.72)');
  aura.addColorStop(0.32, 'rgba(255, 196, 78, 0.34)');
  aura.addColorStop(0.68, 'rgba(204, 102, 42, 0.12)');
  aura.addColorStop(1, 'rgba(10, 12, 34, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, -10, 240 * pulse, 0, Math.PI * 2);
  ctx.fill();

  const gold = ctx.createLinearGradient(-110, -180, 110, 150);
  gold.addColorStop(0, '#FFF5CC');
  gold.addColorStop(0.35, '#F5CB6E');
  gold.addColorStop(0.7, '#C98E2A');
  gold.addColorStop(1, '#FFE6A0');

  ctx.strokeStyle = gold;
  ctx.fillStyle = gold;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Ornamental Crown (Mukut)
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-42, -96);
  ctx.quadraticCurveTo(-52, -135, 0, -172);
  ctx.quadraticCurveTo(52, -135, 42, -96);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Crown jewel & tiers
  ctx.strokeStyle = '#6A320A';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-36, -110);
  ctx.quadraticCurveTo(0, -124, 36, -110);
  ctx.moveTo(-24, -132);
  ctx.quadraticCurveTo(0, -142, 24, -132);
  ctx.stroke();
  ctx.fillStyle = '#E02448';
  ctx.beginPath();
  ctx.arc(0, -126, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFF6CF';
  ctx.beginPath();
  ctx.arc(0, -180, 7, 0, Math.PI * 2);
  ctx.fill();

  // Left & Right Royal Ears (ornate sweeping silhouettes)
  ctx.fillStyle = 'rgba(245, 200, 102, 0.22)';
  ctx.strokeStyle = gold;
  ctx.lineWidth = 6.5;

  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(dir * 38, -78);
    ctx.bezierCurveTo(dir * 126, -108, dir * 138, 12, dir * 56, 22);
    ctx.bezierCurveTo(dir * 86, -8, dir * 78, -58, dir * 42, -52);
    ctx.fill();
    ctx.stroke();

    // Inner ear curve
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(dir * 52, -62);
    ctx.bezierCurveTo(dir * 98, -74, dir * 102, -6, dir * 64, 4);
    ctx.stroke();
    ctx.lineWidth = 6.5;
  }

  // Head dome
  ctx.fillStyle = gold;
  ctx.beginPath();
  ctx.ellipse(0, -56, 52, 46, 0, 0, Math.PI * 2);
  ctx.fill();

  // Graceful curving sacred trunk (left-curved — Siddhivinayak / auspicious Vamamukhi)
  ctx.strokeStyle = gold;
  ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.moveTo(0, -40);
  ctx.bezierCurveTo(4, 18, 22, 68, -20, 92);
  ctx.bezierCurveTo(-50, 106, -68, 82, -54, 62);
  ctx.stroke();

  // Trunk tip highlight
  ctx.strokeStyle = '#FFF5CC';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-2, -32);
  ctx.bezierCurveTo(0, 14, 14, 58, -20, 82);
  ctx.stroke();

  // Auspicious Tilak / Tripundra on forehead
  ctx.strokeStyle = '#8A1128';
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.moveTo(-18, -78);
  ctx.quadraticCurveTo(0, -70, 18, -78);
  ctx.moveTo(-15, -69);
  ctx.quadraticCurveTo(0, -61, 15, -69);
  ctx.stroke();
  ctx.fillStyle = '#E02448';
  ctx.beginPath();
  ctx.arc(0, -59, 5.8, 0, Math.PI * 2);
  ctx.fill();

  // Serene closed blessing eyes
  ctx.strokeStyle = '#4B2306';
  ctx.lineWidth = 4.2;
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(dir * 14, -46);
    ctx.quadraticCurveTo(dir * 27, -38, dir * 38, -46);
    ctx.stroke();
  }

  // Tusks (one full right, auspicious half left)
  ctx.fillStyle = '#FFFDF0';
  ctx.beginPath();
  ctx.moveTo(20, -14);
  ctx.quadraticCurveTo(50, -4, 54, 18);
  ctx.quadraticCurveTo(32, 12, 18, -2);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-20, -14);
  ctx.quadraticCurveTo(-36, -6, -39, 4);
  ctx.quadraticCurveTo(-28, 2, -18, -4);
  ctx.closePath();
  ctx.fill();

  // Golden Lotus Throne beneath
  ctx.translate(0, 134);
  const petals = [-2, -1, 0, 1, 2];
  for (const idx of petals) {
    ctx.save();
    ctx.rotate(idx * 0.34);
    const pg = ctx.createLinearGradient(0, -48, 0, 16);
    pg.addColorStop(0, '#FFF1BE');
    pg.addColorStop(0.55, '#E2A93E');
    pg.addColorStop(1, '#8F5B12');
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.moveTo(0, -48);
    ctx.bezierCurveTo(26, -24, 24, 6, 0, 16);
    ctx.bezierCurveTo(-24, 6, -26, -24, 0, -48);
    ctx.fill();
    ctx.strokeStyle = '#FFF6D6';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  }

  // Wide delicate outer pink-gold lotus base arc
  ctx.strokeStyle = 'rgba(255, 224, 146, 0.85)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-112, 12);
  ctx.quadraticCurveTo(0, 32, 112, 12);
  ctx.stroke();

  ctx.restore();
}

/** Graceful animated golden Namaste (folded hands) emblem */
export function drawFoldedHands(ctx, cx, cy, scale = 1, t = 0, progress = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  const pulse = 0.9 + 0.1 * Math.sin(t * 2.4);
  // Glowing sanctuary halo
  const halo = ctx.createRadialGradient(0, -8, 12, 0, -8, 128 * pulse);
  halo.addColorStop(0, `rgba(255, 236, 172, ${(0.52 * progress).toFixed(3)})`);
  halo.addColorStop(0.5, `rgba(240, 180, 72, ${(0.2 * progress).toFixed(3)})`);
  halo.addColorStop(1, 'rgba(240, 180, 72, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, -8, 128 * pulse, 0, Math.PI * 2);
  ctx.fill();

  const gold = ctx.createLinearGradient(-70, -90, 70, 80);
  gold.addColorStop(0, '#FFF5CC');
  gold.addColorStop(0.5, '#E9B94E');
  gold.addColorStop(1, '#FFF2C2');

  ctx.strokeStyle = gold;
  ctx.fillStyle = 'rgba(245, 200, 102, 0.18)';
  ctx.lineWidth = 4.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.globalAlpha = progress;

  // Center praying lotus halo rays
  for (let i = -3; i <= 3; i++) {
    const a = -Math.PI * 0.5 + i * 0.24;
    ctx.strokeStyle = 'rgba(255, 224, 140, 0.52)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 66, -12 + Math.sin(a) * 66);
    ctx.lineTo(Math.cos(a) * 86, -12 + Math.sin(a) * 86);
    ctx.stroke();
  }

  // Left & Right graceful palms pressed together
  ctx.strokeStyle = gold;
  ctx.lineWidth = 4.5;
  for (const dir of [-1, 1]) {
    // Outer palm contour
    ctx.beginPath();
    ctx.moveTo(0, -76);
    ctx.bezierCurveTo(dir * 12, -52, dir * 24, -20, dir * 40, 12);
    ctx.bezierCurveTo(dir * 46, 30, dir * 38, 52, dir * 18, 60);
    ctx.lineTo(dir * 2, 54);
    ctx.fill();
    ctx.stroke();

    // Wrist royal bangle / cuff
    ctx.beginPath();
    ctx.moveTo(dir * 18, 60);
    ctx.lineTo(dir * 38, 76);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(dir * 2, 56);
    ctx.lineTo(dir * 12, 82);
    ctx.stroke();

    // Decorative gold bangle curve
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(dir * 10, 66);
    ctx.quadraticCurveTo(dir * 24, 62, dir * 34, 69);
    ctx.stroke();

    // Subtle thumb curve
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(dir * 20, -4);
    ctx.quadraticCurveTo(dir * 12, 16, dir * 14, 34);
    ctx.stroke();
    ctx.lineWidth = 4.5;
  }

  // Center meeting line
  ctx.strokeStyle = '#FFF5D0';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(0, -76);
  ctx.lineTo(0, 56);
  ctx.stroke();

  // Base horizontal lotus accent
  ctx.strokeStyle = gold;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-66, 92);
  ctx.quadraticCurveTo(0, 104, 66, 92);
  ctx.stroke();

  ctx.restore();
}

/** Ornate Rajasthani Scalloped Mughal Border Arch framing full-bleed night scenes */
export function drawScallopedArchFrame(ctx, t, { opacity = 1, flowers = true, curtains = true } = {}) {
  ctx.save();
  ctx.globalAlpha = opacity;

  // Deep shadow vignette inside outer border
  const leftW = 46;
  const topH = 80;
  ctx.fillStyle = '#180710';
  ctx.fillRect(0, 0, leftW, H);
  ctx.fillRect(W - leftW, 0, leftW, H);

  // Scalloped Mughal upper arch header
  const ag = ctx.createLinearGradient(0, 0, 0, 260);
  ag.addColorStop(0, '#2B0B18');
  ag.addColorStop(1, '#1A0711');
  ctx.fillStyle = ag;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(W, 0);
  ctx.lineTo(W, 250);
  ctx.bezierCurveTo(W - 95, 220, W - 150, 155, W - 210, 132);
  ctx.bezierCurveTo(W * 0.72, 108, W * 0.61, 88, W * 0.5, 42);
  ctx.bezierCurveTo(W * 0.39, 88, W * 0.28, 108, 210, 132);
  ctx.bezierCurveTo(150, 155, 95, 220, 0, 250);
  ctx.closePath();
  ctx.fill();

  // Golden ornate trim tracing the scalloped arch
  ctx.strokeStyle = '#E8BE63';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Inner fine filigree border
  ctx.strokeStyle = 'rgba(255, 228, 148, 0.45)';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(22, 22, W - 44, H - 44);

  if (curtains) {
    drawFairyString(ctx, 24, 34, W * 0.5, 52, 36, 12, t, { drops: true, dropLen: 64 });
    drawFairyString(ctx, W * 0.5, 52, W - 24, 34, 36, 12, t, { drops: true, dropLen: 64 });
  }

  if (flowers) {
    drawFloralGarland(ctx, 0, 152, W * 0.5, 62, 32, 13, { scale: 0.82, tassels: true });
    drawFloralGarland(ctx, W * 0.5, 62, W, 152, 32, 13, { scale: 0.82, tassels: true });
    // Slim, neat side pillar floral borders
    drawFloralGarland(ctx, 26, 150, 26, H - 120, 0, 22, { scale: 0.56, tassels: false });
    drawFloralGarland(ctx, W - 26, 150, W - 26, H - 120, 0, 22, { scale: 0.56, tassels: false });
  }

  // Hanging corner brass bells
  drawBrassBell(ctx, 148, 92, 95, 0.72, t, 0.2);
  drawBrassBell(ctx, W - 148, 92, 95, 0.72, t, 1.8);

  // Subtle brass corner lotus medallions along top edge
  ctx.fillStyle = '#FFE4A0';
  ctx.beginPath();
  ctx.arc(W * 0.5, 38, 10, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/** Draw metallic gold-foil embossed text with optional sweeping light sheen */
export function drawGoldText(ctx, text, x, y, font, {
  align = 'center',
  alpha = 1,
  t = 0,
  sheen = true,
  shadowBlur = 24,
  color = 'gold',
  letterSpacing = 0,
  maxWidth = 960,
} = {}) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = font;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${letterSpacing}px`;

  if (color === 'gold') {
    const shift = sheen ? Math.sin(t * 1.1) * 180 : 0;
    const g = ctx.createLinearGradient(x - 320 + shift, y - 40, x + 320 + shift, y + 40);
    g.addColorStop(0, '#D49E3C');
    g.addColorStop(0.28, '#FFF3C4');
    g.addColorStop(0.5, '#F5C96A');
    g.addColorStop(0.72, '#FFF9DF');
    g.addColorStop(1, '#B88024');
    ctx.fillStyle = g;
  } else if (color === 'ivory') {
    ctx.fillStyle = '#FFF7E8';
  } else if (color === 'rose') {
    ctx.fillStyle = '#FFD7C9';
  } else {
    ctx.fillStyle = color;
  }

  ctx.shadowColor = 'rgba(0, 0, 0, 0.78)';
  ctx.shadowBlur = shadowBlur;
  ctx.shadowOffsetY = 5;
  ctx.fillText(text, x, y, maxWidth);

  // Subtle crisp inner highlight pass for embossed gold sheen
  if (color === 'gold') {
    ctx.shadowBlur = 14;
    ctx.shadowColor = 'rgba(255, 206, 98, 0.42)';
    ctx.shadowOffsetY = 0;
    ctx.fillText(text, x, y, maxWidth);
  }
  ctx.restore();
}

/** Graceful golden lotus horizontal divider line */
export function drawLotusDivider(ctx, cx, cy, halfWidth = 210, progress = 1) {
  if (progress <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = progress;
  const hw = halfWidth * easeOutCubic(progress);

  const lg = ctx.createLinearGradient(cx - hw, cy, cx + hw, cy);
  lg.addColorStop(0, 'rgba(255, 224, 140, 0)');
  lg.addColorStop(0.35, 'rgba(255, 224, 140, 0.95)');
  lg.addColorStop(0.65, 'rgba(255, 224, 140, 0.95)');
  lg.addColorStop(1, 'rgba(255, 224, 140, 0)');
  ctx.strokeStyle = lg;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(cx - hw, cy);
  ctx.lineTo(cx - 28, cy);
  ctx.moveTo(cx + 28, cy);
  ctx.lineTo(cx + hw, cy);
  ctx.stroke();

  // Center golden lotus bud
  ctx.fillStyle = '#FFE8A3';
  ctx.beginPath();
  ctx.moveTo(cx, cy - 16);
  ctx.bezierCurveTo(cx + 12, cy - 4, cx + 10, cy + 8, cx, cy + 12);
  ctx.bezierCurveTo(cx - 10, cy + 8, cx - 12, cy - 4, cx, cy - 16);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx - 28, cy, 4, 0, Math.PI * 2);
  ctx.arc(cx + 28, cy, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
