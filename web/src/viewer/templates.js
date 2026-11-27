export const TEMPLATES = {
  'ps2-dvd-case': {
    slug: 'ps2-dvd-case',
    kind: 'case',
    name: 'PS2 DVD keep case',

    widthMm: 135,
    heightMm: 190,
    depthMm: 14,

    insertWidthMm: 273,
    insertHeightMm: 183,
    spineWidthMm: 14,

    viewerConfig: {
      caseColor: '#1b1c20',
      clearcoat: 0.7,
      clearcoatRoughness: 0.08,
    },
  },

  'psp-umd-case': {
    slug: 'psp-umd-case',
    kind: 'case',
    name: 'PSP UMD keep case',

    widthMm: 98.3,
    heightMm: 167.4,
    depthMm: 13.8,

    insertWidthMm: 208.9,
    insertHeightMm: 167.4,
    spineWidthMm: 13.8,

    viewerConfig: {
      caseColor: '#1b1c20',
      clearcoat: 0.7,
      clearcoatRoughness: 0.08,
    },
  },

  'pokemon-card': {
    slug: 'pokemon-card',
    kind: 'card',
    name: 'Pokémon card',

    widthMm: 63,
    heightMm: 88,
    depthMm: 0.4,
    cornerMm: 3,

    viewerConfig: {
      edgeColor: '#e9e6df',
      foil: 0.18,
    },
  },
}
