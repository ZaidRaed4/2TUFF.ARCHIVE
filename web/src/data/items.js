export const LABELS = [
  { slug: 'featured', name: 'Featured' },
  { slug: 'cool-find', name: 'Cool Find' },
  { slug: 'hot', name: 'Hot!' },
  { slug: 'editors-pick', name: "Editor's Pick" },
  { slug: 'classic', name: 'Classic!' },
  { slug: 'rare', name: 'Rare' },
  { slug: 'new-in', name: 'New In' },
]

export const ITEMS = [
  {
    id: 'psp-daxter',
    section: 'games',
    labels: ['featured'],
    title: 'Daxter',
    note: 'PSP • complete',
    price: 15,
    kind: 'case',
    platform: 'PSP',
    region: 'NTSC-U/C',
    serial: 'UCUS-98618',
    includes: 'Case, UMD, manual',
    condition: 'Clean',
    model: 'psp-umd-case',
    cover: '/items/psp-daxter/cover.jpg',
    scans: {
      front: '/items/psp-daxter/front.jpg',
      back: '/items/psp-daxter/back.jpg',
      spine: '/items/psp-daxter/spine.jpg',
    },
  },
]

const forSale = ITEMS.filter((item) => !item.soldOn)
const archived = ITEMS.filter((item) => item.soldOn).sort((a, b) => b.soldOn.localeCompare(a.soldOn))

export function itemsInSection(slug) {
  return forSale.filter((item) => item.section === slug)
}

export function itemsWithLabel(slug) {
  return forSale.filter((item) => item.labels?.includes(slug))
}

export function featuredItems() {
  const seen = new Set()
  return LABELS.flatMap((label) => itemsWithLabel(label.slug)).filter((item) => !seen.has(item.id) && seen.add(item.id))
}

export function itemLabel(item) {
  const slug = item.labels?.[0]
  return LABELS.find((label) => label.slug === slug)
}

export function archivedItems() {
  return archived
}

export function findItem(id) {
  return ITEMS.find((item) => item.id === id)
}

function listFor(item) {
  return item.soldOn ? archived : itemsInSection(item.section)
}

export function hasNeighbors(item) {
  return listFor(item).length > 1
}

export function neighborItem(item, step) {
  const list = listFor(item)
  const index = list.findIndex((entry) => entry.id === item.id)
  return list[(index + step + list.length) % list.length]
}

export function itemPath(item) {
  return item.soldOn ? `/archive/${item.id}` : `/store/${item.section}/${item.id}`
}

export function soldLabel(item) {
  const date = new Date(`${item.soldOn}-01T00:00:00`)
  return new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' }).format(date).toUpperCase()
}
