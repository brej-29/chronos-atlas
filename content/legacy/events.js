/**
 * Chronos Atlas — Curated Historical & Scientific Events
 * Written in clear, vivid, accessible language with verifiable evidence,
 * further reading links, and recommended books.
 */
window.CHRONO_EVENTS = [
  // ================= CLASSICAL ANTIQUITY =================
  {
    id: 'athens-democracy',
    title: 'Birth of Athenian Democracy',
    year: -508,
    yearLabel: '508 BCE',
    era: 'antiquity',
    aspect: 'history',
    category: 'Governance',
    location: 'Athens, Greece',
    country: 'Greece',
    coords: [23.7275, 37.9838],
    summary: 'Citizens of Athens break aristocratic rule and invent direct voting in public assemblies.',
    story: [
      'After years of bitter feuds between wealthy families and tyrants, the Athenian reformer Cleisthenes reorganized the city so power flowed from neighborhoods rather than noble bloodlines. Every eligible male citizen could walk onto the Pnyx hill, listen to speeches, and vote directly on laws and wars.',
      'It was far from modern democracy—women, enslaved people, and foreigners could not vote—yet for the first time in documented history, ordinary farmers and craftsmen held legal authority equal to wealthy landowners.'
    ],
    whyItMattered: [
      'Introduced the core idea that political legitimacy comes from citizens, not kings.',
      'Sparked an explosion of philosophy, theater, history-writing, and civic architecture.',
      'Inspired modern constitutional republics more than two thousand years later.'
    ],
    evidence: 'Inscribed marble decrees, bronze ballots and stone machines for drawing jurors by lot (kleroteria), and firsthand accounts by Herodotus, Thucydides, and Aristotle’s Constitution of the Athenians.',
    keyFigures: [
      { name: 'Cleisthenes', role: 'Statesman & democratic reformer' },
      { name: 'Pericles', role: 'Later leader of Athens’ golden age' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Raphael_School_of_Athens.jpg/960px-Raphael_School_of_Athens.jpg',
    imageCaption: 'The School of Athens by Raphael, celebrating classical Greek civic and philosophical thought.',
    articles: [
      { label: 'Athenian Democracy', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Athenian_democracy' },
      { label: 'Athenian Democracy', source: 'World History Encyclopedia', url: 'https://www.worldhistory.org/Athenian_Democracy/' }
    ],
    books: [
      { title: 'The Greeks: A Global History', author: 'Roderick Beaton', year: '2021', note: 'Clear, sweeping narrative of how Greek city-states reshaped the ancient world.' },
      { title: 'Persian Fire', author: 'Tom Holland', year: '2005', note: 'Reads like a thriller covering Greece’s dramatic clash with Persia.' }
    ],
    related: ['cyrus-cylinder', 'euclid-elements', 'roman-republic']
  },
  {
    id: 'cyrus-cylinder',
    title: 'Cyrus & the Persian Empire',
    year: -539,
    yearLabel: '539 BCE',
    era: 'antiquity',
    aspect: 'history',
    category: 'Empire',
    location: 'Babylon, Iraq',
    country: 'Iraq',
    coords: [44.4208, 32.5364],
    summary: 'Cyrus the Great conquers Babylon and lets the peoples of his vast empire keep their gods and customs.',
    story: [
      'When Cyrus II entered Babylon in 539 BCE, he surprised the ancient world by sparing its temples and allowing exiled peoples—including Jewish communities—to return home and rebuild their sanctuaries. Rather than crushing local identities, the Achaemenid Persian Empire ruled as a federation of provinces linked by the Royal Road.',
      'This approach helped Persia become the largest empire the world had yet seen, stretching from Egypt and Greece all the way to the Indus Valley, held together by efficient postal couriers, standard coinage, and smart administration.'
    ],
    whyItMattered: [
      'Showed how one empire could rule many peoples and let them keep their customs.',
      'Built the Royal Road—one of history’s first long-distance communication networks.',
      'Produced the Cyrus Cylinder, often celebrated as an early charter of religious tolerance.'
    ],
    evidence: 'The clay Cyrus Cylinder discovered in Babylon (1879), Persepolis reliefs, Behistun inscription, and Babylonian astronomical diaries.',
    keyFigures: [
      { name: 'Cyrus the Great', role: 'Founder of the Achaemenid Empire' },
      { name: 'Darius I', role: 'Builder of Persepolis & the Royal Road' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Cyrus_Cylinder.jpg/960px-Cyrus_Cylinder.jpg',
    imageCaption: 'The Cyrus Cylinder, a baked-clay proclamation from 539 BCE now housed in the British Museum.',
    articles: [
      { label: 'Cyrus Cylinder', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Cyrus_Cylinder' },
      { label: 'Achaemenid Empire', source: 'Britannica', url: 'https://www.britannica.com/topic/Achaemenian-dynasty' }
    ],
    books: [
      { title: 'Cyrus the Great', author: 'Richard Stoneman', year: '2015', note: 'Accessible biography separating real archaeological proof from legend.' },
      { title: 'The Persian Empire', author: 'Amélie Kuhrt', year: '2007', note: 'Gold-standard documentary look at Persian life and rule.' }
    ],
    related: ['athens-democracy', 'ashoka-edicts', 'silk-road']
  },
  {
    id: 'roman-republic',
    title: 'Rise of the Roman Republic',
    year: -509,
    yearLabel: '509 BCE',
    era: 'antiquity',
    aspect: 'history',
    category: 'Empire',
    location: 'Rome, Italy',
    country: 'Italy',
    coords: [12.4964, 41.9028],
    summary: 'Rome expels its last king and builds a balanced system of Senate, consuls, and written law.',
    story: [
      'Tired of royal abuse, Romans overthrew their monarchy and designed a government where no single person held total power for life. Two elected consuls shared command for just one year, checked by the Senate and popular assemblies—and later by tribunes protecting ordinary citizens.',
      'Over the next three centuries, Roman discipline, engineering, and willingness to turn defeated rivals into allies allowed a modest city on the Tiber River to unify Italy and eventually dominate the entire Mediterranean.'
    ],
    whyItMattered: [
      'Laid the foundations for modern legal codes, vetoes, and checks and balances.',
      'Turned written law (the Twelve Tables) into public knowledge rather than priestly secrets.',
      'Built the civic engine that powered one of history’s most influential empires.'
    ],
    evidence: 'Inscribed stone laws, Roman coins, surviving Republican temples, and histories by Polybius, Livy, and Cicero.',
    keyFigures: [
      { name: 'Lucius Junius Brutus', role: 'Traditional founder of the Republic' },
      { name: 'Scipio Africanus', role: 'General who defeated Hannibal' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Maccari-Cicero.jpg/960px-Maccari-Cicero.jpg',
    imageCaption: 'Cicero addressing the Roman Senate in a famous 19th-century fresco by Cesare Maccari.',
    articles: [
      { label: 'Roman Republic', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Roman_Republic' },
      { label: 'Roman Republic', source: 'World History Encyclopedia', url: 'https://www.worldhistory.org/Roman_Republic/' }
    ],
    books: [
      { title: 'SPQR: A History of Ancient Rome', author: 'Mary Beard', year: '2015', note: 'Witty, crystal-clear masterpiece on how Rome really worked.' },
      { title: 'The Storm Before the Storm', author: 'Mike Duncan', year: '2017', note: 'Shows the exact cracks that turned the Republic into an Empire.' }
    ],
    related: ['athens-democracy', 'augustus-empire', 'fall-of-rome']
  },
  {
    id: 'euclid-elements',
    title: 'Euclid’s Elements & Proof',
    year: -300,
    yearLabel: 'c. 300 BCE',
    era: 'antiquity',
    aspect: 'science',
    category: 'Mathematics',
    location: 'Alexandria, Egypt',
    country: 'Egypt',
    coords: [29.9187, 31.2001],
    summary: 'Euclid organizes geometry from five simple axioms, creating the gold standard of logical proof.',
    story: [
      'Working in the newly built intellectual hub of Alexandria, the mathematician Euclid gathered centuries of Egyptian, Babylonian, and Greek math into 13 clear books called the Elements. Instead of just giving formulas to memorize, he proved every single theorem step by step from a handful of self-evident truths.',
      'The Elements became the second most widely printed book in history after the Bible. For more than two millennia, students from Baghdad to London learned how to think clearly by working through Euclid’s diagrams.'
    ],
    whyItMattered: [
      'Established deductive proof—the backbone of mathematics, computer science, and logic.',
      'Modeled how complex knowledge can be built from simple, transparent rules.',
      'Directly inspired thinkers from Al-Khwarizmi and Newton to Einstein.'
    ],
    evidence: 'Ancient papyrus fragments found at Oxyrhynchus (Egypt) and medieval Greek and Arabic manuscript copies preserving the 13 books.',
    keyFigures: [
      { name: 'Euclid', role: 'Mathematician of Alexandria' },
      { name: 'Archimedes', role: 'Brilliant successor in physics & geometry' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Euclid.jpg/640px-Euclid.jpg',
    imageCaption: 'Idealized Renaissance portrait of Euclid holding geometric instruments.',
    articles: [
      { label: 'Euclid’s Elements', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Euclid%27s_Elements' },
      { label: 'Euclid', source: 'Britannica', url: 'https://www.britannica.com/biography/Euclid-Greek-mathematician' }
    ],
    books: [
      { title: 'Alexandria: The City That Changed the World', author: 'Islam Issa', year: '2023', note: 'Vivid portrait of the ancient city’s library and scientific spark.' },
      { title: 'The Joy of x', author: 'Steven Strogatz', year: '2012', note: 'Playful, friendly tour of how Euclid’s ideas still power modern life.' }
    ],
    related: ['eratosthenes-earth', 'house-of-wisdom', 'newton-principia']
  },
  {
    id: 'ashoka-edicts',
    title: 'Ashoka’s Edicts of Compassion',
    year: -260,
    yearLabel: 'c. 260 BCE',
    era: 'antiquity',
    aspect: 'history',
    category: 'Governance',
    location: 'Pataliputra (Patna), India',
    country: 'India',
    coords: [85.1376, 25.5941],
    summary: 'Shocked by war, Emperor Ashoka carves messages of peace, hospitals, and religious respect into stone.',
    story: [
      'After winning the brutal Kalinga War, Emperor Ashoka of the Mauryan Empire was overwhelmed by the suffering his armies had caused. He publicly renounced aggressive conquest and embraced Dharma—a policy of non-violence, moral responsibility, and care for all living beings.',
      'To make sure everyone heard him, Ashoka erected polished sandstone pillars and rock edicts across South Asia announcing free medical care, shaded roads, animal protections, and respectful dialogue among all faiths.'
    ],
    whyItMattered: [
      'One of the earliest documented state policies prioritizing public welfare and religious harmony.',
      'His edicts preserved the oldest widely deciphered writing in India (Brahmi script).',
      'Helped spread Buddhism across Sri Lanka, Central Asia, and East Asia.'
    ],
    evidence: 'Over 30 surviving rock and pillar edicts standing across India, Nepal, Pakistan, and Afghanistan.',
    keyFigures: [
      { name: 'Emperor Ashoka', role: 'Third Mauryan ruler' },
      { name: 'James Prinsep', role: 'Scholar who deciphered Brahmi in 1837' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Sarnath_capital.jpg/640px-Sarnath_capital.jpg',
    imageCaption: 'The Lion Capital of Ashoka at Sarnath, later adopted as the national emblem of India.',
    articles: [
      { label: 'Edicts of Ashoka', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Edicts_of_Ashoka' },
      { label: 'Ashoka', source: 'World History Encyclopedia', url: 'https://www.worldhistory.org/Ashoka_the_Great/' }
    ],
    books: [
      { title: 'Ashoka: The Search for India’s Lost Emperor', author: 'Charles Allen', year: '2012', note: 'Captivating detective story of how Ashoka’s lost pillars were rediscovered.' },
      { title: 'Early India', author: 'Romila Thapar', year: '2002', note: 'Authoritative, readable overview from the Indus Valley to the Guptas.' }
    ],
    related: ['cyrus-cylinder', 'silk-road', 'aryabhata-zero']
  },
  {
    id: 'eratosthenes-earth',
    title: 'Measuring the Circumference of Earth',
    year: -240,
    yearLabel: 'c. 240 BCE',
    era: 'antiquity',
    aspect: 'science',
    category: 'Astronomy',
    location: 'Alexandria & Syene, Egypt',
    country: 'Egypt',
    coords: [32.8998, 24.0889],
    summary: 'Using a single stick’s shadow and simple geometry, Eratosthenes calculates the size of the planet.',
    story: [
      'As chief librarian of Alexandria, Eratosthenes heard that on the summer solstice at noon, sunlight shone straight to the bottom of a deep well in Syene (modern Aswan)—meaning the sun was directly overhead. Yet in Alexandria on the exact same day, vertical sticks cast a shadow of about 7.2 degrees.',
      'Knowing that 7.2 degrees is one-fiftieth of a full circle, he multiplied the distance between the two cities by 50. With zero telescopes or satellites, he estimated Earth’s circumference to within a few percent of the true modern measurement.'
    ],
    whyItMattered: [
      'Proved that careful observation plus simple math can reveal planetary truths.',
      'Coined the word "geography" and sketched one of the earliest world maps with latitude lines.',
      'Demonstrated definitively that educated ancient scholars knew Earth was a sphere.'
    ],
    evidence: 'Detailed mathematical description preserved by the Greek astronomer Cleomedes and cited by Strabo.',
    keyFigures: [
      { name: 'Eratosthenes', role: 'Chief Librarian of Alexandria, mathematician & geographer' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Eratosthenes_measure_of_Earth_circumference.svg/640px-Eratosthenes_measure_of_Earth_circumference.svg.png',
    imageCaption: 'How comparing noon shadows in Alexandria and Syene revealed the curve of the Earth.',
    articles: [
      { label: 'Eratosthenes', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Eratosthenes' },
      { label: 'Earth’s Circumference', source: 'Britannica', url: 'https://www.britannica.com/biography/Eratosthenes' }
    ],
    books: [
      { title: 'Cosmos', author: 'Carl Sagan', year: '1980', note: 'Features one of the most memorable explanations of Eratosthenes’ experiment.' },
      { title: 'The Mapmakers', author: 'John Noble Wilford', year: '2000', note: 'Engaging history of how humans mapped our planet.' }
    ],
    related: ['euclid-elements', 'copernicus-heliocentric', 'apollo-11']
  },
  {
    id: 'silk-road',
    title: 'Opening of the Silk Road',
    year: -130,
    yearLabel: 'c. 130 BCE',
    era: 'antiquity',
    aspect: 'history',
    domain: 'economics',
    category: 'Trade & Culture',
    location: 'Chang’an (Xi’an), China',
    country: 'China',
    coords: [108.9398, 34.3416],
    summary: 'Caravans begin linking Han China, Central Asia, India, Persia, and the Mediterranean.',
    story: [
      'When Han Dynasty envoy Zhang Qian returned from thirteen years exploring Central Asia, he brought back maps of thriving cities, fine horses, and distant trade routes. Imperial China soon opened official caravan corridors stretching thousands of miles west.',
      'Silk was only part of the cargo. Along the oasis towns of Samarkand, Dunhuang, and Antioch traveled paper, glass, spices, astronomy, medicine, Buddhism, Islam, and ideas that transformed every civilization along the way.'
    ],
    whyItMattered: [
      'Created the first sustained overland network connecting East and West Eurasia.',
      'Spread transformative technologies—especially papermaking, printing, and gunpowder.',
      'Proved that long-distance exchange enriches science, cuisine, art, and philosophy.'
    ],
    evidence: 'Excavated Han Dynasty silk textiles, Roman glass found in China, bamboo slips, and oasis murals at Dunhuang.',
    keyFigures: [
      { name: 'Zhang Qian', role: 'Han imperial diplomat & explorer' },
      { name: 'Emperor Wu of Han', role: 'Sponsor of the western expeditions' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Silk_route.jpg/960px-Silk_route.jpg',
    imageCaption: 'Major overland and maritime routes of the ancient Silk Road network.',
    articles: [
      { label: 'Silk Road', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Silk_Road' },
      { label: 'Silk Road', source: 'World History Encyclopedia', url: 'https://www.worldhistory.org/Silk_Road/' }
    ],
    books: [
      { title: 'The Silk Roads', author: 'Peter Frankopan', year: '2015', note: 'Brilliant fresh history placing the Middle East & Central Asia at the center.' },
      { title: 'Empires of the Silk Road', author: 'Christopher Beckwith', year: '2009', note: 'Lively look at the cultures that thrived between Rome and China.' }
    ],
    related: ['cai-lun-paper', 'mongol-pax', 'dutch-stock-exchange']
  },
  {
    id: 'augustus-empire',
    title: 'Augustus & the Pax Romana',
    year: -27,
    yearLabel: '27 BCE',
    era: 'antiquity',
    aspect: 'history',
    category: 'Empire',
    location: 'Rome, Italy',
    country: 'Italy',
    coords: [12.4829, 41.8919],
    summary: 'Rome ends decades of civil war and enters 200 years of remarkable peace, roads, and aqueducts.',
    story: [
      'After the assassination of Julius Caesar and brutal civil wars, Caesar’s adopted heir Octavian emerged victorious. Wisely refusing the title of king, he styled himself "First Citizen"—Augustus—preserving Republican traditions on the surface while holding real command.',
      'His reign kicked off the Pax Romana: roughly two centuries during which 50,000 miles of paved roads, monumental aqueducts, concrete domes like the Pantheon, and a shared currency linked Britain to Egypt.'
    ],
    whyItMattered: [
      'Transformed Rome from a fragile city-state into a stable, continent-spanning empire.',
      'Standardized law, engineering, urban planning, and Latin across Western Europe.',
      'Created the infrastructure that later carried Christianity and classical texts worldwide.'
    ],
    evidence: 'Augustus’s carved autobiography (Res Gestae), standing aqueducts and Pantheon, Pompeii ruins, and imperial coinage.',
    keyFigures: [
      { name: 'Augustus', role: 'First Roman Emperor' },
      { name: 'Vitruvius', role: 'Architect & engineering author' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Statue-Augustus.jpg/640px-Statue-Augustus.jpg',
    imageCaption: 'Augustus of Prima Porta, sculpted during the early Roman Empire.',
    articles: [
      { label: 'Pax Romana', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Pax_Romana' },
      { label: 'Augustus', source: 'Britannica', url: 'https://www.britannica.com/biography/Augustus-Roman-emperor' }
    ],
    books: [
      { title: 'Augustus: First Emperor of Rome', author: 'Adrian Goldsworthy', year: '2014', note: 'Grounded, gripping portrait of a master politician.' },
      { title: 'Dynasty', author: 'Tom Holland', year: '2015', note: 'Vivid saga of Rome’s first imperial family.' }
    ],
    related: ['roman-republic', 'fall-of-rome', 'hagia-sophia']
  },
  {
    id: 'cai-lun-paper',
    title: 'Invention of True Paper',
    year: 105,
    yearLabel: '105 CE',
    era: 'antiquity',
    aspect: 'science',
    domain: 'culture',
    category: 'Invention',
    location: 'Luoyang, China',
    country: 'China',
    coords: [112.454, 34.6197],
    summary: 'Cai Lun refines affordable paper from bark, hemp, and rags—unleashing a global information boom.',
    story: [
      'Before paper, scholars wrote on heavy bamboo slips, pricey silk scrolls, clay tablets, or fragile papyrus that only grew well in Egypt. Court official Cai Lun improved existing pulp techniques using tree bark, hemp waste, old rags, and fishnets pressed into thin, durable sheets.',
      'Light, cheap, and easy to bind into books, paper spread gradually along the Silk Road to Samarkand, Baghdad, Cairo, and eventually Europe—laying the essential groundwork for libraries, banks, and the printing press.'
    ],
    whyItMattered: [
      'Slashed the cost of recording knowledge, law, science, and poetry.',
      'Enabled massive bureaucratic states and flourishing universities across Eurasia.',
      'Without cheap paper, Gutenberg’s printing press could never have succeeded.'
    ],
    evidence: 'Archaeological paper fragments from Han tombs and the official Book of the Later Han chronicles.',
    keyFigures: [
      { name: 'Cai Lun', role: 'Han court official who standardized papermaking' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Making_paper_in_ancient_China.jpg/960px-Making_paper_in_ancient_China.jpg',
    imageCaption: 'Traditional illustration depicting the stages of early Chinese papermaking.',
    articles: [
      { label: 'History of Paper', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_paper' },
      { label: 'Cai Lun', source: 'Britannica', url: 'https://www.britannica.com/biography/Cai-Lun' }
    ],
    books: [
      { title: 'Paper: Paging Through History', author: 'Mark Kurlansky', year: '2016', note: 'Fun, eye-opening story of the humble sheet that built civilization.' }
    ],
    related: ['silk-road', 'gutenberg-press', 'house-of-wisdom']
  },
  {
    id: 'fall-of-rome',
    title: 'Fall of the Western Roman Empire',
    year: 476,
    yearLabel: '476 CE',
    era: 'antiquity',
    aspect: 'history',
    category: 'Empire',
    location: 'Ravenna, Italy',
    country: 'Italy',
    coords: [12.2035, 44.4184],
    summary: 'The last Western emperor is deposed, reshaping Europe while the Eastern Empire lives on for 1,000 years.',
    story: [
      'Rather than collapsing overnight in a single battle, Western Rome unraveled over generations from political infighting, shrinking tax revenue, plague, and mass migrations along its vast borders. In 476 CE, the Germanic general Odoacer gently deposed young emperor Romulus Augustulus and sent the imperial regalia east to Constantinople.',
      'The Eastern Roman (Byzantine) Empire did not fall at all—it thrived for another millennium, preserving Roman law, Greek science, and Mediterranean trade while Western Europe reorganized into medieval kingdoms.'
    ],
    whyItMattered: [
      'Marked the transition from Classical Antiquity to the Middle Ages in Europe.',
      'Showed how resilient the Eastern Empire (Byzantium) remained as a bridge to modern history.',
      'Prompted the birth of distinct European languages from evolving Latin dialects.'
    ],
    evidence: 'Late Roman military records (Notitia Dignitatum), coinage hoards, archaeology at Ravenna, and contemporary chronicles.',
    keyFigures: [
      { name: 'Odoacer', role: 'General who ended the Western imperial line' },
      { name: 'Romulus Augustulus', role: 'Last Western Roman emperor' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/The_Course_of_Empire_Destruction_1836.jpg/960px-The_Course_of_Empire_Destruction_1836.jpg',
    imageCaption: 'Thomas Cole’s Destruction (1836), capturing the dramatic twilight of an ancient empire.',
    articles: [
      { label: 'Fall of the Western Roman Empire', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Fall_of_the_Western_Roman_Empire' },
      { label: 'Fall of Rome', source: 'World History Encyclopedia', url: 'https://www.worldhistory.org/article/835/fall-of-the-western-roman-empire/' }
    ],
    books: [
      { title: 'The Fall of the Roman Empire', author: 'Peter Heather', year: '2005', note: 'Sharp, modern explanation of why the Western frontier fractured.' },
      { title: 'The Fate of Rome', author: 'Kyle Harper', year: '2017', note: 'Reveals the surprising role of climate shifts and pandemics in Rome’s fall.' }
    ],
    related: ['augustus-empire', 'hagia-sophia', 'fall-of-constantinople']
  },
  {
    id: 'aryabhata-zero',
    title: 'Aryabhata & Decimal Mathematics',
    year: 499,
    yearLabel: '499 CE',
    era: 'antiquity',
    aspect: 'science',
    category: 'Mathematics',
    location: 'Kusumapura (Patna), India',
    country: 'India',
    coords: [85.1376, 25.61],
    summary: 'At age 23, Aryabhata models Earth’s daily rotation, estimates π precisely, and advances place-value math.',
    story: [
      'Working during India’s intellectually vibrant Gupta era, mathematician-astronomer Aryabhata wrote the Aryabhatiya—a concise poetic treatise packed with astonishing insights. He calculated π to four decimal places, accurately explained solar and lunar eclipses as shadows rather than myths, and used a place-value system that paved the way for modern numerals.',
      'Even more remarkably, he proposed that the stars appear to move across the night sky because Earth itself rotates on its axis every day—a thousand years before Copernicus.'
    ],
    whyItMattered: [
      'Laid mathematical groundwork for the global Hindu–Arabic numeral system (0–9).',
      'Introduced trigonometric sine tables essential for astronomy and navigation.',
      'Later translated into Arabic in Baghdad, multiplying knowledge across three continents.'
    ],
    evidence: 'Surviving Sanskrit manuscripts of the Aryabhatiya and extensive commentary by later Indian and Islamic astronomers.',
    keyFigures: [
      { name: 'Aryabhata', role: 'Pioneer astronomer & mathematician' },
      { name: 'Brahmagupta', role: 'Formalized arithmetic rules for zero (628 CE)' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Aryabhata_statue.jpg/640px-Aryabhata_statue.jpg',
    imageCaption: 'Modern commemorative statue honoring Aryabhata at IUCAA in Pune, India.',
    articles: [
      { label: 'Aryabhata', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Aryabhata' },
      { label: 'Zero & Place Value', source: 'Britannica', url: 'https://www.britannica.com/biography/Aryabhata-I' }
    ],
    books: [
      { title: 'The Crest of the Peacock', author: 'George Gheverghese Joseph', year: '2011', note: 'Eye-opening look at the non-European roots of modern mathematics.' },
      { title: 'Nothing: A Very Short Introduction', author: 'Frank Close', year: '2009', note: 'Concise, readable tour of how zero changed science.' }
    ],
    related: ['al-khwarizmi-algebra', 'house-of-wisdom', 'copernicus-heliocentric']
  },

  // ================= GOLDEN AGES & EMPIRES =================
  {
    id: 'hagia-sophia',
    title: 'Raising the Hagia Sophia',
    year: 537,
    yearLabel: '537 CE',
    era: 'postclassical',
    aspect: 'history',
    domain: 'culture',
    category: 'Architecture',
    location: 'Constantinople (Istanbul), Turkey',
    country: 'Turkey',
    coords: [28.9802, 41.0086],
    summary: 'Byzantine engineers suspend a massive floating dome on light, remaining the world’s largest cathedral for nearly 1,000 years.',
    story: [
      'When Emperor Justinian I rebuilt Constantinople’s centerpiece church, he hired two brilliant physicists and mathematicians—Anthemius of Tralles and Isidore of Miletus—instead of ordinary builders. Using lightweight bricks from Rhodes and ingenious curved stone triangles called pendentives, they suspended a towering dome ringed with 40 sunlit windows.',
      'Visitors wrote that the dome looked "as though suspended from heaven by a golden chain." Later converted into an Ottoman mosque and surrounded by soaring minarets, it remains one of humanity’s greatest architectural triumphs.'
    ],
    whyItMattered: [
      'Pushed structural engineering to limits unmatched for almost a millennium.',
      'Became the supreme inspiration for Ottoman imperial mosques by architect Mimar Sinan.',
      'Symbolizes the deep shared heritage of Roman, Christian, and Islamic civilization.'
    ],
    evidence: 'The standing building in Istanbul today, alongside eyewitness descriptions by historian Procopius.',
    keyFigures: [
      { name: 'Justinian I', role: 'Byzantine Emperor & law codifier' },
      { name: 'Isidore of Miletus & Anthemius', role: 'Architect-mathematicians' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Hagia_Sophia_Mars_2013.jpg/960px-Hagia_Sophia_Mars_2013.jpg',
    imageCaption: 'Hagia Sophia in Istanbul, bridging Byzantine and Ottoman architectural history.',
    articles: [
      { label: 'Hagia Sophia', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Hagia_Sophia' },
      { label: 'Hagia Sophia', source: 'Britannica', url: 'https://www.britannica.com/topic/Hagia-Sophia' }
    ],
    books: [
      { title: 'Byzantium: The Surprising Life of a Medieval Empire', author: 'Judith Herrin', year: '2007', note: 'Warm, vivid introduction to the empire that kept classical learning alive.' },
      { title: 'Istanbul: Memories and the City', author: 'Orhan Pamuk', year: '2003', note: 'Atmospheric reflection on the layers of history inside the city.' }
    ],
    related: ['fall-of-constantinople', 'suleiman-ottoman', 'renaissance-florence']
  },
  {
    id: 'house-of-wisdom',
    title: 'Baghdad’s House of Wisdom',
    year: 830,
    yearLabel: 'c. 830 CE',
    era: 'postclassical',
    aspect: 'science',
    category: 'Scholarship',
    location: 'Baghdad, Iraq',
    country: 'Iraq',
    coords: [44.3661, 33.3152],
    summary: 'Scholars of diverse faiths translate Greek, Persian, and Indian texts—sparking the Islamic Golden Age.',
    story: [
      'Under the Abbasid Caliphate, Baghdad grew into the wealthiest, most cosmopolitan city on Earth. At the House of Wisdom (Bayt al-Hikma), Muslim, Christian, and Jewish scholars translated the works of Euclid, Aristotle, Galen, and Indian astronomers into Arabic—not just preserving them, but actively testing and improving them.',
      'Funded by generous patronage and powered by newly imported papermaking from China, Baghdad turned into a global engine of optics, astronomy, medicine, and algebra.'
    ],
    whyItMattered: [
      'Saved huge portions of ancient Greek and Indian science from being lost forever.',
      'Proved that scientific progress thrives when scholars collaborate across cultures and faiths.',
      'Created the intellectual bridge that later ignited the European Renaissance.'
    ],
    evidence: 'Hundreds of surviving medieval Arabic scientific manuscripts preserved in libraries from Istanbul to Oxford.',
    keyFigures: [
      { name: 'Caliph al-Ma’mun', role: 'Patron of the Translation Movement' },
      { name: 'Hunayn ibn Ishaq', role: 'Master translator of Greek medical texts' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Maqamat_hariri.jpg/960px-Maqamat_hariri.jpg',
    imageCaption: 'A 13th-century manuscript painting showing scholars gathered in an Abbasid library in Baghdad.',
    articles: [
      { label: 'House of Wisdom', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/House_of_Wisdom' },
      { label: 'Islamic Golden Age', source: 'World History Encyclopedia', url: 'https://www.worldhistory.org/Islamic_Golden_Age/' }
    ],
    books: [
      { title: 'The House of Wisdom', author: 'Jim Al-Khalili', year: '2011', note: 'Inspiring, super-readable tour of Baghdad’s great scientific golden age.' },
      { title: 'Lost Enlightenment', author: 'S. Frederick Starr', year: '2013', note: 'Illuminates Central Asia’s brilliant medieval scientists and poets.' }
    ],
    related: ['al-khwarizmi-algebra', 'ibn-al-haytham', 'renaissance-florence']
  },
  {
    id: 'al-khwarizmi-algebra',
    title: 'Al-Khwarizmi Gives Algebra Its Name',
    year: 820,
    yearLabel: 'c. 820 CE',
    era: 'postclassical',
    aspect: 'science',
    category: 'Mathematics',
    location: 'Baghdad, Iraq',
    country: 'Iraq',
    coords: [44.41, 33.34],
    summary: 'Solving equations systematically gives the world both "algebra" and "algorithm."',
    story: [
      'Working inside Baghdad’s scientific circle, Persian mathematician Muhammad ibn Musa al-Khwarizmi wrote a practical handbook on balancing equations called "al-Kitab al-mukhtasar fi hisab al-jabr wal-muqabala." From the Arabic word al-jabr ("reunion of broken parts") comes our word algebra.',
      'He also championed Indian decimal numerals and wrote step-by-step calculation rules. When his name was Latinized in medieval Europe as "Algoritmi," it gave modern computer science the word algorithm.'
    ],
    whyItMattered: [
      'Freed mathematics from word puzzles by creating universal rules for solving unknowns.',
      'Introduced step-by-step computational thinking—the soul of modern software.',
      'Helped drive commerce, engineering, physics, and cryptography across the world.'
    ],
    evidence: 'Surviving Arabic and Latin manuscript copies of al-Khwarizmi’s treatises in Oxford, Cairo, and Cambridge.',
    keyFigures: [
      { name: 'Al-Khwarizmi', role: 'Mathematician, astronomer & geographer' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Al-Khwarizmi_portrait.jpg/640px-Al-Khwarizmi_portrait.jpg',
    imageCaption: 'Commemorative artwork honoring Al-Khwarizmi, father of algebra and algorithms.',
    articles: [
      { label: 'Al-Khwarizmi', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Muhammad_ibn_Musa_al-Khwarizmi' },
      { label: 'Algebra', source: 'Britannica', url: 'https://www.britannica.com/biography/al-Khwarizmi' }
    ],
    books: [
      { title: 'The House of Wisdom', author: 'Jim Al-Khalili', year: '2011', note: 'Highlights Al-Khwarizmi’s breakthroughs in plain, engaging prose.' }
    ],
    related: ['aryabhata-zero', 'house-of-wisdom', 'world-wide-web']
  },
  {
    id: 'ibn-al-haytham',
    title: 'Optics & the Experimental Method',
    year: 1021,
    yearLabel: '1021 CE',
    era: 'postclassical',
    aspect: 'science',
    category: 'Physics',
    location: 'Cairo, Egypt',
    country: 'Egypt',
    coords: [31.2357, 30.0444],
    summary: 'Ibn al-Haytham tests light with dark chambers, showing with experiments that we see because light enters the eye.',
    story: [
      'For centuries, famous Greek philosophers argued that our eyes shot out invisible beams to see the world. In Cairo, scholar Ibn al-Haytham refused to accept authority without proof. Using a darkened room with a tiny pinhole—the camera obscura—he demonstrated that light travels in straight lines into the eye.',
      'In his seven-volume Book of Optics, he insisted that every hypothesis must be tested with controlled, repeatable experiments—becoming one of the earliest architects of the modern scientific method.'
    ],
    whyItMattered: [
      'Overturned ancient misconceptions about light, lenses, rainbows, and human vision.',
      'His book taught scholars in Europe about light and lenses for centuries.',
      'Championing skeptical testing over blind tradition reshaped science worldwide.'
    ],
    evidence: 'Extant Arabic and Latin manuscripts of Kitab al-Manazir (Book of Optics), widely cited by Roger Bacon and Kepler.',
    keyFigures: [
      { name: 'Ibn al-Haytham (Alhazen)', role: 'Physicist, mathematician & pioneer of optics' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Camera_obscura_box.jpg/960px-Camera_obscura_box.jpg',
    imageCaption: 'A camera obscura diagram demonstrating straight-line projection of light.',
    articles: [
      { label: 'Ibn al-Haytham', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Ibn_al-Haytham' },
      { label: 'Book of Optics', source: 'Britannica', url: 'https://www.britannica.com/biography/Ibn-al-Haytham' }
    ],
    books: [
      { title: 'Ibn al-Haytham: First Scientist', author: 'Bradley Steffens', year: '2007', note: 'Crisp, inspiring biography of how controlled experiments were born.' }
    ],
    related: ['house-of-wisdom', 'galileo-telescope', 'newton-principia']
  },
  {
    id: 'mongol-pax',
    title: 'The Mongol Empire & Pax Mongolica',
    year: 1258,
    yearLabel: '1206–1279 CE',
    era: 'postclassical',
    aspect: 'history',
    category: 'Empire',
    location: 'Karakorum, Mongolia',
    country: 'Mongolia',
    coords: [102.8456, 47.2002],
    summary: 'Uniting the largest contiguous land empire ever, the Mongols connect China, Persia, and Europe safely for trade.',
    story: [
      'Forged by Genghis Khan from unified steppe tribes, the Mongol Empire swept across Eurasia in a single lifetime. Its conquests were devastating—including the destruction of Baghdad in 1258—yet once borders settled, the empire ushered in the Pax Mongolica: a century of safe travel, relay post stations, religious tolerance, and rapid exchange.',
      'Merchants like Marco Polo, doctors, engineers, and astronomers suddenly traveled freely from Beijing to the Mediterranean, carrying printing, gunpowder, compasses, and noodles across continents.'
    ],
    whyItMattered: [
      'Connected East Asia and Europe more tightly than at any previous point in history.',
      'Accelerated the spread of compasses, printing, and gunpowder—sparking global change.',
      'Created one of the earliest continent-wide postal and passport systems (paiza).'
    ],
    evidence: 'Official Mongol Secret History, metallic travel tablets (paiza), and eyewitness accounts by Marco Polo and William of Rubruck.',
    keyFigures: [
      { name: 'Genghis Khan', role: 'Founder of the Mongol Empire' },
      { name: 'Kublai Khan', role: 'Ruler of Yuan China & host to Marco Polo' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Mongol_Empire_map.gif/960px-Mongol_Empire_map.gif',
    imageCaption: 'Expansion of the Mongol Empire across Eurasia during the 13th century.',
    articles: [
      { label: 'Mongol Empire', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Mongol_Empire' },
      { label: 'Pax Mongolica', source: 'World History Encyclopedia', url: 'https://www.worldhistory.org/Pax_Mongolica/' }
    ],
    books: [
      { title: 'Genghis Khan and the Making of the Modern World', author: 'Jack Weatherford', year: '2004', note: 'Compelling, fast-paced reappraisal of Mongol global influence.' }
    ],
    related: ['silk-road', 'ottoman-founding', 'gutenberg-press']
  },

  // ================= OTTOMAN & RENAISSANCE =================
  {
    id: 'ottoman-founding',
    title: 'Founding of the Ottoman Empire',
    year: 1299,
    yearLabel: '1299 CE',
    era: 'renaissance',
    aspect: 'history',
    category: 'Empire',
    location: 'Söğüt & Bursa, Turkey',
    country: 'Turkey',
    coords: [30.1818, 40.0189],
    summary: 'A small frontier principality in Anatolia grows into a 600-year superpower spanning three continents.',
    story: [
      'As older empires fragmented in Anatolia, a charismatic leader named Osman I united frontier warriors, merchants, and farmers into a disciplined state. Over the next century, his descendants crossed into Europe, made Bursa and later Edirne their capitals, and built one of the most resilient bureaucracies in history.',
      'By blending Turkic military energy, Islamic law, and pragmatic openness toward local communities, the House of Osman survived and adapted for more than six centuries.'
    ],
    whyItMattered: [
      'Launched one of the longest-lived, most influential empires in world history (1299–1922).',
      'Positioned the Ottomans at the exact crossroads of European, Asian, and African trade.',
      'Reshaped the cultural and political map of the Balkans, Middle East, and North Africa.'
    ],
    evidence: 'Early Ottoman silver coins (akçe), land registries, architectural monuments in Bursa, and contemporary Byzantine chronicles.',
    keyFigures: [
      { name: 'Osman I', role: 'Eponymous founder of the Ottoman dynasty' },
      { name: 'Orhan Ghazi', role: 'Conqueror of Bursa & institutional builder' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Green_Mosque_Bursa.jpg/960px-Green_Mosque_Bursa.jpg',
    imageCaption: 'Early Ottoman craftsmanship in Bursa, the empire’s first major capital.',
    articles: [
      { label: 'Ottoman Empire', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Ottoman_Empire' },
      { label: 'Osman I', source: 'Britannica', url: 'https://www.britannica.com/biography/Osman-I' }
    ],
    books: [
      { title: 'Osman’s Dream', author: 'Caroline Finkel', year: '2005', note: 'The most respected single-volume narrative of the Ottoman Empire.' },
      { title: 'The Ottomans', author: 'Marc David Baer', year: '2021', note: 'Vivid portrait of a diverse, European-and-Asian superpower.' }
    ],
    related: ['fall-of-constantinople', 'suleiman-ottoman', 'hagia-sophia']
  },
  {
    id: 'renaissance-florence',
    title: 'Florence & the Renaissance',
    year: 1420,
    yearLabel: '1420–1500 CE',
    era: 'renaissance',
    aspect: 'history',
    domain: 'culture',
    category: 'Culture & Art',
    location: 'Florence, Italy',
    country: 'Italy',
    coords: [11.2558, 43.7696],
    summary: 'Wealthy banking patrons and rediscovered ancient texts spark an explosion of art, humanism, and engineering.',
    story: [
      'In bustling Florence, thriving wool merchants and bankers like the Medici poured fortunes into artists, architects, and scholars. Rediscovering classical Greek and Roman manuscripts—many preserved in the Byzantine and Islamic worlds—thinkers embraced humanism: curiosity about the natural world and human potential.',
      'Filippo Brunelleschi showed how to draw in linear perspective and crowned Florence’s cathedral with a daring self-supporting dome. Soon Leonardo da Vinci, Michelangelo, and Botticelli turned art into a rigorous study of anatomy, light, and geometry.'
    ],
    whyItMattered: [
      'Redefined European art, architecture, and education around observation and curiosity.',
      'Merged artistic skill with scientific inquiry—best seen in Leonardo’s notebooks.',
      'Prepared the cultural soil for both the Scientific Revolution and modern universities.'
    ],
    evidence: 'Florence Cathedral dome, surviving Medici archives, Leonardo’s codices, and Renaissance paintings across Italy.',
    keyFigures: [
      { name: 'Filippo Brunelleschi', role: 'Architect of the Duomo dome' },
      { name: 'Leonardo da Vinci', role: 'Artist, engineer & anatomist' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Cattedrale_di_Santa_Maria_del_Fiore_%E2%80%93_Florence%2C_Italy.jpg/960px-Cattedrale_di_Santa_Maria_del_Fiore_%E2%80%93_Florence%2C_Italy.jpg',
    imageCaption: 'Brunelleschi’s soaring dome overlooking Florence, an icon of Renaissance ingenuity.',
    articles: [
      { label: 'Italian Renaissance', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Italian_Renaissance' },
      { label: 'The Renaissance', source: 'World History Encyclopedia', url: 'https://www.worldhistory.org/Renaissance/' }
    ],
    books: [
      { title: 'Brunelleschi’s Dome', author: 'Ross King', year: '2000', note: 'Thrilling, bite-sized story of how an impossible dome got built.' },
      { title: 'Leonardo da Vinci', author: 'Walter Isaacson', year: '2017', note: 'Super engaging look at history’s most curious mind.' }
    ],
    related: ['gutenberg-press', 'fall-of-constantinople', 'galileo-telescope']
  },
  {
    id: 'gutenberg-press',
    title: 'Gutenberg’s Printing Press',
    year: 1450,
    yearLabel: 'c. 1450 CE',
    era: 'renaissance',
    aspect: 'science',
    category: 'Information',
    location: 'Mainz, Germany',
    country: 'Germany',
    coords: [8.2473, 49.9929],
    summary: 'Movable metal type turns rare hand-copied books into affordable knowledge for millions.',
    story: [
      'Earlier movable type existed in Song China and Korea, yet Johannes Gutenberg combined durable metal alloys, oil-based ink, and a sturdy screw press into a fast, affordable mass-production system suited to Europe’s compact alphabet.',
      'Within fifty years, more than 20 million books rolled off European presses—more than scribes had copied in the previous thousand years combined. Suddenly scientists could double-check each other’s exact diagrams and numbers across borders.'
    ],
    whyItMattered: [
      'Sparked history’s first true information revolution, slashing book costs dramatically.',
      'Made modern peer-reviewed science possible by preserving identical copies of data.',
      'Accelerated literacy, the Renaissance, and public debate across Europe.'
    ],
    evidence: 'Surviving copies of the 42-line Gutenberg Bible, Mainz legal records, and 15th-century printed catalogs.',
    keyFigures: [
      { name: 'Johannes Gutenberg', role: 'Goldsmith & inventor of mechanical printing' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/PrintMus_038.jpg/960px-PrintMus_038.jpg',
    imageCaption: 'Replica of a wooden Gutenberg-era screw printing press.',
    articles: [
      { label: 'Printing Press', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Printing_press' },
      { label: 'Johannes Gutenberg', source: 'Britannica', url: 'https://www.britannica.com/biography/Johannes-Gutenberg' }
    ],
    books: [
      { title: 'Gutenberg’s Apprentice', author: 'Alix Christie', year: '2014', note: 'Vivid historical novel rooted in the real workshop of Mainz.' },
      { title: 'The Printing Revolution in Early Modern Europe', author: 'Elizabeth Eisenstein', year: '1983', note: 'Classic study of how print reshaped human thought.' }
    ],
    related: ['cai-lun-paper', 'renaissance-florence', 'world-wide-web']
  },
  {
    id: 'fall-of-constantinople',
    title: 'Fall of Constantinople',
    year: 1453,
    yearLabel: '1453 CE',
    era: 'renaissance',
    aspect: 'history',
    category: 'Empire',
    location: 'Istanbul, Turkey',
    country: 'Turkey',
    coords: [28.9784, 41.0082],
    summary: 'Sultan Mehmed II uses massive bronze cannons to capture Constantinople, ending Byzantium and reshaping trade.',
    story: [
      'For over 1,100 years, the triple stone walls of Constantinople had stopped every besieging army. In spring 1453, the 21-year-old Ottoman Sultan Mehmed II brought giant custom-cast gunpowder cannons and ingeniously dragged warships overland over greased logs to bypass the city’s harbor chain.',
      'When the city fell on May 29, the thousand-year Byzantine Empire came to an end. Mehmed quickly rebuilt the city—soon known as Istanbul—as a glittering, multi-faith imperial capital, while European powers began urgently seeking new sea routes to Asia.'
    ],
    whyItMattered: [
      'Ended the Roman imperial lineage that began under Augustus 1,480 years earlier.',
      'Proved gunpowder artillery had permanently transformed warfare and castles.',
      'Pushed scholars westward toward Italy—fueling Renaissance study of Greek texts.'
    ],
    evidence: 'Detailed Ottoman, Byzantine, and Venetian eyewitness journals (Critobulus, Barbaro), surviving cannons, and the city walls.',
    keyFigures: [
      { name: 'Mehmed II (the Conqueror)', role: 'Ottoman Sultan' },
      { name: 'Constantine XI', role: 'Last Byzantine Emperor' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Zonaro_GatesofConst.jpg/960px-Zonaro_GatesofConst.jpg',
    imageCaption: 'Mehmed II entering Constantinople in 1453, painted by Fausto Zonaro.',
    articles: [
      { label: 'Fall of Constantinople', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Fall_of_Constantinople' },
      { label: 'Fall of Constantinople', source: 'World History Encyclopedia', url: 'https://www.worldhistory.org/article/1180/1453-the-fall-of-constantinople/' }
    ],
    books: [
      { title: '1453: The Holy War for Constantinople', author: 'Roger Crowley', year: '2005', note: 'Breathtaking, cinematic hour-by-hour chronicle of the siege.' }
    ],
    related: ['ottoman-founding', 'suleiman-ottoman', 'columbus-1492']
  },
  {
    id: 'columbus-1492',
    title: 'Atlantic Crossing & Global Exchange',
    year: 1492,
    yearLabel: '1492 CE',
    era: 'renaissance',
    aspect: 'history',
    domain: 'economics',
    category: 'Exploration',
    location: 'Caribbean & Seville',
    country: 'Bahamas',
    coords: [-74.53, 24.04],
    summary: 'Connecting the Eastern and Western Hemispheres transforms food, population, empires, and ecology forever.',
    story: [
      'Searching for a western sea route to Asia’s spice markets, Christopher Columbus crossed the Atlantic under the Spanish crown and landed in the Caribbean—encountering thriving Indigenous societies that had lived in the Americas for millennia.',
      'What followed—the Columbian Exchange—forever linked both halves of the planet. Potatoes, maize, tomatoes, and cacao reshaped diets in Europe, Asia, and Africa, while European colonization and devastating diseases brought profound tragedy and upheaval to Indigenous peoples.'
    ],
    whyItMattered: [
      'Created the first truly global network uniting every inhabited continent.',
      'Transformed world agriculture—without American crops, modern cuisine wouldn’t exist.',
      'Set off centuries of maritime empires, trade, and deep human consequences.'
    ],
    evidence: 'Ship logs, early nautical charts (Juan de la Cosa map of 1500), botanical records, and Indigenous chronicles.',
    keyFigures: [
      { name: 'Christopher Columbus', role: 'Navigator sailing for Spain' },
      { name: 'Taíno peoples', role: 'Indigenous Caribbean communities first encountered' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Waldseemuller_map_2.jpg/960px-Waldseemuller_map_2.jpg',
    imageCaption: 'The 1507 Waldseemüller map—the first European world map to name "America."',
    articles: [
      { label: 'Columbian Exchange', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Columbian_exchange' },
      { label: 'Age of Discovery', source: 'Britannica', url: 'https://www.britannica.com/event/Columbian-exchange' }
    ],
    books: [
      { title: '1491', author: 'Charles C. Mann', year: '2005', note: 'Eye-opening picture of the sophisticated Americas before Columbus.' },
      { title: '1493', author: 'Charles C. Mann', year: '2011', note: 'Shows how silver, potatoes, and malaria stitched the globe together.' }
    ],
    related: ['fall-of-constantinople', 'copernicus-heliocentric', 'silk-road']
  },
  {
    id: 'suleiman-ottoman',
    title: 'Golden Age of Suleiman the Magnificent',
    year: 1550,
    yearLabel: '1520–1566 CE',
    era: 'renaissance',
    aspect: 'history',
    category: 'Empire',
    location: 'Istanbul, Turkey',
    country: 'Turkey',
    coords: [28.964, 41.0162],
    summary: 'Under Suleiman and chief architect Sinan, the Ottoman Empire reaches its zenith of law, art, and power.',
    story: [
      'Known in Europe as "the Magnificent" and inside his empire as "the Lawgiver" (Kanuni), Sultan Suleiman I harmonized imperial and religious law into a transparent legal code that protected peasants and regulated trade across 25 million subjects from Hungary to Iraq and Algeria.',
      'In Istanbul, his court bustled with miniature painters, calligraphers, poets, and the master engineer Mimar Sinan, who designed hundreds of graceful, earthquake-resilient mosques, bridges, and aqueducts.'
    ],
    whyItMattered: [
      'Represented the peak of Ottoman diplomatic, legal, and cultural power.',
      'Shaped European politics through alliances with France and rivalry with the Habsburgs.',
      'Left behind enduring architectural masterpieces still standing across three continents.'
    ],
    evidence: 'Topkapi Palace archives, Suleiman’s law codes (Kanunname), imperial tughra signatures, and Sinan’s standing monuments.',
    keyFigures: [
      { name: 'Suleiman I', role: 'Tenth Ottoman Sultan' },
      { name: 'Mimar Sinan', role: 'Chief imperial architect' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/S%C3%BCleymaniye_Mosque_Istanbul_2022.jpg/960px-S%C3%BCleymaniye_Mosque_Istanbul_2022.jpg',
    imageCaption: 'The Süleymaniye Mosque in Istanbul, engineered by Mimar Sinan for Suleiman I.',
    articles: [
      { label: 'Suleiman the Magnificent', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Suleiman_the_Magnificent' },
      { label: 'Suleiman I', source: 'Britannica', url: 'https://www.britannica.com/biography/Suleyman-the-Magnificent' }
    ],
    books: [
      { title: 'Empires of the Sea', author: 'Roger Crowley', year: '2008', note: 'Gripping maritime drama of the Ottoman–European struggle for the Mediterranean.' },
      { title: 'Sinan’s Autobiographies', author: 'Howard Crane & Esra Akın', year: '2006', note: 'Remarkable firsthand look into a master builder’s mind.' }
    ],
    related: ['ottoman-founding', 'fall-of-constantinople', 'hagia-sophia']
  },
  {
    id: 'copernicus-heliocentric',
    title: 'Copernicus Moves the Earth',
    year: 1543,
    yearLabel: '1543 CE',
    era: 'renaissance',
    aspect: 'science',
    category: 'Astronomy',
    location: 'Frombork, Poland',
    country: 'Poland',
    coords: [19.6836, 54.3578],
    summary: 'Earth loses its place at the center of the universe as Copernicus models a Sun-centered cosmos.',
    story: [
      'For over 1,400 years, astronomers had drawn complicated looping epicycles to keep Earth motionless at the center of the universe. Working quietly in northern Poland, astronomer Nicolaus Copernicus noticed the sky became far simpler if Earth and the other planets all orbited the Sun.',
      'Published in 1543 as he lay dying, On the Revolutions of the Heavenly Spheres triggered a slow, unstoppable shift in how humans understood our place in the cosmos.'
    ],
    whyItMattered: [
      'Launched the Scientific Revolution by challenging deeply held intuition with cleaner math.',
      'Explained why planets appear to move backward (retrograde motion) naturally.',
      'Set the stage for Kepler, Galileo, and Newton’s laws of gravity.'
    ],
    evidence: 'First-edition printed copies of De Revolutionibus (1543) and Copernicus’s handwritten original manuscript in Kraków.',
    keyFigures: [
      { name: 'Nicolaus Copernicus', role: 'Astronomer & canon' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Nikolaus_Kopernikus.jpg/640px-Nikolaus_Kopernikus.jpg',
    imageCaption: 'Portrait of Nicolaus Copernicus, who proposed the Sun-centered planetary model.',
    articles: [
      { label: 'Copernican Revolution', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Copernican_Revolution' },
      { label: 'Nicolaus Copernicus', source: 'Britannica', url: 'https://www.britannica.com/biography/Nicolaus-Copernicus' }
    ],
    books: [
      { title: 'The Book Nobody Read', author: 'Owen Gingerich', year: '2004', note: 'Fascinating detective chase tracking down every surviving copy of Copernicus’s book.' }
    ],
    related: ['galileo-telescope', 'newton-principia', 'eratosthenes-earth']
  },
  {
    id: 'galileo-telescope',
    title: 'Galileo’s Telescope Changes the Sky',
    year: 1610,
    yearLabel: '1610 CE',
    era: 'renaissance',
    aspect: 'science',
    category: 'Astronomy',
    location: 'Padua & Venice, Italy',
    country: 'Italy',
    coords: [11.8768, 45.4064],
    summary: 'Pointing a homemade spyglass upward, Galileo discovers craters on the Moon and moons orbiting Jupiter.',
    story: [
      'When Galileo Galilei heard about Dutch spectacle makers aligning glass lenses to magnify distant ships, he ground better lenses himself and turned the tube toward the night sky. In just a few astonishing weeks, he saw mountains and shadows on the "perfect" Moon, countless faint stars inside the Milky Way, and four tiny moons orbiting Jupiter.',
      'Those moons proved beyond doubt that not everything in the heavens revolved around Earth—providing direct visual proof for Copernicus’s bold idea.'
    ],
    whyItMattered: [
      'Opened modern observational astronomy using scientific instruments.',
      'Shifted trust from ancient authority to direct, repeatable evidence anyone could check.',
      'Established careful motion experiments that prepared Newton’s laws of physics.'
    ],
    evidence: 'Galileo’s original telescopes preserved in Florence, ink wash Moon drawings, and his 1610 booklet Sidereus Nuncius.',
    keyFigures: [
      { name: 'Galileo Galilei', role: 'Astronomer, physicist & engineer' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Justus_Sustermans_-_Portrait_of_Galileo_Galilei%2C_1636.jpg/640px-Justus_Sustermans_-_Portrait_of_Galileo_Galilei%2C_1636.jpg',
    imageCaption: 'Portrait of Galileo Galilei (1636) by Justus Sustermans.',
    articles: [
      { label: 'Galileo Galilei', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Galileo_Galilei' },
      { label: 'Sidereus Nuncius', source: 'Britannica', url: 'https://www.britannica.com/biography/Galileo-Galilei' }
    ],
    books: [
      { title: 'Galileo’s Daughter', author: 'Dava Sobel', year: '1999', note: 'Deeply human, readable biography built from surviving family letters.' }
    ],
    related: ['copernicus-heliocentric', 'ibn-al-haytham', 'newton-principia']
  },

  // ================= REASON & REVOLUTION =================
  {
    id: 'newton-principia',
    title: 'Newton’s Laws & Universal Gravity',
    year: 1687,
    yearLabel: '1687 CE',
    era: 'enlightenment',
    aspect: 'science',
    category: 'Physics',
    location: 'Cambridge, England',
    country: 'United Kingdom',
    coords: [0.1218, 52.2053],
    summary: 'One unified set of mathematical laws explains both a falling apple and the orbits of planets.',
    story: [
      'Before Isaac Newton, people assumed Earth and the outer heavens obeyed completely different rules. In his landmark book Principia Mathematica, Newton introduced three clean laws of motion and the law of universal gravitation—proving the exact same invisible force pulls fruit to the ground and keeps the Moon circling Earth.',
      'To make the math work, he also co-invented calculus. For the first time, humans could predict eclipses, tides, bridges, and trajectories with astonishing mathematical precision.'
    ],
    whyItMattered: [
      'United earthly mechanics and celestial astronomy under one universal lawbook.',
      'Gave engineers rules that still work, from bridges to space flights.',
      'Inspired Enlightenment faith that nature follows understandable, discoverable patterns.'
    ],
    evidence: 'Newton’s annotated 1687 first edition preserved at Trinity College, Cambridge, and centuries of predictive testing.',
    keyFigures: [
      { name: 'Isaac Newton', role: 'Physicist & mathematician' },
      { name: 'Edmond Halley', role: 'Astronomer who encouraged & funded publication' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/GodfreyKneller-IsaacNewton-1689.jpg/640px-GodfreyKneller-IsaacNewton-1689.jpg',
    imageCaption: 'Isaac Newton in 1689, two years after publishing the Principia.',
    articles: [
      { label: 'Principia Mathematica', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Philosophi%C3%A6_Naturalis_Principia_Mathematica' },
      { label: 'Isaac Newton', source: 'Britannica', url: 'https://www.britannica.com/biography/Isaac-Newton' }
    ],
    books: [
      { title: 'The Clockwork Universe', author: 'Edward Dolnick', year: '2011', note: 'Lively, witty story of Newton and his quirky scientific peers.' }
    ],
    related: ['galileo-telescope', 'einstein-relativity', 'apollo-11']
  },
  {
    id: 'steam-engine',
    title: 'James Watt & the Steam Revolution',
    year: 1769,
    yearLabel: '1769 CE',
    era: 'enlightenment',
    aspect: 'science',
    category: 'Engineering',
    location: 'Glasgow & Birmingham, UK',
    country: 'United Kingdom',
    coords: [-1.8904, 52.4862],
    summary: 'An efficient steam engine frees human work from muscle, wind, and rivers—launching the Industrial Age.',
    story: [
      'While repairing a sluggish university model of an older mine-pumping engine, Scottish instrument maker James Watt realized it wasted huge heat by cooling the main cylinder each cycle. Adding a separate condenser chamber cut fuel use dramatically.',
      'Partnering with entrepreneur Matthew Boulton, Watt turned steam into rotary motion capable of driving textile mills, ironworks, locomotives, and steamships—reshaping human work, cities, and global trade.'
    ],
    whyItMattered: [
      'Unleashed the first scalable source of artificial mechanical power in history.',
      'Sparked modern railways, factories, rapid urbanization, and rising living standards.',
      'Began large-scale fossil-fuel use, setting up today’s climate and clean-energy challenge.'
    ],
    evidence: 'Surviving Boulton & Watt engines at museums in Birmingham and London, plus 1769 patent drawings.',
    keyFigures: [
      { name: 'James Watt', role: 'Inventor & mechanical engineer' },
      { name: 'Matthew Boulton', role: 'Industrial partner & manufacturer' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Maquina_vapor_Watt_ETSIIM.jpg/640px-Maquina_vapor_Watt_ETSIIM.jpg',
    imageCaption: 'A preserved double-acting Watt steam engine displaying its iconic flywheel.',
    articles: [
      { label: 'Watt Steam Engine', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Watt_steam_engine' },
      { label: 'Industrial Revolution', source: 'Britannica', url: 'https://www.britannica.com/event/Industrial-Revolution' }
    ],
    books: [
      { title: 'The Most Powerful Idea in the World', author: 'William Rosen', year: '2010', note: 'Brilliant story linking steam engines, science, and the patent system.' }
    ],
    related: ['newton-principia', 'faraday-electricity', 'french-revolution']
  },
  {
    id: 'french-revolution',
    title: 'French Revolution & Human Rights',
    year: 1789,
    yearLabel: '1789 CE',
    era: 'enlightenment',
    aspect: 'history',
    category: 'Society & Law',
    location: 'Paris, France',
    country: 'France',
    coords: [2.3522, 48.8566],
    summary: 'Feudal privilege collapses in Paris as the Declaration of the Rights of Man proclaims universal equality.',
    story: [
      'Facing crushing debt, soaring bread prices, and an unresponsive monarchy, citizens of Paris stormed the Bastille fortress on July 14, 1789. Weeks later, the National Assembly abolished feudal privileges and adopted the Declaration of the Rights of Man and of the Citizen.',
      'Though the revolution soon descended into violent turbulence and Napoleon’s empire, its core ideals—equality before the law, citizenship over birthright, and even the metric system—spread permanently across the globe.'
    ],
    whyItMattered: [
      'Dismantled centuries-old European feudal privilege and absolute monarchy.',
      'Spread modern constitutional law and universal human-rights language worldwide.',
      'Gave the world the standardized metric system used by almost every nation today.'
    ],
    evidence: 'Original printed Declaration of 1789, parliamentary transcripts, and thousands of surviving local grievance books.',
    keyFigures: [
      { name: 'Marquis de Lafayette', role: 'Co-author of the Declaration of Rights' },
      { name: 'Olympe de Gouges', role: 'Early advocate for women’s equal rights' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Eug%C3%A8ne_Delacroix_-_La_libert%C3%A9_guidant_le_peuple.jpg/960px-Eug%C3%A8ne_Delacroix_-_La_libert%C3%A9_guidant_le_peuple.jpg',
    imageCaption: 'Liberty Leading the People by Eugène Delacroix, an enduring symbol of democratic upheaval.',
    articles: [
      { label: 'French Revolution', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/French_Revolution' },
      { label: 'French Revolution', source: 'Britannica', url: 'https://www.britannica.com/event/French-Revolution' }
    ],
    books: [
      { title: 'Citizens: A Chronicle of the French Revolution', author: 'Simon Schama', year: '1989', note: 'Sweeping, unforgettable portrait of the people who lived through it.' }
    ],
    related: ['athens-democracy', 'steam-engine', 'meiji-restoration']
  },
  {
    id: 'jenner-vaccine',
    title: 'First Successful Vaccine',
    year: 1796,
    yearLabel: '1796 CE',
    era: 'enlightenment',
    aspect: 'science',
    category: 'Medicine',
    location: 'Berkeley, England',
    country: 'United Kingdom',
    coords: [-2.4567, 51.6908],
    summary: 'Edward Jenner discovers mild cowpox protects against deadly smallpox—saving hundreds of millions of lives.',
    story: [
      'Smallpox once killed roughly three out of ten people it infected and blinded many survivors. Country physician Edward Jenner noticed local milkmaids who caught harmless cowpox almost never caught smallpox. In 1796, he tested the idea using material from a cowpox blister and showed the patient was safely immune.',
      'Named "vaccination" after the Latin word for cow (vacca), the technique grew into the greatest public-health victory in human history—leading to the total global eradication of smallpox in 1980.'
    ],
    whyItMattered: [
      'Launched modern immunology and preventive medicine.',
      'Erased smallpox—a disease that had haunted humanity for thousands of years.',
      'Created the foundation for polio, measles, and modern mRNA vaccines.'
    ],
    evidence: 'Jenner’s published 1798 Inquiry, parish vaccination registers, and WHO’s 1980 global eradication certificate.',
    keyFigures: [
      { name: 'Edward Jenner', role: 'Physician & vaccination pioneer' },
      { name: 'Sarah Nelmes', role: 'Milkmaid whose cowpox sample enabled the breakthrough' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Edward_Jenner._Oil_painting._Wellcome_V0023503.jpg/640px-Edward_Jenner._Oil_painting._Wellcome_V0023503.jpg',
    imageCaption: 'Oil painting of Edward Jenner at work in Gloucestershire.',
    articles: [
      { label: 'Edward Jenner', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Edward_Jenner' },
      { label: 'Smallpox Eradication', source: 'Britannica', url: 'https://www.britannica.com/biography/Edward-Jenner' }
    ],
    books: [
      { title: 'The Speckled Monster', author: 'Jennifer Lee Carrell', year: '2003', note: 'Thrilling true account of the early battle against smallpox.' }
    ],
    related: ['penicillin', 'dna-structure']
  },
  {
    id: 'faraday-electricity',
    title: 'Electromagnetism & Electric Power',
    year: 1831,
    yearLabel: '1831 CE',
    era: 'enlightenment',
    aspect: 'science',
    category: 'Physics',
    location: 'London, England',
    country: 'United Kingdom',
    coords: [-0.1425, 51.5095],
    summary: 'Moving a magnet through a wire coil lets Michael Faraday generate electricity on demand.',
    story: [
      'Born poor with little formal schooling, bookbinder’s apprentice Michael Faraday taught himself chemistry and physics by reading the books he bound. In 1831, he wrapped wire around an iron ring and proved that a changing magnetic field induces an electric current.',
      'That simple tabletop discovery unlocked electric generators, motors, power grids, radio waves, and later smartphones. Asked what use it was, legend says Faraday replied simply: "One day, sir, you may tax it."'
    ],
    whyItMattered: [
      'Made generating electricity practically unlimited—powering the entire modern world.',
      'Introduced the idea of invisible force fields, shaping Maxwell and Einstein.',
      'Lit up cities, hospitals, factories, and global telecommunications.'
    ],
    evidence: 'Faraday’s preserved induction ring and lab notebooks at the Royal Institution in London.',
    keyFigures: [
      { name: 'Michael Faraday', role: 'Experimental physicist & chemist' },
      { name: 'James Clerk Maxwell', role: 'Translated Faraday’s fields into exact equations' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/M_Faraday_Th_Phillips_oil_1842.jpg/640px-M_Faraday_Th_Phillips_oil_1842.jpg',
    imageCaption: 'Michael Faraday in his Royal Institution laboratory era (1842).',
    articles: [
      { label: 'Michael Faraday', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Michael_Faraday' },
      { label: 'Electromagnetic Induction', source: 'Britannica', url: 'https://www.britannica.com/biography/Michael-Faraday' }
    ],
    books: [
      { title: 'Faraday, Maxwell, and the Electromagnetic Field', author: 'Nancy Forbes & Basil Mahon', year: '2014', note: 'Super engaging dual biography of two extraordinary minds.' }
    ],
    related: ['steam-engine', 'einstein-relativity', 'world-wide-web']
  },
  {
    id: 'meiji-restoration',
    title: 'Japan’s Meiji Transformation',
    year: 1868,
    yearLabel: '1868 CE',
    era: 'enlightenment',
    aspect: 'history',
    category: 'Society & Law',
    location: 'Tokyo (Edo), Japan',
    country: 'Japan',
    coords: [139.6917, 35.6895],
    summary: 'In just one generation, Japan modernizes from isolated feudal domains into an industrial nation.',
    story: [
      'After two centuries of relative isolation under the Tokugawa shogunate, Japan suddenly faced pressure from Western steamships and unequal treaties. Reformers restored political authority to young Emperor Meiji and launched an astonishing nationwide modernization drive.',
      'They sent study missions across Europe and America, built nationwide railways and public schools, abolished samurai feudal status, and adopted a constitution—proving rapid transformation was possible outside the West.'
    ],
    whyItMattered: [
      'History’s fastest transition from feudal society to modern industrial state.',
      'Reshaped East Asian geopolitics and global trade throughout the 20th century.',
      'Demonstrated how education and infrastructure accelerate national development.'
    ],
    evidence: 'The Charter Oath of 1868, Meiji Constitution, preserved brick factories, and diplomatic mission journals.',
    keyFigures: [
      { name: 'Emperor Meiji', role: 'Symbol of Japan’s modernization era' },
      { name: 'Ito Hirobumi', role: 'First Prime Minister & constitutional architect' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Tokyo_Shimbashi_Train_Station_1872.jpg/960px-Tokyo_Shimbashi_Train_Station_1872.jpg',
    imageCaption: 'Woodblock print celebrating Japan’s first steam railway between Tokyo and Yokohama (1872).',
    articles: [
      { label: 'Meiji Restoration', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Meiji_Restoration' },
      { label: 'Meiji Restoration', source: 'Britannica', url: 'https://www.britannica.com/event/Meiji-Restoration' }
    ],
    books: [
      { title: 'The Making of Modern Japan', author: 'Marius Jansen', year: '2000', note: 'Clear, authoritative classic explaining how Japan transformed so fast.' }
    ],
    related: ['steam-engine', 'french-revolution']
  },

  // ================= MODERN WORLD =================
  {
    id: 'einstein-relativity',
    title: 'Einstein & Special Relativity',
    year: 1905,
    yearLabel: '1905 CE',
    era: 'modern',
    aspect: 'science',
    category: 'Physics',
    location: 'Bern, Switzerland',
    country: 'Switzerland',
    coords: [7.4474, 46.948],
    summary: 'Working as a patent clerk, Einstein reveals time slows at high speed and mass equals energy (E = mc²).',
    story: [
      'In his "miracle year" of 1905, 26-year-old Albert Einstein published four revolutionary physics papers in his spare time after work. He showed that light speed is always constant—meaning space and time themselves stretch and squeeze depending on how fast you move.',
      'A decade later, his General Theory of Relativity reframed gravity as the curvature of spacetime itself—predicting black holes, gravitational waves, and ensuring today’s GPS satellites stay accurate to the meter.'
    ],
    whyItMattered: [
      'Redefined our most basic concepts of space, time, mass, and energy.',
      'Powers modern GPS navigation, nuclear astrophysics, and black-hole imaging.',
      'Demonstrated the astonishing creative power of simple thought experiments.'
    ],
    evidence: '1919 solar eclipse starlight deflection photos, atomic clock flights, GPS drift correction, and LIGO gravitational wave detections.',
    keyFigures: [
      { name: 'Albert Einstein', role: 'Theoretical physicist' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Albert_Einstein_Head.jpg/640px-Albert_Einstein_Head.jpg',
    imageCaption: 'Albert Einstein, whose 1905 and 1915 theories transformed modern physics.',
    articles: [
      { label: 'Theory of Relativity', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Theory_of_relativity' },
      { label: 'Einstein’s Relativity', source: 'Britannica', url: 'https://www.britannica.com/science/relativity' }
    ],
    books: [
      { title: 'Einstein: His Life and Universe', author: 'Walter Isaacson', year: '2007', note: 'Warm, crystal-clear story of both the man and the physics.' }
    ],
    related: ['newton-principia', 'faraday-electricity', 'apollo-11']
  },
  {
    id: 'penicillin',
    title: 'Discovery of Penicillin',
    year: 1928,
    yearLabel: '1928 CE',
    era: 'modern',
    aspect: 'science',
    category: 'Medicine',
    location: 'London, England',
    country: 'United Kingdom',
    coords: [-0.1736, 51.5171],
    summary: 'An accidental patch of mold on a petri dish ushers in antibiotics—transforming once-fatal infections into routine cures.',
    story: [
      'Returning from holiday in 1928, Scottish bacteriologist Alexander Fleming noticed a fuzzy blue-green mold had drifted onto an unwashed petri dish—and killed every bacterium around it. He named the mysterious substance penicillin.',
      'A decade later, Oxford scientists Howard Florey, Ernst Chain, and Norman Heatley figured out how to purify and mass-produce it just in time for World War II, turning minor cuts, pneumonia, and childbirth infections from deadly threats into treatable illnesses.'
    ],
    whyItMattered: [
      'Launched the antibiotic era, helping double average global life expectancy.',
      'Made modern surgery, chemotherapy, and organ transplants safely possible.',
      'Reminded scientists to stay observant—chance favors a prepared mind.'
    ],
    evidence: 'Fleming’s preserved notes and photographs of the mould in the British Library and clinical survival records from the 1940s onward.',
    keyFigures: [
      { name: 'Alexander Fleming', role: 'Discovered penicillin’s antibacterial effect' },
      { name: 'Howard Florey & Ernst Chain', role: 'Purified it into a life-saving drug' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Alexander_Fleming_3.jpg/640px-Alexander_Fleming_3.jpg',
    imageCaption: 'Alexander Fleming in his laboratory at St Mary’s Hospital, London.',
    articles: [
      { label: 'Discovery of Penicillin', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_penicillin' },
      { label: 'Penicillin', source: 'Britannica', url: 'https://www.britannica.com/science/penicillin' }
    ],
    books: [
      { title: 'The Mold in Dr. Florey’s Coat', author: 'Eric Lax', year: '2004', note: 'Gripping untold story of the team that actually turned mold into medicine.' }
    ],
    related: ['jenner-vaccine', 'dna-structure']
  },
  {
    id: 'dna-structure',
    title: 'Structure of the DNA Double Helix',
    year: 1953,
    yearLabel: '1953 CE',
    era: 'modern',
    aspect: 'science',
    category: 'Biology',
    location: 'Cambridge & London, UK',
    country: 'United Kingdom',
    coords: [0.119, 52.202],
    summary: 'Decoding the twisted ladder of DNA reveals how every living cell stores and copies the instructions for life.',
    story: [
      'In early 1953, crucial X-ray diffraction images captured by Rosalind Franklin and Raymond Gosling at King’s College London—especially the famous "Photo 51"—revealed unmistakable proof of a helical structure. Using that insight, James Watson and Francis Crick assembled the molecular double-helix model in Cambridge.',
      'Suddenly biology had its Rosetta Stone: four simple chemical letters (A, T, C, G) paired along a spiral staircase, explaining heredity, evolution, and genetic disease in every organism on Earth.'
    ],
    whyItMattered: [
      'Unlocked modern genetics, biotechnology, forensic science, and personalized medicine.',
      'Revealed the deep shared family tree uniting all living things on the planet.',
      'Set the stage for the Human Genome Project and CRISPR gene editing.'
    ],
    evidence: 'Photo 51 X-ray pattern, original brass molecular model plates, and decades of genome sequencing.',
    keyFigures: [
      { name: 'Rosalind Franklin', role: 'X-ray crystallographer behind Photo 51' },
      { name: 'Francis Crick & James Watson', role: 'Built the double-helix model' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/DNA_double_helix_horizontal.png/960px-DNA_double_helix_horizontal.png',
    imageCaption: 'Illustration of the double-helix structure of DNA.',
    articles: [
      { label: 'Discovery of DNA', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/DNA#History' },
      { label: 'Rosalind Franklin', source: 'Britannica', url: 'https://www.britannica.com/biography/Rosalind-Franklin' }
    ],
    books: [
      { title: 'The Gene: An Intimate History', author: 'Siddhartha Mukherjee', year: '2016', note: 'Masterful, deeply human saga of heredity and modern genomics.' },
      { title: 'Rosalind Franklin: The Dark Lady of DNA', author: 'Brenda Maddox', year: '2002', note: 'Compelling portrait restoring proper credit to a brilliant scientist.' }
    ],
    related: ['penicillin', 'jenner-vaccine']
  },
  {
    id: 'apollo-11',
    title: 'Apollo 11 Moon Landing',
    year: 1969,
    yearLabel: '1969 CE',
    era: 'modern',
    aspect: 'science',
    category: 'Spaceflight',
    location: 'Cape Canaveral, USA → Moon',
    country: 'United States',
    coords: [-80.6041, 28.6084],
    summary: 'Over 600 million people watch live as humans walk on another world for the very first time.',
    story: [
      'On July 20, 1969, powered by a colossal Saturn V rocket and compact flight computers engineered by teams including Margaret Hamilton’s software group, Neil Armstrong and Buzz Aldrin touched down on the Sea of Tranquility while Michael Collins orbited overhead.',
      'For the first time in billions of years of life on Earth, creatures from our planet stood on another celestial body—and looked back to see a fragile blue marble suspended in darkness.'
    ],
    whyItMattered: [
      'Proved that long-term, ambitious engineering can achieve once-impossible goals.',
      'Accelerated integrated circuits, software engineering, and satellite communications.',
      'Inspired a global environmental perspective through iconic photos of Earth from space.'
    ],
    evidence: '382 kg of lunar rock samples, laser retroreflectors still measurable today, telemetry logs, and live broadcast tapes.',
    keyFigures: [
      { name: 'Neil Armstrong, Buzz Aldrin & Michael Collins', role: 'Apollo 11 crew' },
      { name: 'Margaret Hamilton', role: 'Lead flight software engineer' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Aldrin_Apollo_11_original.jpg/640px-Aldrin_Apollo_11_original.jpg',
    imageCaption: 'Buzz Aldrin standing on the lunar surface, photographed by Neil Armstrong (July 1969).',
    articles: [
      { label: 'Apollo 11', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Apollo_11' },
      { label: 'Apollo 11', source: 'Britannica', url: 'https://www.britannica.com/topic/Apollo-11' }
    ],
    books: [
      { title: 'A Man on the Moon', author: 'Andrew Chaikin', year: '1994', note: 'The richest, most immersive account of all the Apollo missions.' },
      { title: 'Hidden Figures', author: 'Margot Lee Shetterly', year: '2016', note: 'Inspiring story of the brilliant mathematicians behind early spaceflight.' }
    ],
    related: ['newton-principia', 'einstein-relativity', 'eratosthenes-earth']
  },
  {
    id: 'world-wide-web',
    title: 'Invention of the World Wide Web',
    year: 1989,
    yearLabel: '1989–1991 CE',
    era: 'modern',
    aspect: 'science',
    category: 'Computing',
    location: 'CERN, Geneva, Switzerland',
    country: 'Switzerland',
    coords: [6.0557, 46.233],
    summary: 'Tim Berners-Lee weaves hyperlinks, URLs, and HTML into a free, open web accessible to everyone on Earth.',
    story: [
      'Frustrated that physicists from around the world used incompatible computers to share notes at CERN, British engineer Tim Berners-Lee proposed a simple linked information system using three building blocks: HTML pages, HTTP transfer, and universal web addresses (URLs).',
      'Crucially, in 1993 CERN chose to release the World Wide Web royalty-free to the public domain. Within a single generation, billions of people gained instant access to encyclopedias, maps, music, video, and global collaboration.'
    ],
    whyItMattered: [
      'Connected more than five billion human minds into a single real-time library.',
      'Democratized publishing, education, commerce, and open-source software.',
      'Completed the arc begun by paper and the printing press—making knowledge universal.'
    ],
    evidence: 'The original 1989 CERN proposal ("Information Management: A Proposal") and the preserved NeXT server computer.',
    keyFigures: [
      { name: 'Tim Berners-Lee', role: 'Inventor of the World Wide Web' },
      { name: 'Robert Cailliau', role: 'Early co-architect & champion at CERN' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/First_Web_Server.jpg/640px-First_Web_Server.jpg',
    imageCaption: 'The NeXTcube used at CERN as the world’s very first web server.',
    articles: [
      { label: 'World Wide Web', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/World_Wide_Web' },
      { label: 'Tim Berners-Lee', source: 'Britannica', url: 'https://www.britannica.com/biography/Tim-Berners-Lee' }
    ],
    books: [
      { title: 'Weaving the Web', author: 'Tim Berners-Lee', year: '1999', note: 'Firsthand story of how the open web was designed and gifted to the world.' },
      { title: 'The Innovators', author: 'Walter Isaacson', year: '2014', note: 'Sweeping history of the collaborative minds who created digital computing.' }
    ],
    related: ['gutenberg-press', 'al-khwarizmi-algebra', 'faraday-electricity']
  },

  // ================= NATIONAL FORMATION MILESTONES =================
  {
    id: 'nz-treaty-waitangi',
    title: 'Treaty of Waitangi & New Zealand',
    year: 1840,
    yearLabel: '1840 CE',
    era: 'enlightenment',
    aspect: 'history',
    category: 'Nation Formation',
    location: 'Waitangi, New Zealand',
    country: 'New Zealand',
    coords: [174.0806, -35.2669],
    summary: 'Māori chiefs and the British Crown sign Te Tiriti o Waitangi—the founding document of modern Aotearoa New Zealand.',
    story: [
      'Settled by skilled Polynesian navigators around 1250–1300 CE, Aotearoa New Zealand developed a vibrant Māori society centuries before European ships arrived. In February 1840, more than 500 Māori chiefs (rangatira) and British officials signed Te Tiriti o Waitangi in both Māori and English.',
      'Differences between the two translations fueled generations of debate, conflict, and later reconciliation through the Waitangi Tribunal. Yet the treaty remains the cornerstone of modern bicultural New Zealand—a nation that went on to lead the world in women’s suffrage in 1893.'
    ],
    whyItMattered: [
      'Established the constitutional foundation of modern Aotearoa New Zealand.',
      'Recognized Indigenous rights and partnership in national governance.',
      'Set New Zealand on the path to self-government, Dominion status (1907), and full sovereignty.'
    ],
    evidence: 'Original surviving parchment sheets of Te Tiriti o Waitangi displayed at the National Library of New Zealand.',
    keyFigures: [
      { name: 'Hōne Heke & Māori Rangatira', role: 'Signatory chiefs representing iwi' },
      { name: 'William Hobson', role: 'First Governor of New Zealand' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Treatyofwaitangi.jpg/640px-Treatyofwaitangi.jpg',
    imageCaption: 'Surviving sheet of the 1840 Treaty of Waitangi (Te Tiriti o Waitangi).',
    articles: [
      { label: 'Treaty of Waitangi', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Treaty_of_Waitangi' },
      { label: 'Te Tiriti o Waitangi', source: 'NZ History', url: 'https://nzhistory.govt.nz/politics/treaty-of-waitangi' }
    ],
    books: [
      { title: 'The Penguin History of New Zealand', author: 'Michael King', year: '2003', note: 'The classic, deeply readable history of Aotearoa New Zealand.' }
    ],
    related: ['australia-federation', 'french-revolution']
  },
  {
    id: 'australia-federation',
    title: 'Federation of Australia',
    year: 1901,
    yearLabel: '1901 CE',
    era: 'modern',
    aspect: 'history',
    category: 'Nation Formation',
    location: 'Sydney & Canberra, Australia',
    country: 'Australia',
    coords: [151.2093, -33.8688],
    summary: 'Six self-governing colonies unite peacefully by referendum to form the Commonwealth of Australia.',
    story: [
      'Home to Aboriginal and Torres Strait Islander cultures stretching back at least 65,000 years, Australia grew through the 19th century into six separate British colonies with their own parliaments, railways, and tariffs.',
      'Rather than uniting through war, colonial leaders drafted a constitution and put it directly to voters in historic referendums. On January 1, 1901, the Commonwealth of Australia was born in Centennial Park, Sydney—later building a new capital city at Canberra.'
    ],
    whyItMattered: [
      'Created one of the few modern nations unified peacefully through public referendum.',
      'Combined federal power-sharing modeled on both British Parliament and the U.S. Senate.',
      'Began a long civic journey toward full sovereignty and Indigenous recognition.'
    ],
    evidence: 'The signed Commonwealth of Australia Constitution Act (1900) and archival photographs of the 1901 ceremony.',
    keyFigures: [
      { name: 'Henry Parkes', role: '"Father of Federation"' },
      { name: 'Edmund Barton', role: 'First Prime Minister of Australia' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Opening_of_the_first_Parliament_of_Australia%2C_1901.jpg/960px-Opening_of_the_first_Parliament_of_Australia%2C_1901.jpg',
    imageCaption: 'Opening of the first Parliament of the Commonwealth of Australia in 1901.',
    articles: [
      { label: 'Federation of Australia', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Federation_of_Australia' },
      { label: 'Federation', source: 'National Museum of Australia', url: 'https://www.nma.gov.au/defining-moments/resources/federation' }
    ],
    books: [
      { title: 'Girt: The Unauthorised History of Australia', author: 'David Hunt', year: '2013', note: 'Smart, witty, and richly researched account of how Australia began.' }
    ],
    related: ['nz-treaty-waitangi', 'canada-confederation']
  },
  {
    id: 'us-independence',
    title: 'U.S. Declaration of Independence',
    year: 1776,
    yearLabel: '1776 CE',
    era: 'enlightenment',
    aspect: 'history',
    category: 'Nation Formation',
    location: 'Philadelphia, United States',
    country: 'United States',
    coords: [-75.1652, 39.9526],
    summary: 'Thirteen American colonies break from Britain, founding a constitutional republic built on Enlightenment rights.',
    story: [
      'After years of escalating disputes over taxation and representation, delegates from thirteen colonies met in Philadelphia and adopted the Declaration of Independence on July 4, 1776—asserting that governments exist to secure equal, unalienable rights.',
      'Following victory in the Revolutionary War and the drafting of the U.S. Constitution in 1787, the young republic grew across North America, though it took a devastating Civil War and the later Civil Rights Movement to more fully realize its founding promise.'
    ],
    whyItMattered: [
      'Inspired democratic independence movements from France and Latin America to Asia.',
      'Created one of the world’s earliest enduring written federal constitutions.',
      'Positioned the United States to become a major global industrial and scientific nation.'
    ],
    evidence: 'Original engrossed Declaration of Independence and U.S. Constitution at the National Archives in Washington, D.C.',
    keyFigures: [
      { name: 'Thomas Jefferson', role: 'Principal author of the Declaration' },
      { name: 'George Washington', role: 'Commander & first U.S. President' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg/960px-Declaration_of_Independence_%281819%29%2C_by_John_Trumbull.jpg',
    imageCaption: 'John Trumbull’s painting showing the drafting committee presenting the Declaration of Independence.',
    articles: [
      { label: 'Declaration of Independence', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/United_States_Declaration_of_Independence' },
      { label: 'Founding Documents', source: 'National Archives', url: 'https://www.archives.gov/founding-docs' }
    ],
    books: [
      { title: 'These Truths', author: 'Jill Lepore', year: '2018', note: 'Clear, sweeping single-volume history of the United States.' }
    ],
    related: ['french-revolution', 'canada-confederation', 'mexico-independence']
  },
  {
    id: 'canada-confederation',
    title: 'Canadian Confederation',
    year: 1867,
    yearLabel: '1867 CE',
    era: 'enlightenment',
    aspect: 'history',
    category: 'Nation Formation',
    location: 'Ottawa, Canada',
    country: 'Canada',
    coords: [-75.6972, 45.4215],
    summary: 'Colonial provinces unite peacefully through diplomacy to form the Dominion of Canada.',
    story: [
      'Blending Indigenous First Nations, Inuit, and Métis heritage with French and British roots, four eastern provinces negotiated peacefully in the 1860s rather than fighting a war of separation.',
      'On July 1, 1867, the British North America Act created Canada as a self-governing federation—soon linked coast to coast by railway and eventually gaining full constitutional sovereignty in 1982.'
    ],
    whyItMattered: [
      'Built a stable, bilingual parliamentary federation spanning a vast northern continent.',
      'Modeled peaceful decolonization later followed by Australia and New Zealand.'
    ],
    evidence: 'Original 1867 British North America Act and Charlottetown Conference records.',
    keyFigures: [
      { name: 'John A. Macdonald', role: 'First Prime Minister of Canada' },
      { name: 'George-Étienne Cartier', role: 'Key architect of federal bilingual union' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Fathers_of_Confederation_LAC_c001855.jpg/960px-Fathers_of_Confederation_LAC_c001855.jpg',
    imageCaption: 'The Fathers of Confederation gathered at the Charlottetown Conference (1864).',
    articles: [
      { label: 'Canadian Confederation', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Canadian_Confederation' }
    ],
    books: [
      { title: 'The Story of Canada', author: 'Janet Lunn & Christopher Moore', year: '2016', note: 'Vivid illustrated overview from First Nations roots to today.' }
    ],
    related: ['us-independence', 'australia-federation']
  },
  {
    id: 'world-war-1',
    title: 'World War I (The Great War)',
    year: 1914,
    yearLabel: '1914–1918 CE',
    era: 'modern',
    aspect: 'history',
    category: 'Global Conflict',
    location: 'Sarajevo & Western Front, Europe',
    country: 'France',
    coords: [4.25, 49.45],
    summary: 'A regional assassination triggers a global industrial war that collapses four empires and redraws Europe and the Middle East.',
    story: [
      'Sparked by the 1914 assassination of Archduke Franz Ferdinand in Sarajevo, a web of mutual alliances pulled Britain, France, Russia, Germany, Austria-Hungary, the Ottoman Empire, and eventually the United States into trench warfare on an unprecedented industrial scale.',
      'When the armistice silenced the guns in November 1918, the German, Austro-Hungarian, Russian, and Ottoman empires were gone—reshaping modern borders from Poland to Iraq and Palestine.'
    ],
    whyItMattered: [
      'Ended four centuries-old empires and redrew the modern map of Europe and the Middle East.',
      'Accelerated aviation, radio, plastic surgery, and mass political movements.',
      'Unresolved tensions from the peace treaties set the stage for World War II.'
    ],
    evidence: 'War archives, eyewitness letters, treaty texts (Versailles, Sèvres, Lausanne), and preserved battlefields.',
    keyFigures: [
      { name: 'Woodrow Wilson', role: 'Proposed the League of Nations' },
      { name: 'Georges Clemenceau & David Lloyd George', role: 'Allied leaders at Versailles' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/British_soldiers_Somme.jpg/960px-British_soldiers_Somme.jpg',
    imageCaption: 'Allied soldiers during the 1916 Battle of the Somme.',
    articles: [
      { label: 'World War I', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/World_War_I' }
    ],
    books: [
      { title: 'The Sleepwalkers', author: 'Christopher Clark', year: '2012', note: 'Brilliant, gripping explanation of how Europe stumbled into war.' }
    ],
    related: ['world-war-2', 'turkey-republic', 'germany-unification']
  },
  {
    id: 'world-war-2',
    title: 'World War II',
    year: 1945,
    yearLabel: '1939–1945 CE',
    era: 'modern',
    aspect: 'history',
    category: 'Global Conflict',
    location: 'Europe, Asia & Pacific',
    country: 'Poland',
    coords: [19.94, 52.23],
    summary: 'The largest conflict in human history defeats fascism, reshapes global power, and sparks the United Nations and decolonization.',
    story: [
      'Beginning with Germany’s invasion of Poland in 1939 alongside Japan’s expansion across Asia and the Pacific, World War II engulfed nearly every major nation—from the Eastern Front in Russia and D-Day in France to the Pacific islands.',
      'Allied victory in 1945 ended Nazi tyranny and the Holocaust, gave birth to the United Nations and the Universal Declaration of Human Rights, accelerated independence for India, Malaysia, and others, and ushered in the Cold War.'
    ],
    whyItMattered: [
      'Reshaped the entire modern international order—founding the UN and European integration.',
      'Directly accelerated computing, radar, jet engines, antibiotics, and nuclear physics.',
      'Triggered the postwar wave of national independence across Asia and the Middle East.'
    ],
    evidence: 'Allied and Axis military archives, Nuremberg trial transcripts, and the 1945 UN Charter.',
    keyFigures: [
      { name: 'Winston Churchill, FDR & Joseph Stalin', role: 'Allied wartime leaders' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Into_the_Jaws_of_Death_23-0455M_edit.jpg/960px-Into_the_Jaws_of_Death_23-0455M_edit.jpg',
    imageCaption: 'Allied troops landing in Normandy on D-Day, June 6, 1944.',
    articles: [
      { label: 'World War II', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/World_War_II' }
    ],
    books: [
      { title: 'The Second World War', author: 'Antony Beevor', year: '2012', note: 'Sweeping, crystal-clear single-volume history of the entire global conflict.' }
    ],
    related: ['world-war-1', 'cuban-missile-crisis', 'india-independence']
  },
  {
    id: 'cuban-missile-crisis',
    title: 'Cuban Missile Crisis',
    year: 1962,
    yearLabel: '1962 CE',
    era: 'modern',
    aspect: 'history',
    category: 'Global Conflict',
    location: 'Havana, Cuba',
    country: 'Cuba',
    coords: [-82.3666, 23.1136],
    summary: 'For 13 tense days in October 1962, the U.S. and Soviet Union step back from the brink of nuclear war.',
    story: [
      'Following the 1959 Cuban Revolution, the Soviet Union secretly installed nuclear missiles in Cuba just 90 miles from Florida. When U.S. spy planes spotted the launch sites, President Kennedy ordered a naval quarantine around the island.',
      'Through tense back-channel diplomacy between Kennedy and Khrushchev, both superpowers agreed to stand down—removing missiles from Cuba and Turkey and establishing a direct Moscow–Washington hotline to prevent accidental war.'
    ],
    whyItMattered: [
      'The closest humanity has come to full-scale nuclear war—and a triumph of crisis diplomacy.',
      'Led directly to the first nuclear test-ban treaties and modern arms control.'
    ],
    evidence: 'U-2 reconnaissance photos, Oval Office audio tapes, and declassified Kremlin cables.',
    keyFigures: [
      { name: 'John F. Kennedy & Nikita Khrushchev', role: 'U.S. and Soviet leaders' },
      { name: 'Fidel Castro', role: 'Leader of Cuba' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/EXCOMM_meeting%2C_Cuban_Missile_Crisis%2C_29_October_1962.jpg/960px-EXCOMM_meeting%2C_Cuban_Missile_Crisis%2C_29_October_1962.jpg',
    imageCaption: 'ExComm crisis meeting at the White House during October 1962.',
    articles: [
      { label: 'Cuban Missile Crisis', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Cuban_Missile_Crisis' }
    ],
    books: [
      { title: 'One Minute to Midnight', author: 'Michael Dobbs', year: '2008', note: 'Nail-biting, minute-by-minute reconstruction of the 13 days.' }
    ],
    related: ['world-war-2', 'us-independence']
  },
  {
    id: 'singapore-independence',
    title: 'Independence of Singapore',
    year: 1965,
    yearLabel: '1965 CE',
    era: 'modern',
    aspect: 'history',
    category: 'Nation Formation',
    location: 'Singapore',
    country: 'Singapore',
    coords: [103.8198, 1.3521],
    summary: 'Separated from Malaysia in 1965, a tiny island city-state builds itself into a global hub in one generation.',
    story: [
      'Following a brief, difficult merger with Malaysia, Singapore unexpectedly became a sovereign republic on August 9, 1965—with limited land, no natural resources, and deep economic challenges.',
      'Led by Lee Kuan Yew, Singapore bet everything on education, public housing, clean governance, and open maritime trade—rapidly becoming one of the world’s most prosperous nations.'
    ],
    whyItMattered: [
      'One of history’s fastest transitions from developing port to global financial and tech hub.'
    ],
    evidence: '1965 Independence of Singapore Agreement and National Archives broadcasts.',
    keyFigures: [
      { name: 'Lee Kuan Yew', role: 'Founding Prime Minister of Singapore' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Singapore_skyline_at_night.jpg/960px-Singapore_skyline_at_night.jpg',
    imageCaption: 'Modern Singapore skyline overlooking Marina Bay.',
    articles: [
      { label: 'History of Singapore', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_Singapore' }
    ],
    books: [
      { title: 'From Third World to First', author: 'Lee Kuan Yew', year: '2000', note: 'Firsthand account of Singapore’s remarkable transformation.' }
    ],
    related: ['australia-federation', 'meiji-restoration']
  },
  {
    id: 'uae-union-1971',
    title: 'Founding of the UAE',
    year: 1971,
    yearLabel: '1971 CE',
    era: 'modern',
    aspect: 'history',
    category: 'Nation Formation',
    location: 'Abu Dhabi & Dubai, UAE',
    country: 'United Arab Emirates',
    coords: [54.3773, 24.4539],
    summary: 'Six Gulf emirates unite peacefully in December 1971 to form the United Arab Emirates, and a seventh joins in February 1972.',
    story: [
      'With centuries of pearling and maritime trade along the Gulf coast, the rulers of the Trucial States came together as Britain withdrew from the region in 1971.',
      'Led by Sheikh Zayed bin Sultan Al Nahyan, seven emirates forged the United Arab Emirates—rapidly transforming desert ports into global aviation, commerce, and architectural centers.'
    ],
    whyItMattered: [
      'Built one of the Middle East’s most stable federal unions through peaceful consensus.'
    ],
    evidence: '1971 Provisional Constitution and Union House historical archive in Dubai.',
    keyFigures: [
      { name: 'Sheikh Zayed bin Sultan Al Nahyan', role: 'Founding Father & first President' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Dubai_Skyline_mit_Burj_Khalifa_%2818241037371%29.jpg/960px-Dubai_Skyline_mit_Burj_Khalifa_%2818241037371%29.jpg',
    imageCaption: 'Modern UAE skyline, built within decades of the 1971 union.',
    articles: [
      { label: 'History of the UAE', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_the_United_Arab_Emirates' }
    ],
    books: [
      { title: 'From Trucial States to United Arab Emirates', author: 'Frauke Heard-Bey', year: '1982', note: 'Definitive history of the union’s founding.' }
    ],
    related: ['turkey-republic', 'india-independence']
  },
  {
    id: 'mexico-independence',
    title: 'Mexican Independence',
    year: 1821,
    yearLabel: '1810–1821 CE',
    era: 'enlightenment',
    aspect: 'history',
    category: 'Nation Formation',
    location: 'Mexico City, Mexico',
    country: 'Mexico',
    coords: [-99.1332, 19.4326],
    summary: 'After 300 years of Spanish rule, Mexico wins independence and later pioneers modern social constitutionalism.',
    story: [
      'Built atop the deep heritage of Maya and Aztec civilizations, Mexico rose up in 1810 with Father Miguel Hidalgo’s Cry of Dolores. Eleven years of struggle achieved formal independence from Spain in 1821.',
      'A century later, the Mexican Revolution produced the landmark 1917 Constitution guaranteeing land, education, and labor rights.'
    ],
    whyItMattered: [
      'Ended Spanish rule over its largest, richest North American colony.',
      '1917 Constitution inspired social-rights constitutions worldwide.'
    ],
    evidence: '1821 Act of Independence and the original 1917 Mexican Constitution.',
    keyFigures: [
      { name: 'Miguel Hidalgo', role: 'Leader of the 1810 independence uprising' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Angel_de_la_Independencia_Mexico_City.jpg/640px-Angel_de_la_Independencia_Mexico_City.jpg',
    imageCaption: 'The Angel of Independence monument in Mexico City.',
    articles: [
      { label: 'Mexican War of Independence', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Mexican_War_of_Independence' }
    ],
    books: [
      { title: 'Fire and Blood', author: 'T. R. Fehrenbach', year: '1995', note: 'Sweeping, dramatic history of Mexico.' }
    ],
    related: ['us-independence', 'cuban-missile-crisis']
  },

  // ================= WWII TURNING POINTS, COLD WAR & GULF WAR =================
  {
    id: 'enigma-bletchley',
    title: 'Breaking the Enigma Code',
    year: 1941,
    yearLabel: '1940–1945 CE',
    era: 'modern',
    aspect: 'science',
    category: 'Cryptography & Computing',
    location: 'Bletchley Park, United Kingdom',
    country: 'United Kingdom',
    coords: [-0.7405, 51.9977],
    summary: 'Alan Turing, Gordon Welchman, and Bletchley Park codebreakers crack Nazi Germany’s Enigma cipher—accelerating the birth of modern computing.',
    story: [
      'Germany believed its Enigma cipher machine—with over 150 quintillion possible settings—was completely unbreakable. Building on early Polish mathematical breakthroughs, Alan Turing and the team at Bletchley Park engineered the electromechanical Bombe machine to automate cracking daily settings.',
      'Combined with Colossus (one of the world’s first programmable electronic computers) to break the Lorenz cipher, decrypted "Ultra" intelligence helped Allies track U-boats, plan D-Day, and by many historians’ estimates shorten World War II in Europe by up to two years.'
    ],
    whyItMattered: [
      'Is thought to have shortened the war and helped in the Battle of the Atlantic and on D-Day.',
      'Launched modern electronic computing, cryptography, and computer science.',
      'Showed the decisive power of Polish, British, and Allied scientific collaboration.'
    ],
    evidence: 'Declassified Bletchley Park intercepts, reconstructed Bombe and Colossus machines, and Turing’s 1940 Treatise on Enigma.',
    keyFigures: [
      { name: 'Alan Turing & Gordon Welchman', role: 'Mathematicians behind the Bombe' },
      { name: 'Marian Rejewski, Jerzy Różycki & Henryk Zygalski', role: 'Polish pioneers who first broke early Enigma' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/EnigmaMachineLabeled.jpg/640px-EnigmaMachineLabeled.jpg',
    imageCaption: 'A German Enigma cipher machine with its rotors and plugboard.',
    articles: [
      { label: 'Cryptanalysis of the Enigma', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Cryptanalysis_of_the_Enigma' },
      { label: 'Bletchley Park', source: 'Britannica', url: 'https://www.britannica.com/topic/Bletchley-Park' }
    ],
    books: [
      { title: 'Alan Turing: The Enigma', author: 'Andrew Hodges', year: '1983', note: 'Celebrated, deeply moving biography of Turing and Bletchley Park.' }
    ],
    related: ['battle-of-atlantic', 'd-day-normandy', 'world-war-2', 'transistor-1947']
  },
  {
    id: 'battle-of-atlantic',
    title: 'Battle of the Atlantic & U-Boats',
    year: 1943,
    yearLabel: '1939–1945 CE',
    era: 'modern',
    aspect: 'history',
    category: 'Global Conflict',
    location: 'North Atlantic Ocean',
    country: 'United Kingdom',
    coords: [-28.0, 52.0],
    summary: 'The longest continuous campaign of WWII: Allied convoys, radar, and codebreaking defeat Germany’s U-boat wolfpacks.',
    story: [
      'Trigger & Stakes: To survive and fight back, Britain depended entirely on North Atlantic supply convoys carrying food, fuel, and troops from the United States and Canada. Germany deployed U-boat submarine "wolfpacks" to cut that lifeline and starve Britain out of the war.',
      'Turning Point & Result: In May 1943 ("Black May"), the tide turned decisively through Allied convoy tactics, long-range aircraft, improved sonar and radar, mass Liberty-ship construction, and decrypted Enigma Naval messages. Securing the Atlantic made the 1944 D-Day invasion possible.'
    ],
    whyItMattered: [
      'Kept Britain supplied and enabled millions of Allied troops to cross to Europe.',
      'Accelerated airborne radar, sonar, and naval cryptography.'
    ],
    evidence: 'Admiralty convoy logs, U-boat war diaries, and decoded Ultra naval dispatches.',
    keyFigures: [
      { name: 'Admiral Karl Dönitz', role: 'Commander of Germany’s U-boat fleet' },
      { name: 'Admiral Max Horton', role: 'Commander-in-Chief, Western Approaches' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Convoy_in_the_Atlantic%2C_1942.jpg/960px-Convoy_in_the_Atlantic%2C_1942.jpg',
    imageCaption: 'Allied merchant ships crossing the North Atlantic in protective convoy formation.',
    articles: [
      { label: 'Battle of the Atlantic', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Battle_of_the_Atlantic' }
    ],
    books: [
      { title: 'The Battle of the Atlantic', author: 'Jonathan Dimbleby', year: '2015', note: 'Gripping narrative of how the vital sea war was won.' }
    ],
    related: ['enigma-bletchley', 'd-day-normandy', 'world-war-2']
  },
  {
    id: 'd-day-normandy',
    title: 'D-Day: Normandy Landings',
    year: 1944,
    yearLabel: 'June 6, 1944 CE',
    era: 'modern',
    aspect: 'history',
    category: 'Global Conflict',
    location: 'Normandy, France',
    country: 'France',
    coords: [-0.85, 49.36],
    summary: 'History’s largest amphibious invasion breaches Hitler’s Atlantic Wall and opens the path to liberating Western Europe.',
    story: [
      'Trigger & Plan: With the Soviet Union fighting fiercely on the Eastern Front, Western Allies launched Operation Overlord to reopen a second front in Western Europe. Months of elaborate deception (Operation Fortitude) fooled German command into thinking the landing would hit Calais.',
      'What Happened & Result: On June 6, 1944, over 156,000 American, British, Canadian, and Allied troops stormed five Normandy beaches (Utah, Omaha, Gold, Juno, Sword) supported by airborne paratroopers and 5,000+ vessels. Securing the beachheads led to the liberation of Paris in August 1944 and Nazi Germany’s defeat eleven months later.'
    ],
    whyItMattered: [
      'Marked the decisive Western turning point that ended Nazi occupation of Europe.',
      'Demonstrated unprecedented multinational logistics—including portable Mulberry harbors.'
    ],
    evidence: 'Supreme Headquarters Allied Expeditionary Force orders, aerial reconnaissance photos, and preserved Normandy beaches.',
    keyFigures: [
      { name: 'Dwight D. Eisenhower', role: 'Supreme Allied Commander' },
      { name: 'Bernard Montgomery', role: 'Allied ground forces commander in Normandy' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Into_the_Jaws_of_Death_23-0455M_edit.jpg/960px-Into_the_Jaws_of_Death_23-0455M_edit.jpg',
    imageCaption: 'U.S. troops storming Omaha Beach on D-Day, June 6, 1944.',
    articles: [
      { label: 'Normandy Landings', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Normandy_landings' }
    ],
    books: [
      { title: 'D-Day: The Battle for Normandy', author: 'Antony Beevor', year: '2009', note: 'Vivid, unsparing account of the invasion and breakout.' }
    ],
    related: ['world-war-2', 'battle-of-atlantic', 'enigma-bletchley']
  },
  {
    id: 'cold-war',
    title: 'The Cold War Era',
    year: 1947,
    yearLabel: '1947–1991 CE',
    era: 'modern',
    aspect: 'history',
    category: 'Global Conflict',
    location: 'Washington, Moscow & Berlin',
    country: 'Germany',
    coords: [13.3777, 52.5163],
    summary: 'A 44-year geopolitical, ideological, and technological standoff between the U.S. and Soviet Union—ending peacefully in 1991.',
    story: [
      'Trigger: Following World War II, ideological rivalry between the democratic capitalist U.S.-led bloc (NATO) and the communist Soviet-led bloc (Warsaw Pact) split Europe along the Iron Curtain and symbolized division with the Berlin Wall (1961).',
      'What Happened & Result: Rather than direct nuclear war, the superpowers competed through proxy conflicts (Korea, Vietnam, Afghanistan), the Nuclear Arms Race, and the Space Race (Sputnik 1957 to Apollo 11). Economic strain and democratic reforms under Gorbachev led to the fall of the Berlin Wall (1989) and peaceful dissolution of the USSR (1991).'
    ],
    whyItMattered: [
      'Shaped modern alliances, global intelligence, and decades of science funding.',
      'Accelerated satellites, GPS, computing, and the early internet (ARPANET).',
      'Ended without global nuclear war—remaking modern Europe and Eurasia.'
    ],
    evidence: 'Declassified CIA and Kremlin archives, NATO/Warsaw Pact treaties, and Berlin Wall historical records.',
    keyFigures: [
      { name: 'Harry Truman & George Kennan', role: 'Architects of Western containment policy' },
      { name: 'Mikhail Gorbachev & Ronald Reagan', role: 'Leaders who negotiated the Cold War’s peaceful thaw' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/West_and_East_Germans_at_the_Brandenburg_Gate_in_1989.jpg/960px-West_and_East_Germans_at_the_Brandenburg_Gate_in_1989.jpg',
    imageCaption: 'Crowds celebrating at the Brandenburg Gate as the Berlin Wall fell in November 1989.',
    articles: [
      { label: 'Cold War', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Cold_War' }
    ],
    books: [
      { title: 'The Cold War: A New History', author: 'John Lewis Gaddis', year: '2005', note: 'Crisp, balanced single-volume portrait of the entire 44-year rivalry.' }
    ],
    related: ['cuban-missile-crisis', 'apollo-11', 'germany-unification']
  },
  {
    id: 'gulf-war',
    title: 'The Gulf War (1990–1991)',
    year: 1991,
    yearLabel: '1990–1991 CE',
    era: 'modern',
    aspect: 'history',
    category: 'Global Conflict',
    location: 'Kuwait & Iraq',
    country: 'Iraq',
    coords: [47.9774, 29.3759],
    summary: 'A coalition of about 35 countries, led by the USA and approved by the United Nations, expels Iraqi forces from Kuwait—marking the debut of precision-guided, satellite-era warfare.',
    story: [
      'Trigger: In August 1990, Saddam Hussein’s Iraq invaded neighboring Kuwait over debt and oil disputes, threatening global energy security.',
      'What Happened & Result: Backed by UN resolutions, a broad coalition including the United States, UK, France, Egypt, and Gulf states launched Operation Desert Storm in January 1991. Using stealth aircraft, GPS navigation, and precision-guided munitions, coalition forces liberated Kuwait in a 100-hour ground campaign—broadcast live on 24-hour global television.'
    ],
    whyItMattered: [
      'Demonstrated a rare moment of post-Cold War international coalition unity.',
      'Transformed modern warfare and global media through satellite TV and GPS.',
      'Left lasting geopolitical ripples across Iraq, Iran, and the Gulf.'
    ],
    evidence: 'UN Security Council Resolutions 660/678, coalition operational archives, and live broadcast records.',
    keyFigures: [
      { name: 'George H. W. Bush', role: 'U.S. President who assembled the coalition' },
      { name: 'Norman Schwarzkopf', role: 'Coalition commander' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/F-15_and_F-16_Desert_Storm.jpg/960px-F-15_and_F-16_Desert_Storm.jpg',
    imageCaption: 'Coalition aircraft flying over burning oil fields during Operation Desert Storm (1991).',
    articles: [
      { label: 'Gulf War', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Gulf_War' }
    ],
    books: [
      { title: 'Crusade: The Untold Story of the Persian Gulf War', author: 'Rick Atkinson', year: '1993', note: 'Compelling, journalistic chronicle of the 1991 campaign.' }
    ],
    related: ['cold-war', 'uae-union-1971']
  },

  // ================= KEY MISSED TECH & GENERAL MILESTONES =================
  {
    id: 'wright-brothers',
    title: 'First Powered Flight',
    year: 1903,
    yearLabel: '1903 CE',
    era: 'modern',
    aspect: 'science',
    category: 'Aviation & Tech',
    location: 'Kitty Hawk, United States',
    country: 'United States',
    coords: [-75.6708, 36.0176],
    summary: 'Orville and Wilbur Wright lift off for 12 seconds in the Wright Flyer—launching the age of global aviation.',
    story: [
      'Two self-taught bicycle mechanics from Dayton, Ohio solved the hardest problem of flight: three-axis aerodynamic control. Testing wing shapes in a homemade wind tunnel, they built a lightweight aluminum engine and flew the Wright Flyer four times on December 17, 1903.',
      'Within 66 years, humanity progressed from that 120-foot hop across sand dunes straight to walking on the Moon.'
    ],
    whyItMattered: [
      'Shrank continents from weeks by ship to hours by air.',
      'Enabled global travel, emergency aid, commerce, and modern meteorology.'
    ],
    evidence: 'The original 1903 glass-plate photograph of the first flight and the preserved Wright Flyer at the Smithsonian.',
    keyFigures: [
      { name: 'Orville & Wilbur Wright', role: 'Aviation pioneers & engineers' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/First_flight2.jpg/960px-First_flight2.jpg',
    imageCaption: 'Orville Wright piloting the first controlled, powered flight at Kitty Hawk (Dec 17, 1903).',
    articles: [
      { label: 'Wright Brothers', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Wright_brothers' }
    ],
    books: [
      { title: 'The Wright Brothers', author: 'David McCullough', year: '2015', note: 'Warm, inspiring story of persistence and ingenuity.' }
    ],
    related: ['apollo-11', 'steam-engine']
  },
  {
    id: 'transistor-1947',
    title: 'Invention of the Transistor',
    year: 1947,
    yearLabel: '1947 CE',
    era: 'modern',
    aspect: 'science',
    category: 'Computing & Tech',
    location: 'Bell Labs, New Jersey, USA',
    country: 'United States',
    coords: [-74.4013, 40.6838],
    summary: 'Replacing hot, fragile vacuum tubes with a tiny solid-state switch sparks the entire digital revolution.',
    story: [
      'In December 1947 at Bell Labs, John Bardeen and Walter Brattain, in William Shockley’s group, built the first point-contact transistor—an electronic switch the size of a fingertip, made of semiconductor material.',
      'Shrinking from room-sized computers to billions of transistors on a single silicon fingernail chip—especially powered later by TSMC in Taiwan—the transistor underpins smartphones, AI, satellites, and every modern device.'
    ],
    whyItMattered: [
      'Arguably the most important single invention of the 20th century.',
      'Made modern computers, the internet, medical imaging, and AI physically possible.'
    ],
    evidence: 'Original 1947 Bell Labs notebook entries and the preserved first point-contact transistor.',
    keyFigures: [
      { name: 'John Bardeen, Walter Brattain & William Shockley', role: 'Nobel-winning inventors at Bell Labs' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Replica-of-first-transistor.jpg/640px-Replica-of-first-transistor.jpg',
    imageCaption: 'Replica of the first point-contact transistor created at Bell Labs (1947).',
    articles: [
      { label: 'History of the Transistor', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_the_transistor' }
    ],
    books: [
      { title: 'Chip War', author: 'Chris Miller', year: '2022', note: 'Thrilling modern story of semiconductors from Bell Labs to Taiwan.' }
    ],
    related: ['enigma-bletchley', 'world-wide-web']
  },

  // ================= ECONOMICS, CULTURE, MEDICINE & LAW =================
  {
    id: 'dutch-stock-exchange',
    title: 'First Stock Market & VOC',
    year: 1602,
    yearLabel: '1602 CE',
    era: 'renaissance',
    aspect: 'history',
    domain: 'economics',
    category: 'Economics & Trade',
    location: 'Amsterdam, Netherlands',
    country: 'Netherlands',
    coords: [4.9041, 52.3676],
    summary: 'Amsterdam launches the world’s first modern stock exchange, letting everyday citizens invest in global voyages.',
    story: [
      'Funding risky spice voyages to Asia used to require royal treasuries or ultra-wealthy merchants. In 1602, the Dutch East India Company (VOC) invited ordinary citizens—bakers, teachers, and merchants—to buy tradable shares in the company, creating the world’s first public stock market in Amsterdam.',
      'This financial breakthrough helped turn a small republic into a 17th-century economic powerhouse, though it also fueled fierce colonial monopolies in Asia.'
    ],
    funFact: 'One of the first people to buy a share in the VOC in 1602 was a maidservant in Amsterdam, Neeltgen Cornelis!',
    kidSummary: 'Instead of one rich king paying for a giant ship, Amsterdam invented a way for lots of regular people to pitch in together and share the profits.',
    whyItMattered: [
      'Invented modern public stock markets, shares, and dividends.',
      'Demonstrated how shared capital could fund massive global projects.'
    ],
    evidence: 'Surviving 1606 VOC share certificates and Amsterdam Exchange ledgers.',
    keyFigures: [
      { name: 'Johan van Oldenbarnevelt', role: 'Statesman who helped organize the VOC' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Beurs_van_Hendrick_de_Keyser.jpg/960px-Beurs_van_Hendrick_de_Keyser.jpg',
    imageCaption: 'The 17th-century Amsterdam Stock Exchange courtyard.',
    articles: [{ label: 'Amsterdam Stock Exchange', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Amsterdam_Stock_Exchange' }],
    books: [{ title: 'The Ascent of Money', author: 'Niall Ferguson', year: '2008', note: 'Lively, easy-to-read tour of how banks, bonds, and markets evolved.' }],
    related: ['suez-canal', 'bretton-woods']
  },
  {
    id: 'suez-canal',
    title: 'Opening of the Suez Canal',
    year: 1869,
    yearLabel: '1869 CE',
    era: 'enlightenment',
    aspect: 'history',
    domain: 'economics',
    category: 'Economics & Trade',
    location: 'Suez, Egypt',
    country: 'Egypt',
    coords: [32.3498, 30.5852],
    summary: 'Connecting the Mediterranean and Red Seas cuts sea voyages between Europe and Asia by thousands of miles.',
    story: [
      'Before 1869, ships sailing between Europe and India, Singapore, or Australia had to loop all the way around the tip of Africa. Over a decade of grueling engineering carved a 120-mile sea-level canal straight through Egypt’s desert isthmus.',
      'When it opened in November 1869, travel times plummeted—remaking global trade, supply chains, and geopolitics overnight.'
    ],
    funFact: 'Around 12% of ALL global trade still squeezes through the Suez Canal every single day!',
    kidSummary: 'People dug a giant shortcut river through the desert in Egypt so ships didn’t have to sail all the way around Africa.',
    whyItMattered: [
      'Became one of the world’s most vital maritime trade arteries.',
      'Dramatically lowered the cost and time of shipping goods between East and West.'
    ],
    evidence: '1869 opening ceremony photographs, engineering blueprints, and Egyptian canal records.',
    keyFigures: [
      { name: 'Ferdinand de Lesseps', role: 'Diplomat who led the canal project' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Suez_Canal_opening_1869.jpg/960px-Suez_Canal_opening_1869.jpg',
    imageCaption: 'Ships gathering for the historic 1869 opening of the Suez Canal.',
    articles: [{ label: 'Suez Canal', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Suez_Canal' }],
    books: [{ title: 'The Canal', author: 'Zachary Karabell', year: '2003', note: 'Compelling story of the Suez Canal’s construction and global impact.' }],
    related: ['dutch-stock-exchange', 'bretton-woods', 'singapore-independence']
  },
  {
    id: 'bretton-woods',
    title: 'Bretton Woods & Modern Economy',
    year: 1944,
    yearLabel: '1944 CE',
    era: 'modern',
    aspect: 'history',
    domain: 'economics',
    category: 'Economics & Trade',
    location: 'New Hampshire, United States',
    country: 'United States',
    coords: [-71.4426, 44.2584],
    summary: 'Delegates from 44 nations design the IMF, World Bank, and postwar global financial system.',
    story: [
      'As World War II neared its end, economists including John Maynard Keynes and Harry Dexter White met in Bretton Woods to prevent another Great Depression. They created shared rules for international currencies alongside two new institutions: the International Monetary Fund (IMF) and the World Bank.',
      'Even after the gold link ended in 1971, the Bretton Woods framework still anchors modern global banking, aid, and international trade.'
    ],
    funFact: 'Nearly 730 delegates from 44 Allied countries negotiated the entire modern world money system in just 22 days inside a mountain hotel!',
    kidSummary: 'While World War II was still ending, smart money experts from 44 countries sat down to invent fair rules so the whole world could trade and rebuild safely.',
    whyItMattered: [
      'Helped fuel decades of postwar economic recovery across Europe and Asia.',
      'Created the IMF and World Bank still operating today.'
    ],
    evidence: 'Signed 1944 Bretton Woods Final Act and archival transcripts.',
    keyFigures: [
      { name: 'John Maynard Keynes', role: 'Leading British economist at the conference' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Mount_Washington_Hotel_Bretton_Woods.jpg/960px-Mount_Washington_Hotel_Bretton_Woods.jpg',
    imageCaption: 'The Mount Washington Hotel, host to the 1944 Bretton Woods conference.',
    articles: [{ label: 'Bretton Woods System', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Bretton_Woods_system' }],
    books: [{ title: 'The Battle of Bretton Woods', author: 'Benn Steil', year: '2013', note: 'Gripping behind-the-scenes drama of the 1944 summit.' }],
    related: ['un-charter', 'world-war-2', 'dutch-stock-exchange']
  },
  {
    id: 'hangul-korea',
    title: 'King Sejong Creates Hangul',
    year: 1443,
    yearLabel: '1443 CE',
    era: 'renaissance',
    aspect: 'science',
    domain: 'culture',
    category: 'Culture & Language',
    location: 'Seoul, South Korea',
    country: 'South Korea',
    coords: [126.978, 37.5665],
    summary: 'To help ordinary people read and write, King Sejong designs Hangul—one of the most logical alphabets ever created.',
    story: [
      'Before 1443, reading Korean required memorizing thousands of difficult classical Chinese characters—leaving literacy mostly to wealthy elites. Determined that every farmer and child could read, King Sejong personally helped invent Hangul, a sleek phonetic alphabet of just 24 letters.',
      'Each consonant letter is literally shaped to mirror the position of the tongue, teeth, or lips when pronouncing it—so intuitive that beginners can learn to read Hangul in a single afternoon.'
    ],
    funFact: 'South Korea celebrates a national holiday—Hangul Day—every October 9 just to honor its alphabet!',
    kidSummary: 'A kind king wanted everyone—not just rich scholars—to read books, so he invented a super-easy alphabet where many letters show the shape your mouth makes when you say them!',
    whyItMattered: [
      'Dramatically democratized literacy, poetry, and learning across Korea.',
      'Praised by modern linguists worldwide as a masterpiece of human-centered design.'
    ],
    evidence: 'Surviving 1446 Hunminjeongeum handbook, designated a UNESCO Memory of the World.',
    keyFigures: [
      { name: 'King Sejong the Great', role: 'Joseon monarch & scholar' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/King_Sejong_statue_Seoul.jpg/640px-King_Sejong_statue_Seoul.jpg',
    imageCaption: 'Statue of King Sejong the Great in Gwanghwamun Square, Seoul.',
    articles: [{ label: 'Hangul', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Hangul' }],
    books: [{ title: 'A History of Korea', author: 'Kyung Moon Hwang', year: '2016', note: 'Clear, engaging overview including Korea’s cultural golden ages.' }],
    related: ['gutenberg-press', 'taj-mahal']
  },
  {
    id: 'taj-mahal',
    title: 'The Taj Mahal Built in Agra',
    year: 1653,
    yearLabel: '1632–1653 CE',
    era: 'renaissance',
    aspect: 'history',
    domain: 'culture',
    category: 'Art & Architecture',
    location: 'Agra, India',
    country: 'India',
    coords: [78.0421, 27.1751],
    summary: 'Over 20,000 artisans blend Persian, Islamic, and Indian craft to raise the world’s most iconic marble monument.',
    story: [
      'Commissioned by Mughal Emperor Shah Jahan in memory of his beloved wife Mumtaz Mahal, the Taj Mahal required more than two decades of meticulous craftsmanship. White marble came from Rajasthan, jade from China, turquoise from Tibet, and sapphires from Sri Lanka.',
      'Engineers engineered deep timber-and-stone foundations beside the Yamuna River and used subtle optical illusions—like slightly outward-leaning minarets—so the monument feels serene and balanced from every angle.'
    ],
    funFact: 'The Taj Mahal’s four minarets lean slightly outward on purpose—so if an earthquake ever hits, they fall away from the main dome!',
    kidSummary: 'An emperor hired 20,000 artists to build a glowing white marble palace of love decorated with sparkling gemstones from all over Asia.',
    whyItMattered: [
      'Crowning achievement of Mughal art, geometry, and landscape architecture.',
      'UNESCO World Heritage emblem attracting millions of visitors from every continent.'
    ],
    evidence: 'The standing monument in Agra, Mughal court chronicles (Padshahnama), and imperial account ledgers.',
    keyFigures: [
      { name: 'Shah Jahan & Mumtaz Mahal', role: 'Mughal Emperor & Empress' },
      { name: 'Ustad Ahmad Lahori', role: 'Chief architect' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Taj_Mahal_%28Edited%29.jpeg/960px-Taj_Mahal_%28Edited%29.jpeg',
    imageCaption: 'The Taj Mahal reflecting over its symmetrical Mughal garden pools at sunrise.',
    articles: [{ label: 'Taj Mahal', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Taj_Mahal' }],
    books: [{ title: 'The Taj Mahal', author: 'Giles Tillotson', year: '2008', note: 'Concise, beautifully told story of the monument and its builders.' }],
    related: ['hagia-sophia', 'renaissance-florence']
  },
  {
    id: 'ibn-sina-canon',
    title: 'Ibn Sina’s Canon of Medicine',
    year: 1025,
    yearLabel: '1025 CE',
    era: 'postclassical',
    aspect: 'science',
    domain: 'medicine',
    category: 'Medicine & Health',
    location: 'Hamadan & Isfahan, Iran',
    country: 'Iran',
    coords: [48.5146, 34.7983],
    summary: 'Persian physician Ibn Sina writes a five-volume medical encyclopedia used as the top textbook across Europe and Asia for 600 years.',
    story: [
      'Known in Europe as Avicenna, Ibn Sina was a dazzling polymath who combined Greek, Indian, and Persian medical knowledge with his own careful bedside observations. In the Canon of Medicine (1025), he identified contagious spread of disease, described quarantine to stop outbreaks, and outlined systematic testing of new medicines.',
      'Translated into Latin, the Canon became required reading at universities from Paris and Padua to Baghdad for more than six centuries.'
    ],
    funFact: 'Ibn Sina finished mastering all of medicine by the time he was just 18 years old!',
    kidSummary: 'Nearly 1,000 years ago, a brilliant young doctor wrote a medical guidebook that doctors from Persia to Europe used for centuries—explaining how germs spread and how to keep sick people separated so others stay safe.',
    whyItMattered: [
      'Gave doctors clear rules for testing a medicine.',
      'Bridged ancient and modern medicine for over 600 years.'
    ],
    evidence: 'Hundreds of surviving Arabic and Latin editions of Al-Qanun fi al-Tibb.',
    keyFigures: [
      { name: 'Ibn Sina (Avicenna)', role: 'Physician, philosopher & scientist' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Avicenna_Portrait.jpg/640px-Avicenna_Portrait.jpg',
    imageCaption: 'Historical portrait honoring Persian physician Ibn Sina (Avicenna).',
    articles: [{ label: 'The Canon of Medicine', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/The_Canon_of_Medicine' }],
    books: [{ title: 'Lost Enlightenment', author: 'S. Frederick Starr', year: '2013', note: 'Brings Ibn Sina’s vibrant scientific world vividly to life.' }],
    related: ['house-of-wisdom', 'jenner-vaccine', 'penicillin']
  },
  {
    id: 'magna-carta',
    title: 'Magna Carta & Rule of Law',
    year: 1215,
    yearLabel: '1215 CE',
    era: 'postclassical',
    aspect: 'history',
    domain: 'law',
    category: 'Law & Diplomacy',
    location: 'Runnymede, United Kingdom',
    country: 'United Kingdom',
    coords: [-0.5625, 51.4426],
    summary: 'King John seals a charter declaring that even monarchs must obey the law—seeding modern human rights and constitutions.',
    story: [
      'Frustrated by heavy taxes and arbitrary royal arrests, English barons confronted King John in a meadow at Runnymede in June 1215 and forced him to seal Magna Carta ("Great Charter").',
      'Its most famous promise—that no free person may be imprisoned or punished except by lawful judgment—became a cornerstone of constitutional law, influencing Parliament, the U.S. Bill of Rights, and modern courts worldwide.'
    ],
    funFact: 'Only four original 1215 parchment copies of Magna Carta still exist—two are in the British Library!',
    kidSummary: 'For the first time, people made a king sign a promise saying: "Even YOU have to follow the rules!"',
    whyItMattered: [
      'Planted the core principle of modern rule of law and fair trials.',
      'Directly inspired democratic constitutions across Europe, North America, Australia, and New Zealand.'
    ],
    evidence: 'Four surviving 1215 Latin parchment manuscripts on display in London, Lincoln, and Salisbury.',
    keyFigures: [
      { name: 'King John & Stephen Langton', role: 'Monarch and Archbishop who drafted the charter' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Magna_Carta_%28British_Library_Cotton_MS_Augustus_II.106%29.jpg/640px-Magna_Carta_%28British_Library_Cotton_MS_Augustus_II.106%29.jpg',
    imageCaption: 'One of the four surviving original 1215 copies of Magna Carta.',
    articles: [{ label: 'Magna Carta', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Magna_Carta' }],
    books: [{ title: 'Magna Carta', author: 'Dan Jones', year: '2015', note: 'Fast-paced, dramatic story of the rebels who changed law forever.' }],
    related: ['un-charter', 'french-revolution', 'us-independence']
  },
  {
    id: 'un-charter',
    title: 'United Nations Charter',
    year: 1945,
    yearLabel: '1945 CE',
    era: 'modern',
    aspect: 'history',
    domain: 'law',
    category: 'Law & Diplomacy',
    location: 'San Francisco & New York, USA',
    country: 'United States',
    coords: [-122.4194, 37.7749],
    summary: '50 nations sign the UN Charter in 1945 to prevent future world wars and champion global human rights.',
    story: [
      'Determined to save succeeding generations from the devastation of two World Wars, representatives of 50 countries gathered in San Francisco in spring 1945 to sign the United Nations Charter.',
      'Shortly afterward came the 1948 Universal Declaration of Human Rights—drafted under Eleanor Roosevelt—and global agencies like WHO and UNICEF that coordinate vaccines, disaster relief, and diplomacy across nearly every nation on Earth.'
    ],
    funFact: 'The UN’s 1948 Universal Declaration of Human Rights has been translated into over 500 languages—a world record!',
    kidSummary: 'After the worst war ever, countries around the planet built a giant clubhouse called the United Nations to talk out disagreements instead of fighting.',
    whyItMattered: [
      'Created the centerpiece framework for modern international law and diplomacy.',
      'Coordinated global public-health triumphs including the eradication of smallpox.'
    ],
    evidence: 'Original signed 1945 UN Charter stored in the U.S. National Archives.',
    keyFigures: [
      { name: 'Eleanor Roosevelt', role: 'Chair of the Universal Declaration of Human Rights' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/UN_Charter_signing.jpg/960px-UN_Charter_signing.jpg',
    imageCaption: 'Delegates signing the United Nations Charter in San Francisco (June 26, 1945).',
    articles: [{ label: 'United Nations Charter', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Charter_of_the_United_Nations' }],
    books: [{ title: 'Governing the World', author: 'Mark Mazower', year: '2012', note: 'Smart, readable history of international law and the UN.' }],
    related: ['world-war-2', 'bretton-woods', 'magna-carta']
  },
  {
    id: 'italy-unification',
    title: 'Unification of Italy (Risorgimento)',
    year: 1861,
    yearLabel: '1861 CE',
    era: 'enlightenment',
    aspect: 'history',
    category: 'Nation Formation',
    location: 'Turin & Rome, Italy',
    country: 'Italy',
    coords: [7.6869, 45.0703],
    summary: 'Centuries of rival city-states and kingdoms unite to form the modern nation of Italy.',
    story: [
      'Ever since the fall of Western Rome in 476 CE, the Italian peninsula had been divided into separate republics, duchies, and kingdoms. Through diplomacy led by Camillo di Cavour and daring military campaigns by Giuseppe Garibaldi’s "Thousand," the peninsula came together in 1861.',
      'Rome joined as the national capital in 1870, completing one of Europe’s defining 19th-century nation-building stories.'
    ],
    whyItMattered: [
      'Unified a culturally vibrant peninsula after more than 1,300 years of division.',
      'Turned shared language and Renaissance heritage into a modern parliamentary state.'
    ],
    evidence: '1861 Act of Proclamation of the Kingdom of Italy in Turin and Risorgimento parliamentary records.',
    keyFigures: [
      { name: 'Giuseppe Garibaldi', role: 'Revolutionary general of unification' },
      { name: 'Camillo di Cavour', role: 'Prime Minister & master diplomat' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Giuseppe_Garibaldi_%281866%29.jpg/640px-Giuseppe_Garibaldi_%281866%29.jpg',
    imageCaption: 'Portrait of Giuseppe Garibaldi, iconic figure of Italian unification.',
    articles: [
      { label: 'Unification of Italy', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Unification_of_Italy' }
    ],
    books: [
      { title: 'The Force of Destiny', author: 'Christopher Duggan', year: '2007', note: 'Sweeping story of how modern Italy was forged.' }
    ],
    related: ['germany-unification', 'renaissance-florence']
  },
  {
    id: 'germany-unification',
    title: 'Unification of Germany',
    year: 1871,
    yearLabel: '1871 CE',
    era: 'enlightenment',
    aspect: 'history',
    category: 'Nation Formation',
    location: 'Berlin, Germany',
    country: 'Germany',
    coords: [13.4050, 52.5200],
    summary: 'Dozens of independent German states merge into a single empire in 1871—later peacefully reuniting in 1990.',
    story: [
      'After centuries as a loose patchwork of kingdoms and duchies, German-speaking Europe economically linked itself through the Zollverein customs union and railways. Orchestrated by Chancellor Otto von Bismarck, the German Empire was proclaimed in 1871.',
      'Following the tragedies of two World Wars and Cold War division, peaceful citizen protests brought down the Berlin Wall in 1989 and reunited Germany as a democratic nation in 1990.'
    ],
    whyItMattered: [
      'Reshaped the political, industrial, and scientific balance of Europe.',
      '1990’s peaceful reunification ended the Cold War division of Europe.'
    ],
    evidence: '1871 Imperial Constitution, Berlin Wall remnants, and the 1990 Unification Treaty.',
    keyFigures: [
      { name: 'Otto von Bismarck', role: 'Chancellor & architect of 1871 unification' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/A_v_Werner_-_Kaiserproklamation_am_18_Januar_1871_%283._Fassung_1885%29.jpg/960px-A_v_Werner_-_Kaiserproklamation_am_18_Januar_1871_%283._Fassung_1885%29.jpg',
    imageCaption: 'Anton von Werner’s painting of the 1871 proclamation of the German Empire.',
    articles: [
      { label: 'Unification of Germany', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Unification_of_Germany' }
    ],
    books: [
      { title: 'Germany: Memories of a Nation', author: 'Neil MacGregor', year: '2014', note: 'Brilliant tour of German history through iconic objects.' }
    ],
    related: ['italy-unification', 'gutenberg-press']
  },
  {
    id: 'turkey-republic',
    title: 'Founding of Modern Turkey',
    year: 1923,
    yearLabel: '1923 CE',
    era: 'modern',
    aspect: 'history',
    category: 'Nation Formation',
    location: 'Ankara, Turkey',
    country: 'Turkey',
    coords: [32.8597, 39.9334],
    summary: 'Out of the dissolved Ottoman Empire, Mustafa Kemal Atatürk establishes a modern secular republic.',
    story: [
      'After the six-century Ottoman Empire collapsed following World War I, Turkish forces successfully defended Anatolian independence. On October 29, 1923, the Republic of Turkey was proclaimed with Ankara as its new capital.',
      'Under President Atatürk, sweeping modernization reforms established secular law, expanded public education, adopted the Latin alphabet, and granted full voting rights to women.'
    ],
    whyItMattered: [
      'Transformed the heart of a centuries-old empire into a modern nation-state.',
      'Demonstrated rapid constitutional, educational, and social modernization.'
    ],
    evidence: '1923 Treaty of Lausanne and Grand National Assembly founding records in Ankara.',
    keyFigures: [
      { name: 'Mustafa Kemal Atatürk', role: 'Founder & first President of Turkey' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Ataturk1930s.jpg/640px-Ataturk1930s.jpg',
    imageCaption: 'Mustafa Kemal Atatürk, founder of the Republic of Turkey.',
    articles: [
      { label: 'Republic of Turkey', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_the_Republic_of_Turkey' }
    ],
    books: [
      { title: 'Atatürk', author: 'Andrew Mango', year: '1999', note: 'Definitive biography of modern Turkey’s founder.' }
    ],
    related: ['ottoman-founding', 'suleiman-ottoman']
  },
  {
    id: 'india-independence',
    title: 'Indian Independence & Republic',
    year: 1947,
    yearLabel: '1947–1950 CE',
    era: 'modern',
    aspect: 'history',
    category: 'Nation Formation',
    location: 'New Delhi, India',
    country: 'India',
    coords: [77.2090, 28.6139],
    summary: 'A historic non-violent movement ends British rule and creates the world’s largest constitutional democracy.',
    story: [
      'Driven by decades of mass civic resistance, India gained independence in August 1947 alongside the painful tragedy of Partition. Over 560 princely states integrated peacefully into one unified federal nation.',
      'In 1950, the Constitution of India—drafted under Dr. B. R. Ambedkar—guaranteed universal adult voting rights, launching the largest democratic experiment in human history.'
    ],
    whyItMattered: [
      'Inspired peaceful decolonization movements across Asia and Africa.',
      'Showed a vastly diverse, multilingual nation could govern itself democratically.'
    ],
    evidence: 'Original illuminated 1950 Constitution of India preserved in New Delhi’s Parliament Library.',
    keyFigures: [
      { name: 'Mahatma Gandhi & Jawaharlal Nehru', role: 'Leaders of the independence movement' },
      { name: 'Dr. B. R. Ambedkar', role: 'Chief architect of the Indian Constitution' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Nehru_giving_Tryst_with_Destiny_speech.jpg/960px-Nehru_giving_Tryst_with_Destiny_speech.jpg',
    imageCaption: 'Jawaharlal Nehru delivering the "Tryst with Destiny" speech on August 14, 1947.',
    articles: [
      { label: 'Indian Independence Movement', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Indian_independence_movement' }
    ],
    books: [
      { title: 'India After Gandhi', author: 'Ramachandra Guha', year: '2007', note: 'Masterful history of modern independent India.' }
    ],
    related: ['ashoka-edicts', 'south-africa-democracy']
  },
  {
    id: 'south-africa-democracy',
    title: 'Democratic South Africa',
    year: 1994,
    yearLabel: '1994 CE',
    era: 'modern',
    aspect: 'history',
    category: 'Nation Formation',
    location: 'Pretoria & Johannesburg, South Africa',
    country: 'South Africa',
    coords: [28.0473, -26.2041],
    summary: 'Ending decades of apartheid, Nelson Mandela is elected in South Africa’s first fully democratic vote.',
    story: [
      'After decades of institutionalized racial segregation under apartheid and courageous resistance at home and abroad, Nelson Mandela was released in 1990 and led intense negotiations to avoid civil war.',
      'In April 1994, millions of South Africans lined up peacefully—many voting for the very first time—to establish a multiracial constitutional democracy focused on reconciliation.'
    ],
    whyItMattered: [
      'Ended apartheid peacefully through negotiation and universal suffrage.',
      'Produced one of the world’s most respected human-rights constitutions.'
    ],
    evidence: '1994 election archives, Truth and Reconciliation Commission transcripts, and the 1996 Constitution.',
    keyFigures: [
      { name: 'Nelson Mandela', role: 'Anti-apartheid leader & first democratically elected President' },
      { name: 'Desmond Tutu', role: 'Chair of the Truth & Reconciliation Commission' }
    ],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Nelson_Mandela_1994.jpg/640px-Nelson_Mandela_1994.jpg',
    imageCaption: 'Nelson Mandela in 1994, the year of South Africa’s first democratic election.',
    articles: [
      { label: '1994 South African Election', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/1994_South_African_general_election' }
    ],
    books: [
      { title: 'Long Walk to Freedom', author: 'Nelson Mandela', year: '1994', note: 'Inspiring firsthand autobiography of South Africa’s transition.' }
    ],
    related: ['india-independence', 'french-revolution']
  }
];
