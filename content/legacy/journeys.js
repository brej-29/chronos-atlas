/**
 * Chronos Atlas — Curated Guided Journeys
 * Each journey smoothly flies the camera across the globe & adjusts the timeline,
 * connecting major moments with clear narrative bridges.
 */
window.CHRONO_JOURNEYS = [
  {
    id: 'rome-arc',
    title: 'Rise & Fall of Rome',
    subtitle: 'From a rebellious city-state to a Mediterranean superpower—and its dramatic transformation.',
    aspect: 'history',
    durationLabel: '5 stops · 509 BCE – 537 CE',
    accent: '#E4B860',
    stops: [
      {
        eventId: 'roman-republic',
        zoom: 3.1,
        bridge: 'In 509 BCE, Rome overthrew its last king and shared his power between two consuls, chosen for a year, so that nobody could rule alone.'
      },
      {
        eventId: 'athens-democracy',
        zoom: 2.8,
        bridge: 'Just across the Ionian Sea in 508 BCE, neighboring Athens went even further—giving citizens direct votes in public assemblies.'
      },
      {
        eventId: 'augustus-empire',
        zoom: 2.8,
        bridge: 'After centuries of expansion and civil war, Augustus preserved Roman traditions while launching 200 years of unprecedented peace and engineering.'
      },
      {
        eventId: 'fall-of-rome',
        zoom: 3.0,
        bridge: 'Nearly five centuries later, pressure along vast borders fractured the Western Empire—ending the line of emperors in Italy.'
      },
      {
        eventId: 'hagia-sophia',
        zoom: 3.2,
        bridge: 'Yet Rome’s story didn’t end in 476. In the East, Constantinople carried Roman law, Greek learning, and monumental architecture forward for another millennium.'
      }
    ]
  },
  {
    id: 'ottoman-ascent',
    title: 'The Ottoman Ascent',
    subtitle: 'How a small Anatolian frontier state grew into a glittering empire across three continents.',
    aspect: 'history',
    durationLabel: '4 stops · 537 – 1566 CE',
    accent: '#D9A04C',
    stops: [
      {
        eventId: 'hagia-sophia',
        zoom: 3.1,
        bridge: 'For a thousand years, Constantinople stood as the jewel of the Mediterranean—anchored by the soaring dome of the Hagia Sophia.'
      },
      {
        eventId: 'ottoman-founding',
        zoom: 3.4,
        bridge: 'Just across the Sea of Marmara, Osman I founded a resilient frontier principality built on pragmatism, mobility, and ambition.'
      },
      {
        eventId: 'fall-of-constantinople',
        zoom: 3.4,
        bridge: 'In 1453, Mehmed II breached the legendary city walls with massive bronze cannons—making Istanbul the crossroads of a new imperial world.'
      },
      {
        eventId: 'suleiman-ottoman',
        zoom: 2.9,
        bridge: 'A century later, Sultan Suleiman and master architect Sinan brought the Ottoman Empire to its peak of law, art, and global diplomacy.'
      }
    ]
  },
  {
    id: 'golden-inquiry',
    title: 'Golden Age of Inquiry',
    subtitle: 'Follow the trail of zero, algebra, paper, and optics as knowledge traveled from India and China to Baghdad and Cairo.',
    aspect: 'science',
    durationLabel: '5 stops · 105 – 1021 CE',
    accent: '#4AD4B8',
    stops: [
      {
        eventId: 'cai-lun-paper',
        zoom: 2.6,
        bridge: 'Every scientific golden age needs affordable books. In Han China, Cai Lun’s papermaking turned knowledge from a luxury into a portable craft.'
      },
      {
        eventId: 'aryabhata-zero',
        zoom: 2.8,
        bridge: 'In India, Aryabhata unlocked place-value math and Earth’s daily spin—insights that soon traveled west along Silk Road trade routes.'
      },
      {
        eventId: 'house-of-wisdom',
        zoom: 3.0,
        bridge: 'When paper and Indian numerals reached Abbasid Baghdad, scholars of every faith gathered to translate and expand the world’s science.'
      },
      {
        eventId: 'al-khwarizmi-algebra',
        zoom: 3.3,
        bridge: 'Right inside that vibrant circle, Al-Khwarizmi forged algebra and step-by-step algorithms that still power every computer today.'
      },
      {
        eventId: 'ibn-al-haytham',
        zoom: 3.0,
        bridge: 'Moving west to Cairo, Ibn al-Haytham insisted on proving ideas through dark-room experiments—laying the cornerstone of the scientific method.'
      }
    ]
  },
  {
    id: 'renaissance-awakening',
    title: 'Renaissance & Starlight',
    subtitle: 'How art, printing presses, and telescopes transformed Europe’s picture of both Earth and the cosmos.',
    aspect: 'science',
    durationLabel: '5 stops · 1420 – 1687 CE',
    accent: '#6CC4F0',
    stops: [
      {
        eventId: 'renaissance-florence',
        zoom: 3.2,
        bridge: 'In Florence, rediscovered classical learning and bold patrons turned curiosity into engineering marvels like the Duomo dome.'
      },
      {
        eventId: 'gutenberg-press',
        zoom: 3.1,
        bridge: 'North in Mainz, Gutenberg’s printing press meant a breakthrough in one city could be checked and built upon across Europe within weeks.'
      },
      {
        eventId: 'copernicus-heliocentric',
        zoom: 3.0,
        bridge: 'Armed with printed star tables, Copernicus dared to place the Sun—not Earth—at the center of our planetary system.'
      },
      {
        eventId: 'galileo-telescope',
        zoom: 3.2,
        bridge: 'Turning a homemade spyglass skyward in Italy, Galileo spotted Jupiter’s moons—giving direct visual proof that Earth wasn’t the sole center.'
      },
      {
        eventId: 'newton-principia',
        zoom: 3.0,
        bridge: 'Finally, in Cambridge, Isaac Newton unified falling apples and orbiting planets under one clear mathematical law of gravity.'
      }
    ]
  },
  {
    id: 'silk-to-global',
    title: 'Connecting the Planet',
    subtitle: 'Trace how caravans, empires, and ships stitched separate worlds into one global network.',
    aspect: 'history',
    durationLabel: '4 stops · 130 BCE – 1492 CE',
    accent: '#E09A6A',
    stops: [
      {
        eventId: 'silk-road',
        zoom: 2.3,
        bridge: 'From Chang’an in China, ancient caravan routes opened the first enduring overland bridge across Eurasia.'
      },
      {
        eventId: 'mongol-pax',
        zoom: 2.0,
        bridge: 'A millennium later, the Pax Mongolica turned that patchwork of trails into a single safe corridor spanning from Beijing to Eastern Europe.'
      },
      {
        eventId: 'fall-of-constantinople',
        zoom: 3.0,
        bridge: 'When Ottoman power transformed the eastern Mediterranean in 1453, European rivals searched urgently for new ocean routes to Asia.'
      },
      {
        eventId: 'columbus-1492',
        zoom: 2.1,
        bridge: 'Sailing west across the Atlantic, ships linked the Eastern and Western Hemispheres for the first time in modern history.'
      }
    ]
  },
  {
    id: 'alexandria-to-web',
    title: 'From Euclid to the Web',
    subtitle: 'A sweeping scientific voyage from ancient geometric proof to physics, spaceflight, and global connectivity.',
    aspect: 'science',
    durationLabel: '6 stops · 300 BCE – 1989 CE',
    accent: '#48D1B5',
    stops: [
      {
        eventId: 'euclid-elements',
        zoom: 2.9,
        bridge: 'In ancient Alexandria, Euclid proved that complex truths can be built step by step from simple, clear rules.'
      },
      {
        eventId: 'eratosthenes-earth',
        zoom: 2.8,
        bridge: 'In the same city, Eratosthenes used sunlight and shadows to measure the circumference of our planet with astonishing accuracy.'
      },
      {
        eventId: 'faraday-electricity',
        zoom: 3.1,
        bridge: 'Two millennia later, Faraday’s discovery of electromagnetic induction gave humanity electricity on demand.'
      },
      {
        eventId: 'einstein-relativity',
        zoom: 3.2,
        bridge: 'In Switzerland and later in Berlin, Einstein rewrote our understanding of time, space, and gravity—crucial for modern satellites and physics.'
      },
      {
        eventId: 'apollo-11',
        zoom: 2.4,
        bridge: 'With Newton’s laws, big rockets and early computers, humans finally walked on the Moon.'
      },
      {
        eventId: 'world-wide-web',
        zoom: 3.0,
        bridge: 'Back in Geneva, Tim Berners-Lee gifted the open World Wide Web—connecting billions of curious minds around the globe.'
      }
    ]
  },
  {
    id: 'wars-turning-points',
    title: 'Wars That Shaped the Modern World',
    subtitle: 'Triggers, turning points, and breakthroughs—from WWI trenches and Enigma codebreaking to D-Day, the Cold War, and the Gulf War.',
    aspect: 'history',
    durationLabel: '7 stops · 1914 – 1991 CE',
    accent: '#E07A5F',
    stops: [
      {
        eventId: 'world-war-1',
        zoom: 2.8,
        bridge: 'A single assassination in 1914 triggered Europe’s alliance system—toppling four empires and redrawing modern borders.'
      },
      {
        eventId: 'enigma-bletchley',
        zoom: 3.3,
        bridge: 'In WWII, codebreakers at Bletchley Park read Nazi Germany’s Enigma messages, building on work by Polish mathematicians.'
      },
      {
        eventId: 'battle-of-atlantic',
        zoom: 2.1,
        bridge: 'Armed with Enigma decrypts, radar, and convoys, the Allies broke the U-boat threat keeping Britain and Europe supplied.'
      },
      {
        eventId: 'd-day-normandy',
        zoom: 3.3,
        bridge: 'Securing the Atlantic enabled Operation Overlord—the largest amphibious invasion in history at Normandy.'
      },
      {
        eventId: 'cold-war',
        zoom: 2.8,
        bridge: 'Defeating fascism gave way to a 44-year ideological and space-race standoff between the U.S. and Soviet Union.'
      },
      {
        eventId: 'cuban-missile-crisis',
        zoom: 2.6,
        bridge: 'For 13 tense days in October 1962, letters and talks between Moscow and Washington pulled the world back from nuclear war.'
      },
      {
        eventId: 'gulf-war',
        zoom: 2.9,
        bridge: 'As the Cold War ended, a coalition of about 35 countries liberated Kuwait—in the first war that people around the world watched live on television.'
      }
    ]
  },
  {
    id: 'forging-nations',
    title: 'Forging Modern Nations',
    subtitle: 'How major countries formed across continents—from the U.S. and New Zealand to Australia, Germany, India, Singapore, and the UAE.',
    aspect: 'history',
    durationLabel: '7 stops · 1776 – 1971 CE',
    accent: '#E4B860',
    stops: [
      {
        eventId: 'us-independence',
        zoom: 2.6,
        bridge: 'In 1776, thirteen colonies broke from Britain and inspired constitutional republics around the globe.'
      },
      {
        eventId: 'nz-treaty-waitangi',
        zoom: 2.7,
        bridge: 'Half a world away in 1840, Māori chiefs and the British Crown signed Te Tiriti o Waitangi—shaping Aotearoa New Zealand.'
      },
      {
        eventId: 'germany-unification',
        zoom: 3.1,
        bridge: 'In Europe, dozens of kingdoms and duchies unified into Germany in 1871—before reuniting peacefully in 1990.'
      },
      {
        eventId: 'australia-federation',
        zoom: 2.3,
        bridge: 'In 1901, six self-governing colonies united peacefully by referendum to form the Commonwealth of Australia.'
      },
      {
        eventId: 'india-independence',
        zoom: 2.6,
        bridge: 'In 1947, a historic non-violent movement ended British rule and built the world’s largest democracy.'
      },
      {
        eventId: 'singapore-independence',
        zoom: 3.0,
        bridge: 'In 1965, tiny independent Singapore turned education and open trade into a generation-defining transformation.'
      },
      {
        eventId: 'uae-union-1971',
        zoom: 3.0,
        bridge: 'And in 1971, six Gulf emirates united peacefully as the United Arab Emirates. A seventh joined in February 1972.'
      }
    ]
  },
  {
    id: 'trade-arteries',
    title: 'Money, Markets & Global Trade',
    subtitle: 'From Silk Road caravans and Amsterdam’s first stock exchange to the Suez Canal, Bretton Woods, and Singapore.',
    aspect: 'economics',
    durationLabel: '6 stops · 130 BCE – 1965 CE',
    accent: '#F4A261',
    stops: [
      {
        eventId: 'silk-road',
        zoom: 2.3,
        bridge: 'Long before container ships, overland caravans carried silk, spices, paper, and silver across Eurasia’s Silk Road.'
      },
      {
        eventId: 'columbus-1492',
        zoom: 2.2,
        bridge: 'When ocean voyages linked the Americas and Afro-Eurasia in 1492, crops, silver, and shipping forged the first truly global market.'
      },
      {
        eventId: 'dutch-stock-exchange',
        zoom: 3.3,
        bridge: 'To share the huge risks of oceanic trade, Amsterdam opened the world’s first public stock exchange in 1602.'
      },
      {
        eventId: 'suez-canal',
        zoom: 3.1,
        bridge: 'Carved across Egypt’s desert in 1869, the Suez Canal slashed sea voyages between Europe and Asia by thousands of miles.'
      },
      {
        eventId: 'bretton-woods',
        zoom: 2.8,
        bridge: 'In 1944, delegates from 44 nations met in New Hampshire to build the postwar monetary rules, IMF, and World Bank.'
      },
      {
        eventId: 'singapore-independence',
        zoom: 3.2,
        bridge: 'At the crossroads of Asia’s sea lanes, independent Singapore turned open trade and port logistics into astonishing prosperity.'
      }
    ]
  },
  {
    id: 'masterpieces-culture',
    title: 'Masterpieces of Stone, Script & Art',
    subtitle: 'How paper, soaring domes, Hangul letters, movable type, and marble monuments carried human creativity across centuries.',
    aspect: 'culture',
    durationLabel: '6 stops · 105 – 1653 CE',
    accent: '#E9C46A',
    stops: [
      {
        eventId: 'cai-lun-paper',
        zoom: 2.7,
        bridge: 'Every library begins with affordable pages: in 105 CE, Cai Lun perfected lightweight papermaking in Han China.'
      },
      {
        eventId: 'hagia-sophia',
        zoom: 3.2,
        bridge: 'Four centuries later in Constantinople, architects lifted Hagia Sophia’s luminous dome seemingly out of sunlight itself.'
      },
      {
        eventId: 'renaissance-florence',
        zoom: 3.2,
        bridge: 'In 15th-century Florence, artists and engineers revived classical proportion—vaulting the Duomo and redefining painting.'
      },
      {
        eventId: 'hangul-korea',
        zoom: 3.1,
        bridge: 'Across the continent in 1443, Korea’s King Sejong designed Hangul so every citizen—not just scholars—could read and write.'
      },
      {
        eventId: 'gutenberg-press',
        zoom: 3.1,
        bridge: 'Just years later in Mainz, Gutenberg’s movable metal type multiplied books from rare treasures into everyday companions.'
      },
      {
        eventId: 'taj-mahal',
        zoom: 3.0,
        bridge: 'Completed in Agra in 1653, the Taj Mahal united Persian, Indian, and Central Asian artistry in inlaid white marble.'
      }
    ]
  },
  {
    id: 'medicine-lifesavers',
    title: 'Saving Billions: Medicine & Biology',
    subtitle: 'From medieval medical encyclopedias to smallpox vaccination, penicillin, and cracking the double helix of DNA.',
    aspect: 'science',
    durationLabel: '4 stops · 1025 – 1953 CE',
    accent: '#4AD4B8',
    stops: [
      {
        eventId: 'ibn-sina-canon',
        zoom: 2.9,
        bridge: 'In 1025, Ibn Sina’s Canon of Medicine brought anatomy, medicines and rules for testing them into one textbook studied for 600 years.'
      },
      {
        eventId: 'jenner-vaccine',
        zoom: 3.2,
        bridge: 'In 1796 rural England, Edward Jenner proved mild cowpox protected against deadly smallpox—launching modern vaccination.'
      },
      {
        eventId: 'penicillin',
        zoom: 3.2,
        bridge: 'In 1928 London, Alexander Fleming noticed stray mold killing bacteria—unlocking penicillin and the age of antibiotics.'
      },
      {
        eventId: 'dna-structure',
        zoom: 3.2,
        bridge: 'And in 1953, Rosalind Franklin’s X-rays and Cambridge models revealed DNA’s double helix—the blueprint of all living things.'
      }
    ]
  },
  {
    id: 'rule-of-law',
    title: 'Charters of Freedom & Human Rights',
    subtitle: 'Trace humanity’s long struggle to replace arbitrary power with written charters, citizen votes, and universal rights.',
    aspect: 'history',
    durationLabel: '6 stops · 539 BCE – 1945 CE',
    accent: '#E4B860',
    stops: [
      {
        eventId: 'cyrus-cylinder',
        zoom: 2.8,
        bridge: 'In 539 BCE Babylon, the Cyrus Cylinder recorded an early royal promise respecting diverse peoples and local faiths.'
      },
      {
        eventId: 'athens-democracy',
        zoom: 3.2,
        bridge: 'Thirty years later in Athens, citizens broke noble monopoly and began voting directly on laws in public assemblies.'
      },
      {
        eventId: 'ashoka-edicts',
        zoom: 2.7,
        bridge: 'Across India around 260 BCE, Emperor Ashoka carved stone pillars pledging humane governance, peace, and religious tolerance.'
      },
      {
        eventId: 'magna-carta',
        zoom: 3.2,
        bridge: 'At Runnymede in 1215, Magna Carta wrote into English law that even a monarch must obey due process and the rule of law.'
      },
      {
        eventId: 'french-revolution',
        zoom: 3.2,
        bridge: 'In 1789 Paris, the Declaration of the Rights of Man proclaimed that liberty and legal equality belong to all citizens.'
      },
      {
        eventId: 'un-charter',
        zoom: 2.7,
        bridge: 'Emerging from World War II in 1945, nations signed the UN Charter to protect peace, sovereignty, and universal human rights.'
      }
    ]
  },
  {
    id: 'digital-computing',
    title: 'From Algorithms to the Open Web',
    subtitle: 'Follow the chain of ideas from Baghdad’s algebra and Bletchley Park codebreakers to transistors, Apollo, and the Web.',
    aspect: 'science',
    durationLabel: '5 stops · 820 – 1989 CE',
    accent: '#4CC9F0',
    stops: [
      {
        eventId: 'al-khwarizmi-algebra',
        zoom: 3.1,
        bridge: 'In 9th-century Baghdad, Al-Khwarizmi taught systematic step-by-step problem solving—giving us the very word "algorithm."'
      },
      {
        eventId: 'enigma-bletchley',
        zoom: 3.3,
        bridge: 'During WWII at Bletchley Park, Alan Turing and codebreakers turned mathematical logic into fast machines.'
      },
      {
        eventId: 'transistor-1947',
        zoom: 2.9,
        bridge: 'In 1947 New Jersey, Bell Labs physicists invented the tiny solid-state transistor—replacing fragile, hot vacuum tubes.'
      },
      {
        eventId: 'apollo-11',
        zoom: 2.5,
        bridge: 'Shrunken silicon integrated circuits powered the Apollo Guidance Computer that landed astronauts safely on the Moon in 1969.'
      },
      {
        eventId: 'world-wide-web',
        zoom: 3.1,
        bridge: 'At CERN in 1989, Tim Berners-Lee proposed the World Wide Web, free for all from 1993—weaving those computers into a global public commons.'
      }
    ]
  },
  {
    id: 'southern-pacific',
    title: 'Pacific & Asian Transformations',
    subtitle: 'How treaties, rapid modernization, referendums, and independence forged vibrant modern nations across the Pacific and Asia.',
    aspect: 'history',
    durationLabel: '6 stops · 1840 – 1971 CE',
    accent: '#D9A04C',
    stops: [
      {
        eventId: 'nz-treaty-waitangi',
        zoom: 2.8,
        bridge: 'In 1840, Māori chiefs and the British Crown signed Te Tiriti o Waitangi—anchoring modern bicultural Aotearoa New Zealand.'
      },
      {
        eventId: 'meiji-restoration',
        zoom: 2.9,
        bridge: 'Beginning in 1868, Japan’s Meiji Restoration rapidly built railways, universities, and industry in a single generation.'
      },
      {
        eventId: 'australia-federation',
        zoom: 2.4,
        bridge: 'In 1901, six self-governing colonies united peacefully by public referendum to form the Commonwealth of Australia.'
      },
      {
        eventId: 'india-independence',
        zoom: 2.6,
        bridge: 'In 1947, India’s freedom movement ended imperial rule and launched the world’s largest constitutional democracy.'
      },
      {
        eventId: 'singapore-independence',
        zoom: 3.1,
        bridge: 'In 1965, newly independent Singapore invested in housing, education, and clean governance to transform a small island port.'
      },
      {
        eventId: 'uae-union-1971',
        zoom: 3.0,
        bridge: 'And in 1971, six Gulf emirates joined together peacefully as the United Arab Emirates. A seventh joined in February 1972.'
      }
    ]
  }
];
