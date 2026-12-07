# The Lantern Below — a point and click adventure

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![make.fun · rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/yiyirosilah0/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![make.fun · reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/yiyirosilah0/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A complete original point and click adventure for the make.fun
"Make the best point and click game" bounty. Rain on the roof, a cold
lantern, and a fleet coming home in the dark — Mira, the keeper's
apprentice, has one night to light the great lantern.

## How it plays

- **Click to walk, click to do.** Click anywhere and Mira walks there.
  Click a thing and she walks to it first, then does the thing — looking,
  taking, talking, or using — so walking and using answer at once.
- **The cursor says what answers back.** Hovering a hotspot names the
  verb: Take the oil can, Talk to Pip, Use the crank wheel. With an
  inventory item selected it names the pairing instead.
- **Puzzles from the story.** The logbook says it plainly: the great
  lantern drinks oil, but wakes only to a lit flame, and the cage must
  come down to meet it. Oil the hand-lantern, strike it with the flint,
  and carry the flame out to the cliff.
- **An NPC who remembers.** Feed Pip the cat his dried fish and he
  remembers — he bats the brass key out from under the rug. The cliff
  gull remembers too: he watches the wick, and his advice changes once
  it is oiled.
- **Two painted scenes.** The keeper's cottage, warm against the storm;
  the cliff and the great lantern tower, cold and wide, with the sea
  below. Both are drawn on canvas with a clear focal point, and the
  characters read by silhouette: Mira in her red scarf, Pip the orange
  cat, the white gull.

## The night, in order

1. Take the oil can and the flint striker from the workbench.
2. Take the dried fish from the pantry and feed it to Pip — he
   reveals the brass key.
3. Oil the hand-lantern by the door, strike it with the flint, and
   take it, lit.
4. Unlock the cliff door and step out into the storm.
5. Oil the great wick, crank the lamp cage down, and light the wick
   with the hand-lantern.
6. Crank the cage back up and watch the light go out over the sea.

Sound is synthesized live with WebAudio — footsteps, pickup chimes,
Pip's purr, the gull's squawk, rain, thunder, and the ignition of the
great lantern. No sound files, no network requests: the game is plain
static files under `game/` and opens offline in desktop Chrome.

## Layout

- `main.ts` — the hand-in program: copies `game/` and `screenshots/`
  to `/output` and writes `dossier.json` with the vendored library.
- `game/index.html` — the page, the dialogue bar, and the inventory strip.
- `game/src/main.js` — the loop, the walking, the clicking, the story.
- `game/src/scenes.js` — the two painted scenes and their hotspots.
- `game/src/paint.js` — the painted look: gradients, wood, stone, rain, glow.
- `game/src/characters.js` — Mira, Pip, and the gull, drawn by silhouette.
- `game/src/dialogue.js` — the talking, and what the NPCs remember.
- `game/src/inventory.js` — the strip, the items, and their icons.
- `game/src/puzzles.js` — the story's locks and keys.
- `game/src/cursor.js` — the cursor that says what answers back.
- `game/src/audio.js` — every sound, synthesized.
- `game/src/rng.js` — seeded random for stars, rain, and grain.
- `screenshots/` — real renders of the game's own code.

All names, art, sounds and music are original, made for this entry.

## License

MIT — see `LICENSE`.
