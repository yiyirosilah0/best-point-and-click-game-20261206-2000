// rng.js — a tiny seeded random generator, so the starfield, rain and
// wood grain look the same on every run and every screenshot.
export function makeRng(seed) {
  let s = seed >>> 0;
  if (s === 0) s = 0x9e3779b9;
  return function next() {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    s >>>= 0;
    return s / 4294967296;
  };
}

// Pick a deterministic item from a list with a seeded rng.
export function pick(rng, list) {
  return list[Math.floor(rng() * list.length)];
}
