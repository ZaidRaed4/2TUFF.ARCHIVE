export const ITEMS = [
  { id: 'ps2-001', section: 'playstation', title: 'Game Title', note: 'PS2 • complete', price: 2400, kind: 'case', label: 'PlayStation 2', color: '#2546c8' },
  { id: 'ps1-001', section: 'playstation', title: 'Game Title', note: 'PS1 • complete', price: 3100, kind: 'case', label: 'PlayStation', color: '#c83d25' },
  { id: 'psp-001', section: 'playstation', title: 'Game Title', note: 'PSP • disc only', price: 950, kind: 'case', label: 'PSP', color: '#1f8a5b' },
  { id: 'ps3-001', section: 'playstation', title: 'Game Title', note: 'PS3 • complete', price: 1800, kind: 'case', label: 'PS3', color: '#6b3fc8' },
  { id: 'ps4-001', section: 'playstation', title: 'Game Title', note: 'PS4 • like new', price: 2200, kind: 'case', label: 'PS4', color: '#2a6bd0' },

  { id: 'xbx-001', section: 'xbox', title: 'Game Title', note: 'Xbox • complete', price: 1900, kind: 'case', label: 'XBOX', color: '#2f9e3a' },
  { id: 'xbx-002', section: 'xbox', title: 'Game Title', note: 'Xbox • no manual', price: 1200, kind: 'case', label: 'XBOX', color: '#d0742b' },
  { id: 'xbx-003', section: 'xbox', title: 'Game Title', note: 'Xbox • complete', price: 2750, kind: 'case', label: 'XBOX', color: '#2a6bd0' },
  { id: 'xbx-004', section: 'xbox', title: 'Game Title', note: 'Xbox • sealed', price: 6400, kind: 'case', label: 'XBOX', color: '#b02a52' },

  { id: 'con-001', section: 'consoles', title: 'Handheld', note: 'Works • light wear', price: 8900, kind: 'device' },
  { id: 'con-002', section: 'consoles', title: 'Console', note: 'Tested • cables', price: 14000, kind: 'device' },
  { id: 'con-003', section: 'consoles', title: 'Handheld', note: 'Screen mod', price: 12000, kind: 'device' },
  { id: 'con-004', section: 'consoles', title: 'Controller', note: 'Original', price: 2200, kind: 'device' },

  { id: 'crd-001', section: 'cards', title: 'Card Name', note: 'Near mint • sleeved', price: 4500, kind: 'card', color: '#7aa6d8' },
  { id: 'crd-002', section: 'cards', title: 'Card Name', note: 'Holo • played', price: 2800, kind: 'card', color: '#d87a7a' },
  { id: 'crd-003', section: 'cards', title: 'Card Name', note: '1st edition • graded', price: 31000, kind: 'card', color: '#8fc77a' },
  { id: 'crd-004', section: 'cards', title: 'Card Name', note: 'Mint', price: 1600, kind: 'card', color: '#c7a0e0' },

  { id: 'odd-001', section: 'odd-stuff', title: 'Thing', note: 'Works • rare', price: 1500, kind: 'device' },
  { id: 'odd-002', section: 'odd-stuff', title: 'Thing', note: 'Boxed', price: 3800, kind: 'device' },
  { id: 'odd-003', section: 'odd-stuff', title: 'Thing', note: 'As is', price: 700, kind: 'device' },
]

export function itemsInSection(slug) {
  return ITEMS.filter((item) => item.section === slug)
}
