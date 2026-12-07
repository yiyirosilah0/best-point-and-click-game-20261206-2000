// cursor.js — the cursor that says what answers back. Hovering a
// hotspot shows the verb and the name (Walk to, Look at, Take, Talk to,
// Open, Use); with an item selected it names the pairing instead
// ("Use oil can on lantern"). The label follows the mouse, so the
// player never has to guess what a click will do.
export function hotspotAt(hotspots, x, y) {
  for (let i = hotspots.length - 1; i >= 0; i--) {
    const h = hotspots[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

export function verbFor(hotspot, selectedItem, state) {
  if (selectedItem) {
    if (hotspot.useWith && hotspot.useWith.includes(selectedItem)) {
      return `Use ${itemName(selectedItem)} on ${hotspot.label}`;
    }
    return `Use ${itemName(selectedItem)} on ${hotspot.label}`;
  }
  switch (hotspot.verb) {
    case 'take':
      return `Take ${hotspot.label}`;
    case 'talk':
      return `Talk to ${hotspot.label}`;
    case 'open':
      return `Open ${hotspot.label}`;
    case 'look':
      return `Look at ${hotspot.label}`;
    case 'use':
      return `Use ${hotspot.label}`;
    case 'go':
      return `Go through ${hotspot.label}`;
    default:
      return hotspot.label;
  }
}

function itemName(id) {
  const names = {
    oil: 'oil can',
    flint: 'flint striker',
    fish: 'dried fish',
    key: 'brass key',
    lantern: 'lit hand-lantern',
  };
  return names[id] || id;
}

// The walk cursor: hovering empty floor says "Walk here".
export function groundVerb() {
  return 'Walk here';
}
