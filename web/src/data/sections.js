export const SECTIONS = [
  { number: '00', slug: 'featured', name: 'Featured' },
  { number: '01', slug: 'new', name: 'New In' },
  { number: '02', slug: 'games', name: 'Games', byPlatform: true },
  { number: '03', slug: 'consoles', name: 'Consoles', byPlatform: true },
  { number: '04', slug: 'cards', name: 'Cards' },
  { number: '05', slug: 'others', name: 'Others' },
]

export const FEATURED = SECTIONS[0]
export const NEW_IN = SECTIONS[1]

export function findSection(slug) {
  return SECTIONS.find((section) => section.slug === slug)
}

export function neighborSection(slug, step) {
  const index = SECTIONS.findIndex((section) => section.slug === slug)
  const next = (index + step + SECTIONS.length) % SECTIONS.length
  return SECTIONS[next]
}

export function platformSlug(platform) {
  return platform.toLowerCase().replace(/[^a-z0-9]+/g, '')
}

export function sectionPath(section, platform) {
  return platform ? `/store/${section.slug}?platform=${platformSlug(platform)}` : `/store/${section.slug}`
}
