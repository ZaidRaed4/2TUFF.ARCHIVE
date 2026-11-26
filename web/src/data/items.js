const GAME = { region: 'NTSC-U' }

export const ITEMS = [
  { ...GAME, id: 'ps2-001', section: 'playstation', title: 'Game Title', note: 'PS2 • complete', price: 2400, kind: 'case', label: 'PlayStation 2', color: '#2546c8', model: 'ps2-dvd-case', platform: 'PS2', includes: 'Case, disc, manual', condition: 'Good • disc tested' },
  { ...GAME, id: 'ps1-001', section: 'playstation', title: 'Game Title', note: 'PS1 • complete', price: 3100, kind: 'case', label: 'PlayStation', color: '#c83d25', platform: 'PS1', includes: 'Case, disc, manual', condition: 'Very good • disc tested' },
  { ...GAME, id: 'psp-001', section: 'playstation', title: 'Game Title', note: 'PSP • disc only', price: 950, kind: 'case', label: 'PSP', color: '#1f8a5b', platform: 'PSP', includes: 'UMD only', condition: 'Good • tested' },
  { ...GAME, id: 'ps3-001', section: 'playstation', title: 'Game Title', note: 'PS3 • complete', price: 1800, kind: 'case', label: 'PS3', color: '#6b3fc8', platform: 'PS3', includes: 'Case, disc', condition: 'Good • disc tested' },
  { ...GAME, id: 'ps4-001', section: 'playstation', title: 'Game Title', note: 'PS4 • like new', price: 2200, kind: 'case', label: 'PS4', color: '#2a6bd0', platform: 'PS4', includes: 'Case, disc', condition: 'Like new' },

  { ...GAME, id: 'xbx-001', section: 'xbox', title: 'Game Title', note: 'Xbox • complete', price: 1900, kind: 'case', label: 'XBOX', color: '#2f9e3a', platform: 'Xbox', includes: 'Case, disc, manual', condition: 'Good • disc tested' },
  { ...GAME, id: 'xbx-002', section: 'xbox', title: 'Game Title', note: 'Xbox • no manual', price: 1200, kind: 'case', label: 'XBOX', color: '#d0742b', platform: 'Xbox', includes: 'Case, disc', condition: 'Fair • disc tested' },
  { ...GAME, id: 'xbx-003', section: 'xbox', title: 'Game Title', note: 'Xbox • complete', price: 2750, kind: 'case', label: 'XBOX', color: '#2a6bd0', platform: 'Xbox', includes: 'Case, disc, manual', condition: 'Very good • disc tested' },
  { ...GAME, id: 'xbx-004', section: 'xbox', title: 'Game Title', note: 'Xbox • sealed', price: 6400, kind: 'case', label: 'XBOX', color: '#b02a52', platform: 'Xbox', includes: 'Factory sealed', condition: 'Sealed' },

  { id: 'con-001', section: 'consoles', title: 'Handheld', note: 'Works • light wear', price: 8900, kind: 'device', platform: 'Handheld', includes: 'Console only', condition: 'Light wear • tested' },
  { id: 'con-002', section: 'consoles', title: 'Console', note: 'Tested • cables', price: 14000, kind: 'device', platform: 'Console', includes: 'Console, cables, 1 controller', condition: 'Good • tested' },
  { id: 'con-003', section: 'consoles', title: 'Handheld', note: 'Screen mod', price: 12000, kind: 'device', platform: 'Handheld', includes: 'Console only', condition: 'Modded screen • tested' },
  { id: 'con-004', section: 'consoles', title: 'Controller', note: 'Original', price: 2200, kind: 'device', platform: 'Controller', includes: 'Controller only', condition: 'Good • tested' },

  { id: 'crd-001', section: 'cards', title: 'Card Name', note: 'Near mint • sleeved', price: 4500, kind: 'card', color: '#7aa6d8', platform: 'Pokémon', includes: 'Card in sleeve', condition: 'Near mint' },
  { id: 'crd-002', section: 'cards', title: 'Card Name', note: 'Holo • played', price: 2800, kind: 'card', color: '#d87a7a', platform: 'Pokémon', includes: 'Card in sleeve', condition: 'Played' },
  { id: 'crd-003', section: 'cards', title: 'Card Name', note: '1st edition • graded', price: 31000, kind: 'card', color: '#8fc77a', platform: 'Pokémon', includes: 'Graded slab', condition: 'Graded' },
  { id: 'crd-004', section: 'cards', title: 'Card Name', note: 'Mint', price: 1600, kind: 'card', color: '#c7a0e0', platform: 'Pokémon', includes: 'Card in sleeve', condition: 'Mint' },

  { id: 'odd-001', section: 'odd-stuff', title: 'Thing', note: 'Works • rare', price: 1500, kind: 'device', platform: 'Misc', includes: 'Item only', condition: 'Works' },
  { id: 'odd-002', section: 'odd-stuff', title: 'Thing', note: 'Boxed', price: 3800, kind: 'device', platform: 'Misc', includes: 'Item, box', condition: 'Good' },
  { id: 'odd-003', section: 'odd-stuff', title: 'Thing', note: 'As is', price: 700, kind: 'device', platform: 'Misc', includes: 'Item only', condition: 'As is' },
]

export function itemsInSection(slug) {
  return ITEMS.filter((item) => item.section === slug)
}

export function findItem(id) {
  return ITEMS.find((item) => item.id === id)
}

export function neighborItem(item, step) {
  const list = itemsInSection(item.section)
  const index = list.findIndex((entry) => entry.id === item.id)
  return list[(index + step + list.length) % list.length]
}
