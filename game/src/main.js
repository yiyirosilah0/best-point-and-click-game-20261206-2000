// main.js — the game itself: the loop, the walking, the clicking, and
// the story. Click a place and Mira walks there; click a thing and she
// walks to it first, then does the thing — walking and using answer at
// once. Dialogue types out below the scene; the inventory strip holds
// what she carries. ?shot=start|play|dialogue|end poses the game for
// screenshots, still rendering its own code.
import { state, resetState, useOn, lanternStatus, elapsedSeconds } from './puzzles.js';
import { inventory, hasItem, addItem, removeItem, renderInventory, ITEMS } from './inventory.js';
import { dialogue, say, sayMany, advanceDialogue, tickDialogue, dialogueActive, pipLines, gullLines } from './dialogue.js';
import { cottageHotspots, cliffHotspots, cottageLooks, cliffLooks, drawCottage, drawCliff } from './scenes.js';
import { hotspotAt, verbFor, groundVerb } from './cursor.js';
import { sfx, startRain, stopRain, setMuted, isMuted } from './audio.js';

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
const dlgEl = document.getElementById('dialogue');
const dlgSpeaker = document.getElementById('dlg-speaker');
const dlgText = document.getElementById('dlg-text');
const invEl = document.getElementById('inventory');
const labelEl = document.getElementById('hover-label');
const titleEl = document.getElementById('title-screen');
const endEl = document.getElementById('end-screen');
const endStats = document.getElementById('end-stats');
const muteBtn = document.getElementById('mute-btn');
const restartBtn = document.getElementById('restart-btn');

const game = {
  started: false,
  time: 0,
  lastTick: performance.now(),
  mira: { x: 620, y: 640, dir: 1, walking: false, target: null, afterArrive: null, stepTimer: 0 },
  hover: null,
  mouse: { x: 0, y: 0 },
  lightning: 0,
};

resetState();
state.startTime = performance.now();

function miraHome() {
  return state.scene === 'cottage' ? { x: 620, y: 640 } : { x: 420, y: 600 };
}

function hotspots() {
  state.hasLanternItem = hasItem('lantern');
  return state.scene === 'cottage' ? cottageHotspots(state) : cliffHotspots(state);
}

function looks() {
  return state.scene === 'cottage' ? cottageLooks : cliffLooks;
}

function walkTo(x, y, afterArrive) {
  const bounds = state.scene === 'cottage' ? { x0: 60, x1: 1240, y0: 575, y1: 700 } : { x0: 60, x1: 1240, y0: 500, y1: 690 };
  const tx = Math.max(bounds.x0, Math.min(bounds.x1, x));
  const ty = Math.max(bounds.y0, Math.min(bounds.y1, y));
  game.mira.target = { x: tx, y: ty };
  game.mira.afterArrive = afterArrive || null;
  game.mira.dir = tx >= game.mira.x ? 1 : -1;
  game.mira.walking = true;
}

function stopWalking() {
  game.mira.walking = false;
  game.mira.target = null;
  game.mira.afterArrive = null;
}

function arrive() {
  game.mira.walking = false;
  const fn = game.mira.afterArrive;
  game.mira.afterArrive = null;
  if (fn) fn();
}

function lookAt(id) {
  const line = looks()[id];
  if (line) say('Mira', line);
}

function takeItem(id, flag, line) {
  addItem(id);
  state[flag] = true;
  state.discoveries++;
  sfx.pickup();
  renderInventory(invEl);
  if (line) say('Mira', line);
}

function goToCliff() {
  state.scene = 'cliff';
  game.mira.x = 200;
  game.mira.y = 620;
  game.mira.dir = 1;
  stopWalking();
  startRain();
  say('Mira', 'The wind hits like a wall. There — the tower, dark against the storm.');
}

function actOn(hotspot) {
  const id = hotspot.id;
  const selected = inventory.selected;
  if (selected) {
    const result = useOn(selected, id);
    inventory.selected = null;
    if (result.ok && selected === 'fish' && id === 'pip') removeItem('fish');
    renderInventory(invEl);
    if (result.ok) {
      if (result.revealKey) sfx.meow();
      if (state.lanternLit && id === 'lantern') sfx.ignite();
      if (state.greatLit && id === 'wick') sfx.ignite();
      if (result.lines) sayMany(result.lines, afterDialogue);
    } else if (result.lines) {
      sayMany(result.lines);
    }
    return;
  }
  switch (hotspot.verb) {
    case 'take':
      if (id === 'oil') takeItem('oil', 'oilTaken', 'Oil can. Heavy, full, and smelling of old summers.');
      else if (id === 'flint') takeItem('flint', 'flintTaken', 'Flint and steel. One good knock and it throws sparks.');
      else if (id === 'fish') takeItem('fish', 'fishTaken', 'A dried herring. Pip will smell it from the rug.');
      else if (id === 'key') takeItem('key', 'keyTaken', 'The brass key. Warm from under the rug — it fits the cliff door.');
      else if (id === 'lantern') {
        addItem('lantern');
        state.discoveries++;
        sfx.pickup();
        renderInventory(invEl);
        say('Mira', 'The lit lantern, warm in my hand. A small sun to carry into the storm.');
      }
      break;
    case 'talk':
      if (id === 'pip') {
        sfx.meow();
        sayMany(pipLines(state), afterDialogue);
      } else if (id === 'gull') {
        sfx.squawk();
        sayMany(gullLines(state), afterDialogue);
      }
      break;
    case 'look':
      if (id === 'lantern' && state.lanternOiled && !state.lanternLit) {
        say('Mira', 'The hand-lantern, oiled and waiting. One spark from the flint and it will burn.');
      } else if (id === 'lantern' && state.lanternLit) {
        say('Mira', 'The hand-lantern burns steady and gold. A small sun to carry into the storm.');
      } else if (id === 'book') {
        if (!state.bookRead) {
          state.bookRead = true;
          state.discoveries++;
          sfx.page();
          sayMany([
            ['Mira', 'The keeper\u2019s logbook. "The great lantern drinks oil, but wakes only to a lit flame — and the cage must come down to meet it."'],
            ['Mira', 'So: oil the wick, light it with a flame, and crank the cage up after. Simple. Cold. Doable.'],
          ]);
        } else {
          say('Mira', '"Oil, flame, crank." I have it by heart now.');
        }
      } else if (id === 'window') {
        sfx.thunder();
        say('Mira', 'Rain hammers the glass. Out there the sea is black, and the fleet is coming home in it.');
      } else {
        lookAt(id);
      }
      break;
    case 'use':
      if (id === 'crank') {
        sfx.crank();
        const result = useOn(null, 'crank');
        if (result.lines) sayMany(result.lines, afterDialogue);
        if (state.won) {
          state.gullFlown = true;
          sfx.win();
        }
      }
      break;
    case 'go':
      if (id === 'door') {
        if (state.doorUnlocked) goToCliff();
        else say('Mira', 'Locked. The key is somewhere in this cottage — Pip probably knows where.');
      }
      break;
    default:
      lookAt(id);
  }
}

function afterDialogue() {
  if (state.won) showEnding();
}

function showEnding() {
  const mins = Math.floor(elapsedSeconds() / 60);
  const secs = elapsedSeconds() % 60;
  endStats.innerHTML = `The great lantern burns over a grey dawn sea.<br>` +
    `Time: ${mins}:${String(secs).padStart(2, '0')} &nbsp;·&nbsp; Discoveries: ${state.discoveries} &nbsp;·&nbsp; Pip fed: ${state.pipFed ? 'yes' : 'no'}`;
  endEl.classList.remove('hidden');
}

function canvasPos(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) * (canvas.width / r.width), y: (e.clientY - r.top) * (canvas.height / r.height) };
}

canvas.addEventListener('mousemove', (e) => {
  const p = canvasPos(e);
  game.mouse = p;
  const h = hotspotAt(hotspots(), p.x, p.y);
  game.hover = h;
  if (h) {
    labelEl.textContent = verbFor(h, inventory.selected, state);
    labelEl.style.left = `${e.clientX + 16}px`;
    labelEl.style.top = `${e.clientY + 14}px`;
    labelEl.classList.remove('hidden');
    canvas.style.cursor = 'pointer';
  } else {
    labelEl.textContent = groundVerb();
    labelEl.style.left = `${e.clientX + 16}px`;
    labelEl.style.top = `${e.clientY + 14}px`;
    labelEl.classList.remove('hidden');
    canvas.style.cursor = 'default';
  }
});

canvas.addEventListener('mouseleave', () => {
  game.hover = null;
  labelEl.classList.add('hidden');
});

canvas.addEventListener('click', (e) => {
  if (!game.started) return;
  if (dialogueActive()) {
    advanceDialogue();
    return;
  }
  sfx.click();
  const p = canvasPos(e);
  const h = hotspotAt(hotspots(), p.x, p.y);
  if (h) {
    walkTo(h.walk.x, h.walk.y, () => actOn(h));
  } else {
    inventory.selected = null;
    renderInventory(invEl);
    walkTo(p.x, p.y, null);
  }
});

dlgEl.addEventListener('click', () => {
  advanceDialogue();
  if (!dialogueActive() && state.won) showEnding();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    inventory.selected = null;
    renderInventory(invEl);
  }
  if (e.key === 'm' || e.key === 'M') toggleMute();
  if (e.key === 'r' || e.key === 'R') restart();
});

function toggleMute() {
  setMuted(!isMuted());
  muteBtn.textContent = isMuted() ? 'Sound: off' : 'Sound: on';
  if (isMuted()) stopRain();
  else if (state.scene === 'cliff') startRain();
}

muteBtn.addEventListener('click', toggleMute);

function restart() {
  resetState();
  inventory.items = [];
  inventory.selected = null;
  state.startTime = performance.now();
  game.mira.x = 620;
  game.mira.y = 640;
  game.mira.dir = 1;
  stopWalking();
  dialogue.queue.length = 0;
  dialogue.speaker = '';
  dialogue.full = '';
  dialogue.shown = '';
  dialogue.typing = false;
  endEl.classList.add('hidden');
  renderInventory(invEl);
  say('Mira', 'Rain on the roof, a cold lantern, and a fleet coming home in the dark. Time to work.');
}

restartBtn.addEventListener('click', restart);

document.getElementById('begin-btn').addEventListener('click', () => {
  titleEl.classList.add('hidden');
  game.started = true;
  startRain();
  sfx.pickup();
  say('Mira', 'Rain on the roof, a cold lantern, and a fleet coming home in the dark. Time to work.');
});

document.getElementById('again-btn').addEventListener('click', () => {
  endEl.classList.add('hidden');
  restart();
});

// ---------- screenshot posing (?shot=...) ----------

function poseShot(name) {
  game.started = true;
  titleEl.classList.add('hidden');
  if (name === 'start') {
    addItem('oil');
    addItem('flint');
    state.oilTaken = true;
    state.flintTaken = true;
    game.mira.x = 620;
    game.mira.y = 600;
    renderInventory(invEl);
    say('Mira', 'Rain on the roof, a cold lantern, and a fleet coming home in the dark. Time to work.');
  } else if (name === 'play') {
    state.scene = 'cliff';
    state.doorUnlocked = true;
    state.lanternLit = true;
    state.cageDown = true;
    state.wickOiled = true;
    addItem('lantern');
    addItem('key');
    game.mira.x = 700;
    game.mira.y = 580;
    game.mira.dir = 1;
    renderInventory(invEl);
    say('Gull', 'Kreh! (The gull nods at the oiled wick, approving. Now it only needs a flame.)');
  } else if (name === 'dialogue') {
    addItem('fish');
    addItem('oil');
    state.fishTaken = true;
    state.oilTaken = true;
    game.mira.x = 600;
    game.mira.y = 600;
    renderInventory(invEl);
    sayMany(pipLines(state));
  } else if (name === 'end') {
    state.scene = 'cliff';
    state.doorUnlocked = true;
    state.lanternLit = true;
    state.cageDown = false;
    state.wickOiled = true;
    state.greatLit = true;
    state.won = true;
    state.gullFlown = true;
    state.endTime = state.startTime + 214000;
    state.discoveries = 6;
    state.pipFed = true;
    addItem('lantern');
    addItem('key');
    game.mira.x = 700;
    game.mira.y = 580;
    renderInventory(invEl);
    showEnding();
  }
}

// ---------- the loop ----------

function frame(now) {
  const dt = Math.min(0.05, (now - game.lastTick) / 1000);
  game.lastTick = now;
  game.time += dt;
  tickDialogue();

  // Mira walks
  const m = game.mira;
  if (m.walking && m.target) {
    const dx = m.target.x - m.x;
    const dy = m.target.y - m.y;
    const dist = Math.hypot(dx, dy);
    const speed = 190;
    if (dist < 6) {
      m.x = m.target.x;
      m.y = m.target.y;
      arrive();
    } else {
      m.x += (dx / dist) * speed * dt;
      m.y += (dy / dist) * speed * dt;
      m.dir = dx >= 0 ? 1 : -1;
      m.stepTimer -= dt;
      if (m.stepTimer <= 0) {
        sfx.step();
        m.stepTimer = 0.34;
      }
    }
  }

  // paint the scene
  const s = { ...state, mira: m, hasLanternItem: hasItem('lantern') };
  if (state.scene === 'cottage') drawCottage(ctx, s, game.time);
  else drawCliff(ctx, s, game.time);

  // hover glow on the hotspot under the mouse
  if (game.hover && game.started && !dialogueActive()) {
    const h = game.hover;
    ctx.save();
    ctx.strokeStyle = 'rgba(255,220,140,0.85)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 5]);
    ctx.strokeRect(h.x, h.y, h.w, h.h);
    ctx.restore();
  }

  // dialogue bar
  if (dialogueActive()) {
    dlgEl.classList.remove('hidden');
    dlgSpeaker.textContent = dialogue.speaker;
    dlgText.textContent = dialogue.shown + (dialogue.typing ? ' ▌' : '  ▸');
  } else {
    dlgEl.classList.add('hidden');
  }

  requestAnimationFrame(frame);
}

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
renderInventory(invEl);
if (shot) poseShot(shot);
requestAnimationFrame(frame);

// Test hook: the playtest drives the real game through this.
window.__game = {
  state,
  inventory,
  mira: game.mira,
  hotspots,
  dialogueActive,
  started: () => game.started,
  clickAt(x, y) {
    const r = canvas.getBoundingClientRect();
    const cx = r.left + (x / canvas.width) * r.width;
    const cy = r.top + (y / canvas.height) * r.height;
    canvas.dispatchEvent(new MouseEvent('click', { clientX: cx, clientY: cy, bubbles: true }));
  },
};
