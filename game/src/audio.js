// audio.js — every sound is synthesized live with WebAudio. No sound
// files, no network requests: a blip for clicks, a chime for pickups, a
// purr for the cat, a squawk for the gull, rain as filtered noise, and a
// soft arpeggio when the great lantern wakes.
let ctx = null;
let muted = false;
let rainNodes = null;

function audio() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function setMuted(value) {
  muted = value;
  if (muted) stopRain();
}

export function isMuted() {
  return muted;
}

function tone(freq, dur, type, gain, when = 0, slideTo = null) {
  if (muted) return;
  const ac = audio();
  const t = ac.currentTime + when;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo !== null) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

function noiseBurst(dur, gain, filterFreq, when = 0) {
  if (muted) return;
  const ac = audio();
  const t = ac.currentTime + when;
  const len = Math.floor(ac.sampleRate * dur);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource();
  src.buffer = buf;
  const filter = ac.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = filterFreq;
  const g = ac.createGain();
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(filter).connect(g).connect(ac.destination);
  src.start(t);
}

export const sfx = {
  click() {
    tone(720, 0.07, 'triangle', 0.08);
  },
  step() {
    noiseBurst(0.05, 0.05, 500);
  },
  pickup() {
    tone(660, 0.1, 'sine', 0.12);
    tone(990, 0.14, 'sine', 0.12, 0.08);
  },
  page() {
    noiseBurst(0.18, 0.06, 2400);
  },
  unlock() {
    tone(392, 0.09, 'square', 0.05);
    tone(523, 0.09, 'square', 0.05, 0.09);
    tone(659, 0.16, 'square', 0.05, 0.18);
  },
  meow() {
    tone(520, 0.28, 'sine', 0.1, 0, 760);
    tone(760, 0.18, 'sine', 0.07, 0.22, 420);
  },
  purr() {
    tone(90, 0.5, 'sawtooth', 0.04, 0, 70);
    tone(110, 0.5, 'sawtooth', 0.03, 0.1, 80);
  },
  squawk() {
    tone(1400, 0.09, 'square', 0.05, 0, 900);
    tone(1500, 0.11, 'square', 0.05, 0.1, 1000);
  },
  spark() {
    noiseBurst(0.08, 0.09, 5000);
    tone(1800, 0.05, 'square', 0.04);
  },
  ignite() {
    noiseBurst(0.7, 0.12, 900);
    tone(220, 0.6, 'sine', 0.06, 0.1, 440);
  },
  crank() {
    for (let i = 0; i < 5; i++) tone(180 + i * 30, 0.06, 'square', 0.04, i * 0.09);
  },
  thunder() {
    noiseBurst(1.4, 0.14, 220);
  },
  win() {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.35, 'sine', 0.1, i * 0.14));
  },
};

export function startRain() {
  if (muted || rainNodes) return;
  const ac = audio();
  const len = ac.sampleRate * 2;
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = ac.createBufferSource();
  src.buffer = buf;
  src.loop = true;
  const filter = ac.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 1400;
  filter.Q.value = 0.4;
  const g = ac.createGain();
  g.gain.value = 0.025;
  src.connect(filter).connect(g).connect(ac.destination);
  src.start();
  rainNodes = { src, g };
}

export function stopRain() {
  if (!rainNodes) return;
  try {
    rainNodes.src.stop();
  } catch {
    // already stopped
  }
  rainNodes = null;
}
