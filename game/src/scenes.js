// scenes.js — the two painted places and everything in them you can
// click. Each hotspot has a rect, a verb, a label, a place for Mira to
// walk to, and a look line worth reading. The cottage is warm and
// close; the cliff is cold and wide, with the tower as its focal point.
import { makeRng } from './rng.js';
import { drawRain, drawBolt, lampGlow, radialGlow, speckles, stoneBlocks, verticalGradient, vignette, woodPlanks } from './paint.js';
import { drawGull, drawMira, drawPip } from './characters.js';

// ---------- the keeper's cottage (scene A) ----------

export function drawCottage(ctx, s, time) {
  const W = 1280;
  const H = 720;
  // plaster wall, warm
  verticalGradient(ctx, 0, 0, W, 560, [[0, '#6b4a33'], [0.6, '#7d5a40'], [1, '#5d4028']]);
  // wainscot
  woodPlanks(ctx, 0, 470, W, 90, '#4a3220', '#33200f', 21);
  // floor
  woodPlanks(ctx, 0, 560, W, 160, '#5a3d24', '#3c2712', 33);
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.fillRect(0, 556, W, 4);

  // round storm window
  ctx.save();
  ctx.beginPath();
  ctx.arc(880, 190, 105, 0, Math.PI * 2);
  ctx.clip();
  verticalGradient(ctx, 775, 85, 210, 210, [[0, '#1c2438'], [0.6, '#2c3a55'], [1, '#3d4f6e']]);
  // sea through the window
  ctx.fillStyle = '#22344f';
  ctx.beginPath();
  ctx.moveTo(775, 210);
  ctx.quadraticCurveTo(880, 190, 985, 212);
  ctx.lineTo(985, 295);
  ctx.lineTo(775, 295);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(200,220,240,0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(800, 250);
  ctx.quadraticCurveTo(880, 240, 960, 252);
  ctx.stroke();
  // rain on the glass
  const rng = makeRng(99);
  ctx.strokeStyle = 'rgba(200,220,245,0.35)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 14; i++) {
    const rx = 790 + rng() * 180;
    const ry = 100 + rng() * 120;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 2, ry + 12 + rng() * 10);
    ctx.stroke();
  }
  ctx.restore();
  // window frame
  ctx.strokeStyle = '#3a2812';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(880, 190, 105, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(880, 85);
  ctx.lineTo(880, 295);
  ctx.moveTo(775, 190);
  ctx.lineTo(985, 190);
  ctx.stroke();

  // pantry cupboard, left wall
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(40, 150, 140, 230);
  ctx.fillStyle = '#5d4028';
  ctx.fillRect(48, 158, 124, 214);
  ctx.strokeStyle = '#33200f';
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 158, 124, 214);
  ctx.beginPath();
  ctx.moveTo(110, 158);
  ctx.lineTo(110, 372);
  ctx.stroke();
  ctx.fillStyle = '#d9b45b';
  ctx.beginPath();
  ctx.arc(100, 270, 4, 0, Math.PI * 2);
  ctx.arc(122, 270, 4, 0, Math.PI * 2);
  ctx.fill();
  // a fish tail sticking out of the cupboard crack
  ctx.fillStyle = '#c9a06a';
  ctx.beginPath();
  ctx.moveTo(104, 372);
  ctx.lineTo(116, 372);
  ctx.lineTo(110, 388);
  ctx.closePath();
  ctx.fill();

  // shelf with jars, top centre
  ctx.fillStyle = '#3a2812';
  ctx.fillRect(500, 140, 300, 12);
  const jarColors = ['#7a9a6b', '#a08a5a', '#6b7a9a', '#9a6b5a'];
  jarColors.forEach((c, i) => {
    const jx = 520 + i * 68;
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(jx, 140);
    ctx.lineTo(jx + 8, 100);
    ctx.lineTo(jx + 40, 100);
    ctx.lineTo(jx + 48, 140);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.fillRect(jx + 12, 108, 6, 24);
  });

  // workbench, left
  woodPlanks(ctx, 220, 430, 260, 130, '#6b4a2c', '#4a3018', 41);
  ctx.fillStyle = '#3a2812';
  ctx.fillRect(230, 560, 14, 60);
  ctx.fillRect(456, 560, 14, 60);
  // tools on the bench
  ctx.strokeStyle = '#2c2c2c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(300, 425);
  ctx.lineTo(340, 410);
  ctx.stroke();
  ctx.fillStyle = '#8a8d94';
  ctx.fillRect(336, 404, 14, 8);
  // oil can on the bench
  if (!s.oilTaken) {
    ctx.fillStyle = '#8a6d3b';
    ctx.beginPath();
    ctx.roundRect(246, 392, 44, 38, 5);
    ctx.fill();
    ctx.strokeStyle = '#5d4a26';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(284, 398);
    ctx.lineTo(302, 384);
    ctx.lineTo(306, 390);
    ctx.lineTo(290, 404);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#d9b45b';
    ctx.beginPath();
    ctx.arc(262, 410, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  // flint striker on the bench
  if (!s.flintTaken) {
    ctx.fillStyle = '#7a7d84';
    ctx.beginPath();
    ctx.moveTo(376, 428);
    ctx.lineTo(396, 404);
    ctx.lineTo(410, 414);
    ctx.lineTo(392, 432);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#4a4d52';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // table with the logbook, centre
  ctx.fillStyle = '#4a3220';
  ctx.beginPath();
  ctx.roundRect(560, 470, 200, 18, 6);
  ctx.fill();
  ctx.fillRect(580, 488, 12, 72);
  ctx.fillRect(728, 488, 12, 72);
  if (!s.bookRead) {
    ctx.fillStyle = '#8a2f23';
    ctx.beginPath();
    ctx.roundRect(636, 442, 68, 30, 3);
    ctx.fill();
    ctx.fillStyle = '#e8dcc0';
    ctx.fillRect(668, 442, 4, 30);
    ctx.fillStyle = 'rgba(232,220,192,0.8)';
    ctx.font = '11px Georgia, serif';
    ctx.fillText('LOG', 646, 461);
  }

  // rug
  ctx.fillStyle = '#7a2f28';
  ctx.beginPath();
  ctx.ellipse(700, 640, 150, 42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d9b45b';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(700, 640, 132, 34, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(700, 640, 100, 24, 0, 0, Math.PI * 2);
  ctx.stroke();

  // the brass key, revealed under the rug once Pip is fed
  if (s.pipFed && !s.keyTaken) {
    const glint = 0.5 + Math.sin(time * 3) * 0.5;
    ctx.save();
    ctx.globalAlpha = 0.6 + glint * 0.4;
    ctx.fillStyle = '#d9b45b';
    ctx.beginPath();
    ctx.arc(758, 652, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(758, 650, 16, 4);
    ctx.restore();
  }

  // door, right, with the hand-lantern hanging beside it
  ctx.fillStyle = '#2c1e10';
  ctx.fillRect(1060, 230, 180, 330);
  woodPlanks(ctx, 1072, 242, 156, 306, '#5d4028', '#3c2712', 55);
  ctx.fillStyle = '#d9b45b';
  ctx.beginPath();
  ctx.arc(1212, 400, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.fillRect(1072, 242, 156, 10);
  if (s.doorUnlocked) {
    // door stands open: dark cliff wind beyond
    ctx.fillStyle = '#101826';
    ctx.fillRect(1072, 242, 60, 306);
    ctx.fillStyle = '#2c3a55';
    ctx.beginPath();
    ctx.moveTo(1072, 400);
    ctx.quadraticCurveTo(1100, 380, 1132, 400);
    ctx.lineTo(1132, 548);
    ctx.lineTo(1072, 548);
    ctx.closePath();
    ctx.fill();
  }
  // hand-lantern by the door: it stays on its hook until Mira takes it lit
  const lx = 1028;
  ctx.strokeStyle = '#3a2812';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(lx, 232);
  ctx.lineTo(lx, 246);
  ctx.stroke();
  if (!(s.lanternLit && s.hasLanternItem)) {
    ctx.fillStyle = s.lanternLit ? '#e8c96a' : '#8a6d3b';
    ctx.beginPath();
    ctx.roundRect(lx - 16, 246, 32, 44, 5);
    ctx.fill();
    ctx.strokeStyle = '#5d4a26';
    ctx.lineWidth = 2;
    ctx.stroke();
    if (s.lanternLit) {
      ctx.fillStyle = '#fff3c4';
      ctx.beginPath();
      ctx.arc(lx, 268, 9, 0, Math.PI * 2);
      ctx.fill();
      lampGlow(ctx, lx, 268, 150, time);
    } else if (s.lanternOiled) {
      ctx.fillStyle = 'rgba(217,180,91,0.5)';
      ctx.beginPath();
      ctx.arc(lx, 268, 7, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Mira
  drawMira(ctx, s.mira.x, s.mira.y, s.mira.dir, s.mira.walking, time);
  // Pip on the rug
  drawPip(ctx, 700, 628, s.pipFed && s.keyTaken, time);

  vignette(ctx, W, H, 0.3);
}

// ---------- cottage hotspots ----------

export function cottageHotspots(s) {
  const list = [
    { id: 'oil', x: 236, y: 378, w: 76, h: 56, verb: 'take', label: 'Oil can', walk: { x: 300, y: 545 }, useWith: [] },
    { id: 'flint', x: 368, y: 396, w: 52, h: 42, verb: 'take', label: 'Flint striker', walk: { x: 400, y: 545 }, useWith: [] },
    { id: 'fish', x: 44, y: 154, w: 132, h: 226, verb: 'take', label: 'Dried fish', walk: { x: 160, y: 430 }, useWith: [] },
    { id: 'pip', x: 660, y: 586, w: 92, h: 72, verb: 'talk', label: 'Pip', walk: { x: 700, y: 560 }, useWith: ['fish'] },
    { id: 'book', x: 628, y: 436, w: 84, h: 40, verb: 'look', label: 'Keeper\u2019s logbook', walk: { x: 668, y: 540 }, useWith: [] },
    { id: 'lantern', x: 1004, y: 228, w: 48, h: 70, verb: s.lanternLit ? 'take' : 'look', label: s.lanternLit ? 'Lit hand-lantern' : 'Hand-lantern', walk: { x: 1028, y: 500 }, useWith: ['oil', 'flint'] },
    { id: 'door', x: 1060, y: 230, w: 180, h: 330, verb: 'go', label: 'Cliff door', walk: { x: 1150, y: 520 }, useWith: ['key'] },
    { id: 'window', x: 775, y: 85, w: 210, h: 210, verb: 'look', label: 'Storm window', walk: { x: 880, y: 430 }, useWith: [] },
  ];
  if (s.oilTaken) list.splice(list.findIndex((h) => h.id === 'oil'), 1);
  if (s.flintTaken) list.splice(list.findIndex((h) => h.id === 'flint'), 1);
  if (s.fishTaken) list.splice(list.findIndex((h) => h.id === 'fish'), 1);
  if (s.lanternLit && s.hasLanternItem) list.splice(list.findIndex((h) => h.id === 'lantern'), 1);
  if (s.pipFed && !s.keyTaken) {
    list.push({ id: 'key', x: 742, y: 636, w: 40, h: 32, verb: 'take', label: 'Brass key', walk: { x: 760, y: 590 }, useWith: [] });
  }
  return list;
}

export const cottageLooks = {
  oil: 'Lamp oil, pressed from last summer\u2019s catch. The keeper always kept a full can by the bench.',
  flint: 'Flint and steel. One good knock and it throws a spark bright enough to wake a wick.',
  fish: 'The pantry. Dried herring, hard as a board — and Pip\u2019s favourite thing in the world.',
  pip: 'Pip, the lighthouse cat. He has run this cottage longer than I have, and he knows it.',
  book: 'The keeper\u2019s logbook. "The great lantern drinks oil, but wakes only to a lit flame — and the cage must come down to meet it."',
  lantern: 'The brass hand-lantern. Empty and cold — but a lit flame in it could wake anything.',
  door: 'The cliff door. Locked against the storm. Beyond it, the path to the great lantern.',
  window: 'Rain hammers the glass. Out there the sea is black, and the fleet is coming home in it.',
  key: 'A small brass key, warm from under the rug. It fits the cottage door.',
};

// ---------- the cliff and the great lantern (scene B) ----------

export function drawCliff(ctx, s, time) {
  const W = 1280;
  const H = 720;
  const dawn = s.won ? 1 : s.greatLit ? 0.45 : 0;
  // storm sky, breaking toward dawn when the light wakes
  verticalGradient(ctx, 0, 0, W, 470, [
    [0, dawn > 0.5 ? '#7a6a8a' : '#141a2c'],
    [0.55, dawn > 0.5 ? '#b98a6a' : '#232f4a'],
    [1, dawn > 0.5 ? '#e8b07a' : '#31405e'],
  ]);
  // stars, thinning as dawn comes
  const starRng = makeRng(5);
  ctx.save();
  ctx.globalAlpha = 1 - dawn * 0.8;
  for (let i = 0; i < 90; i++) {
    const sx = starRng() * W;
    const sy = starRng() * 260;
    const tw = 0.4 + Math.abs(Math.sin(time * 2 + i)) * 0.6;
    ctx.globalAlpha = tw * (1 - dawn * 0.8);
    ctx.fillStyle = '#e8ecf4';
    ctx.fillRect(sx, sy, 2, 2);
  }
  ctx.restore();
  // storm clouds
  ctx.fillStyle = dawn > 0.5 ? 'rgba(120,100,120,0.55)' : 'rgba(10,12,24,0.55)';
  for (let i = 0; i < 6; i++) {
    const cx = 80 + i * 210 + Math.sin(time * 0.15 + i) * 12;
    ctx.beginPath();
    ctx.ellipse(cx, 70 + (i % 3) * 42, 190, 42, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // lightning, now and then, while the storm still owns the sky
  if (!s.won && Math.sin(time * 0.7) > 0.985) {
    drawBolt(ctx, 200 + Math.sin(time * 3) * 60, 0, 220, Math.floor(time));
    radialGlow(ctx, 640, 120, 500, 'rgba(200,215,255,0.5)', 0.35);
  }
  // the sea
  verticalGradient(ctx, 0, 460, W, 260, [
    [0, dawn > 0.5 ? '#c98a5a' : '#1d2c46'],
    [0.4, dawn > 0.5 ? '#8a5a4a' : '#16233a'],
    [1, '#0c1424'],
  ]);
  ctx.strokeStyle = 'rgba(190,210,235,0.25)';
  ctx.lineWidth = 2;
  for (let r = 0; r < 5; r++) {
    const wy = 490 + r * 42;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 32) {
      const yy = wy + Math.sin(x * 0.02 + time * 1.4 + r * 2) * 5;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // the light's road on the water once the lantern burns
  if (s.greatLit) {
    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath();
    ctx.moveTo(920, 470);
    ctx.lineTo(1080, 470);
    ctx.lineTo(1240, 720);
    ctx.lineTo(760, 720);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // cliff path, rising to the tower
  ctx.fillStyle = '#3d3a33';
  ctx.beginPath();
  ctx.moveTo(0, 720);
  ctx.lineTo(0, 640);
  ctx.quadraticCurveTo(420, 560, 860, 500);
  ctx.lineTo(1080, 500);
  ctx.lineTo(1080, 720);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#4a463c';
  ctx.beginPath();
  ctx.moveTo(0, 660);
  ctx.quadraticCurveTo(420, 580, 860, 520);
  ctx.lineTo(1080, 520);
  ctx.lineTo(1080, 560);
  ctx.quadraticCurveTo(420, 620, 0, 700);
  ctx.closePath();
  ctx.fill();
  // grass tufts and rocks
  const tuftRng = makeRng(17);
  ctx.strokeStyle = '#5a6b3f';
  ctx.lineWidth = 2;
  for (let i = 0; i < 26; i++) {
    const tx = tuftRng() * 1000;
    const ty = 520 + tuftRng() * 160 - (tx / 1000) * 60;
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(tx - 4, ty - 12);
    ctx.moveTo(tx, ty);
    ctx.lineTo(tx + 4, ty - 14);
    ctx.stroke();
  }
  ctx.fillStyle = '#55524a';
  for (let i = 0; i < 8; i++) {
    const rx = 60 + tuftRng() * 900;
    const ry = 560 + tuftRng() * 120;
    ctx.beginPath();
    ctx.ellipse(rx, ry, 14 + tuftRng() * 14, 8 + tuftRng() * 6, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // storage hut with storm shutters
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(120, 400, 170, 120);
  ctx.fillStyle = '#5d4028';
  ctx.beginPath();
  ctx.moveTo(100, 404);
  ctx.lineTo(205, 350);
  ctx.lineTo(310, 404);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#3a2812';
  ctx.fillRect(150, 430, 110, 80);
  ctx.strokeStyle = '#d9b45b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(150, 470);
  ctx.lineTo(260, 470);
  ctx.moveTo(205, 430);
  ctx.lineTo(205, 510);
  ctx.stroke();

  // the great lantern tower — the focal point
  const tx = 900;
  const tw = 190;
  stoneBlocks(ctx, tx, 90, tw, 420, '#5a5660', '#3a3844', 23);
  // taper: darker sides
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath();
  ctx.moveTo(tx, 90);
  ctx.lineTo(tx + 26, 90);
  ctx.lineTo(tx + 14, 510);
  ctx.lineTo(tx, 510);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(tx + tw, 90);
  ctx.lineTo(tx + tw - 26, 90);
  ctx.lineTo(tx + tw - 14, 510);
  ctx.lineTo(tx + tw, 510);
  ctx.closePath();
  ctx.fill();
  // gallery rail near the top
  ctx.fillStyle = '#2c2a33';
  ctx.fillRect(tx - 8, 150, tw + 16, 10);
  for (let i = 0; i < 12; i++) ctx.fillRect(tx + i * 16, 128, 3, 24);
  // the lamp cage: up at the top, or down at the base on its chain
  const cageY = s.cageDown ? 400 : 96;
  const cageX = tx + 55;
  ctx.strokeStyle = '#2c2a33';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(tx + tw / 2, 90);
  ctx.lineTo(tx + tw / 2, cageY);
  ctx.stroke();
  ctx.fillStyle = s.greatLit ? '#ffe9a8' : '#20242e';
  ctx.beginPath();
  ctx.roundRect(cageX, cageY, 80, 56, 6);
  ctx.fill();
  ctx.strokeStyle = '#d9b45b';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cageX - 6, cageY);
  ctx.lineTo(cageX + 86, cageY);
  ctx.lineTo(cageX + 70, cageY - 16);
  ctx.lineTo(cageX + 10, cageY - 16);
  ctx.closePath();
  ctx.fillStyle = '#2c2a33';
  ctx.fill();
  if (s.greatLit) {
    ctx.fillStyle = '#fff6cf';
    ctx.beginPath();
    ctx.arc(cageX + 40, cageY + 28, 12, 0, Math.PI * 2);
    ctx.fill();
    lampGlow(ctx, cageX + 40, cageY + 28, 320, time);
    // the beam, sweeping the sea
    ctx.save();
    ctx.globalAlpha = 0.4;
    const sweep = Math.sin(time * 0.5) * 0.35;
    ctx.fillStyle = '#ffdf8a';
    ctx.beginPath();
    ctx.moveTo(cageX + 40, cageY + 28);
    ctx.lineTo(cageX + 40 + Math.cos(sweep - 0.5) * 900, cageY + 28 + Math.sin(sweep - 0.5) * 900);
    ctx.lineTo(cageX + 40 + Math.cos(sweep + 0.5) * 900, cageY + 28 + Math.sin(sweep + 0.5) * 900);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  } else if (s.wickOiled) {
    ctx.fillStyle = 'rgba(120,90,40,0.8)';
    ctx.beginPath();
    ctx.arc(cageX + 40, cageY + 28, 8, 0, Math.PI * 2);
    ctx.fill();
  }
  // crank wheel at the tower base
  const cx = 862;
  const cy = 470;
  ctx.strokeStyle = '#3a2c18';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, cy, 26, 0, Math.PI * 2);
  ctx.stroke();
  const rot = s.cageDown ? time * 0.4 : 0.6;
  for (let i = 0; i < 4; i++) {
    const a = rot + (i * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * 26, cy + Math.sin(a) * 26);
    ctx.stroke();
  }
  ctx.fillStyle = '#5d4a26';
  ctx.beginPath();
  ctx.arc(cx, cy, 6, 0, Math.PI * 2);
  ctx.fill();

  // the gull on its post
  drawGull(ctx, 300, 430, time, s.gullFlown);
  // Mira
  drawMira(ctx, s.mira.x, s.mira.y, s.mira.dir, s.mira.walking, time);

  // rain over everything
  const rain = [];
  const rainRng = makeRng(Math.floor(time * 30) % 97 + 3);
  for (let i = 0; i < 60; i++) rain.push({ x: rainRng() * W, y: rainRng() * H });
  drawRain(ctx, rain, W, H);

  vignette(ctx, W, H, s.won ? 0.15 : 0.32);
}

// ---------- cliff hotspots ----------

export function cliffHotspots(s) {
  const cageY = s.cageDown ? 400 : 96;
  const list = [
    { id: 'tower', x: 900, y: 90, w: 190, h: 420, verb: 'look', label: 'Great lantern', walk: { x: 980, y: 540 }, useWith: [] },
    { id: 'wick', x: 955, y: cageY, w: 80, h: 56, verb: 'look', label: 'Lamp wick', walk: { x: 990, y: 520 }, useWith: ['oil', 'lantern'] },
    { id: 'crank', x: 828, y: 436, w: 68, h: 72, verb: 'use', label: 'Crank wheel', walk: { x: 860, y: 530 }, useWith: [] },
    { id: 'gull', x: 272, y: 384, w: 64, h: 76, verb: 'talk', label: 'Cliff gull', walk: { x: 320, y: 500 }, useWith: ['fish'] },
    { id: 'shutters', x: 140, y: 420, w: 130, h: 90, verb: 'look', label: 'Storm shutters', walk: { x: 205, y: 540 }, useWith: [] },
  ];
  return list;
}

export const cliffLooks = {
  tower: 'The great lantern, dark as a held breath. Its cage hangs at the top of the tower — the crank brings it down to meet a flame.',
  wick: 'The great wick. Dry as bone — it will drink oil, and only a real flame will wake it.',
  crank: 'The crank wheel, cold iron. One good turn brings the lamp cage down on its chain.',
  gull: 'A cliff gull, white as the foam. He has watched this tower longer than I have — and he has opinions.',
  shutters: 'The storage hut, shutters barred against the storm. Rope, spare glass, and the smell of tar.',
};
