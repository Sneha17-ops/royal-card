/**
 * 60-Second Full-Screen Slow-Motion Royal Peacock (Mayur) Wedding Film (1080x1920).
 *
 * Music: ONLY "Din Shagna Da" playing smoothly throughout the entire 60 seconds.
 * ZERO bride/groom names. ZERO extra functions. ONLY 27 January 2027.
 *
 * Timeline (Total 60.0s — silky slow-motion pacing):
 *  00:00 – 00:11  Scene 1: Slow-Motion 3D Peacock Envelope Opening → Singh Family Announcement
 *  00:11 – 00:23  Scene 2: Divine Lord Ganesha + Twin Peacocks + Crisp Hindi Shlok
 *  00:23 – 00:35  Scene 3: Grand Decorated Peacock Night Palace + Rings Laurel Wreath
 *  00:35 – 00:46  Scene 4: Slow-Motion Fireworks & Baroque Date Plaque (27 January 2027)
 *  00:46 – 00:55  Scene 5: With Folded Hands — Peacock-Emerald Invitation Frame
 *  00:55 – 01:00  Scene 6: Grand Illuminated Peacock Palace Finale Crest
 */

import {
  W,
  H,
  clamp,
  easeOutCubic,
  easeInOutCubic,
  easeOutQuart,
  seg,
  drawLordGanesha,
  drawFoldedHands,
  drawFairyString,
  drawDiya,
  drawGoldText,
  drawLotusDivider,
} from './royalArtwork';
import {
  drawBaroqueScrollFrame,
  drawOrnateScrollCartouche,
  drawPearlJhumka,
  drawRingsWreath,
  drawGoldCurtainTransition,
} from './luxuryMotifs';
import {
  drawPeacockSky,
  drawPeacockVelvetBackdrop,
  drawPeacockFeather,
  drawPeacockFeatherDrift,
  drawRoyalPeacock,
  drawPeacockCornerMandalas,
  drawPeacockGarland,
  drawPeacockNightPalace,
  drawSlowLanterns,
  drawPeacockFireworks,
  drawPeacockEnvelope,
} from './peacockArtwork';

export const CINEMA_SCENES = [
  { id: 'envelope', start: 0, end: 11, label: 'Envelope Reveal' },
  { id: 'ganesha', start: 11, end: 23, label: 'Ganesh Shlok' },
  { id: 'palace', start: 23, end: 35, label: 'Peacock Palace' },
  { id: 'date', start: 35, end: 46, label: '27 Jan 2027' },
  { id: 'invite', start: 46, end: 55, label: 'Invitation' },
  { id: 'finale', start: 55, end: 60, label: 'Finale' },
];

export function loadCinemaAssets() {
  return Promise.resolve({});
}

function drawVignette(ctx, strength = 0.42) {
  const g = ctx.createRadialGradient(W * 0.5, H * 0.5, W * 0.3, W * 0.5, H * 0.5, H * 0.68);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, `rgba(2, 10, 18, ${strength})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

/* =========================================================================
   SCENE 1 (0:00–0:11): Slow-Motion Peacock Envelope → Announcement
   ========================================================================= */
function renderScene1Envelope(ctx, t) {
  const camZoom = 1 + 0.032 * easeInOutCubic(seg(t, 0, 11));
  ctx.save();
  ctx.translate(W * 0.5, H * 0.74);
  ctx.scale(camZoom, camZoom);
  ctx.translate(-W * 0.5, -H * 0.74);

  drawPeacockSky(ctx, t, { moonX: 860, moonY: 205, showMoon: true, glow: 0.78 });
  drawSlowLanterns(ctx, t, 10, 0.8);
  drawPeacockNightPalace(ctx, t, { baseY: 1500, poolTop: 1530, showPeacocks: true });
  ctx.restore();

  const innerA = easeOutCubic(seg(t, 2.8, 4.4));
  drawPeacockCornerMandalas(ctx, t, { opacity: 0.28 * innerA, radius: 215 });
  drawPearlJhumka(ctx, 98, 0, 105, t, 0.2, 0.88);
  drawPearlJhumka(ctx, W - 98, 0, 105, t, 1.9, 0.88);

  // Baroque Announcement Plaque cleanly floating above the Peacock Night Palace
  const tIn = easeOutCubic(seg(t, 3.6, 5.8));
  const tOut = 1 - seg(t, 9.9, 11.0);
  const tA = tIn * tOut;

  if (tA > 0.01) {
    const cy = 545;
    const fp = easeOutCubic(seg(t, 3.3, 5.5));
    drawBaroqueScrollFrame(ctx, W * 0.5, cy, 855, 625, fp, tA * 0.96, { fill: true, cornerSize: 98 });

    // Subtle peacock feather accents crowning top corners of plaque
    drawPeacockFeather(ctx, W * 0.5 - 320, cy - 295, 115, -0.78, t, tA * 0.8);
    drawPeacockFeather(ctx, W * 0.5 + 320, cy - 295, 115, 0.78, t + 1, tA * 0.8);

    const yOff = (1 - tIn) * 20;
    drawGoldText(ctx, '॥ श्री गणेशाय नमः ॥', W * 0.5, cy - 222 + yOff, '600 42px "Noto Serif Devanagari", serif', {
      alpha: tA,
      t,
      color: 'ivory',
      sheen: false,
      shadowBlur: 18,
    });
    drawLotusDivider(ctx, W * 0.5, cy - 166 + yOff, 175, tA);

    drawGoldText(ctx, 'THE MOST AWAITED', W * 0.5, cy - 96 + yOff, '600 36px "Cinzel", serif', {
      alpha: tA,
      t,
      letterSpacing: 7,
      color: 'ivory',
    });
    drawGoldText(ctx, 'Wedding', W * 0.5, cy + 12 + yOff, '400 138px "Great Vibes", cursive', {
      alpha: tA,
      t,
      color: 'gold',
      shadowBlur: 34,
    });
    drawGoldText(ctx, 'OF THE', W * 0.5, cy + 112 + yOff, 'italic 500 38px "Cormorant Garamond", serif', {
      alpha: tA * 0.94,
      t,
      color: 'ivory',
      sheen: false,
    });
    drawGoldText(ctx, 'SINGH FAMILY', W * 0.5, cy + 188 + yOff, '700 62px "Cinzel Decorative", serif', {
      alpha: tA,
      t,
      color: 'gold',
      letterSpacing: 4,
      shadowBlur: 30,
    });

    drawOrnateScrollCartouche(ctx, W * 0.5, 922 + yOff, 615, 62, tA);
    drawGoldText(ctx, 'BRIDE’S FAMILY INVITATION', W * 0.5, 924 + yOff, '600 26px "Cinzel", serif', {
      alpha: tA,
      t,
      color: 'gold',
      letterSpacing: 6,
      shadowBlur: 10,
    });
  }

  drawPeacockFeatherDrift(ctx, t, 0.72 * innerA);

  // Slow-motion unhurried 3D Peacock Envelope Opening (0.9s → 4.6s)
  drawPeacockEnvelope(ctx, seg(t, 0.9, 4.6), t);
  drawVignette(ctx, 0.36);
}

/* =========================================================================
   SCENE 2 (0:11–0:23): Lord Ganesha + Twin Peacocks + Crisp Hindi Shlok
   ========================================================================= */
function renderScene2Ganesha(ctx, t) {
  const lt = t - 11; // 0–12s

  drawPeacockVelvetBackdrop(ctx, t);
  drawPeacockCornerMandalas(ctx, t, { opacity: 0.48, radius: 240 });
  drawPearlJhumka(ctx, 114, 0, 118, t, 0.4, 0.9);
  drawPearlJhumka(ctx, W - 114, 0, 118, t, 2.0, 0.9);
  drawPeacockGarland(ctx, 180, 0, W - 180, 0, 48, 16, { scale: 0.72, tassels: true });

  const fp = easeOutCubic(seg(lt, 0.3, 2.2));
  drawBaroqueScrollFrame(ctx, W * 0.5, 965, 890, 1520, fp, 0.96, { fill: true, cornerSize: 112 });

  // Twin graceful royal peacocks flanking Lord Ganesha in slow motion!
  const pRev = easeOutCubic(seg(lt, 0.6, 2.4));
  drawRoyalPeacock(ctx, 212, 745, 0.72, 1, t, pRev * 0.94);
  drawRoyalPeacock(ctx, W - 212, 745, 0.72, -1, t + 1.4, pRev * 0.94);

  const gRev = easeOutCubic(seg(lt, 0.5, 2.5));
  drawLordGanesha(ctx, W * 0.5, 575, 1.18 + 0.025 * Math.sin(t * 0.65), t, gRev);

  drawDiya(ctx, 325, 845, 0.66, t, 0.3);
  drawDiya(ctx, W - 325, 845, 0.66, t, 1.7);

  // Slow-motion line-by-line Hindi Wedding Shlok
  const l0 = easeOutCubic(seg(lt, 1.4, 2.9));
  const l1 = easeOutCubic(seg(lt, 2.6, 4.1));
  const l2 = easeOutCubic(seg(lt, 4.1, 5.6));
  const l3 = easeOutCubic(seg(lt, 5.6, 7.2));
  const l4 = easeOutCubic(seg(lt, 7.3, 8.8));

  drawGoldText(ctx, '॥ श्री गणेशाय नमः ॥', W * 0.5, 985 + (1 - l0) * 14, '700 54px "Noto Serif Devanagari", serif', {
    alpha: l0,
    t,
    color: 'gold',
    shadowBlur: 24,
  });
  drawLotusDivider(ctx, W * 0.5, 1052, 210, l0);

  drawGoldText(ctx, 'वक्रतुण्ड महाकाय', W * 0.5, 1142 + (1 - l1) * 14, '600 56px "Noto Serif Devanagari", serif', {
    alpha: l1,
    t,
    color: 'ivory',
  });
  drawGoldText(ctx, 'सूर्यकोटि समप्रभ।', W * 0.5, 1226 + (1 - l2) * 14, '600 56px "Noto Serif Devanagari", serif', {
    alpha: l2,
    t,
    color: 'ivory',
  });
  drawGoldText(ctx, 'निर्विघ्नं कुरु मे देव', W * 0.5, 1318 + (1 - l3) * 14, '600 55px "Noto Serif Devanagari", serif', {
    alpha: l3,
    t,
    color: 'gold',
  });
  drawGoldText(ctx, 'सर्वकार्येषु सर्वदा॥', W * 0.5, 1400 + (1 - l3) * 14, '600 55px "Noto Serif Devanagari", serif', {
    alpha: l3,
    t,
    color: 'gold',
  });

  drawLotusDivider(ctx, W * 0.5, 1478, 165, l4);
  drawGoldText(
    ctx,
    '“May Lord Ganesha bless this sacred union',
    W * 0.5,
    1546 + (1 - l4) * 10,
    'italic 600 35px "Cormorant Garamond", serif',
    { alpha: l4, t, color: 'ivory', sheen: false }
  );
  drawGoldText(
    ctx,
    'with eternal joy, harmony & grace.”',
    W * 0.5,
    1594 + (1 - l4) * 10,
    'italic 600 35px "Cormorant Garamond", serif',
    { alpha: l4, t, color: 'ivory', sheen: false }
  );

  drawPeacockFeatherDrift(ctx, t, 0.55);
  drawVignette(ctx, 0.34);
}

/* =========================================================================
   SCENE 3 (0:23–0:35): Grand Decorated Peacock Night Palace & Rings Wreath
   ========================================================================= */
function renderScene3Palace(ctx, t) {
  const lt = t - 23; // 0–12s
  const camP = easeInOutCubic(seg(lt, 0, 12));
  const scale = 1.0 + 0.042 * camP;

  ctx.save();
  ctx.translate(W * 0.5, H * 0.75);
  ctx.scale(scale, scale);
  ctx.translate(-W * 0.5, -H * 0.75);

  drawPeacockSky(ctx, t, { moonX: 215, moonY: 205, showMoon: true, glow: 0.85 });
  drawPeacockFireworks(ctx, t, 0.85);
  drawSlowLanterns(ctx, t, 14, 0.92);
  drawPeacockNightPalace(ctx, t, { baseY: 1445, poolTop: 1475, showPeacocks: true });
  ctx.restore();

  drawFairyString(ctx, 0, 28, W * 0.5, 68, 22, 12, t, { drops: false });
  drawFairyString(ctx, W * 0.5, 68, W, 28, 22, 12, t, { drops: false });
  drawPearlJhumka(ctx, 96, 0, 96, t, 0.8, 0.85);
  drawPearlJhumka(ctx, W - 96, 0, 96, t, 2.3, 0.85);

  const bIn = easeOutCubic(seg(lt, 1.2, 3.0));
  const bOut = 1 - seg(lt, 10.6, 12.0);
  const bA = bIn * bOut;

  if (bA > 0.01) {
    const cy = 535 + (1 - bIn) * 16;
    drawRingsWreath(ctx, W * 0.5, cy - 165, 1.15, t, bA);

    drawGoldText(ctx, 'A COMING TOGETHER OF TWO HEARTS', W * 0.5, cy - 46, '600 26px "Cinzel", serif', {
      alpha: bA * 0.96,
      t,
      letterSpacing: 6,
      color: 'ivory',
      sheen: false,
    });
    drawGoldText(ctx, 'Celebration of Love', W * 0.5, cy + 44, '400 104px "Great Vibes", cursive', {
      alpha: bA,
      t,
      color: 'gold',
      shadowBlur: 30,
    });
    drawLotusDivider(ctx, W * 0.5, cy + 114, 180, bA);
    drawGoldText(
      ctx,
      'With the blessings of Almighty & Elders',
      W * 0.5,
      cy + 162,
      'italic 600 36px "Cormorant Garamond", serif',
      { alpha: bA * 0.96, t, color: 'ivory', sheen: false }
    );
  }

  const subA = easeOutCubic(seg(lt, 2.8, 4.5)) * bOut;
  if (subA > 0.01) {
    drawOrnateScrollCartouche(ctx, W * 0.5, 1758, 640, 66, subA);
    drawGoldText(ctx, 'FROM THE BRIDE’S FAMILY', W * 0.5, 1760, '600 27px "Cinzel", serif', {
      alpha: subA,
      t,
      color: 'gold',
      letterSpacing: 6,
      shadowBlur: 10,
    });
  }

  drawPeacockFeatherDrift(ctx, t, 0.72);
  drawVignette(ctx, 0.36);
}

/* =========================================================================
   SCENE 4 (0:35–0:46): Slow-Motion Fireworks & Date Plaque (27 Jan 2027)
   ========================================================================= */
function renderScene4Date(ctx, t) {
  const lt = t - 35; // 0–11s
  const scale = 1.0 + 0.036 * easeInOutCubic(seg(lt, 0, 11));

  ctx.save();
  ctx.translate(W * 0.5, H * 0.7);
  ctx.scale(scale, scale);
  ctx.translate(-W * 0.5, -H * 0.7);

  drawPeacockSky(ctx, t, { moonX: 840, moonY: 205, showMoon: true, glow: 0.88 });
  drawPeacockFireworks(ctx, t, 1.0);
  drawSlowLanterns(ctx, t, 14, 0.86);
  drawPeacockNightPalace(ctx, t, { baseY: 1625, poolTop: 1665, showPeacocks: true });
  ctx.restore();

  drawPeacockCornerMandalas(ctx, t, { opacity: 0.32, radius: 220 });
  drawFairyString(ctx, 0, 32, W, 32, 30, 16, t, { drops: false });

  const fp = easeOutCubic(seg(lt, 0.5, 2.5));
  const r1 = easeOutCubic(seg(lt, 1.4, 2.8));
  const r2 = easeOutQuart(seg(lt, 2.2, 3.8));
  const r3 = easeOutCubic(seg(lt, 3.2, 4.6));
  const r4 = easeOutCubic(seg(lt, 4.0, 5.4));

  const cy = 675;
  drawBaroqueScrollFrame(ctx, W * 0.5, cy, 825, 625, fp, fp, { fill: true, cornerSize: 108 });
  drawPeacockFeather(ctx, W * 0.5 - 315, cy - 295, 115, -0.78, t, fp * 0.85);
  drawPeacockFeather(ctx, W * 0.5 + 315, cy - 295, 115, 0.78, t + 1, fp * 0.85);

  drawGoldText(ctx, 'Save the Date', W * 0.5, cy - 205 + (1 - r1) * 14, '400 84px "Great Vibes", cursive', {
    alpha: r1,
    t,
    color: 'ivory',
    sheen: false,
    shadowBlur: 20,
  });
  drawLotusDivider(ctx, W * 0.5, cy - 134, 195, r1);

  const numScale = 0.88 + 0.12 * r2;
  ctx.save();
  ctx.translate(W * 0.5, cy - 10);
  ctx.scale(numScale, numScale);
  drawGoldText(ctx, '27', 0, 0, '700 225px "Cinzel Decorative", serif', {
    alpha: r2,
    t,
    color: 'gold',
    shadowBlur: 42,
  });
  ctx.restore();

  drawGoldText(ctx, 'JANUARY 2027', W * 0.5, cy + 136 + (1 - r3) * 14, '700 60px "Cinzel", serif', {
    alpha: r3,
    t,
    color: 'gold',
    letterSpacing: 9,
  });
  drawGoldText(ctx, 'WEDNESDAY', W * 0.5, cy + 206 + (1 - r4) * 12, 'italic 600 40px "Cormorant Garamond", serif', {
    alpha: r4,
    t,
    color: 'ivory',
    letterSpacing: 6,
    sheen: false,
  });

  drawOrnateScrollCartouche(ctx, W * 0.5, cy + 372, 540, 64, r4);
  drawGoldText(ctx, 'THE WEDDING NIGHT', W * 0.5, cy + 374, '600 26px "Cinzel", serif', {
    alpha: r4,
    t,
    color: 'ivory',
    letterSpacing: 7,
    sheen: false,
    shadowBlur: 10,
  });

  drawPeacockFeatherDrift(ctx, t, 0.58);
  drawVignette(ctx, 0.34);
}

/* =========================================================================
   SCENE 5 (0:46–0:55): With Folded Hands — Peacock-Emerald Invitation Frame
   ========================================================================= */
function renderScene5Invite(ctx, t) {
  const lt = t - 46; // 0–9s

  drawPeacockVelvetBackdrop(ctx, t);
  drawPeacockCornerMandalas(ctx, t, { opacity: 0.48, radius: 240 });
  drawPearlJhumka(ctx, 114, 0, 116, t, 0.3, 0.9);
  drawPearlJhumka(ctx, W - 114, 0, 116, t, 1.9, 0.9);

  const fp = easeOutCubic(seg(lt, 0.3, 2.0));
  drawBaroqueScrollFrame(ctx, W * 0.5, 955, 885, 1345, fp, 0.96, { fill: true, cornerSize: 112 });

  // Twin graceful peacock feathers accenting lower corners inside frame
  drawPeacockFeather(ctx, 210, 1480, 165, -0.45, t, fp * 0.78);
  drawPeacockFeather(ctx, W - 210, 1480, 165, 0.45, t + 1, fp * 0.78);

  drawDiya(ctx, 325, 1525, 0.65, t, 0.5);
  drawDiya(ctx, W - 325, 1525, 0.65, t, 2.0);
  drawDiya(ctx, 540, 1540, 0.74, t, 1.1);

  const pHands = easeOutCubic(seg(lt, 0.4, 2.0));
  const pTitle = easeOutCubic(seg(lt, 1.2, 2.6));
  const pL1 = easeOutCubic(seg(lt, 2.2, 3.4));
  const pL2 = easeOutCubic(seg(lt, 3.1, 4.3));
  const pL3 = easeOutCubic(seg(lt, 4.0, 5.2));
  const pL4 = easeOutCubic(seg(lt, 4.8, 6.0));
  const pFoot = easeOutCubic(seg(lt, 5.6, 6.8));

  drawFoldedHands(ctx, W * 0.5, 535, 1.44, t, pHands);

  drawGoldText(ctx, '॥ सादर निमंत्रण ॥', W * 0.5, 728 + (1 - pTitle) * 12, '600 38px "Noto Serif Devanagari", serif', {
    alpha: pTitle * 0.95,
    t,
    color: 'ivory',
    sheen: false,
  });
  drawGoldText(ctx, 'With Folded Hands', W * 0.5, 822 + (1 - pTitle) * 14, '400 100px "Great Vibes", cursive', {
    alpha: pTitle,
    t,
    color: 'gold',
    shadowBlur: 28,
  });
  drawLotusDivider(ctx, W * 0.5, 898, 200, pTitle);

  drawGoldText(ctx, 'With folded hands and heartfelt joy,', W * 0.5, 992 + (1 - pL1) * 12, 'italic 600 44px "Cormorant Garamond", serif', { alpha: pL1, t, color: 'ivory', sheen: false });
  drawGoldText(ctx, 'the Singh Family', W * 0.5, 1086 + (1 - pL2) * 12, '700 58px "Cinzel Decorative", serif', { alpha: pL2, t, color: 'gold', shadowBlur: 24 });
  drawGoldText(ctx, 'warmly invites you to be', W * 0.5, 1174 + (1 - pL3) * 12, 'italic 600 46px "Cormorant Garamond", serif', { alpha: pL3, t, color: 'ivory', sheen: false });
  drawGoldText(ctx, 'a part of our happiness', W * 0.5, 1250 + (1 - pL3) * 12, 'italic 700 52px "Cormorant Garamond", serif', { alpha: pL3, t, color: 'gold' });
  drawGoldText(ctx, 'and shower your precious blessings upon us.', W * 0.5, 1334 + (1 - pL4) * 10, 'italic 600 38px "Cormorant Garamond", serif', { alpha: pL4, t, color: 'ivory', sheen: false });

  drawOrnateScrollCartouche(ctx, W * 0.5, 1435, 620, 58, pFoot);
  drawGoldText(ctx, '27 JANUARY 2027  •  SINGH FAMILY', W * 0.5, 1437, '600 24px "Cinzel", serif', {
    alpha: pFoot,
    t,
    color: 'gold',
    letterSpacing: 4,
    shadowBlur: 10,
  });

  drawPeacockFeatherDrift(ctx, t, 0.52);
  drawVignette(ctx, 0.34);
}

/* =========================================================================
   SCENE 6 (0:55–1:00): Grand Illuminated Peacock Palace Finale
   ========================================================================= */
function renderScene6Finale(ctx, t) {
  const lt = t - 55;
  const scale = 1.05 - 0.04 * easeInOutCubic(seg(lt, 0, 4.8));

  ctx.save();
  ctx.translate(W * 0.5, H * 0.76);
  ctx.scale(scale, scale);
  ctx.translate(-W * 0.5, -H * 0.76);

  drawPeacockSky(ctx, t, { moonX: 860, moonY: 195, showMoon: true, glow: 0.88 });
  drawPeacockFireworks(ctx, t, 0.94);
  drawSlowLanterns(ctx, t, 16, 0.94);
  drawPeacockNightPalace(ctx, t, { baseY: 1465, poolTop: 1495, showPeacocks: true });
  ctx.restore();

  drawPeacockCornerMandalas(ctx, t, { opacity: 0.3, radius: 220 });

  const fIn = easeOutCubic(seg(lt, 0.35, 1.8));
  const cy = 530;
  drawBaroqueScrollFrame(ctx, W * 0.5, cy, 825, 470, fIn, fIn * 0.96, { fill: true, cornerSize: 94 });
  drawPeacockFeather(ctx, W * 0.5 - 310, cy - 220, 108, -0.78, t, fIn * 0.82);
  drawPeacockFeather(ctx, W * 0.5 + 310, cy - 220, 108, 0.78, t + 1, fIn * 0.82);

  drawGoldText(ctx, 'AWAITING YOUR BLESSINGS', W * 0.5, cy - 135, '600 26px "Cinzel", serif', {
    alpha: fIn * 0.96,
    t,
    color: 'ivory',
    letterSpacing: 7,
    sheen: false,
  });
  drawGoldText(ctx, 'SINGH FAMILY', W * 0.5, cy - 36, '700 78px "Cinzel Decorative", serif', {
    alpha: fIn,
    t,
    color: 'gold',
    shadowBlur: 36,
  });
  drawLotusDivider(ctx, W * 0.5, cy + 44, 210, fIn);
  drawGoldText(ctx, '27  ·  01  ·  2027', W * 0.5, cy + 114, '700 50px "Cinzel", serif', {
    alpha: fIn,
    t,
    color: 'ivory',
    letterSpacing: 10,
  });

  drawOrnateScrollCartouche(ctx, W * 0.5, cy + 292, 430, 58, fIn);
  drawGoldText(ctx, 'SAVE THE DATE', W * 0.5, cy + 294, '600 25px "Cinzel", serif', {
    alpha: fIn,
    t,
    color: 'gold',
    letterSpacing: 7,
    shadowBlur: 10,
  });

  drawPeacockFeatherDrift(ctx, t, 0.65);
  drawVignette(ctx, 0.38);

  const endFade = easeInOutCubic(seg(t, 58.3, 60.0));
  if (endFade > 0.005) {
    ctx.fillStyle = `rgba(2, 10, 18, ${endFade.toFixed(3)})`;
    ctx.fillRect(0, 0, W, H);
  }
}

/** Smooth, silky slow-motion cross-dissolves (1.4s!) between all 6 scenes */
export function renderCinemaFrame(ctx, t, assets) {
  const time = clamp(t, 0, 60);
  ctx.clearRect(0, 0, W, H);

  const fadeDur = 1.4;
  const scenes = [
    { start: 0, end: 11, fn: renderScene1Envelope },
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
    drawGoldCurtainTransition(ctx, inFade);
  } else {
    current.fn(ctx, time, assets);
  }

  if (time < 0.85) {
    ctx.fillStyle = `rgba(2, 10, 18, ${(1 - easeOutCubic(time / 0.85)).toFixed(3)})`;
    ctx.fillRect(0, 0, W, H);
  }
}
