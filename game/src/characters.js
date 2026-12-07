// characters.js — the people (and cat, and gull) of the game, drawn on
// canvas so they read by silhouette: Mira in her red scarf, Pip the
// orange cat, and the cliff gull. Mira walks with a bob and a leg swing.
export function drawMira(ctx, x, y, dir, walking, time) {
  const bob = walking ? Math.sin(time * 11) * 2.5 : Math.sin(time * 1.8) * 0.8;
  const swing = walking ? Math.sin(time * 11) * 7 : 0;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(dir, 1);
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.30)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 20, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  // legs
  ctx.strokeStyle = '#2e2a33';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-3, -26);
  ctx.lineTo(-3 + swing, 0);
  ctx.moveTo(4, -26);
  ctx.lineTo(4 - swing, 0);
  ctx.stroke();
  // coat
  ctx.fillStyle = '#3d4a6b';
  ctx.beginPath();
  ctx.moveTo(-11, -52);
  ctx.quadraticCurveTo(-14, -30, -10, -24);
  ctx.lineTo(11, -24);
  ctx.quadraticCurveTo(14, -30, 11, -52);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#33405c';
  ctx.fillRect(-11, -30, 22, 6);
  // arm
  ctx.strokeStyle = '#3d4a6b';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(8, -48);
  ctx.quadraticCurveTo(16, -40, 13, -30);
  ctx.stroke();
  // head
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath();
  ctx.arc(2, -60, 10, 0, Math.PI * 2);
  ctx.fill();
  // hair bun
  ctx.fillStyle = '#4a3226';
  ctx.beginPath();
  ctx.arc(-1, -70, 9, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-8, -71, 4, 0, Math.PI * 2);
  ctx.fill();
  // red scarf — the silhouette that says Mira
  ctx.fillStyle = '#c0392b';
  ctx.beginPath();
  ctx.moveTo(-9, -55);
  ctx.quadraticCurveTo(2, -50, 12, -54);
  ctx.lineTo(11, -46);
  ctx.quadraticCurveTo(2, -43, -9, -47);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(8, -50);
  ctx.quadraticCurveTo(16, -44, 14, -34 + swing * 0.4);
  ctx.lineTo(9, -36);
  ctx.quadraticCurveTo(11, -44, 6, -48);
  ctx.closePath();
  ctx.fill();
  // eye
  ctx.fillStyle = '#241a12';
  ctx.beginPath();
  ctx.arc(7, -61, 1.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawPip(ctx, x, y, asleep, time) {
  const tail = Math.sin(time * 1.4) * 4;
  ctx.save();
  ctx.translate(x, y);
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath();
  ctx.ellipse(0, 1, 22, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  // tail
  ctx.strokeStyle = '#d97b2f';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-18, -4);
  ctx.quadraticCurveTo(-30, -10 + tail, -26, -22 + tail * 0.5);
  ctx.stroke();
  // body (loaf)
  ctx.fillStyle = '#e08a3c';
  ctx.beginPath();
  ctx.ellipse(0, -10, 20, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  // stripes
  ctx.strokeStyle = 'rgba(120,60,10,0.5)';
  ctx.lineWidth = 2;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 8 - 4, -20);
    ctx.lineTo(i * 8 - 2, -2);
    ctx.stroke();
  }
  // head
  ctx.fillStyle = '#e08a3c';
  ctx.beginPath();
  ctx.arc(16, -18, 9, 0, Math.PI * 2);
  ctx.fill();
  // ears
  ctx.beginPath();
  ctx.moveTo(10, -25);
  ctx.lineTo(12, -31);
  ctx.lineTo(16, -25);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(18, -26);
  ctx.lineTo(21, -32);
  ctx.lineTo(24, -25);
  ctx.closePath();
  ctx.fill();
  if (asleep) {
    // closed eyes
    ctx.strokeStyle = '#5a3010';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(18, -18, 3, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    // "z"
    ctx.fillStyle = 'rgba(240,240,255,0.85)';
    ctx.font = 'bold 11px Georgia, serif';
    ctx.fillText('z', 26, -34 - Math.sin(time * 2) * 2);
    ctx.fillText('z', 32, -44 - Math.sin(time * 2 + 1) * 2);
  } else {
    ctx.fillStyle = '#2e5d23';
    ctx.beginPath();
    ctx.arc(19, -19, 1.8, 0, Math.PI * 2);
    ctx.fill();
    // nose
    ctx.fillStyle = '#c96a7a';
    ctx.beginPath();
    ctx.moveTo(23, -15);
    ctx.lineTo(26, -15);
    ctx.lineTo(24.5, -12);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function drawGull(ctx, x, y, time, flying) {
  ctx.save();
  ctx.translate(x, y);
  if (flying) {
    const flap = Math.sin(time * 14) * 0.6;
    ctx.fillStyle = '#f4f6f8';
    ctx.save();
    ctx.rotate(-0.5 - flap);
    ctx.beginPath();
    ctx.ellipse(-12, -6, 14, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.rotate(0.5 + flap);
    ctx.beginPath();
    ctx.ellipse(12, -6, 14, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.beginPath();
    ctx.ellipse(0, 0, 10, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    const bob = Math.sin(time * 2.2) * 1.2;
    // post
    ctx.fillStyle = '#5a4632';
    ctx.fillRect(-4, 0, 8, 26);
    // body
    ctx.fillStyle = '#f4f6f8';
    ctx.beginPath();
    ctx.ellipse(0, -8 + bob * 0.4, 11, 8, -0.2, 0, Math.PI * 2);
    ctx.fill();
    // head
    ctx.beginPath();
    ctx.arc(9, -18 + bob, 6, 0, Math.PI * 2);
    ctx.fill();
    // beak
    ctx.fillStyle = '#e8a33d';
    ctx.beginPath();
    ctx.moveTo(14, -19 + bob);
    ctx.lineTo(21, -17 + bob);
    ctx.lineTo(14, -15 + bob);
    ctx.closePath();
    ctx.fill();
    // eye
    ctx.fillStyle = '#1c1c1c';
    ctx.beginPath();
    ctx.arc(10, -19 + bob, 1.5, 0, Math.PI * 2);
    ctx.fill();
    // tail
    ctx.fillStyle = '#dfe4e8';
    ctx.beginPath();
    ctx.moveTo(-10, -8);
    ctx.lineTo(-19, -2);
    ctx.lineTo(-10, -3);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}
