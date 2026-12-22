import { SHOP } from './shop.js'

export const ABOUT = {
  description: "games, consoles, handhelds and cards type shi.",
  // Leave out `link` for contacts that are coming soon.
  contacts: [
    {
      icon: 'instagram',
      shape: 'triangle',
      label: 'Instagram',
      value: `@${SHOP.instagram}`,
      link: `https://www.instagram.com/${SHOP.instagram}/`,
    },
    { icon: 'whatsapp', shape: 'circle', label: 'WhatsApp', value: 'message us', link: `https://wa.me/${SHOP.whatsapp}` },
    { icon: 'email', shape: 'cross', label: 'Email', value: '2tuffstudio@gmail.com', link: 'mailto:2tuffstudio@gmail.com' },
    { icon: 'youtube', shape: 'square', label: 'YouTube', value: 'soon' },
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
