/**
 * Chronos Atlas — "Time Detective" Globe Challenge Cases
 * 24 handcrafted investigative mysteries spanning all 4 domains, multiple eras,
 * and 3 difficulty tiers ('Explorer', 'Historian', 'Grandmaster').
 */
window.CHRONO_CHALLENGES = [
  {
    id: 'case-eratosthenes',
    targetEventId: 'eratosthenes-earth',
    title: 'Shadows of the Summer Solstice',
    coords: [32.8998, 24.0889],
    country: 'Egypt',
    year: -240,
    yearLabel: 'c. 240 BCE',
    domain: 'science',
    difficulty: 'Historian',
    clues: [
      'Around 240 BCE, a chief librarian noticed that at noon on the summer solstice, sunlight reached the bottom of a deep vertical well without casting any shadow.',
      'By measuring a 7.2-degree shadow angle in a northern city on that exact same day and multiplying by 50, he calculated our planet’s circumference within a few percent.',
      'Trace the Nile Valley between the ancient library port of Alexandria and the southern river town of Syene (modern Aswan).'
    ],
    debrief: 'Eratosthenes proved that geometry and simple sunlight observations along the Nile could measure the entire Earth two millennia before satellites.'
  },
  {
    id: 'case-cai-lun',
    targetEventId: 'cai-lun-paper',
    title: 'The Mulberry Pulp Formula',
    coords: [112.454, 34.6197],
    country: 'China',
    year: 105,
    yearLabel: '105 CE',
    domain: 'culture',
    difficulty: 'Explorer',
    clues: [
      'In 105 CE, a court official presented an emperor with thin, flexible writing sheets that were far lighter than bamboo slats and far cheaper than woven silk.',
      'He mashed tree bark, hemp waste, old rags, and worn fishing nets in water, then lifted the tangled fibers onto a fine screen to dry into smooth sheets.',
      'Locate the Eastern Han imperial capital of Luoyang along the Luo River in the Central Plains of East Asia.'
    ],
    debrief: 'Cai Lun’s papermaking craft turned written books from rare luxuries into portable tools that fueled administration, poetry, and science across Eurasia.'
  },
  {
    id: 'case-house-of-wisdom',
    targetEventId: 'house-of-wisdom',
    title: 'The Round City of Scholars',
    coords: [44.3661, 33.3152],
    country: 'Iraq',
    year: 830,
    yearLabel: 'c. 830 CE',
    domain: 'science',
    difficulty: 'Explorer',
    clues: [
      'During the ninth century, a newly built circular metropolis hosted astronomers, physicians, and translators from Christian, Jewish, Muslim, and Zoroastrian backgrounds.',
      'Backed by caliphal patronage and affordable paper, scholars translated Greek, Persian, and Sanskrit treatises into Arabic—launching algebra, star catalogs, and clinical medicine.',
      'Search the banks of the Tigris River in central Mesopotamia where the Abbasid capital of Baghdad stood.'
    ],
    debrief: 'Baghdad’s House of Wisdom synthesized centuries of ancient knowledge from India, Greece, and Persia into a vibrant engine of original scientific discovery.'
  },
  {
    id: 'case-ibn-al-haytham',
    targetEventId: 'ibn-al-haytham',
    title: 'The Dark-Room Light Experiment',
    coords: [31.2357, 30.0444],
    country: 'Egypt',
    year: 1021,
    yearLabel: '1021 CE',
    domain: 'science',
    difficulty: 'Grandmaster',
    clues: [
      'In 1021 CE, a scholar placed under house arrest near a famous Fatimid mosque used his confinement to overturn ancient Greek theories that human eyes shoot out invisible beams.',
      'Working inside a darkened chamber with a pinhole aperture—a camera obscura—he used candle flames to prove light travels in straight lines and enters the eye to form vision.',
      'Pinpoint the Nile Delta metropolis of Cairo, where Al-Azhar University and the Citadel anchor the city.'
    ],
    debrief: 'Ibn al-Haytham’s Book of Optics insisted that hypotheses must be tested by repeatable experiments, laying a cornerstone of the modern scientific method.'
  },
  {
    id: 'case-magna-carta',
    targetEventId: 'magna-carta',
    title: 'The Meadow Charter of 1215',
    coords: [-0.5625, 51.4426],
    country: 'United Kingdom',
    year: 1215,
    yearLabel: '1215 CE',
    domain: 'history',
    difficulty: 'Explorer',
    clues: [
      'In June 1215, rebellious barons cornered an unpopular monarch beside a river meadow and forced his royal seal onto a parchment of 63 clauses.',
      'The charter promised that no free person could be imprisoned or stripped of property without lawful judgment—establishing that even a ruler must obey the law.',
      'Look just west of London along the River Thames at Runnymede in southern England.'
    ],
    debrief: 'Magna Carta became an enduring symbol of due process and constitutional limits on royal power across Britain and democratic charters worldwide.'
  },
  {
    id: 'case-hangul',
    targetEventId: 'hangul-korea',
    title: 'Twenty-Eight Letters for Everyone',
    coords: [126.978, 37.5665],
    country: 'South Korea',
    year: 1443,
    yearLabel: '1443 CE',
    domain: 'culture',
    difficulty: 'Explorer',
    clues: [
      'In 1443, a visionary monarch defied court scholars who hoarded thousands of complex classical characters, commissioning an alphabet so logical that ordinary people could learn it in days.',
      'Each consonant symbol was shaped like the tongue, lips, or throat forming that sound, then grouped neatly into square syllable blocks.',
      'Target the historic Joseon royal capital of Seoul along the Han River on the Korean Peninsula.'
    ],
    debrief: 'King Sejong’s Hangul alphabet democratized literacy, turning written expression from an elite privilege into a shared cultural birthright.'
  },
  {
    id: 'case-gutenberg',
    targetEventId: 'gutenberg-press',
    title: 'Precision Metal in the Wine Press',
    coords: [8.2473, 49.9929],
    country: 'Germany',
    year: 1450,
    yearLabel: 'c. 1450 CE',
    domain: 'culture',
    difficulty: 'Explorer',
    clues: [
      'Around 1450, a goldsmith-turned-inventor combined three existing tools—oil-based ink, a wooden screw press, and cast metal alloys—to break the monopoly of hand-copied manuscripts.',
      'Using a hand mold, he cast thousands of durable, interchangeable metal letters that locked into frames and printed hundreds of identical pages a day.',
      'Follow the Rhine River to the historic cathedral city of Mainz in western Germany.'
    ],
    debrief: 'Gutenberg’s movable-type press slashed book costs and allowed Reformation pamphlets, Renaissance art treatises, and scientific tables to spread across Europe.'
  },
  {
    id: 'case-constantinople',
    targetEventId: 'fall-of-constantinople',
    title: 'Chains Across the Golden Horn',
    coords: [28.9784, 41.0082],
    country: 'Turkey',
    year: 1453,
    yearLabel: '1453 CE',
    domain: 'history',
    difficulty: 'Historian',
    clues: [
      'In the spring of 1453, massive bronze siege cannons battered triple stone walls that had guarded an imperial capital for more than a thousand years.',
      'When a heavy iron chain blocked the harbor mouth, besieging forces greased wooden rollers and hauled dozens of warships overland across a hill overnight.',
      'Locate Istanbul straddling the Bosphorus Strait between Europe and Asia Minor.'
    ],
    debrief: 'Mehmed II’s conquest of Constantinople ended the Byzantine Empire, inaugurated the Ottoman classical age, and spurred European voyages for ocean routes to Asia.'
  },
  {
    id: 'case-florence',
    targetEventId: 'renaissance-florence',
    title: 'The Self-Supporting Brick Dome',
    coords: [11.2558, 43.7696],
    country: 'Italy',
    year: 1420,
    yearLabel: '1420–1500 CE',
    domain: 'culture',
    difficulty: 'Explorer',
    clues: [
      'In 1418, a civic guild challenged builders to cap a massive octagonal cathedral whose opening was too wide for any wooden scaffolding of the era.',
      'A brilliant architect solved the riddle using a double-shelled dome of herringbone brickwork that locked each ring tightly in place as it rose.',
      'Find the Tuscan city of Florence beside the Arno River in north-central Italy.'
    ],
    debrief: 'Brunelleschi’s Duomo and Florentine patronage of linear perspective and humanism transformed European art, architecture, and engineering.'
  },
  {
    id: 'case-copernicus',
    targetEventId: 'copernicus-heliocentric',
    title: 'The Cathedral Tower That Moved the Earth',
    coords: [19.6836, 54.3578],
    country: 'Poland',
    year: 1543,
    yearLabel: '1543 CE',
    domain: 'science',
    difficulty: 'Grandmaster',
    clues: [
      'Working quietly for decades in a brick cathedral tower overlooking a Baltic lagoon, a canon and physician doubted the clumsy epicycles used to predict planetary loops.',
      'In a book published on his deathbed in 1543, he placed the Sun near the center of the cosmos and showed that Earth’s daily spin and yearly orbit naturally explained retrograde motion.',
      'Locate the northern coastal town of Frombork on the Vistula Lagoon in Poland.'
    ],
    debrief: 'Copernicus’s heliocentric model ignited the Scientific Revolution by dethroning Earth from the center of the universe.'
  },
  {
    id: 'case-dutch-exchange',
    targetEventId: 'dutch-stock-exchange',
    title: 'Shares in the Spice Fleet',
    coords: [4.9041, 52.3676],
    country: 'Netherlands',
    year: 1602,
    yearLabel: '1602 CE',
    domain: 'economics',
    difficulty: 'Explorer',
    clues: [
      'In 1602, merchants tired of risking personal bankruptcy on single dangerous voyages pooled permanent capital into a chartered overseas trading giant.',
      'Ordinary citizens—from bakers to magistrates—could buy shares, written down in the company’s books, and sell them on, splitting both ocean risks and profits.',
      'Zero in on the canal-ringed port city of Amsterdam along the Amstel River.'
    ],
    debrief: 'The founding of the VOC and the Amsterdam Stock Exchange invented modern corporate equity and continuous public capital markets.'
  },
  {
    id: 'case-galileo',
    targetEventId: 'galileo-telescope',
    title: 'Four Moons in the Spyglass',
    coords: [11.8768, 45.4064],
    country: 'Italy',
    year: 1610,
    yearLabel: '1610 CE',
    domain: 'science',
    difficulty: 'Historian',
    clues: [
      'In 1609, a mathematics professor ground his own lenses and turned a Dutch novelty tube into a 20-power instrument. In January 1610 he pointed it at Jupiter.',
      'Night after night, he sketched four tiny bright specks shifting around Jupiter—proving visually that not all heavenly bodies orbit the Earth.',
      'Pinpoint the university city of Padua and nearby Venice in northeastern Italy.'
    ],
    debrief: 'Galileo’s Sidereus Nuncius turned the telescope into a tool of empirical discovery, providing direct observational evidence for the Copernican sky.'
  },
  {
    id: 'case-taj-mahal',
    targetEventId: 'taj-mahal',
    title: 'Inlaid Marble by the Yamuna',
    coords: [78.0421, 27.1751],
    country: 'India',
    year: 1653,
    yearLabel: '1632–1653 CE',
    domain: 'culture',
    difficulty: 'Explorer',
    clues: [
      'Over twenty years starting in 1632, twenty thousand stonecutters, calligraphers, and jewelers raised a symmetrical white mausoleum set inside formal Persian-style gardens.',
      'Artisans carved translucent marble and inlaid jasper, jade, and lapis lazuli in delicate floral patterns whose optical proportions shift gracefully in sunlight.',
      'Locate the historic Mughal city of Agra along the Yamuna River south of Delhi.'
    ],
    debrief: 'Completed in 1653, the Taj Mahal stands as a pinnacle of Mughal architecture blending Persian, Indian, and Central Asian craftsmanship.'
  },
  {
    id: 'case-newton',
    targetEventId: 'newton-principia',
    title: 'One Law for Apples and Orbits',
    coords: [0.1218, 52.2053],
    country: 'United Kingdom',
    year: 1687,
    yearLabel: '1687 CE',
    domain: 'science',
    difficulty: 'Historian',
    clues: [
      'Prompted by a 1684 coffeehouse bet among astronomers about why planets sweep elliptical paths, a reclusive fellow spent eighteen months drafting a three-volume masterpiece.',
      'With geometry and three laws of motion, his Principia proved that the exact same inverse-square force pulling a fruit downward holds the Moon in orbit.',
      'Find the university town of Cambridge along the River Cam northeast of London.'
    ],
    debrief: 'Newton’s Principia unified terrestrial and celestial mechanics under universal mathematical laws that still guide spacecraft trajectories today.'
  },
  {
    id: 'case-steam-engine',
    targetEventId: 'steam-engine',
    title: 'The Separate Condenser',
    coords: [-1.8904, 52.4862],
    country: 'United Kingdom',
    year: 1769,
    yearLabel: '1769 CE',
    domain: 'economics',
    difficulty: 'Historian',
    clues: [
      'While repairing a clunky mine-pumping engine in the 1760s, an instrument maker noticed that three-quarters of its coal was wasted reheating the main cylinder on every stroke.',
      'By routing exhaust vapor into a separate chilled chamber and converting up-and-down motion into rotary power, he multiplied fuel efficiency and freed factories from riverbanks.',
      'He had the idea in Glasgow. But look for Birmingham in the English Midlands, where he and his partner built the engines.'
    ],
    debrief: 'James Watt’s separate condenser turned steam into reliable rotary power for mills, mines, and locomotives, accelerating the Industrial Revolution.'
  },
  {
    id: 'case-jenner',
    targetEventId: 'jenner-vaccine',
    title: 'The Milkmaid’s Immunity',
    coords: [-2.4567, 51.6908],
    country: 'United Kingdom',
    year: 1796,
    yearLabel: '1796 CE',
    domain: 'science',
    difficulty: 'Grandmaster',
    clues: [
      'In May 1796, a country physician acted on local folklore claiming that dairy workers who caught mild blisters from cattle never contracted a dreaded, disfiguring plague.',
      'He inoculated an eight-year-old boy with fluid from a cowpox lesion and later showed the child was completely immune to live smallpox.',
      'Look along the Severn Vale in Gloucestershire at the rural town of Berkeley in western England.'
    ],
    debrief: 'Edward Jenner’s vaccination method launched modern immunology and led eventually to the complete global eradication of smallpox in 1980.'
  },
  {
    id: 'case-waitangi',
    targetEventId: 'nz-treaty-waitangi',
    title: 'Parchment on the Bay of Islands',
    coords: [174.0806, -35.2669],
    country: 'New Zealand',
    year: 1840,
    yearLabel: '1840 CE',
    domain: 'history',
    difficulty: 'Historian',
    clues: [
      'On February 6, 1840, over forty Indigenous chiefs and a royal naval representative debated beneath a canvas marquee before signing a bilingual founding agreement.',
      'Written in both English and the local Polynesian language—with subtle differences in how sovereignty and chieftainship were translated—copies traveled across two islands for more than 500 signatures.',
      'Pinpoint Waitangi in the Bay of Islands near the northern tip of New Zealand’s North Island.'
    ],
    debrief: 'Te Tiriti o Waitangi remains the foundational constitutional compact shaping bicultural governance and Indigenous rights in Aotearoa New Zealand.'
  },
  {
    id: 'case-suez',
    targetEventId: 'suez-canal',
    title: 'Joining Two Seas Through the Sand',
    coords: [32.3498, 30.5852],
    country: 'Egypt',
    year: 1869,
    yearLabel: '1869 CE',
    domain: 'economics',
    difficulty: 'Explorer',
    clues: [
      'In November 1869, an imperial yacht parade inaugurated a 164-kilometer sea-level waterway carved across desert lakes without a single lock.',
      'By slicing straight through a narrow sandy isthmus, steamships bound from Europe to Mumbai avoided a 9,000-kilometer detour around the southern tip of Africa.',
      'Locate the port of Suez at the northern mouth of the Red Sea linking to Port Said on the Mediterranean.'
    ],
    debrief: 'The Suez Canal rewired global maritime trade and geopolitics, remaining one of the busiest shipping bottlenecks on Earth.'
  },
  {
    id: 'case-meiji',
    targetEventId: 'meiji-restoration',
    title: 'Railways and the Charter Oath',
    coords: [139.6917, 35.6895],
    country: 'Japan',
    year: 1868,
    yearLabel: '1868 CE',
    domain: 'economics',
    difficulty: 'Grandmaster',
    clues: [
      'In 1868, after two and a half centuries of tightly controlled isolation under warrior rulers, young reformers restored direct imperial authority and swore to seek knowledge worldwide.',
      'Within a single generation, the nation abolished feudal domains, built telegraph lines, railways, and public schools, and industrialized faster than any peer outside Europe.',
      'Pinpoint Tokyo (formerly Edo) on Tokyo Bay on the eastern coast of Honshu.'
    ],
    debrief: 'The Meiji Restoration transformed Japan from a decentralized feudal realm into an industrialized constitutional state within decades.'
  },
  {
    id: 'case-australia-fed',
    targetEventId: 'australia-federation',
    title: 'Six Colonies United by Ballot',
    coords: [151.2093, -33.8688],
    country: 'Australia',
    year: 1901,
    yearLabel: '1901 CE',
    domain: 'history',
    difficulty: 'Grandmaster',
    clues: [
      'On January 1, 1901, cheering crowds gathered in a sunlit public park to witness the birth of a continental commonwealth forged without a single battle.',
      'Six separate self-governing colonies charged customs at each other’s borders until voters approved a shared federal constitution in public referendums.',
      'Locate Sydney’s Centennial Park on the southeastern Pacific coast (where Federation was proclaimed before Canberra was built).'
    ],
    debrief: 'Australia’s 1901 Federation demonstrated that rival colonies could negotiate a continental democracy peacefully through constitutional conventions and referendums.'
  },
  {
    id: 'case-wright',
    targetEventId: 'wright-brothers',
    title: 'Twelve Seconds Above the Dunes',
    coords: [-75.6708, 36.0176],
    country: 'United States',
    year: 1903,
    yearLabel: '1903 CE',
    domain: 'science',
    difficulty: 'Grandmaster',
    clues: [
      'On a freezing December morning in 1903, two bicycle mechanics hauled a spruce-and-muslin biplane onto a wooden launch rail into a steady 27 mph Atlantic headwind.',
      'Using a homemade wind tunnel, custom propellers, and wing-warping controls for three-axis steering, they achieved sustained, controlled, powered flight for 12 seconds.',
      'Find Kitty Hawk on North Carolina’s Outer Banks barrier islands.'
    ],
    debrief: 'By solving aerodynamic control rather than brute engine power alone, the Wright brothers opened the age of global aviation.'
  },
  {
    id: 'case-bletchley',
    targetEventId: 'enigma-bletchley',
    title: 'Station X and the Rotor Cipher',
    coords: [-0.7405, 51.9977],
    country: 'United Kingdom',
    year: 1941,
    yearLabel: '1940–1945 CE',
    domain: 'history',
    difficulty: 'Grandmaster',
    clues: [
      'Behind a quiet Victorian country mansion halfway between Oxford and Cambridge, mathematicians, chess masters, and Wrens worked in wooden huts under strict wartime secrecy.',
      'By exploiting predictable weather phrases ("cribs") and building electromechanical Bombe machines and programmable Colossus vacuum-tube computers, they broke daily changing rotor settings.',
      'Locate Bletchley Park just northwest of London in Buckinghamshire, England.'
    ],
    debrief: 'Ultra intelligence from Bletchley Park shortened World War II by safeguarding Atlantic convoys and D-Day while pioneering electronic computing.'
  },
  {
    id: 'case-singapore',
    targetEventId: 'singapore-independence',
    title: 'From Island Entrepôt to Global Hub',
    coords: [103.8198, 1.3521],
    country: 'Singapore',
    year: 1965,
    yearLabel: '1965 CE',
    domain: 'economics',
    difficulty: 'Historian',
    clues: [
      'On August 9, 1965, a crowded tropical island port with scarce fresh water and almost no natural resources found itself suddenly thrust into sovereign independence.',
      'By pairing zero-tolerance anti-corruption rules with universal public housing, bilingual technical education, and open container-port logistics, living standards leaped in one generation.',
      'Pinpoint the city-state at the southern tip of the Malay Peninsula guarding the Strait of Malacca.'
    ],
    debrief: 'Independent Singapore proved how strategic geography, clean institutions, and investment in human capital can transform a small island port.'
  },
  {
    id: 'case-www',
    targetEventId: 'world-wide-web',
    title: 'Hypertext in the Particle Lab',
    coords: [6.0557, 46.233],
    country: 'Switzerland',
    year: 1989,
    yearLabel: '1989–1991 CE',
    domain: 'culture',
    difficulty: 'Grandmaster',
    clues: [
      'In March 1989, a software engineer scribbled a modest proposal titled "Information Management" so visiting physicists wouldn’t lose track of papers stored across incompatible computers.',
      'Combining URLs, HTTP, and HTML on a NeXTcube workstation, he released the protocols royalty-free in 1993 so anyone on Earth could publish and link pages openly.',
      'Target CERN on the Franco-Swiss border just outside Geneva.'
    ],
    debrief: 'Tim Berners-Lee’s decision to gift the World Wide Web as an open, non-proprietary standard reshaped human culture, commerce, and knowledge sharing.'
  }
];
