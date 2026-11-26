export const SECTIONS = [
  { number: '01', slug: 'playstation', name: 'PlayStation' },
  { number: '02', slug: 'xbox', name: 'Xbox' },
  { number: '03', slug: 'consoles', name: 'Consoles' },
  { number: '04', slug: 'cards', name: 'Cards' },
  { number: '05', slug: 'odd-stuff', name: 'Odd Stuff' },
]

export function findSection(slug) {
  return SECTIONS.find((section) => section.slug === slug)
}

export function neighborSection(slug, step) {
  const index = SECTIONS.findIndex((section) => section.slug === slug)
  const next = (index + step + SECTIONS.length) % SECTIONS.length
  return SECTIONS[next]
}
