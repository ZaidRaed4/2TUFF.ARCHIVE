export const TEMPLATES = {
  'ps2-dvd-case': {
    slug: 'ps2-dvd-case',
    kind: 'keepcase',
    name: 'PS2 DVD keep case',

    widthMm: 135,
    heightMm: 190,
    depthMm: 14.85,

    shell: {
      edgeMm: 1.4,
      hingeCornerMm: 1.8,
      openCornerMm: 3.2,
      filmLipMm: 2.2,
      insert: { frontMm: 128.9, spineMm: 14.4, heightMm: 182.8 },
      slot: { lengthMm: 64, widthMm: 9, radiusMm: 2.4, recessMm: 2.2 },
      plastic: {
        color: '#14161b',
        opacity: 1,
        roughness: 0.42,
        recessColor: '#0d0e12',
        seamColor: '#000000',
        lineColor: '#5d6472',
      },
    },

    viewerConfig: {
      clearcoat: 0.7,
      clearcoatRoughness: 0.08,
    },
  },

  'ps3-bluray-case': {
    slug: 'ps3-bluray-case',
    kind: 'keepcase',
    name: 'PS3 Blu-ray keep case',

    widthMm: 135,
    heightMm: 171.5,
    depthMm: 14.25,

    shell: {
      edgeMm: 1.4,
      hingeCornerMm: 1.8,
      openCornerMm: 4,
      filmLipMm: 2.2,
      insert: { frontMm: 128.7, spineMm: 13.7, heightMm: 149.2, offsetYMm: -6.7 },
      slot: { lengthMm: 60, widthMm: 8.6, radiusMm: 2.2, recessMm: 2.5 },
      catches: [0.18, 0.82],
      plastic: {
        color: '#d3dbe8',
        opacity: 0.34,
        edgeOpacity: 0.8,
        roughness: 0.18,
        recessColor: '#a7afbd',
        seamColor: '#5a6272',
      },
    },

    viewerConfig: {
      clearcoat: 0.7,
      clearcoatRoughness: 0.08,
    },
  },

  'psp-umd-case': {
    slug: 'psp-umd-case',
    kind: 'keepcase',
    name: 'PSP UMD keep case',

    widthMm: 105.3,
    heightMm: 176,
    depthMm: 14.5,

    shell: {
      edgeMm: 1.8,
      hingeCornerMm: 2.6,
      openCornerMm: 4.4,
      filmLipMm: 2,
      insert: { frontMm: 98.3, spineMm: 13.8, heightMm: 167.4 },
      slot: { lengthMm: 104, widthMm: 9.7, radiusMm: 2.6, recessMm: 4 },
      openRibs: [0.08, 0.174, 0.826, 0.92],
      catches: [0.127, 0.873],
      endRibs: [0.29, 0.72],
      plastic: {
        color: '#b9c3d6',
        opacity: 0.5,
        edgeOpacity: 0.85,
        roughness: 0.35,
        recessColor: '#8f96a6',
        seamColor: '#4a5160',
      },
    },

    viewerConfig: {
      clearcoat: 0.7,
      clearcoatRoughness: 0.08,
    },
  },

  'psvita-case': {
    slug: 'psvita-case',
    kind: 'keepcase',
    name: 'PS Vita game case',

    widthMm: 105,
    heightMm: 135,
    depthMm: 11.95,

    shell: {
      edgeMm: 1.4,
      hingeCornerMm: 1.8,
      openCornerMm: 3.6,
      filmLipMm: 1.8,
      insert: { frontMm: 98.8, spineMm: 11.4, heightMm: 125, offsetYMm: -0.8 },
      slot: { lengthMm: 44, widthMm: 7, radiusMm: 1.9, recessMm: 2.4 },
      catches: [0.17, 0.83],
      plastic: {
        color: '#2b86dd',
        opacity: 0.68,
        edgeOpacity: 0.95,
        roughness: 0.25,
        recessColor: '#1c62ad',
        seamColor: '#0c2f5c',
        lineColor: '#b5dbff',
      },
    },

    viewerConfig: {
      clearcoat: 0.7,
      clearcoatRoughness: 0.08,
    },
  },

  'ps1-jewel-case-double': {
    slug: 'ps1-jewel-case-double',
    kind: 'jewelcase',
    name: 'PS1 jewel case for two discs',

    widthMm: 142.9,
    heightMm: 129.8,
    depthMm: 16.5,
    viewMm: 150,

    shell: {
      edgeMm: 0.6,
      cornerMm: 0.9,
      wallMm: 1.2,
      hingeMm: 15,
      booklet: { widthMm: 123.4, heightMm: 124.4, thickMm: 2, openGapMm: 2 },
      inlay: { widthMm: 138.8, heightMm: 123.4 },
      label: { widthMm: 12.7, heightMm: 122.9 },
      ribs: { pitchMm: 0.95, gripMm: 18, gripPitchMm: 1.4 },
      dimples: [0.16, 0.83],
      trayColor: '#232327',
      plastic: {
        color: '#dde3ec',
        opacity: 0.12,
        edgeOpacity: 0.6,
        roughness: 0.12,
        seamColor: '#5b616d',
      },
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
