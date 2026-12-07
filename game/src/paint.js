// paint.js — small canvas helpers that give both scenes their painted
// look: layered gradients, soft glows, wood and stone texture, rain, and
// a vignette that pulls the eye to the focal point.
import { makeRng } from './rng.js';

export function verticalGradient(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

export function radialGlow(ctx, x, y, radius, color, alpha) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// A soft, warm lamp glow that breathes a little with time.
export function lampGlow(ctx, x, y, radius, time) {
  const breathe = 1 + Math.sin(time * 1.6) * 0.06;
  radialGlow(ctx, x, y, radius * breathe, 'rgba(255,196,110,0.85)', 0.55);
  radialGlow(ctx, x, y, radius * 0.45 * breathe, 'rgba(255,230,170,0.9)', 0.7);
}

export function vignette(ctx, w, h, strength = 0.35) {
  const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.42, w / 2, h / 2, Math.max(w, h) * 0.75);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, `rgba(8,6,14,${strength})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

// Wooden planks across a rect: base colour, darker seams, a few knots.
export function woodPlanks(ctx, x, y, w, h, base, seam, seed = 7) {
  const rng = makeRng(seed);
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  const plankH = 26;
  for (let py = y; py < y + h; py += plankH) {
    ctx.fillStyle = 'rgba(0,0,0,0.10)';
    ctx.fillRect(x, py + plankH - 2, w, 2);
    ctx.fillStyle = seam;
    ctx.fillRect(x, py + plankH - 1, w, 1);
    // grain streaks
    ctx.strokeStyle = 'rgba(0,0,0,0.08)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 4; i++) {
      const gy = py + 4 + rng() * (plankH - 8);
      ctx.beginPath();
      ctx.moveTo(x + rng() * 40, gy);
      ctx.bezierCurveTo(x + w * 0.3, gy + rng() * 4 - 2, x + w * 0.6, gy + rng() * 4 - 2, x + w, gy);
      ctx.stroke();
    }
    if (rng() < 0.5) {
      const kx = x + 30 + rng() * (w - 60);
      const ky = py + plankH / 2;
      ctx.strokeStyle = 'rgba(0,0,0,0.18)';
      ctx.beginPath();
      ctx.ellipse(kx, ky, 7, 4, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
}

// Rough stone blocks for a wall or a tower.
export function stoneBlocks(ctx, x, y, w, h, base, mortar, seed = 11) {
  const rng = makeRng(seed);
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  const bh = 34;
  const bw = 74;
  let row = 0;
  for (let py = y; py < y + h; py += bh, row++) {
    const offset = row % 2 === 0 ? 0 : bw / 2;
    for (let px = x - bw + offset; px < x + w; px += bw) {
      const shade = 0.9 + rng() * 0.2;
      ctx.fillStyle = `rgba(${Math.floor(96 * shade)},${Math.floor(92 * shade)},${Math.floor(104 * shade)},1)`;
      ctx.fillRect(px + 2, py + 2, bw - 4, bh - 4);
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      ctx.fillRect(px + 2, py + 2, bw - 4, 3);
    }
  }
  ctx.fillStyle = mortar;
  ctx.globalAlpha = 0.25;
  for (let py = y; py < y + h; py += bh) ctx.fillRect(x, py, w, 2);
  ctx.globalAlpha = 1;
}

// Deterministic speckles: dust, stars, or rain streaks.
export function speckles(ctx, rng, x, y, w, h, count, color, sizeMin, sizeMax, alpha = 0.5) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha;
  for (let i = 0; i < count; i++) {
    const s = sizeMin + rng() * (sizeMax - sizeMin);
    ctx.fillRect(x + rng() * w, y + rng() * h, s, s);
  }
  ctx.restore();
}

export function drawRain(ctx, drops, w, h) {
  ctx.save();
  ctx.strokeStyle = 'rgba(180,200,230,0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (const d of drops) {
    ctx.moveTo(d.x, d.y);
    ctx.lineTo(d.x - 3, d.y + 14);
  }
  ctx.stroke();
  ctx.restore();
}

// A simple lightning flash: a jagged bolt plus a sky wash.
export function drawBolt(ctx, x, yTop, yBottom, seed) {
  const rng = makeRng(seed);
  ctx.save();
  ctx.strokeStyle = 'rgba(230,238,255,0.9)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  let bx = x;
  let by = yTop;
  ctx.moveTo(bx, by);
  while (by < yBottom) {
    bx += (rng() - 0.5) * 46;
    by += 18 + rng() * 22;
    ctx.lineTo(bx, by);
  }
  ctx.stroke();
  ctx.strokeStyle = 'rgba(230,238,255,0.35)';
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.restore();
}
