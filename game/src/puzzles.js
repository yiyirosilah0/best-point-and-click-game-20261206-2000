// puzzles.js — the story's locks and keys. Every puzzle is solved from
// the story, not by combining everything with everything: oil feeds a
// lamp, a fish buys a cat's help, a key opens a door, a lit flame wakes
// a dry wick. Wrong pairings answer in character, never in silence.
export const state = {
  scene: 'cottage',
  oilTaken: false,
  flintTaken: false,
  fishTaken: false,
  pipFed: false,
  keyTaken: false,
  lanternOiled: false,
  lanternLit: false,
  doorUnlocked: false,
  bookRead: false,
  wickOiled: false,
  cageDown: false,
  greatLit: false,
  won: false,
  gullFlown: false,
  startTime: 0,
  endTime: 0,
  discoveries: 0,
};

export function resetState() {
  Object.assign(state, {
    scene: 'cottage',
    oilTaken: false,
    flintTaken: false,
    fishTaken: false,
    pipFed: false,
    keyTaken: false,
    lanternOiled: false,
    lanternLit: false,
    doorUnlocked: false,
    bookRead: false,
    wickOiled: false,
    cageDown: false,
    greatLit: false,
    won: false,
    gullFlown: false,
    startTime: performance.now(),
    endTime: 0,
    discoveries: 0,
  });
}

export function elapsedSeconds() {
  const end = state.won && state.endTime ? state.endTime : performance.now();
  return Math.max(0, Math.round((end - state.startTime) / 1000));
}

// The lantern in the cottage can only burn once it is oiled, then struck.
export function lanternStatus() {
  if (state.lanternLit) return 'lit';
  if (state.lanternOiled) return 'oiled';
  return 'dry';
}

// Try to use an inventory item on a hotspot. Returns { ok, lines } where
// lines is an array of [speaker, text] to say, or null for no dialogue.
export function useOn(itemId, hotspotId) {
  const wrong = (line) => ({ ok: false, lines: [['Mira', line]] });

  if (hotspotId === 'pip' && itemId === 'fish') {
    if (state.pipFed) return wrong('Pip has had his fish. He is asleep, dreaming of more fish.');
    state.pipFed = true;
    state.discoveries++;
    return {
      ok: true,
      lines: [
        ['Mira', 'Here, you mercenary. One dried herring, as agreed.'],
        ['Pip', 'Mrrp! (Pip purrs, loud as a kettle — and bats something shiny out from under the rug.)'],
        ['Mira', 'A brass key! You clever, fish-bribed cat.'],
      ],
      revealKey: true,
    };
  }

  if (hotspotId === 'lantern' && itemId === 'oil') {
    if (state.lanternLit) return wrong('The lantern is already burning. No need to drown it.');
    if (state.lanternOiled) return wrong('The lantern is already oiled. It only needs a spark now.');
    state.lanternOiled = true;
    state.discoveries++;
    return { ok: true, lines: [['Mira', 'Oil in the reservoir. Now it only needs a spark.']] };
  }

  if (hotspotId === 'lantern' && itemId === 'flint') {
    if (state.lanternLit) return wrong('It is already lit, bright as a small sun.');
    if (!state.lanternOiled) {
      return wrong('The flint throws sparks, but the dry wick catches nothing. It needs oil first.');
    }
    state.lanternLit = true;
    state.discoveries++;
    return {
      ok: true,
      lines: [
        ['Mira', 'There. The flame takes — steady and gold.'],
        ['Mira', 'Now the door, and then the cliff. The fleet is out there in the dark.'],
      ],
    };
  }

  if (hotspotId === 'door' && itemId === 'key') {
    if (state.doorUnlocked) return wrong('The door is already unlocked.');
    state.doorUnlocked = true;
    return {
      ok: true,
      lines: [['Mira', 'The key turns with a click like a small bell. The cliff path is open.']],
    };
  }

  if (hotspotId === 'wick' && itemId === 'oil') {
    if (state.wickOiled) return wrong('The wick is already dark with oil.');
    state.wickOiled = true;
    state.discoveries++;
    return { ok: true, lines: [['Mira', 'Oil soaks into the great wick. Now it only needs a flame.']] };
  }

  if (hotspotId === 'wick' && itemId === 'lantern') {
    if (state.greatLit) return wrong('The great lantern is already burning.');
    if (!state.wickOiled) return wrong('The dry wick hisses at the flame and catches nothing. Oil first.');
    if (!state.cageDown) {
      return wrong('The cage is still up at the top of the tower — I can\u2019t reach the wick. The crank brings it down.');
    }
    state.greatLit = true;
    state.discoveries++;
    return {
      ok: true,
      lines: [
        ['Mira', 'Catch, catch — YES. The wick takes the flame!'],
        ['Mira', 'Now raise it. Crank the cage up, and let the light go out over the sea.'],
      ],
    };
  }

  if (hotspotId === 'crank' && !itemId) {
    if (state.greatLit && state.cageDown) {
      state.cageDown = false;
      state.won = true;
      state.endTime = performance.now();
      return {
        ok: true,
        lines: [
          ['Mira', 'Up she goes — the flame climbs the tower, and the light pours over the sea.'],
          ['Mira', 'Somewhere out there, the fleet turns toward home.'],
        ],
      };
    }
    if (state.greatLit) return wrong('The cage is already up, carrying the flame. The light is out there now.');
    state.cageDown = !state.cageDown;
    return {
      ok: true,
      lines: state.cageDown
        ? [['Mira', 'The cage rattles down its chain. Now the wick is in reach.']]
        : [['Mira', 'The cage rattles back up. The wick is out of reach again.']],
    };
  }

  if (hotspotId === 'lantern' && itemId === 'lantern') {
    return wrong('That is the lantern itself. It is already doing its job.');
  }

  if (hotspotId === 'gull' && itemId === 'fish') {
    return wrong('The gull eyes the fish, then you. "Kreh!" — he is not for sale. The cat was.');
  }

  if (hotspotId === 'crank' && itemId) {
    return wrong('The crank turns by hand, not with that.');
  }

  if (itemId === 'flint' && hotspotId === 'wick') {
    return wrong('Sparks alone will not wake this wick. It needs oil — and a real flame.');
  }

  return wrong('That doesn\u2019t work here. The story wants something else.');
}
