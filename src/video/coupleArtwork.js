/**
 * Animated Royal Indian Bride & Groom Medallion painted natively for 1920x1080 Canvas film.
 * Designed as an ornate circular antique-gold portrait frame so a real couple photograph
 * can be dropped straight inside once approved!
 */
export function drawRoyalCoupleMedallion(ctx, cx, cy, r, t = 0, alpha = 1) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.globalAlpha = alpha;

  // Soft golden aura halo behind frame
  const halo = ctx.createRadialGradient(0, 0, r * 0.4, 0, 0, r * 1.48);
  halo.addColorStop(0, 'rgba(255, 228, 152, 0.34)');
  halo.addColorStop(0.55, 'rgba(218, 166, 70, 0.12)');
  halo.addColorStop(1, 'rgba(36, 4, 14, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.48, 0, Math.PI * 2);
  ctx.fill();

  // Rotating dashed outer antique-gold ring
  ctx.save();
  ctx.rotate(t * 0.08);
  ctx.strokeStyle = 'rgba(248, 214, 134, 0.68)';
  ctx.lineWidth = 2;
  ctx.setLineDash([7, 9]);
  ctx.beginPath();
  ctx.arc(0, 0, r + 14, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // Clip circle interior
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.clip();

  // Rich Royal Midnight Sapphire inner portrait backdrop
  const bg = ctx.createRadialGradient(0, -r * 0.18, r * 0.1, 0, 0, r * 1.15);
  bg.addColorStop(0, '#7E1832');
  bg.addColorStop(0.6, '#470B1C');
  bg.addColorStop(1, '#24040E');
  ctx.fillStyle = bg;
  ctx.fillRect(-r, -r, r * 2, r * 2);

  // Scale internal artwork proportionally to radius
  const s = r / 110;
  ctx.scale(s, s);
  const floatY = Math.sin(t * 1.2) * 3.5;
  ctx.translate(0, floatY);

  // Golden moonlit halo behind couple
  const cg = ctx.createRadialGradient(0, -6, 10, 0, -6, 78);
  cg.addColorStop(0, 'rgba(255, 232, 168, 0.42)');
  cg.addColorStop(1, 'rgba(42, 6, 16, 0)');
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.arc(0, -6, 78, 0, Math.PI * 2);
  ctx.fill();

  const gold = ctx.createLinearGradient(0, 20, 0, 112);
  gold.addColorStop(0, '#FAE19A');
  gold.addColorStop(0.55, '#C99232');
  gold.addColorStop(1, '#7D5414');

  // Groom (Left)
  ctx.fillStyle = gold;
  ctx.strokeStyle = '#FFF4CE';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-74, 112);
  ctx.bezierCurveTo(-72, 60, -58, 34, -26, 30);
  ctx.quadraticCurveTo(-8, 42, -2, 112);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Groom pearl kantha
  ctx.strokeStyle = '#FFF8E6';
  ctx.lineWidth = 2.4;
  ctx.setLineDash([2, 4]);
  ctx.beginPath();
  ctx.moveTo(-42, 36);
  ctx.quadraticCurveTo(-26, 66, -12, 40);
  ctx.stroke();
  ctx.setLineDash([]);

  // Groom neck & head
  ctx.fillStyle = '#F5D692';
  ctx.fillRect(-36, 14, 16, 20);
  ctx.beginPath();
  ctx.ellipse(-27, -8, 17, 21, 0, 0, Math.PI * 2);
  ctx.fill();

  // Royal Safa turban + Kalgi feather
  ctx.fillStyle = '#E8BE63';
  ctx.strokeStyle = '#FFF4CE';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-48, -14);
  ctx.bezierCurveTo(-48, -40, -24, -48, -7, -36);
  ctx.bezierCurveTo(-1, -30, -3, -18, -8, -12);
  ctx.quadraticCurveTo(-26, -18, -48, -14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FFF6D8';
  ctx.beginPath();
  ctx.moveTo(-20, -39);
  ctx.quadraticCurveTo(-12, -58, -2, -62);
  ctx.quadraticCurveTo(-6, -48, -16, -38);
  ctx.closePath();
  ctx.fill();

  // Bride (Right) — softly swaying veil
  const sway = Math.sin(t * 1.1) * 4;
  ctx.fillStyle = 'rgba(246, 214, 134, 0.25)';
  ctx.strokeStyle = '#F6D888';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(16, -34);
  ctx.bezierCurveTo(48 + sway, -36, 76 + sway, -8, 80 + sway, 48);
  ctx.bezierCurveTo(84 + sway, 80, 76, 104, 68, 112);
  ctx.lineTo(2, 112);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Bride lehenga
  ctx.fillStyle = gold;
  ctx.strokeStyle = '#FFF4CE';
  ctx.beginPath();
  ctx.moveTo(-2, 112);
  ctx.bezierCurveTo(0, 76, 10, 44, 24, 34);
  ctx.bezierCurveTo(48, 36, 62, 66, 66, 112);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Bride neck, head & veil arch
  ctx.fillStyle = '#F5D692';
  ctx.fillRect(21, 16, 13, 20);
  ctx.beginPath();
  ctx.ellipse(27, -6, 15, 19, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#FFF5D2';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(10, -14);
  ctx.bezierCurveTo(14, -34, 36, -36, 46, -20);
  ctx.stroke();

  // Maang tikka
  ctx.fillStyle = '#FFF9E6';
  ctx.beginPath();
  ctx.arc(19, -18, 2.8, 0, Math.PI * 2);
  ctx.fill();

  // Glowing pulsing heart crest above couple
  const hp = 0.92 + 0.14 * Math.sin(t * 2.4);
  ctx.save();
  ctx.translate(0, -56);
  ctx.scale(hp, hp);
  ctx.fillStyle = '#FFF2C4';
  ctx.beginPath();
  ctx.moveTo(0, 4);
  ctx.bezierCurveTo(-5, -4, -14, -2, -12, 6);
  ctx.bezierCurveTo(-11, 12, 0, 18, 0, 18);
  ctx.bezierCurveTo(0, 18, 11, 12, 12, 6);
  ctx.bezierCurveTo(14, -2, 5, -4, 0, 4);
  ctx.fill();
  ctx.restore();

  ctx.restore(); // end clip

  // Outer solid antique-gold portrait ring
  ctx.strokeStyle = '#F6D884';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}
