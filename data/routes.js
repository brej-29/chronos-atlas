/**
 * Chronos Atlas — Animated Historical Trade, Voyaging & Scientific Routes
 * Consecutive waypoints stay within <= 35 degrees longitude so great-circle
 * paths render smoothly across every map projection without antimeridian wrapping.
 */
window.CHRONO_ROUTES = [
  {
    id: 'silk-road-overland',
    title: 'Overland Silk Road',
    start: -130,
    end: 1453,
    domain: 'economics',
    color: '#F2A950',
    parchmentColor: '#A85608',
    periodLabel: '130 BCE – 1453 CE',
    waypoints: [
      [108.94, 34.34], // Xi'an
      [94.66, 40.14],  // Dunhuang
      [75.99, 39.47],  // Kashgar
      [66.97, 39.65],  // Samarkand
      [62.19, 37.66],  // Merv
      [51.44, 35.59],  // Rayy / Tehran
      [44.37, 33.32],  // Baghdad
      [36.16, 36.20],  // Antioch
      [28.98, 41.01]   // Istanbul
    ],
    waypointLabels: [
      'Xi’an',
      'Dunhuang',
      'Kashgar',
      'Samarkand',
      'Merv',
      'Rayy / Tehran',
      'Baghdad',
      'Antioch',
      'Istanbul'
    ],
    carried: 'Silk, Cai Lun’s paper, glass, horses, decimal numerals, Buddhism & scholarship',
    story: 'Stretching across deserts, oasis cities, and mountain passes, Silk Road caravans connected Han China with Central Asia, Persia, and the Mediterranean world. Goods changed hands dozens of times along the way, carrying faiths, papermaking, and mathematical ideas alongside silk and spices.',
    stopEventIds: ['silk-road', 'cai-lun-paper', 'house-of-wisdom', 'fall-of-constantinople']
  },
  {
    id: 'maritime-spice-route',
    title: 'Indian Ocean Monsoon & Spice Route',
    start: -100,
    end: 1750,
    domain: 'economics',
    color: '#3DD6B5',
    parchmentColor: '#0E7361',
    periodLabel: '100 BCE – 1750 CE',
    waypoints: [
      [113.26, 23.13], // Guangzhou
      [102.25, 2.19],  // Malacca
      [75.78, 11.25],  // Calicut
      [56.27, 27.06],  // Hormuz / Dubai
      [45.03, 12.79],  // Aden
      [29.92, 31.20],  // Suez / Alexandria
      [12.32, 45.44]   // Venice
    ],
    waypointLabels: [
      'Guangzhou',
      'Malacca',
      'Calicut',
      'Hormuz / Dubai',
      'Aden',
      'Suez / Alexandria',
      'Venice'
    ],
    carried: 'Cloves, nutmeg, black pepper, porcelain, Arabic navigation & seasonal monsoon knowledge',
    story: 'Long before European caravels entered the Indian Ocean, Arab, Indian, Malay, and Chinese mariners rode predictable seasonal monsoon winds between bustling entrepôts. Each shifting wind carried spices, ceramics, and navigational astronomy from Southeast Asia to the Red Sea and Venetian markets.',
    stopEventIds: ['euclid-elements', 'singapore-independence', 'uae-union-1971']
  },
  {
    id: 'polynesian-waka-voyages',
    title: 'Polynesian & Māori Waka Starlight Voyages',
    start: 800,
    end: 1400,
    domain: 'culture',
    color: '#5EC8F8',
    parchmentColor: '#175B8C',
    periodLabel: '800 – 1350 CE',
    waypoints: [
      [121.56, 25.03], // Taiwan
      [121.00, 16.50], // Luzon
      [147.50, -2.50], // Bismarck Sea
      [160.00, -9.40], // Solomon Islands
      [178.00, -17.80], // Fiji
      [178.50, -29.20], // Kermadec
      [176.90, -37.90]  // Bay of Plenty, Aotearoa NZ
    ],
    waypointLabels: [
      'Taiwan',
      'Luzon',
      'Bismarck Sea',
      'Solomon Islands',
      'Fiji',
      'Kermadec',
      'Bay of Plenty, Aotearoa NZ'
    ],
    carried: 'Double-hulled waka canoes, star-compass navigation, kūmara sweet potatoes & oral whakapapa',
    story: 'Guided by star paths, ocean swells, and migrating birds rather than magnetic compasses, Austronesian and Polynesian wayfinders crossed the largest ocean on Earth in double-hulled voyaging canoes. Their deliberate multi-canoe expeditions reached Aotearoa New Zealand around 1280 CE, carrying crops, craft, and genealogical memory across the South Pacific.',
    stopEventIds: ['nz-treaty-waitangi']
  },
  {
    id: 'knowledge-translation-trail',
    title: 'Trail of Zero, Paper & Optics',
    start: 105,
    end: 1550,
    domain: 'science',
    color: '#C58AF9',
    parchmentColor: '#6D2891',
    periodLabel: '105 – 1543 CE',
    waypoints: [
      [112.45, 34.62], // Luoyang
      [85.14, 25.59],  // Patna
      [69.18, 34.53],  // Kabul / Hindu Kush Corridor
      [48.51, 34.80],  // Hamadan
      [44.37, 33.32],  // Baghdad
      [31.24, 30.04],  // Cairo
      [10.18, 36.80],  // Kairouan / Tunis
      [-4.78, 37.88],  // Córdoba
      [11.26, 43.77],  // Florence
      [8.25, 49.99],   // Mainz
      [19.68, 54.36]   // Frombork
    ],
    waypointLabels: [
      'Luoyang',
      'Patna',
      'Kabul Corridor',
      'Hamadan',
      'Baghdad',
      'Cairo',
      'Tunis',
      'Córdoba',
      'Florence',
      'Mainz',
      'Frombork'
    ],
    carried: 'Papermaking, Indian zero & place-value algebra, experimental optics & printed star tables',
    story: 'Modern science grew from a relay race across civilizations rather than a single isolated spark. Chinese papermaking and Indian decimal math converged in Baghdad and Cairo, crossed North Africa into Al-Andalus, and fed Europe’s printing presses and astronomical revolution.',
    stopEventIds: [
      'cai-lun-paper',
      'aryabhata-zero',
      'house-of-wisdom',
      'ibn-al-haytham',
      'renaissance-florence',
      'gutenberg-press',
      'copernicus-heliocentric'
    ]
  },
  {
    id: 'columbian-atlantic-exchange',
    title: 'Atlantic Crossing & Columbian Exchange',
    start: 1492,
    end: 1825,
    domain: 'economics',
    color: '#F07B58',
    parchmentColor: '#9E3314',
    periodLabel: '1492 – 1825 CE',
    waypoints: [
      [-5.98, 37.39],  // Seville
      [-15.43, 28.12], // Canary Islands
      [-45.00, 25.50], // Mid-Atlantic
      [-74.53, 24.04], // Bahamas
      [-82.37, 23.11], // Havana
      [-96.13, 19.17]  // Veracruz
    ],
    waypointLabels: [
      'Seville',
      'Canary Islands',
      'Mid-Atlantic',
      'Bahamas',
      'Havana',
      'Veracruz'
    ],
    carried: 'Potatoes, maize, tomatoes, cacao, silver, horses, wheat & global ecological transformation',
    story: 'Once transatlantic trade winds linked Iberia, the Caribbean, and Mesoamerica, crops, animals, silver, and diseases reshaped every continent’s diet, population, and economy. The exchange brought devastating upheaval to Indigenous societies while weaving the Atlantic and Pacific into a single planetary market.',
    stopEventIds: ['columbus-1492', 'mexico-independence', 'cuban-missile-crisis']
  },
  {
    id: 'voc-cape-spice-route',
    title: 'Dutch VOC Roaring Forties Maritime Route',
    start: 1602,
    end: 1800,
    domain: 'economics',
    color: '#E8B44C',
    parchmentColor: '#8F5B08',
    periodLabel: '1602 – 1800 CE',
    waypoints: [
      [4.90, 52.37],   // Amsterdam
      [-23.60, 15.10], // Cape Verde
      [-10.00, -20.00], // South Atlantic
      [18.42, -33.92], // Cape Town
      [45.00, -38.00], // Roaring Forties West
      [76.00, -37.50], // Roaring Forties East
      [105.50, -6.10], // Sunda Strait
      [102.25, 2.19],  // Malacca
      [120.20, 23.00], // Tainan
      [129.87, 32.75]  // Nagasaki
    ],
    waypointLabels: [
      'Amsterdam',
      'Cape Verde',
      'South Atlantic',
      'Cape Town',
      'Roaring Forties (West)',
      'Roaring Forties (East)',
      'Sunda Strait',
      'Malacca',
      'Tainan',
      'Nagasaki'
    ],
    carried: 'Publicly traded stock capital, spices, Delft & Ming porcelain, telescopes & medical texts',
    story: 'Backed by the world’s first publicly traded shares in Amsterdam, Dutch East India Company fleets plunged south past Cape Town to ride the fierce Roaring Forties westerlies straight toward the Sunda Strait. From Java to Taiwan and Nagasaki’s Dejima island, their voyages linked global finance with East Asian trade and Rangaku learning.',
    stopEventIds: ['dutch-stock-exchange']
  },
  {
    id: 'suez-global-shortcut',
    title: 'Suez Canal Global Steam & Trade Artery',
    start: 1869,
    end: 2026,
    domain: 'economics',
    color: '#E4B860',
    parchmentColor: '#9A620C',
    periodLabel: '1869 CE – Present',
    waypoints: [
      [-0.13, 51.51],  // London
      [-5.35, 36.14],  // Gibraltar
      [14.51, 35.90],  // Malta
      [32.35, 30.59],  // Suez
      [43.30, 12.60],  // Bab-el-Mandeb
      [72.88, 19.08],  // Mumbai
      [103.82, 1.35],  // Singapore
      [114.17, 22.32], // Hong Kong
      [139.64, 35.44]  // Yokohama
    ],
    waypointLabels: [
      'London',
      'Gibraltar',
      'Malta',
      'Suez',
      'Bab-el-Mandeb',
      'Mumbai',
      'Singapore',
      'Hong Kong',
      'Yokohama'
    ],
    carried: '12% of modern world trade, container ships, telegraph cables, energy & manufactured goods',
    story: 'Cutting through the Isthmus of Suez in 1869 eliminated the grueling detour around Africa, slashing steamship voyages between Europe and Asia by thousands of miles. Paired with undersea telegraph cables and hub ports like Singapore, the corridor remains one of the indispensable arteries of global commerce.',
    stopEventIds: ['suez-canal', 'singapore-independence', 'meiji-restoration']
  },
  {
    id: 'ww2-atlantic-liberation',
    title: 'WWII Atlantic Lifeline & Liberation Front',
    start: 1939,
    end: 1945,
    domain: 'history',
    color: '#F06A6A',
    parchmentColor: '#A12020',
    periodLabel: '1939 – 1945 CE',
    waypoints: [
      [-74.00, 40.71], // New York
      [-63.57, 44.65], // Halifax
      [-32.00, 52.50], // Mid-Atlantic Gap
      [-1.50, 52.40],  // Liverpool / Bletchley
      [-0.85, 49.36],  // Normandy
      [2.35, 48.86],   // Paris
      [13.40, 52.52]   // Berlin
    ],
    waypointLabels: [
      'New York',
      'Halifax',
      'Mid-Atlantic Gap',
      'Liverpool / Bletchley',
      'Normandy',
      'Paris',
      'Berlin'
    ],
    carried: 'Allied supply convoys, radar, Enigma Ultra intelligence & D-Day liberation forces',
    story: 'Every Allied offensive in Western Europe depended on winning the Battle of the Atlantic, where convoys from North America braved U-boat wolfpacks across the Mid-Atlantic Gap. Guided by Bletchley Park’s Enigma decrypts and airborne radar, that lifeline built up the forces that landed at Normandy and liberated Western Europe.',
    stopEventIds: ['battle-of-atlantic', 'enigma-bletchley', 'd-day-normandy', 'world-war-2']
  }
];
