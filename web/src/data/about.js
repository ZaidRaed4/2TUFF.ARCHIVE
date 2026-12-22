import { SHOP } from './shop.js'

export const ABOUT = {
  description: "games, consoles, handhelds and cards type shi.",
  contacts: [
    { label: 'Instagram', value: `@${SHOP.instagram}`, link: `https://www.instagram.com/${SHOP.instagram}/` },
    { label: 'YouTube', value: 'soon' },
    { label: 'Email', value: '2tuffstudio@gmail.com', link: 'mailto:2tuffstudio@gmail.com' },
  ],
  story: [
    'Random words to fill up space n shi gotta think of later cuz i cant focus on one thing at a time type shi anyways word word word six seven six seven.',
  ],
}

export const PHOTOS = {
  sackboy: { src: '/about/sackboy-sticker.webp', alt: 'A Sackboy sticker' },
  crewMagazine: { src: '/about/crew-magazine.webp', alt: 'Holding up an old game magazine' },
  crewCards: { src: '/about/crew-cards.webp', alt: 'Holding two graded Pokémon cards' },
  setup: { src: '/about/setup.webp', alt: 'The 2TUFF setup with Silent Hill 2 on the TV' },
  magazineWall: { src: '/about/magazine-wall.webp', alt: 'A wall of game magazine pages' },
  nightVision: { src: '/about/night-vision.webp', alt: 'A kitten and a PSP game in night vision' },
}
