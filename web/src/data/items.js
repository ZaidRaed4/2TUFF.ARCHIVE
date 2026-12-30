export const LABELS = [
  { slug: 'featured', name: 'Featured' },
  { slug: 'cool-find', name: 'Cool Find' },
  { slug: 'hot', name: 'Hot!' },
  { slug: 'editors-pick', name: "Editor's Pick" },
  { slug: 'admin-pick', name: 'Admin Pick' },
  { slug: 'classic', name: 'Classic!' },
  { slug: 'rare', name: 'Rare' },
  { slug: 'new-in', name: 'New In' },
]

// Prices, conditions, holds, sold months and hidden items changed on the private page win over the values here.
export const ITEMS = [
  {
    id: 'psp-daxter',
    section: 'games',
    addedOn: '2026-11-27',
    labels: ['featured'],
    title: 'Daxter',
    note: 'PSP • complete',
    price: 15,
    kind: 'case',
    platform: 'PSP',
    region: 'NTSC-U/C',
    serial: 'UCUS-98618',
    includes: 'Case, UMD, manual',
    condition: 'Like new',
    model: 'psp-umd-case',
    cover: '/items/psp-daxter/cover.jpg',
    casePicture: '/items/psp-daxter/case.webp',
    scans: {
      front: '/items/psp-daxter/front.jpg',
      back: '/items/psp-daxter/back.jpg',
      spine: '/items/psp-daxter/spine.jpg',
    },
    contents: [
      { src: '/items/psp-daxter/umd-front.webp', back: '/items/psp-daxter/umd-back.webp', label: 'UMD', kind: 'disc' },
      {
        src: '/items/psp-daxter/manual.jpg',
        label: 'Manual',
        pages: Array.from({ length: 32 }, (_, i) => `/items/psp-daxter/manual/${String(i + 1).padStart(2, '0')}.jpg`),
      },
    ],
  },
  {
    id: 'psp-gta-lcs',
    section: 'games',
    addedOn: '2026-11-27',
    labels: ['classic'],
    title: 'GTA: Liberty City Stories',
    note: 'PSP • complete',
    price: 30,
    kind: 'case',
    platform: 'PSP',
    region: 'NTSC-J',
    serial: 'ULJM-05885',
    includes: 'Case, UMD, manual, map',
    condition: 'Excellent',
    model: 'psp-umd-case',
    cover: '/items/psp-gta-lcs/cover.jpg',
    casePicture: '/items/psp-gta-lcs/case.webp',
    scans: {
      front: '/items/psp-gta-lcs/front.jpg',
      back: '/items/psp-gta-lcs/back.jpg',
      spine: '/items/psp-gta-lcs/spine.jpg',
    },
    contents: [
      { src: '/items/psp-gta-lcs/umd-front.webp', back: '/items/psp-gta-lcs/umd-back.webp', label: 'UMD', kind: 'disc' },
      {
        src: '/items/psp-gta-lcs/manual.jpg',
        label: 'Manual',
        pages: Array.from({ length: 24 }, (_, i) => `/items/psp-gta-lcs/manual/${String(i + 1).padStart(2, '0')}.jpg`),
      },
      {
        src: '/items/psp-gta-lcs/map.jpg',
        full: '/items/psp-gta-lcs/map-poster.jpg',
        back: '/items/psp-gta-lcs/map-city.jpg',
        label: 'Map',
        kind: 'poster',
      },
    ],
  },
  {
    id: 'psp-monster-hunter-3rd',
    section: 'games',
    addedOn: '2026-11-27',
    title: 'Monster Hunter Portable 3rd',
    note: 'PSP • complete',
    price: 12,
    kind: 'case',
    platform: 'PSP',
    region: 'NTSC-J',
    serial: 'ULJM-05800',
    includes: 'Case, UMD, manual, leaflet',
    condition: 'Clean',
    conditionNote: "Case doesn't close",
    model: 'psp-umd-case',
    cover: '/items/psp-monster-hunter-3rd/cover.jpg',
    casePicture: '/items/psp-monster-hunter-3rd/case.webp',
    scans: {
      front: '/items/psp-monster-hunter-3rd/front.jpg',
      back: '/items/psp-monster-hunter-3rd/back.jpg',
      spine: '/items/psp-monster-hunter-3rd/spine.jpg',
    },
    contents: [
      { src: '/items/psp-monster-hunter-3rd/umd-front.webp', back: '/items/psp-monster-hunter-3rd/umd-back.webp', label: 'UMD', kind: 'disc' },
      {
        src: '/items/psp-monster-hunter-3rd/manual.jpg',
        label: 'Manual',
        pages: Array.from({ length: 70 }, (_, i) => `/items/psp-monster-hunter-3rd/manual/${String(i + 1).padStart(2, '0')}.jpg`),
      },
      {
        src: '/items/psp-monster-hunter-3rd/leaflet.jpg',
        label: 'Leaflet',
        pages: Array.from({ length: 2 }, (_, i) => `/items/psp-monster-hunter-3rd/leaflet/${String(i + 1).padStart(2, '0')}.jpg`),
      },
    ],
  },
  {
    id: 'psp-beaterator',
    section: 'games',
    addedOn: '2026-11-27',
    labels: ['admin-pick'],
    title: 'Beaterator',
    note: 'PSP • complete',
    price: 10,
    kind: 'case',
    platform: 'PSP',
    region: 'PAL',
    serial: 'ULES-01023',
    includes: 'Case, UMD, manual',
    condition: 'Excellent',
    model: 'psp-umd-case',
    cover: '/items/psp-beaterator/cover.jpg',
    casePicture: '/items/psp-beaterator/case.webp',
    scans: {
      front: '/items/psp-beaterator/front.jpg',
      back: '/items/psp-beaterator/back.jpg',
      spine: '/items/psp-beaterator/spine.jpg',
    },
    contents: [
      { src: '/items/psp-beaterator/umd-front.webp', back: '/items/psp-beaterator/umd-back.webp', label: 'UMD', kind: 'disc' },
      {
        src: '/items/psp-beaterator/manual.jpg',
        label: 'Manual',
        pages: Array.from({ length: 30 }, (_, i) => `/items/psp-beaterator/manual/${String(i + 1).padStart(2, '0')}.jpg`),
      },
    ],
  },
  {
    id: 'psp-nfs-carbon',
    section: 'games',
    addedOn: '2026-11-27',
    title: 'NFS Carbon: Own the City',
    note: 'PSP • complete',
    price: 10,
    kind: 'case',
    platform: 'PSP',
    region: 'NTSC-U/C',
    serial: 'ULUS-10114GH',
    greatestHits: true,
    includes: 'Case, UMD, manual',
    condition: 'Very good',
    model: 'psp-umd-case',
    cover: '/items/psp-nfs-carbon/cover.jpg',
    casePicture: '/items/psp-nfs-carbon/case.webp',
    scans: {
      front: '/items/psp-nfs-carbon/front.jpg',
      back: '/items/psp-nfs-carbon/back.jpg',
      spine: '/items/psp-nfs-carbon/spine.jpg',
    },
    contents: [
      { src: '/items/psp-nfs-carbon/umd-front.webp', back: '/items/psp-nfs-carbon/umd-back.webp', label: 'UMD', kind: 'disc' },
      {
        src: '/items/psp-nfs-carbon/manual.jpg',
        label: 'Manual',
        pages: Array.from({ length: 16 }, (_, i) => `/items/psp-nfs-carbon/manual/${String(i + 1).padStart(2, '0')}.jpg`),
      },
    ],
  },
  {
    id: 'psp-wipeout-pure',
    section: 'games',
    addedOn: '2026-11-27',
    title: 'WipEout Pure',
    note: 'PSP • complete',
    price: 7,
    kind: 'case',
    platform: 'PSP',
    region: 'PAL',
    serial: 'UCES-00001',
    includes: 'Case, UMD, manual, soundtrack leaflet, PSP leaflet',
    condition: 'Very good',
    model: 'psp-umd-case',
    cover: '/items/psp-wipeout-pure/cover.jpg',
    casePicture: '/items/psp-wipeout-pure/case.webp',
    scans: {
      front: '/items/psp-wipeout-pure/front.jpg',
      back: '/items/psp-wipeout-pure/back.jpg',
      spine: '/items/psp-wipeout-pure/spine.jpg',
    },
    contents: [
      { src: '/items/psp-wipeout-pure/umd-front.webp', back: '/items/psp-wipeout-pure/umd-back.webp', label: 'UMD', kind: 'disc' },
      {
        src: '/items/psp-wipeout-pure/manual.jpg',
        label: 'Manual',
        pages: Array.from({ length: 24 }, (_, i) => `/items/psp-wipeout-pure/manual/${String(i + 1).padStart(2, '0')}.jpg`),
      },
      { src: '/items/psp-wipeout-pure/soundtrack-leaflet.jpg', label: 'Soundtrack leaflet' },
      {
        src: '/items/psp-wipeout-pure/psp-leaflet.jpg',
        label: 'PSP leaflet',
        pages: Array.from({ length: 4 }, (_, i) => `/items/psp-wipeout-pure/psp-leaflet/${String(i + 1).padStart(2, '0')}.jpg`),
      },
    ],
  },
  {
    id: 'psp-fifa-07',
    section: 'games',
    addedOn: '2026-11-27',
    title: 'FIFA 07',
    note: 'PSP • complete',
    price: 5,
    kind: 'case',
    platform: 'PSP',
    region: 'PAL',
    serial: 'ULES-00440',
    includes: 'Case, UMD, manual',
    condition: 'Very good',
    conditionNote: 'Manual missing 2 pages',
    model: 'psp-umd-case',
    cover: '/items/psp-fifa-07/cover.jpg',
    casePicture: '/items/psp-fifa-07/case.webp',
    scans: {
      front: '/items/psp-fifa-07/front.jpg',
      back: '/items/psp-fifa-07/back.jpg',
      spine: '/items/psp-fifa-07/spine.jpg',
    },
    contents: [
      { src: '/items/psp-fifa-07/umd-front.webp', back: '/items/psp-fifa-07/umd-back.webp', label: 'UMD', kind: 'disc' },
      {
        src: '/items/psp-fifa-07/manual.jpg',
        label: 'Manual',
        pages: Array.from({ length: 32 }, (_, i) => `/items/psp-fifa-07/manual/${String(i + 1).padStart(2, '0')}.jpg`),
      },
    ],
  },
  {
    id: 'psp-mgs-peace-walker',
    section: 'games',
    addedOn: '2026-12-28',
    soldOn: '2026-12',
    title: 'Metal Gear Solid: Peace Walker',
    note: 'PSP • complete',
    kind: 'case',
    platform: 'PSP',
    region: 'NTSC-J',
    serial: 'ULJM-05630',
    includes: 'Case, UMD, manual, 2 leaflets',
    model: 'psp-umd-case',
    cover: '/items/psp-mgs-peace-walker/cover.jpg',
    casePicture: '/items/psp-mgs-peace-walker/case.webp',
    scans: {
      front: '/items/psp-mgs-peace-walker/front.jpg',
      back: '/items/psp-mgs-peace-walker/back.jpg',
      spine: '/items/psp-mgs-peace-walker/spine.jpg',
    },
    contents: [
      { src: '/items/psp-mgs-peace-walker/umd-front.webp', back: '/items/psp-mgs-peace-walker/umd-back.webp', label: 'UMD', kind: 'disc' },
      {
        src: '/items/psp-mgs-peace-walker/manual.jpg',
        label: 'Manual',
        kind: 'wide',
        fold: 'top',
        pages: Array.from({ length: 52 }, (_, i) => `/items/psp-mgs-peace-walker/manual/${String(i + 1).padStart(2, '0')}.jpg`),
      },
      { src: '/items/psp-mgs-peace-walker/dew-front.jpg', back: '/items/psp-mgs-peace-walker/dew-back.jpg', label: 'Mountain Dew leaflet', kind: 'wide' },
      { src: '/items/psp-mgs-peace-walker/leaflet.jpg', label: 'Leaflet' },
    ],
  },
  {
    id: 'psp-tactics-ogre',
    section: 'games',
    addedOn: '2026-12-28',
    hidden: true,
    title: 'Tactics Ogre: Let Us Cling Together',
    note: 'PSP • complete',
    price: 15,
    kind: 'case',
    platform: 'PSP',
    region: 'NTSC-J',
    serial: 'ULJM-05753',
    includes: 'Case, UMD, manual, point card',
    condition: 'Clean',
    model: 'psp-umd-case',
    cover: '/items/psp-tactics-ogre/cover.jpg',
    casePicture: '/items/psp-tactics-ogre/case.webp',
    scans: {
      front: '/items/psp-tactics-ogre/front.jpg',
      back: '/items/psp-tactics-ogre/back.jpg',
      spine: '/items/psp-tactics-ogre/spine.jpg',
    },
    contents: [
      { src: '/items/psp-tactics-ogre/umd-front.webp', back: '/items/psp-tactics-ogre/umd-back.webp', label: 'UMD', kind: 'disc' },
      {
        src: '/items/psp-tactics-ogre/manual.jpg',
        label: 'Manual',
        pages: Array.from({ length: 56 }, (_, i) => `/items/psp-tactics-ogre/manual/${String(i + 1).padStart(2, '0')}.jpg`),
      },
      { src: '/items/psp-tactics-ogre/point-card.jpg', label: 'Point card', kind: 'small' },
    ],
  },
  {
    id: 'psp-ff-type-0',
    section: 'games',
    addedOn: '2026-12-28',
    hidden: true,
    title: 'Final Fantasy Type-0',
    note: 'PSP • complete',
    price: 15,
    kind: 'case',
    platform: 'PSP',
    region: 'NTSC-J',
    serial: 'ULJM-05900/05901',
    includes: 'Case, 2 UMDs, manual, point card',
    condition: 'Clean',
    model: 'psp-umd-case',
    cover: '/items/psp-ff-type-0/cover.jpg',
    casePicture: '/items/psp-ff-type-0/case.webp',
    scans: {
      front: '/items/psp-ff-type-0/front.jpg',
      back: '/items/psp-ff-type-0/back.jpg',
      spine: '/items/psp-ff-type-0/spine.jpg',
    },
    contents: [
      { src: '/items/psp-ff-type-0/umd-1-front.webp', back: '/items/psp-ff-type-0/umd-1-back.webp', label: 'UMD 1', kind: 'disc' },
      { src: '/items/psp-ff-type-0/umd-2-front.webp', back: '/items/psp-ff-type-0/umd-2-back.webp', label: 'UMD 2', kind: 'disc' },
      {
        src: '/items/psp-ff-type-0/manual.jpg',
        label: 'Manual',
        pages: Array.from({ length: 40 }, (_, i) => `/items/psp-ff-type-0/manual/${String(i + 1).padStart(2, '0')}.jpg`),
      },
      { src: '/items/psp-ff-type-0/point-card.jpg', label: 'Point card', kind: 'small' },
    ],
  },
  {
    id: 'psp-kh-birth-by-sleep',
    section: 'games',
    addedOn: '2026-12-28',
    hidden: true,
    title: 'Kingdom Hearts: Birth by Sleep',
    note: 'PSP • complete',
    price: 15,
    kind: 'case',
    platform: 'PSP',
    region: 'NTSC-J',
    serial: 'ULJM-05600',
    includes: 'Case, UMD, manual',
    condition: 'Clean',
    model: 'psp-umd-case',
    cover: '/items/psp-kh-birth-by-sleep/cover.jpg',
    casePicture: '/items/psp-kh-birth-by-sleep/case.webp',
    scans: {
      front: '/items/psp-kh-birth-by-sleep/front.jpg',
      back: '/items/psp-kh-birth-by-sleep/back.jpg',
      spine: '/items/psp-kh-birth-by-sleep/spine.jpg',
    },
    contents: [
      { src: '/items/psp-kh-birth-by-sleep/umd-front.webp', back: '/items/psp-kh-birth-by-sleep/umd-back.webp', label: 'UMD', kind: 'disc' },
      {
        src: '/items/psp-kh-birth-by-sleep/manual.jpg',
        label: 'Manual',
        pages: Array.from({ length: 40 }, (_, i) => `/items/psp-kh-birth-by-sleep/manual/${String(i + 1).padStart(2, '0')}.jpg`),
      },
    ],
  },
  {
    id: 'psp-crisis-core',
    section: 'games',
    addedOn: '2026-12-28',
    hidden: true,
    title: 'Crisis Core: Final Fantasy VII',
    note: 'PSP • complete',
    price: 15,
    kind: 'case',
    platform: 'PSP',
    region: 'NTSC-J',
    serial: 'ULJM-05275',
    includes: 'Case, UMD, manual',
    condition: 'Clean',
    model: 'psp-umd-case',
    cover: '/items/psp-crisis-core/cover.jpg',
    casePicture: '/items/psp-crisis-core/case.webp',
    scans: {
      front: '/items/psp-crisis-core/front.jpg',
      back: '/items/psp-crisis-core/back.jpg',
      spine: '/items/psp-crisis-core/spine.jpg',
    },
    contents: [
      { src: '/items/psp-crisis-core/umd-front.webp', back: '/items/psp-crisis-core/umd-back.webp', label: 'UMD', kind: 'disc' },
      {
        src: '/items/psp-crisis-core/manual.jpg',
        label: 'Manual',
        pages: Array.from({ length: 36 }, (_, i) => `/items/psp-crisis-core/manual/${String(i + 1).padStart(2, '0')}.jpg`),
      },
    ],
  },
  {
    id: 'ps1-parasite-eve',
    section: 'games',
    addedOn: '2026-12-28',
    soldOn: '2026-12',
    title: 'Parasite Eve',
    note: 'PS1 • complete',
    kind: 'case',
    platform: 'PS1',
    region: 'NTSC-J',
    serial: 'SLPS-01230/01231',
    includes: 'Case, 2 discs, manual, 2 leaflets',
    model: 'ps1-jewel-case-double',
    cover: '/items/ps1-parasite-eve/cover.jpg',
    casePicture: '/items/ps1-parasite-eve/case.webp',
    scans: {
      front: '/items/ps1-parasite-eve/front.jpg',
      back: '/items/ps1-parasite-eve/back.jpg',
      spine: '/items/ps1-parasite-eve/spine.jpg',
    },
    contents: [
      { src: '/items/ps1-parasite-eve/disc-1-front.webp', back: '/items/ps1-parasite-eve/disc-1-back.webp', label: 'Disc 1', kind: 'cd' },
      { src: '/items/ps1-parasite-eve/disc-2-front.webp', back: '/items/ps1-parasite-eve/disc-2-back.webp', label: 'Disc 2', kind: 'cd' },
      {
        src: '/items/ps1-parasite-eve/manual.jpg',
        label: 'Manual',
        kind: 'square',
        pages: Array.from({ length: 32 }, (_, i) => `/items/ps1-parasite-eve/manual/${String(i + 1).padStart(2, '0')}.jpg`),
      },
      { src: '/items/ps1-parasite-eve/leaflet-1-front.jpg', back: '/items/ps1-parasite-eve/leaflet-1-back.jpg', label: 'Leaflet 1', kind: 'square' },
      { src: '/items/ps1-parasite-eve/leaflet-2-front.jpg', back: '/items/ps1-parasite-eve/leaflet-2-back.jpg', label: 'Leaflet 2', kind: 'square' },
    ],
  },
  {
    id: 'ps2-sd-gundam-g-spirits',
    section: 'games',
    addedOn: '2026-11-28',
    title: 'SD Gundam G Generation Spirits',
    note: 'PS2 • complete',
    price: 8,
    kind: 'case',
    platform: 'PS2',
    region: 'NTSC-J',
    serial: 'SLPS-25832',
    includes: 'Case, disc, manual, leaflet, postcard',
    condition: 'Excellent',
    model: 'ps2-dvd-case',
    cover: '/items/ps2-sd-gundam-g-spirits/cover.jpg',
    casePicture: '/items/ps2-sd-gundam-g-spirits/case.webp',
    scans: {
      front: '/items/ps2-sd-gundam-g-spirits/front.jpg',
      back: '/items/ps2-sd-gundam-g-spirits/back.jpg',
      spine: '/items/ps2-sd-gundam-g-spirits/spine.jpg',
    },
    contents: [
      { src: '/items/ps2-sd-gundam-g-spirits/disc-front.webp', back: '/items/ps2-sd-gundam-g-spirits/disc-back.webp', label: 'Disc', kind: 'cd' },
      {
        src: '/items/ps2-sd-gundam-g-spirits/manual.jpg',
        label: 'Manual',
        pages: Array.from({ length: 44 }, (_, i) => `/items/ps2-sd-gundam-g-spirits/manual/${String(i + 1).padStart(2, '0')}.jpg`),
      },
      {
        src: '/items/ps2-sd-gundam-g-spirits/leaflet.jpg',
        label: 'Leaflet',
        pages: Array.from({ length: 8 }, (_, i) => `/items/ps2-sd-gundam-g-spirits/leaflet/${String(i + 1).padStart(2, '0')}.jpg`),
      },
      {
        src: '/items/ps2-sd-gundam-g-spirits/postcard.jpg',
        back: '/items/ps2-sd-gundam-g-spirits/postcard-back.jpg',
        label: 'Postcard',
        kind: 'postcard',
      },
    ],
  },
  {
    id: 'ps2-resident-evil-4',
    section: 'games',
    addedOn: '2026-11-28',
    labels: ['rare'],
    title: 'Resident Evil 4',
    note: 'PS2 • complete',
    price: 70,
    kind: 'case',
    platform: 'PS2',
    region: 'PAL',
    serial: 'SLES-53702',
    includes: 'Case, disc, manual',
    condition: 'Like new',
    model: 'ps2-dvd-case',
    cover: '/items/ps2-resident-evil-4/cover.jpg',
    casePicture: '/items/ps2-resident-evil-4/case.webp',
    scans: {
      front: '/items/ps2-resident-evil-4/front.jpg',
      back: '/items/ps2-resident-evil-4/back.jpg',
      spine: '/items/ps2-resident-evil-4/spine.jpg',
    },
    contents: [
      { src: '/items/ps2-resident-evil-4/disc-front.webp', back: '/items/ps2-resident-evil-4/disc-back.webp', label: 'Disc', kind: 'cd' },
      {
        src: '/items/ps2-resident-evil-4/manual.jpg',
        label: 'Manual',
        pages: Array.from({ length: 20 }, (_, i) => `/items/ps2-resident-evil-4/manual/${String(i + 1).padStart(2, '0')}.jpg`),
      },
    ],
  },
  {
    id: 'ps2-lego-star-wars-2',
    section: 'games',
    addedOn: '2026-11-28',
    title: 'LEGO Star Wars II: The Original Trilogy',
    note: 'PS2 • complete',
    price: 7,
    kind: 'case',
    platform: 'PS2',
    region: 'NTSC-U/C',
    serial: 'SLUS-21409',
    greatestHits: true,
    includes: 'Case, disc, manual',
    condition: 'Clean',
    model: 'ps2-dvd-case',
    cover: '/items/ps2-lego-star-wars-2/cover.jpg',
    casePicture: '/items/ps2-lego-star-wars-2/case.webp',
    scans: {
      front: '/items/ps2-lego-star-wars-2/front.jpg',
      back: '/items/ps2-lego-star-wars-2/back.jpg',
      spine: '/items/ps2-lego-star-wars-2/spine.jpg',
    },
    contents: [
      { src: '/items/ps2-lego-star-wars-2/disc-front.webp', back: '/items/ps2-lego-star-wars-2/disc-back.webp', label: 'Disc', kind: 'cd' },
      {
        src: '/items/ps2-lego-star-wars-2/manual.jpg',
        label: 'Manual',
        pages: Array.from({ length: 40 }, (_, i) => `/items/ps2-lego-star-wars-2/manual/${String(i + 1).padStart(2, '0')}.jpg`),
      },
    ],
  },
  {
    id: 'ps2-nba-live-07',
    section: 'games',
    addedOn: '2026-11-28',
    title: 'NBA Live 07',
    note: 'PS2 • complete',
    price: 5,
    kind: 'case',
    platform: 'PS2',
    region: 'NTSC-U/C',
    serial: 'SLUS-21460',
    includes: 'Case, disc, manual',
    condition: 'Clean',
    model: 'ps2-dvd-case',
    cover: '/items/ps2-nba-live-07/cover.jpg',
    casePicture: '/items/ps2-nba-live-07/case.webp',
    scans: {
      front: '/items/ps2-nba-live-07/front.jpg',
      back: '/items/ps2-nba-live-07/back.jpg',
      spine: '/items/ps2-nba-live-07/spine.jpg',
    },
    contents: [
      { src: '/items/ps2-nba-live-07/disc-front.webp', back: '/items/ps2-nba-live-07/disc-back.webp', label: 'Disc', kind: 'cd' },
      {
        src: '/items/ps2-nba-live-07/manual.jpg',
        label: 'Manual',
        pages: Array.from({ length: 12 }, (_, i) => `/items/ps2-nba-live-07/manual/${String(i + 1).padStart(2, '0')}.jpg`),
      },
    ],
  },
  {
    id: 'ps2-gta-lcs',
    section: 'games',
    addedOn: '2026-11-28',
    title: 'GTA: Liberty City Stories',
    note: 'PS2 • complete',
    price: 25,
    kind: 'case',
    platform: 'PS2',
    region: 'PAL',
    serial: 'SLES-54135',
    includes: 'Case, disc, manual',
    condition: 'Good',
    conditionNote: 'Worn upper right of the cover',
    model: 'ps2-dvd-case',
    cover: '/items/ps2-gta-lcs/cover.jpg',
    casePicture: '/items/ps2-gta-lcs/case.webp',
    scans: {
      front: '/items/ps2-gta-lcs/front.jpg',
      back: '/items/ps2-gta-lcs/back.jpg',
      spine: '/items/ps2-gta-lcs/spine.jpg',
    },
    contents: [
      { src: '/items/ps2-gta-lcs/disc-front.webp', back: '/items/ps2-gta-lcs/disc-back.webp', label: 'Disc', kind: 'cd' },
      {
        src: '/items/ps2-gta-lcs/manual.jpg',
        label: 'Manual',
        pages: Array.from({ length: 24 }, (_, i) => `/items/ps2-gta-lcs/manual/${String(i + 1).padStart(2, '0')}.jpg`),
      },
    ],
  },
  {
    id: 'ps2-gta-3',
    section: 'games',
    addedOn: '2026-11-28',
    title: 'GTA III',
    note: 'PS2 • complete',
    price: 40,
    kind: 'case',
    platform: 'PS2',
    region: 'NTSC-J',
    serial: 'SLPM-65382',
    includes: 'Case, disc, manual, map',
    condition: 'Excellent',
    model: 'ps2-dvd-case',
    cover: '/items/ps2-gta-3/cover.jpg',
    casePicture: '/items/ps2-gta-3/case.webp',
    scans: {
      front: '/items/ps2-gta-3/front.jpg',
      back: '/items/ps2-gta-3/back.jpg',
      spine: '/items/ps2-gta-3/spine.jpg',
    },
    contents: [
      { src: '/items/ps2-gta-3/disc-front.webp', back: '/items/ps2-gta-3/disc-back.webp', label: 'Disc', kind: 'cd' },
      {
        src: '/items/ps2-gta-3/manual.jpg',
        label: 'Manual',
        pages: Array.from({ length: 28 }, (_, i) => `/items/ps2-gta-3/manual/${String(i + 1).padStart(2, '0')}.jpg`),
      },
      {
        src: '/items/ps2-gta-3/map.jpg',
        full: '/items/ps2-gta-3/map-poster.jpg',
        back: '/items/ps2-gta-3/map-city.jpg',
        label: 'Map',
        kind: 'poster',
      },
    ],
  },
  {
    id: 'ps2-kingdom-hearts',
    section: 'games',
    addedOn: '2026-12-28',
    soldOn: '2026-12',
    title: 'Kingdom Hearts',
    note: 'PS2 • complete',
    kind: 'case',
    platform: 'PS2',
    region: 'NTSC-J',
    serial: 'SLPS-25105',
    includes: 'Case, disc, manual, quick manual, Disney leaflet',
    model: 'ps2-dvd-case',
    cover: '/items/ps2-kingdom-hearts/cover.jpg',
    casePicture: '/items/ps2-kingdom-hearts/case.webp',
    scans: {
      front: '/items/ps2-kingdom-hearts/front.jpg',
      back: '/items/ps2-kingdom-hearts/back.jpg',
      spine: '/items/ps2-kingdom-hearts/spine.jpg',
    },
    contents: [
      { src: '/items/ps2-kingdom-hearts/disc-front.webp', back: '/items/ps2-kingdom-hearts/disc-back.webp', label: 'Disc', kind: 'cd' },
      {
        src: '/items/ps2-kingdom-hearts/manual.jpg',
        label: 'Manual',
        pages: Array.from({ length: 24 }, (_, i) => `/items/ps2-kingdom-hearts/manual/${String(i + 1).padStart(2, '0')}.jpg`),
      },
      { src: '/items/ps2-kingdom-hearts/quick-manual-front.jpg', back: '/items/ps2-kingdom-hearts/quick-manual-back.jpg', label: 'Quick manual', kind: 'wide' },
      {
        src: '/items/ps2-kingdom-hearts/leaflet.jpg',
        label: 'Disney leaflet',
        pages: Array.from({ length: 6 }, (_, i) => `/items/ps2-kingdom-hearts/leaflet/${String(i + 1).padStart(2, '0')}.jpg`),
      },
    ],
  },
  {
    id: 'ps3-sorcery',
    section: 'games',
    addedOn: '2026-11-28',
    title: 'Sorcery',
    note: 'PS3 • case & disc',
    price: 15,
    kind: 'case',
    platform: 'PS3',
    region: 'PAL',
    serial: 'BCES-00819',
    includes: 'Case, disc',
    condition: 'Fair',
    model: 'ps3-bluray-case',
    cover: '/items/ps3-sorcery/cover.jpg',
    casePicture: '/items/ps3-sorcery/case.webp',
    scans: {
      front: '/items/ps3-sorcery/front.jpg',
      back: '/items/ps3-sorcery/back.jpg',
      spine: '/items/ps3-sorcery/spine.jpg',
    },
    contents: [
      { src: '/items/ps3-sorcery/disc-front.webp', back: '/items/ps3-sorcery/disc-back.webp', label: 'Disc', kind: 'cd' },
    ],
  },
  {
    id: 'ps3-uncharted-3-goty',
    section: 'games',
    addedOn: '2026-11-28',
    title: "Uncharted 3: Drake's Deception GOTY",
    note: 'PS3 • complete',
    price: 15,
    kind: 'case',
    platform: 'PS3',
    region: 'PAL',
    serial: 'BCES-01670',
    includes: 'Case, disc, manual',
    condition: 'Worn',
    model: 'ps3-bluray-case',
    cover: '/items/ps3-uncharted-3-goty/cover.jpg',
    casePicture: '/items/ps3-uncharted-3-goty/case.webp',
    scans: {
      front: '/items/ps3-uncharted-3-goty/front.jpg',
      back: '/items/ps3-uncharted-3-goty/back.jpg',
      spine: '/items/ps3-uncharted-3-goty/spine.jpg',
    },
    contents: [
      { src: '/items/ps3-uncharted-3-goty/disc-front.webp', back: '/items/ps3-uncharted-3-goty/disc-back.webp', label: 'Disc', kind: 'cd' },
      {
        src: '/items/ps3-uncharted-3-goty/manual.jpg',
        label: 'Manual',
        pages: Array.from({ length: 12 }, (_, i) => `/items/ps3-uncharted-3-goty/manual/${String(i + 1).padStart(2, '0')}.jpg`),
      },
    ],
  },
  {
    id: 'psvita-minecraft',
    section: 'games',
    addedOn: '2026-12-28',
    hidden: true,
    title: 'Minecraft: PlayStation Vita Edition',
    note: 'PS Vita • complete',
    price: 15,
    kind: 'case',
    platform: 'PS Vita',
    region: 'NTSC-J',
    serial: 'VCJS-10010',
    includes: 'Case, game card, 2 leaflets',
    condition: 'Clean',
    model: 'psvita-case',
    cover: '/items/psvita-minecraft/cover.jpg',
    casePicture: '/items/psvita-minecraft/case.webp',
    scans: {
      front: '/items/psvita-minecraft/front.jpg',
      back: '/items/psvita-minecraft/back.jpg',
      spine: '/items/psvita-minecraft/spine.jpg',
    },
    contents: [
      { src: '/items/psvita-minecraft/card-front.webp', back: '/items/psvita-minecraft/card-back.webp', label: 'Game card', kind: 'gamecard' },
      { src: '/items/psvita-minecraft/leaflet-front.jpg', back: '/items/psvita-minecraft/leaflet-back.jpg', label: 'Leaflet', kind: 'postcard' },
      { src: '/items/psvita-minecraft/ps3-leaflet-front.jpg', back: '/items/psvita-minecraft/ps3-leaflet-back.jpg', label: 'PS3 leaflet', kind: 'postcard' },
    ],
  },
  {
    id: 'psvita-tearaway',
    section: 'games',
    addedOn: '2026-12-28',
    hidden: true,
    title: 'Tearaway',
    note: 'PS Vita • loose',
    price: 15,
    kind: 'gamecard',
    platform: 'PS Vita',
    region: 'PAL',
    serial: 'PCSF-00214',
    includes: 'Game card only',
    condition: 'Clean',
    cover: '/items/psvita-tearaway/card-front.webp',
    contents: [{ src: '/items/psvita-tearaway/card-front.webp', back: '/items/psvita-tearaway/card-back.webp', label: 'Game card', kind: 'gamecard' }],
  },
  {
    id: 'pkmn-inkay-m6-085',
    section: 'cards',
    addedOn: '2026-11-28',
    title: 'Inkay AR',
    note: 'Pokémon • Japanese',
    price: 5,
    kind: 'card',
    platform: 'Pokémon TCG',
    region: 'Japanese',
    serial: 'M6 085/076',
    includes: 'Card, sleeve',
    condition: 'Excellent',
    model: 'pokemon-card',
    cover: '/items/pkmn-inkay-m6-085/cover.webp',
    scans: {
      front: '/items/pkmn-inkay-m6-085/front.jpg',
      back: '/items/pkmn-inkay-m6-085/back.jpg',
    },
    contents: [
      { src: '/items/pkmn-inkay-m6-085/card.webp', label: 'Card' },
      { src: '/items/pkmn-inkay-m6-085/sleeve.jpg', label: 'Sleeve' },
    ],
  },
]

const written = new Map(ITEMS.map(({ id, price, condition, conditionNote, onHold, soldOn, hidden }) => [id, { price, condition, conditionNote, onHold, soldOn, hidden }]))
let forSale
let archived

export function applyChanges(changes) {
  ITEMS.forEach((item) => Object.assign(item, written.get(item.id), changes[item.id]))
  forSale = ITEMS.filter((item) => !item.hidden && !item.soldOn)
  archived = ITEMS.filter((item) => !item.hidden && item.soldOn).sort((a, b) => b.soldOn.localeCompare(a.soldOn))
}

applyChanges({})

export function itemsInSection(slug) {
  return forSale.filter((item) => item.section === slug)
}

export function newItems(count = 8) {
  return forSale
    .map((item, index) => ({ item, index }))
    .sort((a, b) => (b.item.addedOn ?? '').localeCompare(a.item.addedOn ?? '') || b.index - a.index)
    .slice(0, count)
    .map(({ item }) => item)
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

export function searchItems(query, order) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const found = forSale.filter((item) => {
    const text = [item.title, item.note, item.platform, item.region, item.serial, item.section]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
    return words.every((word) => text.includes(word))
  })
  return found.sort((a, b) => (order === 'desc' ? b.price - a.price : a.price - b.price))
}

export function archivedItems() {
  return archived
}

export function visibleGames() {
  return ITEMS.filter((item) => item.section === 'games' && !item.hidden).sort((a, b) => a.title.localeCompare(b.title))
}

export function findItem(id) {
  return ITEMS.find((item) => item.id === id && !item.hidden)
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

// Same platform first, then same section, starting from the items listed after this one.
export function relatedItems(item, count = 4) {
  const start = forSale.findIndex((entry) => entry.id === item.id) + 1
  const distance = (other) => (other.platform === item.platform ? 0 : other.section === item.section ? 1 : 2)
  return [...forSale.slice(start), ...forSale.slice(0, start)]
    .filter((other) => other.id !== item.id && !other.onHold)
    .sort((a, b) => distance(a) - distance(b))
    .slice(0, count)
}

export function itemPicture(item) {
  return item.casePicture ?? item.cover
}

export function itemPath(item) {
  return item.soldOn ? `/archive/${item.id}` : `/store/${item.section}/${item.id}`
}

export function soldLabel(item) {
  const date = new Date(`${item.soldOn}-01T00:00:00`)
  return new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' }).format(date).toUpperCase()
}
