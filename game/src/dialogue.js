// dialogue.js — the talking. A queue of lines with a speaker, typed out
// letter by letter; a click hurries it along. NPCs remember what you
// did: Pip and the gull answer differently once you have fed them, oiled
// the wick, or lit the lantern, and Mira's own lines change as the
// story moves.
export const dialogue = {
  queue: [],
  speaker: '',
  full: '',
  shown: '',
  typing: false,
  onDone: null,
};

export function say(speaker, text, onDone = null) {
  dialogue.queue.push({ speaker, text, onDone });
  if (!dialogue.typing && dialogue.queue.length === 1) nextLine();
}

export function sayMany(lines, onDone = null) {
  for (const [speaker, text] of lines) dialogue.queue.push({ speaker, text, onDone: null });
  if (onDone) {
    const last = dialogue.queue[dialogue.queue.length - 1];
    if (last) last.onDone = onDone;
  }
  if (!dialogue.typing && dialogue.queue.length > 0) nextLine();
}

function nextLine() {
  const line = dialogue.queue[0];
  if (!line) {
    dialogue.speaker = '';
    dialogue.full = '';
    dialogue.shown = '';
    dialogue.typing = false;
    return;
  }
  dialogue.speaker = line.speaker;
  dialogue.full = line.text;
  dialogue.shown = '';
  dialogue.typing = true;
}

export function advanceDialogue() {
  if (dialogue.typing && dialogue.shown.length < dialogue.full.length) {
    dialogue.shown = dialogue.full;
    return;
  }
  const done = dialogue.queue.shift();
  if (done && done.onDone) done.onDone();
  nextLine();
}

export function tickDialogue() {
  if (!dialogue.typing) return;
  if (dialogue.shown.length < dialogue.full.length) {
    dialogue.shown = dialogue.full.slice(0, dialogue.shown.length + 2);
    if (dialogue.shown.length >= dialogue.full.length) dialogue.typing = false;
  }
}

export function dialogueActive() {
  return dialogue.queue.length > 0;
}

// ---- the story's lines. Pip remembers, the gull remembers. ----

export function pipLines(state) {
  if (state.pipFed && state.keyTaken) {
    return [
      ['Pip', 'Mrrp. (Pip is asleep by the fire, dreaming of fish. His job here is done.)'],
    ];
  }
  if (state.pipFed) {
    return [
      ['Pip', 'Mrrp! (Pip purrs, loud as a kettle — and bats something shiny out from under the rug.)'],
      ['Mira', 'A brass key! You clever, fish-bribed cat.'],
    ];
  }
  return [
    ['Pip', 'Mrrp. (Pip stares at you, then pointedly at the pantry cupboard.)'],
    ['Mira', 'You want the fish, don\u2019t you? Fine. A cat\u2019s help is never free.'],
  ];
}

export function gullLines(state) {
  if (state.greatLit) {
    return [['Gull', 'Kreh! (The gull wheels away into the dawn, shouting the news to the sea.)']];
  }
  if (state.wickOiled) {
    return [
      ['Gull', 'Kreh! (The gull nods at the oiled wick, approving. Now it only needs a flame — and the cage down to reach it.)'],
      ['Mira', 'He\u2019s right. Flame to the wick, then crank the cage up.'],
    ];
  }
  return [
    ['Gull', 'Kreh! Kreh! (The gull eyes the dark lantern, then you, then the lantern again.)'],
    ['Mira', 'He says the wick is dry. Oil first, then flame — and the crank brings the cage down to reach it.'],
  ];
}
