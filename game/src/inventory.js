// inventory.js — the strip at the bottom of the screen: what Mira
// carries, what is selected, and the item icons (small inline SVGs, so
// nothing is fetched). Using an item on a hotspot is how the puzzles
// are solved; a wrong pairing gets a story answer, not silence.
export const ITEMS = {
  oil: {
    id: 'oil',
    name: 'Oil can',
    blurb: 'Lamp oil, plenty left. Smells of the sea and old summers.',
    svg: `<svg viewBox="0 0 48 48" width="40" height="40"><rect x="10" y="18" width="26" height="22" rx="4" fill="#8a6d3b" stroke="#5d4a26" stroke-width="2"/><path d="M30 14 L40 6 L44 10 L36 18 Z" fill="#8a6d3b" stroke="#5d4a26" stroke-width="2"/><path d="M12 18 h10 v-6 a4 4 0 0 1 8 0 v6" fill="none" stroke="#5d4a26" stroke-width="3"/><circle cx="18" cy="30" r="5" fill="#d9b45b" stroke="#5d4a26" stroke-width="2"/></svg>`,
  },
  flint: {
    id: 'flint',
    name: 'Flint striker',
    blurb: 'A flint and a steel striker. One good knock and it throws sparks.',
    svg: `<svg viewBox="0 0 48 48" width="40" height="40"><path d="M12 34 L28 12 L40 22 L24 42 Z" fill="#7a7d84" stroke="#4a4d52" stroke-width="2"/><path d="M16 32 L30 16" stroke="#c9ccd2" stroke-width="2"/><path d="M8 40 h30" stroke="#4a4d52" stroke-width="4" stroke-linecap="round"/></svg>`,
  },
  fish: {
    id: 'fish',
    name: 'Dried fish',
    blurb: 'A dried herring from the pantry. Pip can smell it from the rug.',
    svg: `<svg viewBox="0 0 48 48" width="40" height="40"><path d="M8 24 Q20 12 34 24 Q20 36 8 24 Z" fill="#c9a06a" stroke="#8a6d3b" stroke-width="2"/><path d="M34 24 L44 14 L44 34 Z" fill="#c9a06a" stroke="#8a6d3b" stroke-width="2"/><circle cx="15" cy="22" r="2.5" fill="#3a2c18"/><path d="M20 18 q3 6 0 12" stroke="#8a6d3b" stroke-width="2" fill="none"/></svg>`,
  },
  key: {
    id: 'key',
    name: 'Brass key',
    blurb: 'A small brass key, warm from under the rug. It fits the cottage door.',
    svg: `<svg viewBox="0 0 48 48" width="40" height="40"><circle cx="16" cy="16" r="8" fill="none" stroke="#d9b45b" stroke-width="4"/><path d="M22 22 L38 38" stroke="#d9b45b" stroke-width="4" stroke-linecap="round"/><path d="M32 32 l4 4 M36 28 l4 4" stroke="#d9b45b" stroke-width="3" stroke-linecap="round"/></svg>`,
  },
  lantern: {
    id: 'lantern',
    name: 'Lit hand-lantern',
    blurb: 'The brass hand-lantern, oiled and burning steady. A small sun.',
    svg: `<svg viewBox="0 0 48 48" width="40" height="40"><path d="M18 6 h12" stroke="#5d4a26" stroke-width="3" stroke-linecap="round"/><path d="M14 12 h20 l3 26 a4 4 0 0 1 -4 4 h-18 a4 4 0 0 1 -4 -4 Z" fill="#e8c96a" stroke="#5d4a26" stroke-width="2"/><circle cx="24" cy="26" r="7" fill="#fff3c4"/><path d="M18 12 v-4 M30 12 v-4" stroke="#5d4a26" stroke-width="2"/></svg>`,
  },
};

export const inventory = {
  items: [],
  selected: null,
};

export function hasItem(id) {
  return inventory.items.includes(id);
}

export function addItem(id) {
  if (!hasItem(id)) inventory.items.push(id);
}

export function removeItem(id) {
  inventory.items = inventory.items.filter((i) => i !== id);
  if (inventory.selected === id) inventory.selected = null;
}

export function selectItem(id) {
  inventory.selected = inventory.selected === id ? null : id;
}

export function renderInventory(el) {
  el.innerHTML = '';
  if (inventory.items.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'inv-empty';
    empty.textContent = 'Pockets empty — click things in the scene to pick them up.';
    el.appendChild(empty);
    return;
  }
  for (const id of inventory.items) {
    const item = ITEMS[id];
    const slot = document.createElement('button');
    slot.className = 'inv-slot' + (inventory.selected === id ? ' selected' : '');
    slot.innerHTML = item.svg + `<span>${item.name}</span>`;
    slot.title = item.blurb;
    slot.addEventListener('click', () => {
      selectItem(id);
      renderInventory(el);
    });
    el.appendChild(slot);
  }
}
