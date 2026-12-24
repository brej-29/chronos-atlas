/**
 * Chronos Atlas — Eras & Historical Empire Territory Overlays
 * Pure offline dataset spanning documented human history (800 BCE – 2025 CE).
 */
window.CHRONO_ERAS = [
  {
    id: 'antiquity',
    name: 'Classical Antiquity',
    shortName: 'Antiquity',
    start: -800,
    end: 500,
    rangeLabel: '800 BCE – 500 CE',
    color: '#D9A84E',
    description: 'Greece, Persia, Rome, Maurya, and Han forge the first enduring written empires and foundations of logic, geometry, and law.'
  },
  {
    id: 'postclassical',
    name: 'Golden Ages & Empires',
    shortName: 'Middle Ages',
    start: 500,
    end: 1300,
    rangeLabel: '500 – 1300 CE',
    color: '#C9965B',
    description: 'Byzantium, the Islamic Golden Age, Tang & Song China, and the Mongol Empire link Eurasia through science, trade, and scholarship.'
  },
  {
    id: 'renaissance',
    name: 'Ottoman & Renaissance',
    shortName: 'Renaissance',
    start: 1300,
    end: 1650,
    rangeLabel: '1300 – 1650 CE',
    color: '#E6B86A',
    description: 'The Ottoman Empire commands three continents while the Renaissance, printing press, and voyages reshape humanity’s view of Earth and sky.'
  },
  {
    id: 'enlightenment',
    name: 'Reason & Revolution',
    shortName: 'Enlightenment',
    start: 1650,
    end: 1900,
    rangeLabel: '1650 – 1900 CE',
    color: '#5EC2B2',
    description: 'Newtonian physics, steam engines, vaccination, electricity, and democratic revolutions transform daily life across every continent.'
  },
  {
    id: 'modern',
    name: 'Modern World',
    shortName: 'Modern',
    start: 1900,
    end: 2026,
    rangeLabel: '1900 CE – Present',
    color: '#4CC9F0',
    description: 'Relativity, antibiotics, spaceflight, DNA, and the digital revolution connect billions of minds in real time.'
  }
];

/**
 * Historical empire territory approximations (lon, lat polygon rings).
 * Rendered softly on the map and faded in/out smoothly as the timeline moves.
 */
window.CHRONO_EMPIRES = [
  {
    id: 'greek-world',
    name: 'GREEK WORLD',
    start: -750,
    end: -146,
    peak: -430,
    color: 'rgba(92, 168, 224, 0.22)',
    stroke: 'rgba(130, 195, 242, 0.55)',
    labelCoords: [22.5, 38.2],
    coords: [
      [18.8, 41.2], [23.8, 41.5], [27.6, 40.3], [28.4, 37.0],
      [25.5, 34.8], [21.0, 36.2], [19.2, 38.5], [18.8, 41.2]
    ]
  },
  {
    id: 'achaemenid',
    name: 'PERSIAN EMPIRE',
    start: -550,
    end: -330,
    peak: -480,
    color: 'rgba(218, 152, 74, 0.20)',
    stroke: 'rgba(235, 178, 102, 0.52)',
    labelCoords: [52.0, 32.5],
    coords: [
      [26.0, 41.0], [38.0, 41.5], [46.0, 40.0], [58.0, 40.5],
      [71.0, 35.5], [70.0, 26.0], [57.0, 26.0], [49.0, 29.0],
      [40.0, 29.5], [35.0, 29.0], [31.5, 25.0], [28.5, 31.2],
      [34.5, 36.0], [27.0, 37.2], [26.0, 41.0]
    ]
  },
  {
    id: 'mauryan',
    name: 'MAURYAN EMPIRE',
    start: -322,
    end: -185,
    peak: -250,
    color: 'rgba(216, 176, 86, 0.20)',
    stroke: 'rgba(236, 198, 114, 0.50)',
    labelCoords: [79.5, 23.5],
    coords: [
      [66.0, 33.5], [73.0, 35.0], [82.0, 29.0], [89.5, 26.0],
      [88.0, 22.0], [81.0, 15.5], [76.0, 12.8], [72.0, 18.0],
      [69.0, 23.0], [66.5, 26.5], [66.0, 33.5]
    ]
  },
  {
    id: 'roman',
    name: 'ROMAN EMPIRE',
    start: -270,
    end: 476,
    peak: 117,
    color: 'rgba(212, 108, 92, 0.22)',
    stroke: 'rgba(232, 134, 116, 0.55)',
    labelCoords: [14.5, 42.5],
    coords: [
      [-9.0, 42.5], [-4.5, 48.0], [2.0, 51.0], [6.5, 50.5],
      [11.0, 48.2], [17.5, 47.2], [24.0, 46.5], [29.5, 44.0],
      [39.5, 41.2], [41.5, 36.5], [37.0, 31.0], [31.5, 25.5],
      [25.0, 30.8], [15.0, 32.0], [10.0, 33.5], [3.0, 36.5],
      [-5.5, 35.5], [-9.2, 37.5], [-9.0, 42.5]
    ]
  },
  {
    id: 'han',
    name: 'HAN DYNASTY',
    start: -202,
    end: 220,
    peak: 100,
    color: 'rgba(226, 174, 72, 0.20)',
    stroke: 'rgba(244, 198, 104, 0.50)',
    labelCoords: [108.5, 34.5],
    coords: [
      [88.0, 42.0], [98.0, 42.5], [109.0, 41.5], [122.0, 42.0],
      [127.0, 39.5], [122.0, 31.0], [116.0, 22.0], [106.0, 20.5],
      [99.0, 24.5], [98.0, 32.0], [90.0, 38.0], [88.0, 42.0]
    ]
  },
  {
    id: 'byzantine',
    name: 'BYZANTINE EMPIRE',
    start: 477,
    end: 1453,
    peak: 565,
    color: 'rgba(176, 128, 212, 0.19)',
    stroke: 'rgba(202, 160, 232, 0.50)',
    labelCoords: [28.0, 39.5],
    coords: [
      [15.0, 41.5], [20.0, 42.5], [25.0, 43.0], [31.0, 41.5],
      [38.0, 40.5], [38.5, 36.5], [33.0, 36.0], [26.5, 36.5],
      [21.0, 36.5], [15.5, 38.0], [15.0, 41.5]
    ]
  },
  {
    id: 'abbasid',
    name: 'ABBASID CALIPHATE',
    start: 750,
    end: 1258,
    peak: 850,
    color: 'rgba(72, 192, 152, 0.20)',
    stroke: 'rgba(104, 218, 180, 0.50)',
    labelCoords: [46.0, 32.0],
    coords: [
      [10.0, 36.8], [18.0, 32.5], [28.0, 31.8], [35.0, 36.5],
      [42.0, 39.5], [52.0, 39.5], [64.0, 40.5], [70.0, 35.0],
      [68.0, 26.0], [58.0, 23.0], [50.0, 16.0], [42.0, 15.0],
      [35.0, 22.0], [26.0, 26.0], [10.0, 31.5], [10.0, 36.8]
    ]
  },
  {
    id: 'song',
    name: 'SONG DYNASTY',
    start: 960,
    end: 1279,
    peak: 1100,
    color: 'rgba(222, 184, 98, 0.19)',
    stroke: 'rgba(240, 204, 126, 0.50)',
    labelCoords: [113.5, 31.0],
    coords: [
      [102.0, 35.5], [112.0, 39.0], [119.5, 37.5], [122.0, 30.5],
      [118.5, 24.0], [108.0, 21.5], [102.5, 25.0], [101.0, 30.5],
      [102.0, 35.5]
    ]
  },
  {
    id: 'mongol',
    name: 'MONGOL EMPIRE',
    start: 1206,
    end: 1368,
    peak: 1279,
    color: 'rgba(206, 124, 72, 0.19)',
    stroke: 'rgba(226, 150, 98, 0.48)',
    labelCoords: [96.0, 45.0],
    coords: [
      [31.0, 50.0], [46.0, 56.0], [72.0, 55.0], [98.0, 54.0],
      [126.0, 52.0], [130.0, 42.0], [122.0, 32.0], [110.0, 26.0],
      [98.0, 28.0], [82.0, 34.0], [66.0, 32.0], [50.0, 30.0],
      [42.0, 34.0], [38.0, 42.0], [31.0, 46.5], [31.0, 50.0]
    ]
  },
  {
    id: 'ottoman',
    name: 'OTTOMAN EMPIRE',
    start: 1299,
    end: 1922,
    peak: 1566,
    color: 'rgba(220, 168, 72, 0.22)',
    stroke: 'rgba(240, 192, 98, 0.58)',
    labelCoords: [32.5, 39.2],
    coords: [
      [16.0, 46.0], [21.5, 47.5], [27.5, 46.5], [34.0, 45.0],
      [41.0, 42.0], [45.0, 37.5], [48.0, 30.5], [44.0, 26.0],
      [39.5, 19.5], [35.0, 22.0], [32.0, 25.5], [24.0, 31.2],
      [12.5, 33.0], [5.5, 35.5], [10.0, 37.2], [16.5, 39.0],
      [14.5, 43.0], [16.0, 46.0]
    ]
  },
  {
    id: 'ming',
    name: 'MING DYNASTY',
    start: 1368,
    end: 1644,
    peak: 1450,
    color: 'rgba(218, 122, 96, 0.19)',
    stroke: 'rgba(238, 148, 124, 0.48)',
    labelCoords: [113.0, 32.5],
    coords: [
      [98.0, 41.5], [111.0, 42.0], [125.0, 44.0], [123.5, 38.0],
      [121.5, 30.5], [117.0, 23.0], [107.0, 21.0], [99.0, 24.5],
      [98.0, 32.5], [98.0, 41.5]
    ]
  },
  {
    id: 'mughal',
    name: 'MUGHAL EMPIRE',
    start: 1526,
    end: 1857,
    peak: 1690,
    color: 'rgba(92, 196, 170, 0.19)',
    stroke: 'rgba(122, 218, 194, 0.50)',
    labelCoords: [78.0, 25.5],
    coords: [
      [66.5, 34.5], [74.0, 36.0], [82.0, 29.0], [91.5, 26.5],
      [89.0, 21.5], [81.0, 15.0], [74.0, 15.5], [71.5, 21.5],
      [67.0, 25.5], [66.5, 34.5]
    ]
  },
  {
    id: 'renaissance-europe',
    name: 'RENAISSANCE EUROPE',
    start: 1350,
    end: 1620,
    peak: 1500,
    color: 'rgba(116, 178, 228, 0.16)',
    stroke: 'rgba(148, 202, 244, 0.44)',
    labelCoords: [11.5, 45.8],
    coords: [
      [2.0, 43.0], [6.0, 49.0], [13.0, 50.5], [17.5, 47.0],
      [17.0, 40.5], [12.5, 37.5], [8.5, 40.5], [2.0, 43.0]
    ]
  }
];
