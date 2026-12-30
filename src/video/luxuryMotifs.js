/**
 * Ultra-Luxury Reference-Inspired Royal Wedding Motifs.
 * Synthesizes:
 *  - Quiet-luxury 3D envelope flap + scalloped wax seal + pearl/gold jhumka tassels (Ref 1)
 *  - Deep plum-maroon velvet, rotating corner gold mandalas, baroque scroll frames,
 *    drifting bokeh orbs, interlocking rings wreath & ornate cartouche plaques (Ref 2)
 */

import { W, H, clamp, easeOutCubic, easeInOutCubic, seededRand } from './royalArtwork';

const RB = seededRand(99012727);
const BOKEH = Array.from({ length: 34 }, () => ({
  x: RB() * W,
  y: RB() * H,
  r: 18 + RB() * 56,
  vx: (RB() - 0.5) * 14,
  vy: -8 - RB() * 20,
  alpha: 0.05 + RB() * 0.14,
  phase: RB() * Math.PI * 2,
  warm: RB() > 0.35,
}));

/** Deep royal plum-burgundy to midnight-indigo velvet backdrop with soft bokeh & watermarked mandalas */
export function drawPlumVelvetBackdrop(ctx, t, { warmth = 0.5, bokehAlpha = 1 } = {}) {
  const bg = ctx.createRadialGradient(W * 0.5, H * 0.44, 60, W * 0.5, H * 0.5, H * 0.72);
  bg.addColorStop(0, warmth > 0.4 ? '#420B2A' : '#260824');
  bg.addColorStop(0.45, '#250720');
  bg.addColorStop(0.78, '#130519');
  bg.addColorStop(1, '#080310');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle central champagne glow breathing softly
  const pulse = 0.88 + 0.12 * Math.sin(t * 0.9);
  const aura = ctx.createRadialGradient(W * 0.5, H * 0.44, 40, W * 0.5, H * 0.44, 620 * pulse);
  aura.addColorStop(0, `rgba(248, 198, 108, ${(0.12 * warmth).toFixed(3)})`);
  aura.addColorStop(0.55, `rgba(176, 48, 92, ${(0.08 * warmth).toFixed(3)})`);
  aura.addColorStop(1, 'rgba(10, 4, 18, 0)');
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, W, H);

  // Soft watermarked royal mandalas top & bottom (Video 2 signature depth)
  drawDetailedMandala(ctx, W * 0.5, 110, 320, t * 0.04, { alpha: 0.09, color: '#E8BC68', rings: 3 });
  drawDetailedMandala(ctx, W * 0.5, H - 110, 320, -t * 0.04, { alpha: 0.09, color: '#E8BC68', rings: 3 });

  // Drifting warm golden bokeh orbs
  if (bokehAlpha > 0.01) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (const b of BOKEH) {
      const y = (((b.y + t * b.vy) % (H + 140)) + (H + 140)) % (H + 140) - 70;
      const x = (((b.x + Math.sin(t * 0.45 + b.phase) * 28 + t * b.vx) % (W + 140)) + (W + 140)) % (W + 140) - 70;
      const tw = 0.65 + 0.35 * Math.sin(t * 1.6 + b.phase);
      const rg = ctx.createRadialGradient(x, y, 2, x, y, b.r);
      if (b.warm) {
        rg.addColorStop(0, `rgba(255, 226, 146, ${(b.alpha * tw * bokehAlpha).toFixed(3)})`);
        rg.addColorStop(0.6, `rgba(232, 168, 72, ${(b.alpha * 0.42 * tw * bokehAlpha).toFixed(3)})`);
        rg.addColorStop(1, 'rgba(232, 168, 72, 0)');
      } else {
        rg.addColorStop(0, `rgba(255, 184, 198, ${(b.alpha * 0.8 * tw * bokehAlpha).toFixed(3)})`);
        rg.addColorStop(1, 'rgba(200, 72, 112, 0)');
      }
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(x, y, b.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

// Offscreen sprite cache for drawDetailedMandala — turns 210 stroked paths/frame into 1 GPU drawImage!
const _mandalaCache = new Map();

function getMandalaSprite(color, rings) {
  const key = `${color}_${rings}`;
  const cached = _mandalaCache.get(key);
  if (cached) return cached;

  const size = 560;
  const half = size * 0.5;
  const r = 230;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const c = off.getContext('2d');
  c.translate(half, half);
  c.strokeStyle = color;
  c.fillStyle = color;

  const outerPetals = 24;
  c.lineWidth = 2.0;
  c.beginPath();
  c.arc(0, 0, r, 0, Math.PI * 2);
  c.stroke();

  c.beginPath();
  c.arc(0, 0, r * 0.94, 0, Math.PI * 2);
  c.stroke();

  for (let i = 0; i < outerPetals; i++) {
    c.save();
    c.rotate((i / outerPetals) * Math.PI * 2);
    c.beginPath();
    c.moveTo(0, -r * 0.72);
    c.bezierCurveTo(r * 0.12, -r * 0.82, r * 0.1, -r * 0.95, 0, -r * 1.03);
    c.bezierCurveTo(-r * 0.1, -r * 0.95, -r * 0.12, -r * 0.82, 0, -r * 0.72);
    c.stroke();
    c.beginPath();
    c.arc(0, -r * 1.07, 3.2, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  if (rings >= 2) {
    c.lineWidth = 1.7;
    c.beginPath();
    c.arc(0, 0, r * 0.72, 0, Math.PI * 2);
    c.stroke();
    c.setLineDash([5, 7]);
    c.beginPath();
    c.arc(0, 0, r * 0.66, 0, Math.PI * 2);
    c.stroke();
    c.setLineDash([]);

    const midPetals = 16;
    for (let i = 0; i < midPetals; i++) {
      c.save();
      c.rotate((i / midPetals) * Math.PI * 2);
      c.beginPath();
      c.moveTo(0, -r * 0.36);
      c.quadraticCurveTo(r * 0.14, -r * 0.56, 0, -r * 0.71);
      c.quadraticCurveTo(-r * 0.14, -r * 0.56, 0, -r * 0.36);
      c.stroke();
      c.restore();
    }
  }

  if (rings >= 3) {
    c.lineWidth = 1.5;
    c.beginPath();
    c.arc(0, 0, r * 0.36, 0, Math.PI * 2);
    c.stroke();
    const inPetals = 12;
    for (let i = 0; i < inPetals; i++) {
      c.save();
      c.rotate((i / inPetals) * Math.PI * 2);
      c.beginPath();
      c.moveTo(0, -r * 0.12);
      c.quadraticCurveTo(r * 0.09, -r * 0.25, 0, -r * 0.35);
      c.quadraticCurveTo(-r * 0.09, -r * 0.25, 0, -r * 0.12);
      c.stroke();
      c.restore();
    }
  }

  if (rings >= 4) {
    c.beginPath();
    c.arc(0, 0, r * 0.12, 0, Math.PI * 2);
    c.stroke();
    c.beginPath();
    c.arc(0, 0, r * 0.05, 0, Math.PI * 2);
    c.fill();
  }

  const entry = { off, drawRatio: size / (r * 2) };
  _mandalaCache.set(key, entry);
  return entry;
}

/** Intricate multi-tier antique-gold lotus mandala (cached offscreen sprite for silky 60fps!) */
export function drawDetailedMandala(ctx, cx, cy, r, angle = 0, { alpha = 0.45, color = '#F4CD73', rings = 4 } = {}) {
  if (alpha <= 0.005 || r <= 1) return;
  const sprite = getMandalaSprite(color, rings);
  const drawSize = r * 2 * sprite.drawRatio;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.drawImage(sprite.off, -drawSize * 0.5, -drawSize * 0.5, drawSize, drawSize);
  ctx.restore();
}

/** 4 counter-rotating luxury corner gold mandalas (iconic signature of Video 2!) */
export function drawCornerMandalaSuite(ctx, t, { opacity = 0.58, radius = 250 } = {}) {
  if (opacity <= 0.01) return;
  const corners = [
    { x: 0, y: 0, dir: 1 },
    { x: W, y: 0, dir: -1 },
    { x: 0, y: H, dir: -1 },
    { x: W, y: H, dir: 1 },
  ];
  for (const c of corners) {
    drawDetailedMandala(ctx, c.x, c.y, radius, t * 0.08 * c.dir, {
      alpha: opacity,
      color: '#EBC26B',
      rings: 4,
    });
  }
}

/** Crisp gold & ivory-tipped baroque scroll corner bracket */
function drawBaroqueCorner(ctx, cx, cy, flipX, flipY, size = 105) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(flipX, flipY);

  const g = ctx.createLinearGradient(0, 0, size, size);
  g.addColorStop(0, '#FFF8E2');
  g.addColorStop(0.45, '#F2C86A');
  g.addColorStop(1, '#B37E22');

  ctx.strokeStyle = g;
  ctx.fillStyle = g;
  ctx.lineCap = 'round';

  // Primary sweeping L scroll
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(0, size);
  ctx.lineTo(0, 18);
  ctx.quadraticCurveTo(0, 0, 18, 0);
  ctx.lineTo(size, 0);
  ctx.stroke();

  // Baroque acanthus leaf curl inside corner
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(12, size * 0.72);
  ctx.bezierCurveTo(10, 26, 26, 10, size * 0.72, 12);
  ctx.stroke();

  // Twin graceful teardrop ivory-gold petals
  ctx.beginPath();
  ctx.moveTo(14, 14);
  ctx.bezierCurveTo(42, 14, 52, 26, 56, 36);
  ctx.bezierCurveTo(38, 34, 24, 28, 14, 14);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(14, 14);
  ctx.bezierCurveTo(14, 42, 26, 52, 36, 56);
  ctx.bezierCurveTo(34, 38, 28, 24, 14, 14);
  ctx.fill();

  // Small decorative scroll dots & diamond
  ctx.beginPath();
  ctx.arc(size * 0.85, 16, 4.5, 0, Math.PI * 2);
  ctx.arc(16, size * 0.85, 4.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(18, 18);
  ctx.lineTo(30, 30);
  ctx.stroke();

  ctx.fillStyle = '#FFF9E8';
  ctx.beginPath();
  ctx.arc(12, 12, 5.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/** Ornate rectangular baroque gold-scroll frame with animated draw-in & optional dark velvet backing */
export function drawBaroqueScrollFrame(ctx, cx, cy, w, h, progress = 1, alpha = 1, { fill = true, cornerSize = 110 } = {}) {
  if (progress <= 0.01 || alpha <= 0.01) return;
  const hw = w * 0.5;
  const hh = h * 0.5;
  const p = easeOutCubic(progress);

  ctx.save();
  ctx.globalAlpha = alpha;

  if (fill) {
    const fg = ctx.createLinearGradient(cx, cy - hh, cx, cy + hh);
    fg.addColorStop(0, 'rgba(48, 8, 22, 0.86)');
    fg.addColorStop(0.5, 'rgba(26, 5, 14, 0.92)');
    fg.addColorStop(1, 'rgba(48, 8, 22, 0.86)');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.roundRect(cx - hw, cy - hh, w, h, 24);
    ctx.fill();
  }

  // Animated metallic outer border
  const perim = (w + h) * 2;
  const bg = ctx.createLinearGradient(cx - hw, cy - hh, cx + hw, cy + hh);
  bg.addColorStop(0, '#FFF6D4');
  bg.addColorStop(0.3, '#E8BA5A');
  bg.addColorStop(0.55, '#FFF8E2');
  bg.addColorStop(0.8, '#C99028');
  bg.addColorStop(1, '#F9DC8E');

  ctx.strokeStyle = bg;
  ctx.lineWidth = 3.2;
  ctx.setLineDash([perim * p, perim]);
  ctx.beginPath();
  ctx.roundRect(cx - hw, cy - hh, w, h, 24);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 238, 186, 0.42)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(cx - hw + 13, cy - hh + 13, w - 26, h - 26, 16);
  ctx.stroke();
  ctx.setLineDash([]);

  // Ornate baroque corner flourishes once border draws halfway
  if (p > 0.35) {
    const ca = clamp((p - 0.35) / 0.45);
    ctx.globalAlpha = alpha * ca;
    drawBaroqueCorner(ctx, cx - hw + 6, cy - hh + 6, 1, 1, cornerSize);
    drawBaroqueCorner(ctx, cx + hw - 6, cy - hh + 6, -1, 1, cornerSize);
    drawBaroqueCorner(ctx, cx - hw + 6, cy + hh - 6, 1, -1, cornerSize);
    drawBaroqueCorner(ctx, cx + hw - 6, cy + hh - 6, -1, -1, cornerSize);
  }

  ctx.restore();
}

/** Elongated ornate gold scroll cartouche plaque (from Video 2 date/venue cards) */
export function drawOrnateScrollCartouche(ctx, cx, cy, w, h, alpha = 1) {
  if (alpha <= 0.01) return;
  const hw = w * 0.5;
  const hh = h * 0.5;
  ctx.save();
  ctx.globalAlpha = alpha;

  // Deep velvet jewel body
  const fg = ctx.createLinearGradient(cx, cy - hh, cx, cy + hh);
  fg.addColorStop(0, 'rgba(52, 9, 24, 0.94)');
  fg.addColorStop(0.5, 'rgba(26, 5, 14, 0.96)');
  fg.addColorStop(1, 'rgba(52, 9, 24, 0.94)');
  ctx.fillStyle = fg;

  ctx.beginPath();
  ctx.moveTo(cx - hw + hh, cy - hh);
  ctx.lineTo(cx + hw - hh, cy - hh);
  ctx.quadraticCurveTo(cx + hw, cy - hh, cx + hw, cy);
  ctx.quadraticCurveTo(cx + hw, cy + hh, cx + hw - hh, cy + hh);
  ctx.lineTo(cx - hw + hh, cy + hh);
  ctx.quadraticCurveTo(cx - hw, cy + hh, cx - hw, cy);
  ctx.quadraticCurveTo(cx - hw, cy - hh, cx - hw + hh, cy - hh);
  ctx.closePath();
  ctx.fill();

  const lg = ctx.createLinearGradient(cx - hw, cy, cx + hw, cy);
  lg.addColorStop(0, '#C78E26');
  lg.addColorStop(0.25, '#FFF2C0');
  lg.addColorStop(0.5, '#E9B950');
  lg.addColorStop(0.75, '#FFF6D8');
  lg.addColorStop(1, '#C78E26');
  ctx.strokeStyle = lg;
  ctx.lineWidth = 2.6;
  ctx.stroke();

  // Ornate pointed gold diamond caps on left & right ends
  ctx.fillStyle = '#FFE9A8';
  for (const dir of [-1, 1]) {
    const ex = cx + dir * (hw + 6);
    ctx.beginPath();
    ctx.moveTo(ex, cy - 11);
    ctx.lineTo(ex + dir * 13, cy);
    ctx.lineTo(ex, cy + 11);
    ctx.lineTo(ex - dir * 8, cy);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

/** Delicate hanging pearl & antique-gold Jhumka tassel (Short 1 viral signature!) */
export function drawPearlJhumka(ctx, x, y, len = 110, t = 0, phase = 0, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.sin(t * 1.3 + phase) * 0.045);
  ctx.scale(scale, scale);

  // Fine gold chain + pearl beads
  ctx.strokeStyle = '#F3CE76';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, len);
  ctx.stroke();

  const beadCount = 4;
  for (let i = 1; i <= beadCount; i++) {
    const by = (len / (beadCount + 1)) * i;
    ctx.fillStyle = i % 2 === 0 ? '#FFF7E8' : '#EBC060';
    ctx.beginPath();
    ctx.arc(0, by, i % 2 === 0 ? 4.4 : 3.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Jhumka dome bell
  ctx.translate(0, len);
  const bg = ctx.createLinearGradient(-22, 0, 22, 24);
  bg.addColorStop(0, '#8A5B14');
  bg.addColorStop(0.38, '#FFE7A3');
  bg.addColorStop(0.7, '#C98E2A');
  bg.addColorStop(1, '#70470E');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.arc(0, 0, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-6, 4);
  ctx.bezierCurveTo(-18, 12, -22, 26, -24, 34);
  ctx.quadraticCurveTo(0, 42, 24, 34);
  ctx.bezierCurveTo(22, 26, 18, 12, 6, 4);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#FFF5CE';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Tiny dangling pearl fringe underneath jhumka
  for (let i = -3; i <= 3; i++) {
    const px = i * 7;
    const py = 36 + (3 - Math.abs(i)) * 4.5;
    ctx.strokeStyle = 'rgba(255, 226, 148, 0.72)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(px, 34);
    ctx.lineTo(px, py);
    ctx.stroke();
    ctx.fillStyle = '#FFF8EE';
    ctx.beginPath();
    ctx.arc(px, py + 2.5, 3.1, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/** Graceful gold-leaf laurel wreath + interlocking wedding rings (Video 2 iconic motif) */
export function drawRingsWreath(ctx, cx, cy, scale = 1, t = 0, alpha = 1) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.globalAlpha = alpha;

  const gold = ctx.createLinearGradient(-85, -55, 85, 55);
  gold.addColorStop(0, '#FFF5CC');
  gold.addColorStop(0.5, '#EBB94E');
  gold.addColorStop(1, '#FFF3C4');

  // Left & Right delicate golden laurel arcs
  ctx.strokeStyle = gold;
  ctx.fillStyle = gold;
  for (const dir of [-1, 1]) {
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, 0, 74, dir === -1 ? Math.PI * 0.62 : -Math.PI * 0.32, dir === -1 ? Math.PI * 1.32 : Math.PI * 0.38);
    ctx.stroke();

    for (let i = 0; i < 6; i++) {
      const ang = (dir === -1 ? Math.PI * 0.72 : Math.PI * 0.28) + dir * i * 0.19;
      const lx = Math.cos(ang) * 74;
      const ly = Math.sin(ang) * 74;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(ang + Math.PI * 0.5);
      ctx.beginPath();
      ctx.ellipse(0, -8, 4.5, 11, 0.35 * dir, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Interlocking shimmering gold wedding rings
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.arc(-18, 4, 28, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(18, 4, 28, 0, Math.PI * 2);
  ctx.stroke();

  // Faceted diamond glint atop right ring
  const tw = 0.75 + 0.25 * Math.sin(t * 4.0);
  ctx.save();
  ctx.translate(18, -28);
  ctx.fillStyle = '#FFFFFF';
  ctx.shadowColor = '#FFE9A3';
  ctx.shadowBlur = 16 * tw;
  ctx.beginPath();
  ctx.moveTo(0, -10);
  ctx.lineTo(10, -2);
  ctx.lineTo(0, 8);
  ctx.lineTo(-10, -2);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.restore();
}

/**
 * SIGNATURE OPENING ANIMATION (from Short 1!):
 * Luxury 3D Velvet & Gold Royal Envelope with hanging pearl jhumkas,
 * scalloped emerald-gold wax seal + silk pearl tassel, and smooth upward-hinging
 * triangular flap revealing the glowing royal wedding card inside!
 */
export function drawWaxSealEnvelope(ctx, openP, t, velvetImg) {
  // openP: 0 (sealed) -> 1 (fully unsealed & faded off)
  const flapP = easeInOutCubic(clamp(openP / 0.58));
  const pullFade = easeOutCubic(clamp((openP - 0.42) / 0.58));
  const overallAlpha = 1 - pullFade;
  if (overallAlpha <= 0.005) return;

  ctx.save();
  ctx.globalAlpha = overallAlpha;

  // Envelope slightly zooms forward toward viewer as it opens
  const envScale = 1 + pullFade * 0.14;
  ctx.translate(W * 0.5, H * 0.5);
  ctx.scale(envScale, envScale);
  ctx.translate(-W * 0.5, -H * 0.5);

  // Outer plum velvet envelope body (subtle texture from user's velvet-doors.jpg!)
  const envGrad = ctx.createLinearGradient(0, 0, W, H);
  envGrad.addColorStop(0, '#2C071B');
  envGrad.addColorStop(0.5, '#460B28');
  envGrad.addColorStop(1, '#200414');
  ctx.fillStyle = envGrad;
  ctx.fillRect(0, 0, W, H);

  if (velvetImg && velvetImg.complete && velvetImg.naturalWidth > 0) {
    ctx.save();
    ctx.globalAlpha = 0.55;
    ctx.drawImage(velvetImg, 0, 0, W, H);
    ctx.restore();
  }

  // Deep shadow interior revealed behind the hinged upper triangular flap
  const tipY = H * 0.51;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(W, 0);
  ctx.lineTo(W * 0.5, tipY);
  ctx.closePath();
  const innerGlow = ctx.createRadialGradient(W * 0.5, tipY * 0.65, 25, W * 0.5, tipY * 0.65, 480);
  innerGlow.addColorStop(0, `rgba(255, 232, 168, ${(0.25 + flapP * 0.72).toFixed(3)})`);
  innerGlow.addColorStop(0.48, `rgba(218, 146, 54, ${(0.14 + flapP * 0.42).toFixed(3)})`);
  innerGlow.addColorStop(1, 'rgba(38, 10, 26, 0.96)');
  ctx.fillStyle = innerGlow;
  ctx.fill();
  ctx.restore();

  // Lower & side envelope triangular pocket flaps (crisp layered folds)
  ctx.save();
  // Left side fold
  ctx.fillStyle = 'rgba(42, 8, 28, 0.94)';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(W * 0.5, tipY);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(245, 206, 118, 0.45)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Right side fold
  ctx.fillStyle = 'rgba(36, 7, 24, 0.94)';
  ctx.beginPath();
  ctx.moveTo(W, 0);
  ctx.lineTo(W * 0.5, tipY);
  ctx.lineTo(W, H);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Bottom fold
  const botGrad = ctx.createLinearGradient(0, tipY, 0, H);
  botGrad.addColorStop(0, '#5A1032');
  botGrad.addColorStop(0.5, '#3E0922');
  botGrad.addColorStop(1, '#260516');
  ctx.fillStyle = botGrad;
  ctx.beginPath();
  ctx.moveTo(0, H);
  ctx.lineTo(W * 0.5, tipY - 12);
  ctx.lineTo(W, H);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 224, 146, 0.72)';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();

  // Subtle corner gold mandalas on envelope surface
  drawCornerMandalaSuite(ctx, t, { opacity: 0.42, radius: 225 });

  // Hanging gold & pearl jhumka tassels on upper sides (Short 1 signature elegance!)
  drawPearlJhumka(ctx, 130, 0, 145, t, 0.2, 1.05);
  drawPearlJhumka(ctx, W - 130, 0, 145, t, 1.7, 1.05);

  // Upper 3D-perspective hinged envelope flap (rotates cleanly upward around y = 0!)
  const cosAngle = Math.cos(flapP * Math.PI * 0.92);
  ctx.save();
  ctx.translate(0, 0);
  ctx.scale(1, Math.abs(cosAngle) < 0.04 ? 0.04 : cosAngle);

  const flapGrad = ctx.createLinearGradient(0, 0, 0, tipY);
  if (cosAngle >= 0) {
    flapGrad.addColorStop(0, '#5C1133');
    flapGrad.addColorStop(0.65, '#460B26');
    flapGrad.addColorStop(1, '#31061A');
  } else {
    // Underside gold-silk lining when folded up
    flapGrad.addColorStop(0, '#8A6020');
    flapGrad.addColorStop(1, '#E8BC5C');
  }
  ctx.fillStyle = flapGrad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(W, 0);
  ctx.lineTo(W * 0.5, tipY);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#F6D47A';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Delicate inner gold seam trim on flap
  if (cosAngle >= 0) {
    ctx.strokeStyle = 'rgba(255, 240, 196, 0.42)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(46, 22);
    ctx.lineTo(W - 46, 22);
    ctx.lineTo(W * 0.5, tipY - 38);
    ctx.closePath();
    ctx.stroke();
  }
  ctx.restore();

  // Cover calligraphy on upper flap ("Invitation For You") fading right as flap lifts
  const coverTextAlpha = 1 - clamp(flapP / 0.35);
  if (coverTextAlpha > 0.02) {
    ctx.save();
    ctx.globalAlpha = overallAlpha * coverTextAlpha;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.fillStyle = '#FFECC0';
    ctx.font = '600 40px "Noto Serif Devanagari", serif';
    ctx.shadowColor = 'rgba(0,0,0,0.65)';
    ctx.shadowBlur = 16;
    ctx.fillText('॥ श्री गणेशाय नमः ॥', W * 0.5, 315);

    ctx.fillStyle = '#F7DA88';
    ctx.font = '400 132px "Great Vibes", cursive';
    ctx.fillText('Invitation', W * 0.5, 480);

    ctx.fillStyle = '#FFF4DC';
    ctx.font = '600 32px "Cinzel", serif';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '12px';
    ctx.fillText('FOR YOU', W * 0.5, 580);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    ctx.restore();
  }

  // Central Scalloped Antique-Sage-Gold Wax Seal + Hanging Pearl & Rose-Silk Tassel!
  const sealFade = 1 - easeOutCubic(clamp((flapP - 0.08) / 0.42));
  if (sealFade > 0.02) {
    ctx.save();
    ctx.globalAlpha = overallAlpha * sealFade;
    const sc = 1 + (1 - sealFade) * 0.28;
    ctx.translate(W * 0.5, tipY);
    ctx.scale(sc, sc);

    // Hanging dusty-rose silk tassel + pearl bead beneath wax seal
    const tasselSway = Math.sin(t * 2.0) * 5;
    ctx.strokeStyle = '#E8BE63';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 96);
    ctx.lineTo(tasselSway, 178);
    ctx.stroke();

    ctx.fillStyle = '#FFF8EE';
    ctx.beginPath();
    ctx.arc(tasselSway * 0.5, 134, 10, 0, Math.PI * 2);
    ctx.fill();

    // Silky rose-crimson tassel strands
    for (let i = -4; i <= 4; i++) {
      ctx.strokeStyle = i % 2 === 0 ? '#C94D6D' : '#F3A6B8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(tasselSway, 178);
      ctx.lineTo(tasselSway + i * 5.2, 248 + (4 - Math.abs(i)) * 4);
      ctx.stroke();
    }

    // Soft glowing pearl aura behind wax seal
    const sg = ctx.createRadialGradient(0, 0, 50, 0, 0, 165);
    sg.addColorStop(0, 'rgba(255, 228, 152, 0.38)');
    sg.addColorStop(1, 'rgba(255, 190, 82, 0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(0, 0, 165, 0, Math.PI * 2);
    ctx.fill();

    // Scalloped royal wax seal body (deep sage-emerald velvet wax!)
    const sealGrad = ctx.createRadialGradient(-24, -24, 10, 0, 0, 114);
    sealGrad.addColorStop(0, '#5B7B69');
    sealGrad.addColorStop(0.55, '#355043');
    sealGrad.addColorStop(1, '#1E3228');
    ctx.fillStyle = sealGrad;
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
    ctx.strokeStyle = '#F5D37E';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Inner embossed gold ring
    ctx.strokeStyle = 'rgba(255, 242, 200, 0.72)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 82, 0, Math.PI * 2);
    ctx.stroke();

    // Embossed gold monogram "SF" & family caption
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFE7A3';
    ctx.font = '700 68px "Cinzel Decorative", serif';
    ctx.fillText('SF', 0, -8);

    ctx.fillStyle = '#FFF4DC';
    ctx.font = '600 17px "Cinzel", serif';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '4px';
    ctx.fillText('SINGH FAMILY', 0, 44);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';

    ctx.restore();
  }

  // Subtle footer text on bottom of envelope
  const footAlpha = 1 - clamp(flapP / 0.35);
  if (footAlpha > 0.02) {
    ctx.save();
    ctx.globalAlpha = overallAlpha * footAlpha * 0.92;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#F7DA8C';
    ctx.font = '600 28px "Cinzel", serif';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '7px';
    ctx.fillText('27 JANUARY 2027', W * 0.5, 1680);
    ctx.fillStyle = '#FFF2DA';
    ctx.font = 'italic 500 32px "Cormorant Garamond", serif';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '2px';
    ctx.fillText('The Singh Family • Bride’s Invitation', W * 0.5, 1735);
    ctx.restore();
  }

  ctx.restore();
}

/** Graceful golden-edged horizontal shimmer curtain wipe at scene transitions (Video 2 feel) */
export function drawGoldCurtainTransition(ctx, progress) {
  if (progress <= 0 || progress >= 1) return;
  const p = Math.sin(progress * Math.PI);
  const sweepX = -160 + (W + 320) * easeInOutCubic(progress);

  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const g = ctx.createLinearGradient(sweepX - 180, 0, sweepX + 180, 0);
  g.addColorStop(0, 'rgba(255, 224, 146, 0)');
  g.addColorStop(0.5, `rgba(255, 238, 178, ${(0.34 * p).toFixed(3)})`);
  g.addColorStop(1, 'rgba(255, 224, 146, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}
