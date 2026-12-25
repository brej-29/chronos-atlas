/**
 * Chronos Atlas — Global Event Lenses (Causal Chains, Daily Life, Kid Summaries & Fun Facts)
 * Covers all 65 global milestones in data/events.js.
 */
window.CHRONO_EVENT_LENSES = window.CHRONO_EVENT_LENSES || {};

// ================= CLASSICAL ANTIQUITY =================

window.CHRONO_EVENT_LENSES['athens-democracy'] = {
  causalChain: {
    cause: 'Years of bitter rivalry among wealthy aristocratic clans and harsh tyrants pushed ordinary Athenian farmers, rowers, and artisans to demand a voice in the laws governing their city.',
    turningPoint: 'In 508 BCE, reformer Cleisthenes reorganized citizens by neighborhood tribes instead of noble families and empowered the public Assembly on the Pnyx hill to debate and vote directly.',
    ripple: 'Although women, enslaved people, and foreigners remained excluded, Athens proved ordinary citizens could govern themselves—inspiring constitutional republics two millennia later.',
    causeEventId: null,
    rippleEventId: 'us-independence'
  },
  dailyLife: {
    persona: 'Bronze-Shield Potter & Citizen Voter in Athens (508 BCE)',
    scene: 'At dawn you wash clay from your forearms in the Kerameikos workshop and walk uphill to the Pnyx with a few roasted chickpeas wrapped in cloth. Surrounded by fishermen, olive growers, and sandal makers, you raise your hand under the Aegean sun to vote on grain shipments and harbor defenses.',
    tools: 'Pottery kick-wheel, clay ostraka voting shards & bronze juror tokens',
    food: 'Barley porridge, figs, olives, goat cheese & watered wine',
    hope: 'Keeping your small family workshop free from aristocratic debt so your son can speak in the Assembly'
  },
  kidSummary: 'Instead of letting one king or a tiny club of rich families make every rule, citizens in Athens met on a sunny hill and voted on laws together!',
  funFact: 'Athenians could vote once a year to banish a politician they thought was getting too powerful for 10 years—by scratching the person’s name onto broken pieces of pottery called ostraka, which is where our word "ostracize" comes from!'
};

window.CHRONO_EVENT_LENSES['cyrus-cylinder'] = {
  causalChain: {
    cause: 'Earlier Near Eastern empires ruled conquered cities through terror, forced deportations, and the destruction of local temples—breeding constant rebellion.',
    turningPoint: 'When Cyrus the Great entered Babylon in 539 BCE, he spared its sanctuaries, allowed exiled communities to return home, and inscribed his policy of local respect on a baked-clay cylinder.',
    ripple: 'By governing provinces through local customs, standard coinage, and fast Royal Road couriers, Persia held together an empire of many peoples for two centuries, though not without wars and revolts.',
    causeEventId: null,
    rippleEventId: 'ashoka-edicts'
  },
  dailyLife: {
    persona: 'Clay-Tablet Scribe in Babylon (539 BCE)',
    scene: 'Inside a cool mud-brick archive beside the Euphrates, you press a wedge-shaped reed stylus into damp river clay while Persian messengers gallop past outside the Ishtar Gate. For the first time in memory, priests and merchants are unpacking sacred statues instead of fleeing a conquering army.',
    tools: 'Beveled reed stylus, wet cuneiform clay tablets & sesame-oil lamp',
    food: 'Date cakes, flatbread baked on clay ovens, lentil stew & barley beer',
    hope: 'Reopening your family’s neighborhood shrine and welcoming relatives returning from decades of exile'
  },
  kidSummary: 'When King Cyrus took over giant Babylon, he surprised everyone by letting people keep their own religions and go back home instead of punishing them.',
  funFact: 'The Cyrus Cylinder is shaped like an ancient clay football covered in tiny wedge-shaped cuneiform writing—and a replica of it stands inside the United Nations headquarters in New York!'
};

window.CHRONO_EVENT_LENSES['roman-republic'] = {
  causalChain: {
    cause: 'Abuse of power by Rome’s last kings convinced Roman citizens that concentrating lifelong authority in a single ruler invited tyranny.',
    turningPoint: 'In 509 BCE, Rome replaced monarchy with two annually elected consuls checked by the Senate, citizen assemblies, and later plebeian tribunes who could veto unfair decrees.',
    ripple: 'Written public law (the Twelve Tables) and shared civic institutions propelled Rome across Italy and the Mediterranean—though growing inequality later strained the Republic into empire.',
    causeEventId: null,
    rippleEventId: 'augustus-empire'
  },
  dailyLife: {
    persona: 'Stonemason’s Apprentice in the Roman Forum (450 BCE)',
    scene: 'Dust settles on your wool tunic as chisels ring against twelve bronze-mounted tablets displayed right in the sunlit Forum. Crowds of farmers and shopkeepers lean in, asking literate neighbors to read the new public laws aloud so no magistrate can invent secret rules against them.',
    tools: 'Iron mallet, bronze plumb bob, wax writing tablet & bone stylus',
    food: 'Wheat porridge (puls), fava beans, salted pork & sour wine mixed with water',
    hope: 'Earning enough silver asses to buy a small plot of farmland outside the city walls'
  },
  kidSummary: 'Fed up with bossy kings, Romans created a team government with two leaders who only served one year at a time and had to follow written laws.',
  funFact: 'Every Roman official’s power had a built-in brake: the Latin word "veto"—which literally means "I forbid!"—started when tribunes stepped in to block unfair laws.'
};

window.CHRONO_EVENT_LENSES['euclid-elements'] = {
  causalChain: {
    cause: 'Egyptian surveyors, Babylonian astronomers, and Greek geometers had discovered hundreds of useful math tricks, yet no single book showed how they all fit together logically.',
    turningPoint: 'Around 300 BCE in Alexandria, Euclid organized geometry into 13 books built step by step from five clear axioms—proving every theorem instead of asking readers to take it on faith.',
    ripple: 'The Elements trained generations of thinkers from Baghdad’s House of Wisdom to modern computer scientists in the art of deductive proof.',
    causeEventId: 'athens-democracy',
    rippleEventId: 'house-of-wisdom'
  },
  dailyLife: {
    persona: 'Geometry Student at Alexandria’s Mouseion (c. 295 BCE)',
    scene: 'Beneath a shaded colonnade smelling of papyrus glue and Mediterranean salt air, you smooth fine sand across a wooden tray and swing a bronze divider to test Proposition 47. When the triangles lock into place, your teacher refuses to accept "it looks right"—you must prove why it works every single time.',
    tools: 'Wooden sand-board, straightedge, bronze compass & reed pen',
    food: 'Warm sesame bread, pickled Nile perch, lentils & pomegranate',
    hope: 'Mastering all thirteen scrolls so you can help survey irrigated fields along the Nile Delta'
  },
  kidSummary: 'Euclid wrote a math book where every single puzzle answer had to be proven step by step from simple, crystal-clear starting rules.',
  funFact: 'When King Ptolemy asked Euclid if there was a faster, easier shortcut to learn geometry, Euclid famously told him: "There is no royal road to geometry!"'
};

window.CHRONO_EVENT_LENSES['ashoka-edicts'] = {
  causalChain: {
    cause: 'The Mauryan Empire’s bloody conquest of Kalinga left over a hundred thousand dead and devastated Emperor Ashoka’s conscience.',
    turningPoint: 'Around 260 BCE, Ashoka publicly renounced aggressive war, embraced Dharma (moral responsibility and compassion), and carved public pledges of hospitals, shaded roads, and interfaith respect into stone across India.',
    ripple: 'His sandstone pillars preserved India’s oldest widely deciphered script (Brahmi) and helped carry Buddhism and peaceful statecraft along trade corridors across Asia.',
    causeEventId: 'cyrus-cylinder',
    rippleEventId: 'silk-road'
  },
  dailyLife: {
    persona: 'Sandstone Pillar Polisher near Pataliputra (258 BCE)',
    scene: 'Your palms ache from rubbing river-sand and quartz paste across a 40-foot Chunar sandstone column until it gleams like a mirror. Tomorrow royal scribes will carve the Emperor’s latest edict promising free herbal clinics for travelers and animals alike along the Grand Trunk Road.',
    tools: 'Iron chisels, quartz polishing stones, bamboo scaffolding & measuring plumb',
    food: 'Steamed rice, spiced mung-bean dal, mango chutney & fresh buttermilk',
    hope: 'Walking safely along newly planted banyan-shaded roads where wells greet every village traveler'
  },
  kidSummary: 'After seeing how awful war was, Emperor Ashoka promised never to conquer by force again—and carved messages of kindness, peace, and free hospitals onto giant stone pillars.',
  funFact: 'The four-lion sculpture perched atop Ashoka’s pillar at Sarnath is so famous that modern India put it on its national emblem, passports, and currency!'
};

window.CHRONO_EVENT_LENSES['eratosthenes-earth'] = {
  causalChain: {
    cause: 'Travelers reported that noon sunlight hit the bottom of a deep well in southern Syene on the summer solstice—a clue waiting to be matched with geometry from Euclid’s Elements.',
    turningPoint: 'Around 240 BCE, Alexandria’s chief librarian Eratosthenes measured a 7.2-degree stick shadow in Alexandria on that exact same day and multiplied the distance between the two cities by 50.',
    ripple: 'His result was somewhere between nearly perfect and about 15 percent too large. It shows that scholars knew the Earth was round 1,700 years before Columbus sailed.',
    causeEventId: 'euclid-elements',
    rippleEventId: 'copernicus-heliocentric'
  },
  dailyLife: {
    persona: 'Royal Pacer (Bematist) Measuring Egypt’s Roads (240 BCE)',
    scene: 'Under a blazing Upper Egyptian sky, you count every steady, practiced stride along the dusty Nile track from Alexandria toward Syene while your partner records distances on wax tablets. Back in the Great Library, the chief scholar is waiting for your exact pace count to weigh the size of the whole world.',
    tools: 'Calibrated pacing stride, knotted measuring cord, gnomon sundial & wax tablets',
    food: 'Dried figs, salted cheese, flatbread & cool Nile water from clay jars',
    hope: 'Watching your dusty foot-miles turn into the most accurate map of the known world ever drawn'
  },
  kidSummary: 'Using just a wooden stick’s shadow at noon and a little smart math, a librarian in Egypt measured how big around the whole planet Earth is!',
  funFact: 'Eratosthenes was nicknamed "Beta" (the second letter of the Greek alphabet) by jealous rivals who joked he was second-best at everything—even though his is the oldest measurement of the Earth whose method we know, and he coined the word "geography"!'
};

window.CHRONO_EVENT_LENSES['silk-road'] = {
  causalChain: {
    cause: 'Han China sought sturdy Fergana horses and safe western alliances, building on earlier Eurasian road networks pioneered by empires like Persia.',
    turningPoint: 'Around 130 BCE, diplomat Zhang Qian’s 13-year expedition mapped Central Asia’s oasis kingdoms, prompting Emperor Wu to open protected caravan corridors from Chang’an toward the Mediterranean.',
    ripple: 'For over a thousand years, Silk Road caravans carried not only silk and spices, but paper, glass, astronomy, and world faiths across Eurasia.',
    causeEventId: 'cyrus-cylinder',
    rippleEventId: 'cai-lun-paper'
  },
  dailyLife: {
    persona: 'Camel-Caravan Guide at Dunhuang Oasis (115 BCE)',
    scene: 'Bells jingle softly from the necks of double-humped Bactrian camels as snow-melt streams shimmer beside the Taklamakan Desert dunes. In the bustling market courtyard, Sogdian translators bargain in three languages over bolts of shimmering mulberry silk, walnut oil, and jade pebbles.',
    tools: 'Felt saddlebags, bronze camel bells, jade travel tally & leather waterskins',
    food: 'Hand-pulled wheat noodles, roasted mutton skewers, melons & brick tea',
    hope: 'Bringing your caravan safely past bandits and sandstorms to trade for prized horses and bright glass beads'
  },
  kidSummary: 'Brave merchants on camels connected China all the way to Europe and the Middle East, trading silk, spices, paper, and awesome ideas across deserts and mountains.',
  funFact: 'The Silk Road wasn’t just one paved highway—it was a giant spiderweb of desert trails, mountain passes, and ocean ports where almost nobody walked the whole way; goods passed from merchant to merchant like a relay race!'
};

window.CHRONO_EVENT_LENSES['augustus-empire'] = {
  causalChain: {
    cause: 'Generations of civil war, corrupt provincial governors, and rival generals had shattered the late Roman Republic.',
    turningPoint: 'In 27 BCE, Julius Caesar’s adopted heir Octavian became Augustus—"First Citizen"—keeping Republican titles while unifying military command, finances, and law.',
    ripple: 'His settlement launched two centuries of the Pax Romana: 50,000 miles of paved roads, aqueducts, and shared urban culture that shaped Europe long after Rome fell.',
    causeEventId: 'roman-republic',
    rippleEventId: 'fall-of-rome'
  },
  dailyLife: {
    persona: 'Aqueduct Surveyor Outside Rome (14 CE)',
    scene: 'Peering through the brass sights of a wooden chorobates level, you check the gentle slope of a limestone channel carrying mountain spring water thirty miles toward the city. Below you, ox-carts rumble smoothly along basalt paving stones past milestone markers bearing Augustus’s name.',
    tools: 'Wooden chorobates water-level, bronze plumb line & iron pickaxes',
    food: 'Olive-oil dipped bread, garum-seasoned lentils, roasted chestnuts & apples',
    hope: 'Seeing fresh fountain water reach your crowded neighborhood tenement before summer heat arrives'
  },
  kidSummary: 'After years of fighting, Rome’s first emperor Augustus brought 200 years of relative peace, building amazing stone roads, public baths, and bridges that carried fresh water for miles.',
  funFact: 'Augustus was so proud of his building projects that he boasted he "found Rome a city of brick and left it a city of marble"—and the month of August is still named after him!'
};

window.CHRONO_EVENT_LENSES['cai-lun-paper'] = {
  causalChain: {
    cause: 'Writing on heavy bamboo slats, expensive silk scrolls, or climate-restricted Egyptian papyrus kept books rare and bureaucratic records bulky across expanding empires.',
    turningPoint: 'In 105 CE at the Han court in Luoyang, official Cai Lun perfected thin, durable sheets pressed from beaten mulberry bark, hemp waste, old linen rags, and fishnets.',
    ripple: 'Cheap, lightweight paper spread along the Silk Road to Samarkand, Baghdad, and Europe—making mass libraries and later Gutenberg’s printing press possible.',
    causeEventId: 'silk-road',
    rippleEventId: 'gutenberg-press'
  },
  dailyLife: {
    persona: 'Paper-Vat Worker in Luoyang (108 CE)',
    scene: 'Steam rises from stone soaking vats filled with shredded hemp rope, old fishing nets, and boiled mulberry inner bark. Dipping a fine bamboo mesh screen into the milky pulp, you lift out a shimmering wet sheet and press it gently against a warm plastered wall to dry in the afternoon sun.',
    tools: 'Woven bamboo dipping screen, stone mashing mortar & wooden drying press',
    food: 'Millet porridge, steamed cabbage buns, pickled radishes & ginger broth',
    hope: 'Producing crisp, smooth sheets good enough for scholars’ ink brushes so your village workshop thrives'
  },
  kidSummary: 'Before Cai Lun, people wrote on heavy wooden strips or expensive silk; he turned mushy plant fibers and old rags into light, cheap sheets of real paper!',
  funFact: 'Early Chinese paper wasn’t just for books—people quickly used tough, folded paper for umbrellas, lanterns, kites, and even paper money centuries before Europe!'
};

window.CHRONO_EVENT_LENSES['fall-of-rome'] = {
  causalChain: {
    cause: 'Shrinking tax revenues, civil wars, devastating plagues, and waves of migration strained the Western Roman Empire’s frontier defenses beyond repair.',
    turningPoint: 'In 476 CE, Germanic commander Odoacer deposed young emperor Romulus Augustulus in Ravenna and sent the Western imperial crown to Constantinople.',
    ripple: 'While Western Europe fractured into medieval kingdoms and local Romance languages, the Eastern Roman (Byzantine) Empire survived for another thousand years, raising monuments like Hagia Sophia.',
    causeEventId: 'augustus-empire',
    rippleEventId: 'hagia-sophia'
  },
  dailyLife: {
    persona: 'Dockworker & Ferryman in Ravenna (476 CE)',
    scene: 'Mist drifts off the marshes surrounding Ravenna’s fortified canals as soldiers in mismatched cloaks unload grain barges by torchlight. Rumors ripple down the pier that the boy-emperor has stepped down—yet tomorrow morning the bakery ovens will still light and taxes will simply go to a new general.',
    tools: 'Oak boat-hook, hemp mooring ropes & bronze scale weights',
    food: 'Coarse spelt bread, salted lagoon fish, onions & sour vinegar-water',
    hope: 'Keeping the harbor trade open and your family’s roof patched through uncertain seasons'
  },
  kidSummary: 'The western half of the Roman Empire slowly ran out of money and broke into smaller kingdoms, while the eastern half kept going strong for another 1,000 years!',
  funFact: 'Even though 476 CE is called the "Fall of Rome," people living in Italy that week mostly felt things kept going—the last Western emperor wasn’t killed, he was retired with a nice yearly allowance!'
};

window.CHRONO_EVENT_LENSES['aryabhata-zero'] = {
  causalChain: {
    cause: 'Prosperous cities and thriving astronomy schools in Gupta-era India demanded faster ways to calculate planetary cycles, calendars, and temple architecture.',
    turningPoint: 'In 499 CE at age 23, Aryabhata composed the Aryabhatiya—using place value, a close estimate of π, trigonometric sine tables, and proposing Earth spins daily on its axis.',
    ripple: 'Indian decimal numerals (0–9) and sine tables traveled to Baghdad, empowering Al-Khwarizmi’s algebra and forming the numeral system used worldwide today.',
    causeEventId: 'ashoka-edicts',
    rippleEventId: 'al-khwarizmi-algebra'
  },
  dailyLife: {
    persona: 'Astronomy Student in Kusumapura (499 CE)',
    scene: 'Sitting cross-legged on a reed mat beneath a star-filled Bihar sky, you chant Sanskrit verses that double as compact math tables while your teacher tracks shadow lengths with a brass gnomon. Looking up at the rotating constellations, you realize it isn’t the stars racing overhead—it is the ground beneath you spinning.',
    tools: 'Palm-leaf manuscripts, brass armillary ring & reed stylus',
    food: 'Fragrant rice, spiced lentil khichdi, jaggery sweets & spiced milk',
    hope: 'Predicting the next lunar eclipse to the exact minute so villagers know shadows are natural, not curses'
  },
  kidSummary: 'At just 23 years old, Indian mathematician Aryabhata gave a rule for writing numbers by place, explained eclipses as shadows, and said that the Earth spins every day!',
  funFact: 'Aryabhata wrote his entire math and astronomy masterpiece as 121 short poems so students could memorize complicated formulas like song lyrics!'
};

// ================= GOLDEN AGES & EMPIRES =================

window.CHRONO_EVENT_LENSES['hagia-sophia'] = {
  causalChain: {
    cause: 'After the Nika riots burned Constantinople’s old cathedral in 532 CE, Emperor Justinian I sought an unmatched monument to showcase the surviving Roman Empire’s brilliance.',
    turningPoint: 'Mathematician-physicists Isidore of Miletus and Anthemius of Tralles completed Hagia Sophia in 537 CE, suspending a giant sunlit dome on curved stone pendentives.',
    ripple: 'It stood as the world’s largest cathedral for nearly a millennium and inspired Ottoman imperial mosques after Constantinople fell in 1453.',
    causeEventId: 'fall-of-rome',
    rippleEventId: 'fall-of-constantinople'
  },
  dailyLife: {
    persona: 'Gold-Leaf Mosaicist on Scaffolding in Constantinople (537 CE)',
    scene: 'High above the marble floor on swaying timber planks, you press tiny tilted cubes of gold-backed glass into wet lime plaster so they catch the glare of forty curved dome windows. Down below, masons carry lightweight Rhodes bricks up spiral ramps while harbor ships unload purple porphyry columns.',
    tools: 'Iron tesserae nippers, lime-putty trowel & colored glass cubes',
    food: 'Crusty wheat loaves, grilled Sea of Marmara mackerel, olives & honeyed figs',
    hope: 'Stepping back onto the gallery floor on opening day to see sunlight shimmer across your golden ceiling'
  },
  kidSummary: 'Two math geniuses built a church in Istanbul with a giant dome ringed by 40 windows so it looked like it was floating on sunbeams!',
  funFact: 'Hagia Sophia was the largest church in the world for nearly 1,000 years, and its workers finished it in less than six years!'
};

window.CHRONO_EVENT_LENSES['house-of-wisdom'] = {
  causalChain: {
    cause: 'Cheap paper from China and a prosperous Abbasid Caliphate created an unprecedented appetite in Baghdad to gather all surviving human knowledge under one roof.',
    turningPoint: 'Around 830 CE under Caliph al-Ma’mun, scholars of Muslim, Christian, and Jewish backgrounds at the House of Wisdom translated, tested, and improved Greek, Persian, and Indian science.',
    ripple: 'Baghdad sparked the Islamic Golden Age—saving classical works and creating new optics, medicine, and algebra that later ignited the European Renaissance.',
    causeEventId: 'cai-lun-paper',
    rippleEventId: 'renaissance-florence'
  },
  dailyLife: {
    persona: 'Junior Translator & Bookbinder in Baghdad (832 CE)',
    scene: 'Sunlight filters through carved wooden screens onto stacks of crisp Samarkand paper smelling faintly of walnut ink. At one table a Syriac Christian physician checks Greek anatomy terms with a Persian astronomer, while you sew leather bindings onto newly translated scrolls of Euclid.',
    tools: 'Split-reed qalam pens, walnut-gall ink, brass astrolabe & linen bookbinding thread',
    food: 'Warm flatbread with za’atar, lamb-and-chickpea stew, almonds & rosewater sherbet',
    hope: 'Seeing forgotten ancient scrolls turned into affordable books studied from Córdoba to Samarkand'
  },
  kidSummary: 'In golden-age Baghdad, scholars from different religions teamed up in a giant library to translate and test science books from Greece, India, and Persia.',
  funFact: 'Caliph al-Ma’mun valued good translations so highly that legend says he paid master translator Hunayn ibn Ishaq the weight of each finished book in solid gold!'
};

window.CHRONO_EVENT_LENSES['al-khwarizmi-algebra'] = {
  causalChain: {
    cause: 'Merchants, judges, and astronomers in the Abbasid Empire needed reliable methods to divide inheritances, measure land, and adopt India’s powerful decimal numerals.',
    turningPoint: 'Around 820 CE in Baghdad, Muhammad ibn Musa al-Khwarizmi published his treatise on balancing equations (al-jabr) and step-by-step decimal calculation.',
    ripple: 'His book gave us the word "algebra," and the Latinized form of his name ("Algoritmi") gave computer science the word "algorithm"—powering breakthroughs from Enigma to the World Wide Web.',
    causeEventId: 'aryabhata-zero',
    rippleEventId: 'enigma-bletchley'
  },
  dailyLife: {
    persona: 'Inheritance Clerk & Math Student in Baghdad (825 CE)',
    scene: 'Seated beside a Tigris courtyard fountain, you trace balancing steps on a dusty slate to solve a merchant’s tricky estate puzzle without guessing. Instead of writing long paragraphs of clumsy Roman numerals, you line up nine swift Indian digits plus a little empty circle for zero.',
    tools: 'Dust-board calculating tray, reed pen & parchment rulebook',
    food: 'Spiced rice with pistachios, cucumber yogurt, fresh dates & mint tea',
    hope: 'Mastering step-by-step rules that solve any unknown number cleanly and fairly every single time'
  },
  kidSummary: 'Baghdad mathematician Al-Khwarizmi wrote down clear rules for finding unknown numbers—giving us both the word "algebra" and the computer word "algorithm"!',
  funFact: 'Every time you use "algorithm" to talk about TikTok, Google, or video games, you are actually saying a 1,200-year-old nickname for Al-Khwarizmi!'
};

window.CHRONO_EVENT_LENSES['ibn-al-haytham'] = {
  causalChain: {
    cause: 'For over a thousand years, scholars argued over whether human eyes shot invisible rays outward or passively received light—with few performing controlled physical tests.',
    turningPoint: 'In 1021 CE in Cairo, Ibn al-Haytham used a dark room with a tiny pinhole (camera obscura) to prove light travels in straight lines from objects into the eye, demanding repeatable experiments.',
    ripple: 'His Book of Optics was translated into Latin and studied for centuries by people who worked on light and lenses, from Roger Bacon to Kepler.',
    causeEventId: 'house-of-wisdom',
    rippleEventId: 'galileo-telescope'
  },
  dailyLife: {
    persona: 'Optical Assistant in a Cairo Courtyard (1021 CE)',
    scene: 'Heavy wool curtains seal out Cairo’s blinding midday glare except for three tiny pinholes drilled into a wooden shutter. Watching glowing candle flames project upside-down onto a white cloth screen inside the pitch-black chamber, you record each angle carefully—testing nature directly rather than trusting old books.',
    tools: 'Darkened camera-obscura shutter, beeswax candles, bronze sighting ruler & copper mirrors',
    food: 'Simmered fava beans (ful), warm sesame bread, pickled lemons & tamarind drink',
    hope: 'Understanding how lenses bend light so aging scholars can read fine manuscripts comfortably again'
  },
  kidSummary: 'Ibn al-Haytham proved how eyes see light by setting up dark-room pinhole experiments—and he told others to test ideas and not just believe them.',
  funFact: 'Light through a small hole into a dark room makes an upside-down picture on the wall. Ibn al-Haytham studied this. The Latin name for such a dark room, camera obscura, gave us the word “camera”.'
};

window.CHRONO_EVENT_LENSES['mongol-pax'] = {
  causalChain: {
    cause: 'Competing Silk Road oases and fragmented kingdoms levied heavy tolls and fought border wars that slowed overland trade across Eurasia.',
    turningPoint: 'Between 1206 and 1279, Genghis Khan and his successors forged the largest contiguous land empire in history—replacing chaos with the Pax Mongolica’s relay horse-post (Yam) and metal travel passports (paiza).',
    ripple: 'Protected travel brought Marco Polo to China and accelerated gunpowder, compasses, and printing westward, inspiring European exploration culminating in Columbus.',
    causeEventId: 'silk-road',
    rippleEventId: 'columbus-1492'
  },
  dailyLife: {
    persona: 'Yam Relay Courier on the Steppe (1265 CE)',
    scene: 'Wind whips your sheepskin coat as you gallop toward a mud-brick relay station twenty-five miles from the last post, brass bells jingling on your belt so grooms have a fresh horse saddled and waiting. Flashing your silver paiza tablet grants instant food, clean mounts, and safe passage across half a continent.',
    tools: 'Silver paiza safe-conduct tablet, braided leather harness & oiled mail pouch',
    food: 'Dried beef strips, fermented mare’s milk (airag), millet cake & salted brick tea',
    hope: 'Completing two hundred miles before sundown to deliver imperial dispatches safely across the grassland'
  },
  kidSummary: 'Once the Mongols united a giant stretch from China to Eastern Europe, travelers, mail riders, and merchants like Marco Polo could safely share inventions across continents.',
  funFact: 'The Mongol postal system had stations every 25 to 30 miles with fresh horses waiting—allowing urgent messages to zoom over 200 miles a day, centuries before trains or cars!'
};

// ================= OTTOMAN & RENAISSANCE =================

window.CHRONO_EVENT_LENSES['ottoman-founding'] = {
  causalChain: {
    cause: 'As Mongol pressure shattered Seljuk rule and Byzantium weakened in Anatolia, small frontier principalities competed for trade routes and grazing land.',
    turningPoint: 'In 1299 CE near Söğüt, charismatic leader Osman I unified frontier warriors, merchants, and local farmers into a disciplined, adaptable state.',
    ripple: 'The House of Osman expanded across Anatolia and the Balkans, setting the stage for Mehmed II’s capture of Constantinople in 1453 and a 600-year empire.',
    causeEventId: 'mongol-pax',
    rippleEventId: 'fall-of-constantinople'
  },
  dailyLife: {
    persona: 'Carpet Weaver & Silk Trader in Bursa (1330 CE)',
    scene: 'Madder-red and indigo yarns hang steaming above copper dye vats in a stone caravansarai courtyard while pack-horses arrive from the Aegean coast. Under the young Ottoman rulers, guild artisans from Greek, Turkish, and Armenian neighborhoods work side by side under clear market rules.',
    tools: 'Wooden upright loom, brass scales & stamped silver akçe coins',
    food: 'Roasted lamb pilaf, yogurt soup, sesame flatbread & orchard cherries',
    hope: 'Expanding your family’s weaving stall as Bursa grows from a quiet valley town into an imperial capital'
  },
  kidSummary: 'A small frontier group in Turkey led by Osman I grew through smart organization and trade into the mighty Ottoman Empire, lasting more than 600 years!',
  funFact: 'The English name "Ottoman" comes from Osman I—and the comfy cushioned footrest called an ottoman is named after the empire’s low, cozy parlor seating!'
};

window.CHRONO_EVENT_LENSES['renaissance-florence'] = {
  causalChain: {
    cause: 'Thriving banking wealth in northern Italy met rediscovered Greek, Roman, and Arabic scientific manuscripts flowing westward from Byzantium and the Islamic Golden Age.',
    turningPoint: 'Starting around 1420 in Florence, Filippo Brunelleschi cracked linear perspective and crowned the cathedral with a self-supporting dome, igniting a golden age of humanism and art.',
    ripple: 'Merging artistic observation with geometry and anatomy laid the cultural foundation for Galileo’s telescope and the Scientific Revolution.',
    causeEventId: 'house-of-wisdom',
    rippleEventId: 'galileo-telescope'
  },
  dailyLife: {
    persona: 'Pigment-Grinder Apprentice in a Florentine Workshop (1475 CE)',
    scene: 'Inside a stone bottega smelling of walnut oil, crushed lapis lazuli, and fresh plaster, your wrists ache from grinding mineral colors on a smooth porphyry slab. Across the room, older apprentices trace human muscle sketches and stretch perspective strings from a single nail on a wooden panel.',
    tools: 'Porphyry grinding stone, squirrel-hair brushes, silverpoint stylus & wooden T-square',
    food: 'Tuscan bean soup, crusty unsalted bread, roasted fennel & sweet figs',
    hope: 'Earning permission from the master painter to paint the background hills on a grand altarpiece'
  },
  kidSummary: 'In Florence, wealthy patrons hired brilliant artists and architects like Brunelleschi and Leonardo da Vinci to study nature closely and create lifelike art and giant domes.',
  funFact: 'Florence’s famous cathedral waited for decades with a giant hole in its roof because nobody knew how to build a dome that big, until goldsmith Filippo Brunelleschi used a clever herringbone brick pattern, so the dome held itself up without a giant wooden frame underneath!'
};

window.CHRONO_EVENT_LENSES['gutenberg-press'] = {
  causalChain: {
    cause: 'Hand-copying books on parchment took months per volume, keeping libraries tiny while cheap rag paper from China’s tradition and rising literacy created huge demand for books.',
    turningPoint: 'Around 1450 in Mainz, Johannes Gutenberg combined cast metal movable type, sticky oil-based ink, and a wooden screw press into a rapid mass-printing system.',
    ripple: 'Over 20 million books flooded Europe within 50 years—letting astronomers like Copernicus share identical star tables across borders.',
    causeEventId: 'cai-lun-paper',
    rippleEventId: 'copernicus-heliocentric'
  },
  dailyLife: {
    persona: '15-Year-Old Printshop Apprentice in Mainz (1452 CE)',
    scene: 'Your fingers are permanently stained black with linseed-oil soot as you pick tiny backwards lead letters out of wooden trays by candlelight. Every time you pull the heavy oak press lever, you create a crisp page in ten seconds that used to take a monastery scribe an entire afternoon.',
    tools: 'Cast lead-tin type blocks, leather ink balls & damp rag paper sheets',
    food: 'Dark rye bread, cabbage stew, salted herring & watered small beer',
    hope: 'Learning to read the Latin and German pages drying on overhead ropes—a skill your grandparents never dreamed of having'
  },
  kidSummary: 'Before Gutenberg, nearly every book in Europe was copied by hand, like homework! In China and Korea people already printed books. His metal-letter stamp press printed many copies in the time a scribe needed for one, so more people could finally afford to read.',
  funFact: 'Early printers stored capital letters in the top wooden case and small letters in the bottom case—which is literally why we still call them "uppercase" and "lowercase"!'
};

window.CHRONO_EVENT_LENSES['fall-of-constantinople'] = {
  causalChain: {
    cause: 'Surrounded by expanding Ottoman territory and weakened by centuries of crusader wars and plague, the Byzantine capital relied mainly on its ancient triple walls.',
    turningPoint: 'In May 1453, 21-year-old Sultan Mehmed II used massive bronze gunpowder cannons and hauled warships overland on greased logs to capture Constantinople.',
    ripple: 'Refashioned as Istanbul, the city thrived under Ottoman rule while European monarchs urgently financed oceanic explorers like Columbus to bypass eastern trade tolls.',
    causeEventId: 'ottoman-founding',
    rippleEventId: 'columbus-1492'
  },
  dailyLife: {
    persona: 'Harbor Watchman on the Golden Horn (May 1453 CE)',
    scene: 'Booming cannon thunder shakes mortar dust from the ancient battlements as dawn breaks over the Bosporus. Suddenly sailors gasp along the seawall: dozens of Ottoman galleys are sliding down wooden rollers from the hills straight into the sheltered harbor behind the massive iron chain.',
    tools: 'Iron harbor-chain winch, bronze signal horn & pine-pitch watch torches',
    food: 'Dry ship biscuit, salted olives, dried anchovies & boiled chickpeas',
    hope: 'Surviving the siege safely and seeing the city’s shattered markets reopen in peace'
  },
  kidSummary: 'Young Ottoman Sultan Mehmed II used giant cannons and slid ships over greased logs past harbor chains to capture Constantinople, ending the 1,000-year Byzantine Empire.',
  funFact: 'Because a giant iron chain blocked the harbor mouth, Mehmed II had his men grease wooden planks with animal fat and haul 70 warships right over a hill in a single night!'
};

window.CHRONO_EVENT_LENSES['columbus-1492'] = {
  causalChain: {
    cause: 'With overland spice routes controlled by rival powers after 1453 and ancient geography suggesting an ocean passage west, Iberian crowns funded risky Atlantic voyages.',
    turningPoint: 'In October 1492, Christopher Columbus’s fleet reached the Caribbean, initiating sustained contact between the Eastern and Western Hemispheres.',
    ripple: 'The Columbian Exchange transformed world food with potatoes, maize, and cacao while bringing devastating disease and colonization to Indigenous Americans and fueling global joint-stock companies like the VOC.',
    causeEventId: 'fall-of-constantinople',
    rippleEventId: 'dutch-stock-exchange'
  },
  dailyLife: {
    persona: 'Taíno Canoe Fisher on Guanahani (October 1492 CE)',
    scene: 'As morning mist lifts off the turquoise reef, you steady your carved silk-cotton canoe and spot three towering wooden ships with billowing painted sails anchored beyond the breakers. Paddling closer with woven cotton thread and bright parrots to trade, nobody on shore yet imagines how profoundly these strangers will alter island life.',
    tools: 'Dugout mahogany canoe, woven cotton fishing net & shell-edged adze',
    food: 'Baked cassava flatbread, roasted sweet potatoes, grilled snapper & pineapple',
    hope: 'Keeping your coastal village safe and abundant as strange new visitors step onto the beach'
  },
  kidSummary: 'When Columbus sailed across the Atlantic in 1492, the two halves of the world met for good—sharing foods like chocolate and potatoes, though bringing terrible hardships to Native peoples.',
  funFact: 'Before 1492, Italy had no tomatoes for pizza, Ireland had no potatoes, and Switzerland had no chocolate—all of those plants originally came from the Americas!'
};

window.CHRONO_EVENT_LENSES['suleiman-ottoman'] = {
  causalChain: {
    cause: 'Having secured Constantinople as their imperial capital in 1453, Ottoman sultans needed unified legal codes and civic infrastructure to govern 25 million subjects across three continents.',
    turningPoint: 'From 1520 to 1566, Sultan Suleiman the Lawgiver reformed imperial law while master architect Mimar Sinan crowned Istanbul and provincial cities with earthquake-resilient domes and bridges.',
    ripple: 'Ottoman diplomacy, law, and architecture shaped Southeast Europe and the Middle East for nearly four more centuries until the Turkish Republic emerged in 1923.',
    causeEventId: 'fall-of-constantinople',
    rippleEventId: 'turkey-republic'
  },
  dailyLife: {
    persona: 'Calligraphy & Miniature Apprentice in Topkapi Palace (1555 CE)',
    scene: 'Sunlight warms the tiled courtyard while across the Golden Horn scaffolding rises around the vast Süleymaniye Mosque. Holding your breath, you dip a single-hair brush into crushed gold paint to outline tulip borders on an imperial decree, careful not to smudge a drop on the smooth burnished paper.',
    tools: 'Reed calligraphy pens, shell-gold paint, agate burnishing stone & silk paper',
    food: 'Stuffed vine leaves, spiced lamb borek, dried apricots & sweet almond sherbet',
    hope: 'Seeing your illuminated border approved by the Chief Calligrapher for a royal history book'
  },
  kidSummary: 'Under Sultan Suleiman and genius builder Mimar Sinan, the Ottoman Empire reached its golden age of fair laws, poetry, and breathtaking domed mosques.',
  funFact: 'Architect Mimar Sinan hid empty clay jars inside mosque domes and walls—not just to make the ceilings lighter, but to act like giant speakers so even whispers echoed clearly!'
};

window.CHRONO_EVENT_LENSES['copernicus-heliocentric'] = {
  causalChain: {
    cause: 'Keeping Earth motionless at the center of the universe forced astronomers to add clunky, inaccurate loops just to predict where planets would appear.',
    turningPoint: 'In 1543, Nicolaus Copernicus published De Revolutionibus—printed and shared across Europe thanks to Gutenberg’s press—placing the Sun at the center and setting Earth in orbit.',
    ripple: 'Once printed copies circulated among astronomers, Galileo pointed a telescope upward in 1610 and gathered direct visual proof for the Sun-centered cosmos.',
    causeEventId: 'gutenberg-press',
    rippleEventId: 'galileo-telescope'
  },
  dailyLife: {
    persona: 'Cathedral Tower Star-Gazer in Frombork (1540 CE)',
    scene: 'Frost clings to the Baltic brick turret as you sight Mars through wooden brass-jointed triquetrum rods in the freezing midnight air. By candlelight downstairs, ink scratches across parchment as your aging neighbor Copernicus cross-checks numbers proving this silent stone floor beneath your boots is flying around the Sun.',
    tools: 'Wooden astronomical triquetrum, hourglass, quill pen & hand-copied star tables',
    food: 'Warm rye bread, barley-and-mushroom soup, smoked Baltic herring & spiced cider',
    hope: 'Fixing the calendar so spring equinox dates stop drifting out of sync with church holidays'
  },
  kidSummary: 'Astronomer Nicolaus Copernicus realized Earth isn’t sitting still in the middle of space—our planet and all the others are zooming in circles around the Sun!',
  funFact: 'Copernicus waited until he was literally on his deathbed in 1543 to publish his famous book—and legend says the very first printed copy was placed in his hands just hours before he died!'
};

window.CHRONO_EVENT_LENSES['galileo-telescope'] = {
  causalChain: {
    cause: 'Copernicus’s Sun-centered model sparked fierce debate, while Dutch spectacle makers showed aligned glass lenses could magnify distant ships.',
    turningPoint: 'In 1609–1610 in Padua, Galileo ground sharper lenses, turned his spyglass at the night sky, and spotted lunar craters and four moons orbiting Jupiter.',
    ripple: 'Seeing moons circle Jupiter shattered Earth-centered dogma and gave Isaac Newton the observational groundwork for universal gravity.',
    causeEventId: 'copernicus-heliocentric',
    rippleEventId: 'newton-principia'
  },
  dailyLife: {
    persona: 'Venetian Glass-Grinder’s Helper in Padua (1610 CE)',
    scene: 'Your fingertips gleam with fine Venetian polishing grit as you rub a curved disk of Murano crystal inside a brass dish until it shines flawlessly clear. That evening, Professor Galileo slides the lens into a leather-wrapped tube on his garden terrace and lets you peek—revealing jagged sunlit mountains on a Moon everyone claimed was smooth.',
    tools: 'Murano glass blanks, iron grinding dish, Tripoli polishing powder & leather spyglass tube',
    food: 'Creamy cornmeal polenta, grilled lagoon sardines, garlic greens & crisp pears',
    hope: 'Earning a steady craftsman’s wage as professors and sea captains line up for better optical lenses'
  },
  kidSummary: 'Galileo built a better spyglass and aimed it at the night sky—discovering craters on the Moon and four tiny moons orbiting Jupiter!',
  funFact: 'Galileo’s homemade telescope was actually weaker than many modern backyard binoculars—it only magnified about 20 times, yet it changed astronomy forever!'
};

// ================= REASON & REVOLUTION =================

window.CHRONO_EVENT_LENSES['newton-principia'] = {
  causalChain: {
    cause: 'Galileo’s motion studies and Kepler’s elliptical planetary orbits left one giant mystery unsolved: what single invisible force guided both falling objects and orbiting worlds?',
    turningPoint: 'In 1687, Isaac Newton published the Principia, uniting three laws of motion and universal gravitation. With geometry he showed that one law governs apples and planets alike.',
    ripple: 'Newton’s laws are still used to work out the paths of spacecraft.',
    causeEventId: 'galileo-telescope',
    rippleEventId: 'steam-engine'
  },
  dailyLife: {
    persona: 'College Typesetter & Porter in Cambridge (1687 CE)',
    scene: 'Oil lamps flicker in a cramped London printshop as you set intricate geometric arcs and Latin fluxion symbols sent down by coach from reclusive Professor Newton in Cambridge. Whenever an assistant asks if an orbit formula checks out, astronomer Edmond Halley leans over the proofs grinning—knowing this book will decode the entire clockwork sky.',
    tools: 'Brass dividers, engraved copperplate diagrams & iron printing chase',
    food: 'Mutton pie, crusty wheat loaf, Cheshire cheese & boiled tea',
    hope: 'Finishing the final signature pages cleanly so ships can predict ocean tides far more accurately'
  },
  kidSummary: 'Isaac Newton discovered the laws of motion and gravity—proving the exact same invisible pull makes an apple drop to the grass and keeps the Moon circling Earth!',
  funFact: 'The astronomer Edmond Halley asked Newton what path a planet would follow. Newton said at once: an ellipse. Halley talked him into writing the book, and paid for the printing!'
};

window.CHRONO_EVENT_LENSES['steam-engine'] = {
  causalChain: {
    cause: 'Flooded British coal mines relied on early Newcomen pumps that burned mountains of coal because their main cylinder had to be chilled on every single stroke.',
    turningPoint: 'In 1769, Scottish instrument maker James Watt patented a separate condenser chamber and partnered with Matthew Boulton to turn steam into smooth rotary power.',
    ripple: 'Steam locomotives, mills, and iron ships unleashed the Industrial Age—making massive engineering feats like the Suez Canal and Japan’s rapid modernization possible.',
    causeEventId: 'newton-principia',
    rippleEventId: 'suez-canal'
  },
  dailyLife: {
    persona: '16-Year-Old Boiler Stoker in Birmingham (1778 CE)',
    scene: 'Coal dust coats your eyelashes as you heave glowing shovelfuls into the brick firebox while the great iron beam overhead sighs and rocks steadily—not stopping when the river freezes or the wind dies. For the first time in history, a workshop runs on captive fire instead of horses or waterwheels.',
    tools: 'Long-handled coal shovel, brass pressure gauge & tallow grease pot',
    food: 'Oatcakes, boiled potatoes, salted bacon & hot tea sweetened with molasses',
    hope: 'Learning how to adjust the shiny brass governor balls so you can train as a skilled engine mechanic'
  },
  kidSummary: 'James Watt fixed a wasteful steam machine so engines could power trains, boats, and factories using coal and boiling water instead of horses or wind!',
  funFact: 'To convince skeptical factory owners to buy his steam engines, James Watt invented the measurement "horsepower"—calculating how much heavy coal a strong workhorse could lift in one minute!'
};

window.CHRONO_EVENT_LENSES['french-revolution'] = {
  causalChain: {
    cause: 'Crushing royal debt—worsened by financing the American Revolution—collided with soaring bread prices and a feudal tax system that spared nobles and clergy.',
    turningPoint: 'In July–August 1789, Parisians stormed the Bastille and the National Assembly proclaimed the Declaration of the Rights of Man and of the Citizen.',
    ripple: 'Though followed by turbulent terror and Napoleon’s wars, revolutionary ideals of equal citizenship and national sovereignty reshaped Europe, inspiring Italy’s unification.',
    causeEventId: 'us-independence',
    rippleEventId: 'italy-unification'
  },
  dailyLife: {
    persona: 'Baker’s Daughter in the Saint-Antoine District, Paris (July 1789)',
    scene: 'At four in the morning, neighbors already crowd your shuttered door clutching copper coins while rumors swirl of troops massing outside the city. By noon you pin a red-and-blue ribbon to your apron, watching printers tack freshly inked sheets proclaiming equal rights for every citizen onto the cobblestone corner wall.',
    tools: 'Long wooden bread peel, stamped flour sack & tricolor cockade ribbon',
    food: 'Coarse brown rye loaf, leek-and-potato soup & thin cider',
    hope: 'Affordable grain prices and fair taxes so hardworking bakers aren’t squeezed while nobles pay nothing'
  },
  kidSummary: 'Hungry and tired of unfair kings and nobles paying no taxes, French citizens rose up in 1789 to declare that every citizen deserves equal rights under the law.',
  funFact: 'The French Revolution didn’t just change politics—revolutionaries also invented the metric system (meters, liters, and grams) so every town in the country used fair, easy-to-count weights!'
};

window.CHRONO_EVENT_LENSES['jenner-vaccine'] = {
  causalChain: {
    cause: 'Smallpox killed nearly a third of its victims and scarred survivors, while older "variolation" risked sparking deadly outbreaks.',
    turningPoint: 'In May 1796 in Gloucestershire, country doctor Edward Jenner tested folk wisdom about milkmaids by inoculating young James Phipps with mild cowpox—proving safe immunity against smallpox.',
    ripple: 'Vaccination launched modern immunology and preventive medicine, paving the way for antibiotics like penicillin and the total eradication of smallpox in 1980.',
    causeEventId: 'ibn-sina-canon',
    rippleEventId: 'penicillin'
  },
  dailyLife: {
    persona: 'Dairy Milkmaid Sarah Nelmes in Berkeley, England (1796 CE)',
    scene: 'Dew wets your wool skirt as you carry foaming wooden milk pails from Blossom the cow across the misty pasture. Showing Doctor Jenner a small harmless cowpox blister on your hand, you never imagine that one gentle lancet drop from your wrist will protect millions of children around the globe.',
    tools: 'Carved ash milking stool, coopered oak milk pails & doctor’s ivory lancet',
    food: 'Warm oat porridge, fresh cream curds, crusty farmhouse bread & baked apples',
    hope: 'Keeping your little brothers and village neighbors safe from the dreaded spotted fever'
  },
  kidSummary: 'Doctor Edward Jenner noticed milkmaids who caught harmless cowpox didn’t get deadly smallpox—creating the very first safe vaccine!',
  funFact: 'The word "vaccine" literally comes from "vacca," the Latin word for cow—and the exact cow whose blister helped Jenner make history was named Blossom!'
};

window.CHRONO_EVENT_LENSES['faraday-electricity'] = {
  causalChain: {
    cause: 'Early 19th-century batteries could only trickle weak currents at high chemical cost, leaving industrial nations eager for continuous, scalable electrical power.',
    turningPoint: 'In 1831 at London’s Royal Institution, self-taught experimentalist Michael Faraday wrapped wire around an iron ring and discovered a moving magnet generates electric current.',
    ripple: 'Electromagnetic induction enabled power plants, electric motors, radio, and the solid-state electronics unlocked by the 1947 transistor.',
    causeEventId: 'steam-engine',
    rippleEventId: 'transistor-1947'
  },
  dailyLife: {
    persona: 'Basement Lab Helper at the Royal Institution, London (1831 CE)',
    scene: 'Rows of glass acid jars hum faintly on wooden shelves while you help Mr. Faraday wind hundreds of turns of cotton-insulated copper wire around a heavy iron ring by hand. Suddenly a tiny compass needle across the table snaps sideways as he slides a bar magnet—and both of you stare in silence at power born from motion.',
    tools: 'Cotton-wrapped copper wire, iron induction ring, bar magnet & compass needle',
    food: 'Toasted muffins with butter, mutton broth, boiled turnips & black tea',
    hope: 'Turning a flickering magnetic needle into bright, clean lamps that replace smoky tallow candles'
  },
  kidSummary: 'Former bookbinder Michael Faraday discovered that moving a magnet near a coil of wire creates electricity—giving us generators, power grids, and electric motors!',
  funFact: 'Michael Faraday never went to high school or college—he learned science by reading the encyclopedias and chemistry books he was hired to sew together as a teenage bookbinder!'
};

window.CHRONO_EVENT_LENSES['meiji-restoration'] = {
  causalChain: {
    cause: 'Seeing steam-powered Western gunboats force unequal treaties across East Asia convinced Japanese reformers that isolated feudal rule left the nation vulnerable.',
    turningPoint: 'In 1868, reformers restored authority to young Emperor Meiji, dismantled samurai domains, built universal schools and railways, and drafted a modern constitution.',
    ripple: 'In a single generation Japan industrialized faster than any nation in history—reshaping East Asia and later inspiring rapid postwar Asian economic miracles like Singapore.',
    causeEventId: 'steam-engine',
    rippleEventId: 'singapore-independence'
  },
  dailyLife: {
    persona: 'Telegraph & Railway Clerk in Shimbashi, Tokyo (1872 CE)',
    scene: 'Starching the collar of a brand-new wool uniform beside brick station arches, you check a brass pocket watch for the 8:00 a.m. steam train to Yokohama. Outside the ticket window, merchants in silk kimono and students carrying English-Japanese dictionaries marvel together at iron rails singing past rice paddies.',
    tools: 'Brass Morse telegraph key, pocket watch & woodblock railway timetable',
    food: 'Steamed white rice, miso soup, grilled mackerel, pickled daikon & green tea',
    hope: 'Using new public schools and rail lines to build a strong, independent country no foreign fleet can bully'
  },
  kidSummary: 'Starting in 1868, Japan zoomed from samurai castles to steam trains, public schools, and modern factories in just one lifetime!',
  funFact: 'To learn modern science and industry fast, Japan sent top leaders—on a journey of almost two years around America and Europe. Five girls went along to go to school in America. The youngest, Tsuda Umeko, was six and stayed for ten years!'
};

// ================= MODERN WORLD =================

window.CHRONO_EVENT_LENSES['einstein-relativity'] = {
  causalChain: {
    cause: 'Maxwell’s equations showed light travels at one constant speed, clashing with Newton’s assumption that time and space tick identically for everyone.',
    turningPoint: 'In 1905, Bern patent clerk Albert Einstein published Special Relativity—showing time slows at high speed and mass equals energy (E = mc²)—followed by curved spacetime gravity in 1915.',
    ripple: 'Relativity unlocked nuclear astrophysics, black holes, and precision corrections that keep space-age satellite navigation and Apollo-era tracking accurate.',
    causeEventId: 'newton-principia',
    rippleEventId: 'apollo-11'
  },
  dailyLife: {
    persona: 'Junior Patent Examiner at the Swiss Patent Office, Bern (1905 CE)',
    scene: 'At a high wooden standing desk overlooking Bern’s medieval clock tower, you review blueprints for synchronized railway clocks ticking across Swiss stations. Next to you, Albert finishes his paperwork briskly, tucks scratch sheets about light beams and moving trains into his vest pocket, and hurries home to scribble equations after dinner.',
    tools: 'Fountain pen, mechanical pocket watch, technical blueprints & slide rule',
    food: 'Crusty Swiss bread, Emmental cheese, potato rösti & strong coffee',
    hope: 'Finding quiet evening hours to chase big questions about how the universe works behind everyday clocks'
  },
  kidSummary: 'While working in a patent office, Albert Einstein figured out that time isn’t the same everywhere—if you zoom super fast, your clock actually ticks slower, and gravity bends space!',
  funFact: 'Without Einstein’s relativity formulas correcting for time ticking slightly faster in orbit, your phone’s GPS map would drift off by about 7 miles every single day!'
};

window.CHRONO_EVENT_LENSES['penicillin'] = {
  causalChain: {
    cause: 'Even after Jenner’s vaccine prevented smallpox, ordinary bacterial infections from scratched knees, childbirth, or pneumonia remained frequently fatal.',
    turningPoint: 'In 1928, London bacteriologist Alexander Fleming noticed stray Penicillium mold killing bacteria on an unwashed petri dish—and Oxford scientists purified it for mass use by WWII.',
    ripple: 'Antibiotics doubled life expectancy, made modern surgery safe, and fueled a golden age of biomedical research that decoded DNA in 1953.',
    causeEventId: 'jenner-vaccine',
    rippleEventId: 'dna-structure'
  },
  dailyLife: {
    persona: 'Hospital Lab Technician at St Mary’s, London (1928 CE)',
    scene: 'Steam hisses from copper sterilizers in a narrow brick lab stacked high with glass culture plates. About to drop an old forgotten dish into Lysol disinfectant, you watch Dr. Fleming lift it toward the gray window light, freeze, and mutter: "That’s funny"—pointing at a tiny halo of clear glass around a speck of fuzzy blue mold.',
    tools: 'Glass petri dishes, platinum inoculating loop, Bunsen burner & brass microscope',
    food: 'Buttered toast, boiled eggs, beef tea & hot milky Earl Grey',
    hope: 'Finding a reliable medicine that stops a simple rose-thorn scratch from turning deadly'
  },
  kidSummary: 'A messy petri dish left near a window grew a fuzzy blue mold that wiped out deadly bacteria—giving doctors penicillin, the world’s first major antibiotic!',
  funFact: 'During World War II, scientists hunted for even stronger mold strains on rotten fruit at grocery markets—and the superstar penicillin mold that saved millions came from a moldy cantaloupe in Peoria, Illinois!'
};

window.CHRONO_EVENT_LENSES['dna-structure'] = {
  causalChain: {
    cause: 'Biologists knew traits passed from parents to children, yet nobody knew what shape the mysterious DNA molecule took or how a cell copied it.',
    turningPoint: 'In May 1952 Rosalind Franklin and Raymond Gosling took a crisp X-ray, ”Photo 51”, in London. It showed the pattern of a helix. James Watson saw it in January 1953 without Franklin being asked, and by March he and Francis Crick had built the double-helix model in Cambridge.',
    ripple: 'Decoding the A-T-C-G genetic alphabet launched modern biotechnology, forensics, genome sequencing, and CRISPR medicine.',
    causeEventId: 'penicillin',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'X-Ray Crystallography Graduate Student in London (1953 CE)',
    scene: 'In a dim basement lab smelling of developer chemicals and copper cooling coils, you help align a hair-thin fiber of moist DNA inside a lead-shielded brass camera for a 100-hour X-ray exposure. Holding the damp glass negative up to the safelight, you see a razor-sharp dark "X" cross—the unmistakable shadow of a double spiral.',
    tools: 'Tilting micro-camera, X-ray tube, photographic glass plates & calipers',
    food: 'Canteen shepherd’s pie, peas, custard pudding & strong tea',
    hope: 'Solving the secret code explaining how every living cell remembers how to build another cell'
  },
  kidSummary: 'Scientists took X-ray snapshots of DNA and discovered it’s shaped like a twisted spiral ladder—the tiny instruction book inside every living thing!',
  funFact: 'If you uncoiled all the DNA packed inside the cells of just one human body and laid it end to end, it would stretch to the Sun and back dozens of times!'
};

window.CHRONO_EVENT_LENSES['apollo-11'] = {
  causalChain: {
    cause: 'Cold War competition after Sputnik pushed the United States to mobilize rocket science, Einstein-era orbital physics, and compact computers toward a lunar goal.',
    turningPoint: 'On July 20, 1969, guided by Margaret Hamilton’s fault-tolerant flight software, Apollo 11 touched down on the Moon as over 600 million people watched live.',
    ripple: 'Lunar exploration accelerated microchips, satellite weather forecasting, and a shared environmental awareness sparked by images of Earth hanging fragile in space.',
    causeEventId: 'cold-war',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Flight Software Programmer at MIT Instrumentation Lab (July 1969)',
    scene: 'Punched paper cards and fanfold computer printouts cover every desk as you huddle around a glowing black-and-white TV in Cambridge. Suddenly "1202 Alarm!" crackles over the Houston loop—and you exhale in relief as the priority software you helped test drops low-priority radar chores and keeps the Eagle lander flying safely onto lunar dust.',
    tools: 'Core-rope memory modules, IBM punch cards, rotary phone & black-and-white monitor',
    food: 'Takeout cheeseburgers, glazed donuts & endless Styrofoam cups of black coffee',
    hope: 'Bringing all three astronauts safely back to Earth’s ocean splashdown without a single bug in the code'
  },
  kidSummary: 'In 1969, a giant rocket and clever onboard computers carried astronauts Neil Armstrong and Buzz Aldrin to walk on the Moon while the whole world watched on TV!',
  funFact: 'Your smartphone today has millions of times more memory and computing power than the guidance computer that safely steered Apollo 11 all the way to the Moon and back!'
};

window.CHRONO_EVENT_LENSES['world-wide-web'] = {
  causalChain: {
    cause: 'By the late 1980s, transistor-powered computers existed everywhere, yet scientists at CERN still couldn’t easily link documents across incompatible machines.',
    turningPoint: 'In 1989–1991, Tim Berners-Lee invented HTML, HTTP, and URLs—and in 1993 CERN released the World Wide Web royalty-free to everyone on Earth.',
    ripple: 'Connecting billions of people into one open hyperlinked library completed the global information revolution begun by paper and Gutenberg’s press.',
    causeEventId: 'transistor-1947',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Physics Grad Student Testing Links at CERN, Geneva (1991 CE)',
    scene: 'Snow dusts the Jura Mountains outside your office window as you sit before a sleek black NeXTcube monitor tapped with a bright sticker reading: "This machine is a server. DO NOT POWER IT DOWN!!" Clicking a blue underlined word on a quiet gray page jumps your screen straight to a telephone directory in another building without typing a single arcane command.',
    tools: 'NeXTcube workstation, Ethernet cable, mechanical keyboard & spiral notebook',
    food: 'Cafeteria croissant, Gruyère cheese sandwich & espresso',
    hope: 'Never losing track of research papers again across labs scattered in forty countries'
  },
  kidSummary: 'Tim Berners-Lee invented web addresses and clickable links so computers everywhere could share pages freely—giving us the World Wide Web!',
  funFact: 'The very first website ever put online in 1991 is still up and readable today—and its creator, Tim Berners-Lee, chose not to patent it so everyone could use the Web for free!'
};

// ================= NATIONAL FORMATION MILESTONES =================

window.CHRONO_EVENT_LENSES['nz-treaty-waitangi'] = {
  causalChain: {
    cause: 'Centuries after Polynesian navigators settled Aotearoa, growing numbers of European whalers, missionaries, and land buyers brought conflict and lawlessness to Māori coastal communities.',
    turningPoint: 'On 6 February 1840 at Waitangi, more than 40 Māori chiefs (rangatira) and the British governor signed Te Tiriti o Waitangi. By September over 500 chiefs across the country had signed, almost all of them the Māori text.',
    ripple: 'Despite generations of disputed translations and land loss, Te Tiriti remains Aotearoa New Zealand’s founding constitutional partnership—later joined by Pacific nation-building like Australia’s 1901 federation.',
    causeEventId: 'columbus-1492',
    rippleEventId: 'australia-federation'
  },
  dailyLife: {
    persona: 'Māori Flax-Weaver & Interpreter’s Kin at Waitangi (February 1840)',
    scene: 'Canopies of canvas sails shade the grassy lawn overlooking the sparkling Bay of Islands while carved waka canoes nose onto the shingle beach. Around smoky cooking fires late into the evening, elders debate every Māori word read from the parchment—weighing promises of Crown protection against the mana of keeping their own chiefly authority.',
    tools: 'Hand-scraped harakeke flax, quill-signed parchment & carved wooden waka paddle',
    food: 'Earth-oven roasted kūmara (sweet potato), steamed snapper, fern-root & shellfish',
    hope: 'Peaceful trade with ships in the bay while safeguarding ancestral hills, harbors, and gardens for future generations'
  },
  kidSummary: 'In 1840, Māori chiefs and British representatives signed the Treaty of Waitangi—the founding agreement of modern Aotearoa New Zealand.',
  funFact: 'New Zealand became the very first country in the world to grant all women the right to vote in national elections in 1893—led by suffragists like Kate Sheppard!'
};

window.CHRONO_EVENT_LENSES['australia-federation'] = {
  causalChain: {
    cause: 'Six separate Australian colonies maintained different train track widths, border tariffs, and defense forces, mirroring the fragmentation Canada overcame peacefully in 1867.',
    turningPoint: 'Instead of fighting a war, Australian voters passed a shared constitution by public referendums, launching the Commonwealth of Australia on January 1, 1901.',
    ripple: 'Peaceful federation forged a single continental market and parliament, though the nation fought globally soon after in World War I and faced decades of reckoning over Indigenous rights.',
    causeEventId: 'canada-confederation',
    rippleEventId: 'world-war-1'
  },
  dailyLife: {
    persona: 'Railway Switchman at the Victoria–New South Wales Border (1901 CE)',
    scene: 'Summer cicadas buzz in the eucalyptus trees along the Murray River as passengers grumble, hauling leather suitcases off a wide-gauge Victorian train onto a narrower New South Wales carriage across the platform. Tomorrow, Federation flags flutter over town halls—promising that customs officers checking every apple crate at the state border will soon be history.',
    tools: 'Iron railway lever, brass station whistle & red-and-green signal flags',
    food: 'Mutton meat pie, damper bread with golden syrup, peaches & billy tea',
    hope: 'Traveling freely from Sydney to Melbourne without border taxes or passport stops'
  },
  kidSummary: 'Between 1898 and 1900 people in six separate Australian colonies voted on joining up. On 1 January 1901 they became one country!',
  funFact: 'Because Sydney and Melbourne couldn’t stop arguing over which city should be the new capital, Australia solved the fight by building a brand-new planned city—Canberra—right in between them!'
};

window.CHRONO_EVENT_LENSES['us-independence'] = {
  causalChain: {
    cause: 'Enlightenment ideas rooted in Magna Carta’s rule of law collided with British taxes levied on colonies that had no seats in Parliament.',
    turningPoint: 'On July 4, 1776 in Philadelphia, the Continental Congress adopted the Declaration of Independence, asserting that governments derive power from citizens’ equal, unalienable rights.',
    ripple: 'American victory and its 1787 written Constitution inspired France’s 1789 revolution as well as independence movements across the Americas.',
    causeEventId: 'magna-carta',
    rippleEventId: 'french-revolution'
  },
  dailyLife: {
    persona: 'Printshop Flyer Runner in Philadelphia (July 1776)',
    scene: 'Sticky July humidity hangs over cobblestone alleys as John Dunlap’s press thumps late into the night turning out crisp broadsides of the Declaration. At dawn you race stacks of still-tacky paper down to the State House yard, listening to cheers erupt as citizens hear "all men are created equal" read aloud in the sun—while knowing hard war lies ahead.',
    tools: 'Broadside type sheet, leather apron & brass-buttoned courier satchel',
    food: 'Cornmeal johnnycakes, salt pork, baked beans & cold spruce beer',
    hope: 'Living in a new country where ordinary farmers and shopkeepers aren’t ruled by distant royal decrees'
  },
  kidSummary: 'In 1776, thirteen colonies broke free from Britain’s king and started the United States around the big idea of equal rights and written laws.',
  funFact: 'Thomas Jefferson and John Adams—two founding fathers who worked together on the Declaration and later became presidents—both died on the exact same day: July 4, 1826, the 50th anniversary!'
};

window.CHRONO_EVENT_LENSES['canada-confederation'] = {
  causalChain: {
    cause: 'Political deadlock between the French- and English-speaking halves of the Province of Canada, combined with fears of the powerful United States during and after the Civil War, pressed British North America to unite.',
    turningPoint: 'Through calm diplomatic conferences at Charlottetown and Quebec, four provinces united under the British North America Act on July 1, 1867.',
    ripple: 'Canada modeled peaceful parliamentary decolonization—directly inspiring Australia’s federation in 1901—while tying its vast geography together by coast-to-coast railway.',
    causeEventId: 'us-independence',
    rippleEventId: 'australia-federation'
  },
  dailyLife: {
    persona: 'Lumber-Raft & Railway Surveyor near Ottawa (1867 CE)',
    scene: 'Pine resin scents the crisp river breeze as huge timber rafts float past Parliament Hill’s newly carved sandstone towers. Around an evening campfire, French-speaking voyageurs from Quebec and Scottish surveyors from Ontario compare maps of a future railroad stretching thousands of miles toward the Pacific.',
    tools: 'Surveyor’s brass transit, birchbark canoe paddle & iron peavey log-hook',
    food: 'Pea soup with salt pork, bannock skillet bread, maple sugar & hot tea',
    hope: 'Building safe bridges and winter rail links connecting snowbound eastern towns to the western prairies'
  },
  kidSummary: 'Instead of fighting a war, four Canadian provinces sat down at friendly meetings in 1867 and agreed to join together into the nation of Canada.',
  funFact: 'At first, some leaders suggested naming the new country "Tuponia," "Cabotia," or "Victorialand"—before choosing "Canada," derived from the Huron-Iroquois word "kanata," meaning "village"!'
};

window.CHRONO_EVENT_LENSES['world-war-1'] = {
  causalChain: {
    cause: 'German unification in 1871 shifted Europe’s balance of power, feeding rival military alliances, colonial competition, and arms races.',
    turningPoint: 'After the June 1914 assassination of Archduke Franz Ferdinand in Sarajevo, tangled treaties pulled major powers into industrial trench warfare lasting until November 1918.',
    ripple: 'Four great empires collapsed, borders across Europe and the Middle East were redrawn, and harsh unresolved peace terms sowed the seeds of World War II.',
    causeEventId: 'germany-unification',
    rippleEventId: 'world-war-2'
  },
  dailyLife: {
    persona: 'Field Ambulance Driver & Nurse behind the Western Front (1916 CE)',
    scene: 'Cold autumn rain drums against canvas ambulance roofs as distant artillery flashes light up muddy horizon clouds like heat lightning. Washing mud from stretchers by lantern light, you scribble a cheerful postcard home to hide how deeply mechanized war has shocked an entire generation.',
    tools: 'Crank-start Model T ambulance, wool bandages & tin-plated hurricane lantern',
    food: 'Tinned corned beef, rock-hard army biscuits, strawberry jam & strong tea',
    hope: 'Making it home safely to see families reunited and hoping this truly becomes "the war to end all wars"'
  },
  kidSummary: 'In 1914, rival European alliances dragged the whole world into a devastating war of trenches, airplanes, and tanks that ended four old empires.',
  funFact: 'During the first Christmas of World War I in December 1914, tired soldiers on both sides climbed out of their muddy trenches, sang carols together, and even played friendly soccer games in No Man’s Land!'
};

window.CHRONO_EVENT_LENSES['world-war-2'] = {
  causalChain: {
    cause: 'Economic depression and bitter resentment over World War I treaties fueled fascist dictatorships in Germany and Italy alongside militarist expansion in Japan.',
    turningPoint: 'From Germany’s 1939 invasion of Poland through Stalingrad, Midway, and D-Day until 1945, Allied nations defeated Axis tyranny in history’s largest conflict.',
    ripple: 'The horrific devastation of war and the Holocaust prompted 50 nations to sign the UN Charter in 1945, launched the Cold War, and accelerated global decolonization.',
    causeEventId: 'world-war-1',
    rippleEventId: 'un-charter'
  },
  dailyLife: {
    persona: 'Victory-Garden Teen & Radio Listener in London (1943 CE)',
    scene: 'Thick blackout curtains seal every window before dusk as your family gathers close around a glowing walnut radio cabinet for the evening BBC news. Out back where your lawn used to be, neat rows of cabbages and carrots grow beside an underground corrugated-iron shelter, turning every household yard into a tiny front line for survival.',
    tools: 'Wooden garden spade, blackout paper blinds, ration coupon book & vacuum-tube radio',
    food: 'Eggless wartime carrot cake, mashed potatoes, cabbage & small weekly rations of cheese',
    hope: 'Hearing the sirens fall silent for good so lights can shine down city streets again'
  },
  kidSummary: 'From 1939 to 1945, countries on almost every continent fought to stop Nazi Germany and its allies—leading afterward to the United Nations and independence for many countries.',
  funFact: 'Ordinary families at home planted over 20 million "Victory Gardens" in backyards, school playgrounds, and city parks to grow extra fruits and vegetables during the war!'
};

window.CHRONO_EVENT_LENSES['cuban-missile-crisis'] = {
  causalChain: {
    cause: 'Cold War nuclear rivalry intensified after the 1959 Cuban Revolution when the Soviet Union secretly placed nuclear missiles just 90 miles from Florida.',
    turningPoint: 'For 13 agonizing days in October 1962, U.S. naval blockade ships faced Soviet freighters before President Kennedy and Premier Khrushchev struck a quiet deal to stand down.',
    ripple: 'Pulling back from nuclear catastrophe produced the Moscow–Washington Hotline and the first nuclear test-ban treaties.',
    causeEventId: 'cold-war',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'High School Student in Miami & Havana (October 1962)',
    scene: 'Teachers lead hushed civil-defense drills in tiled school hallways while grown-ups line up at corner groceries to stock canned soup and bottled water. On both sides of the Florida Straits, families sit glued to evening television broadcasts, praying leaders in faraway capitals choose talking over pushing a button.',
    tools: 'Transistor AM radio, canned-food pantry & mimeographed shelter pamphlet',
    food: 'Rice and black beans, peanut-butter sandwiches, canned peaches & soda',
    hope: 'Waking up next Monday morning to an ordinary, peaceful school week without air-raid sirens'
  },
  kidSummary: 'For thirteen tense days in 1962, the United States and Soviet Union came closer than ever to nuclear war over missiles in Cuba—before both leaders wisely made a deal to back down.',
  funFact: 'During the crisis, a brave Soviet submarine officer named Vasily Arkhipov refused to approve firing a nuclear torpedo when his sub lost radio contact—likely saving the world from World War III!'
};

window.CHRONO_EVENT_LENSES['singapore-independence'] = {
  causalChain: {
    cause: 'Japanese occupation during WWII shattered colonial rule in Southeast Asia, and postwar modernization models like Japan’s showed small island nations could thrive through education and trade.',
    turningPoint: 'Separated suddenly from Malaysia on August 9, 1965 with scarce land and no natural resources, Singapore bet on clean governance, public housing, and global port trade.',
    ripple: 'Within one generation, the tiny island transformed from a struggling port into one of the world’s highest-income tech, finance, and maritime hubs.',
    causeEventId: 'meiji-restoration',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Night-School Student Moving into a New HDB Flat (1967 CE)',
    scene: 'Cool evening rain washes red construction dust off gleaming white apartment blocks rising above former kampong swamps. Inside a bright two-room flat with clean running tap water, you study English and bookkeeping by desk lamp after shifting cargo crates at Keppel Harbour all afternoon.',
    tools: 'Bilingual English–Mandarin dictionary, fountain pen & brass harbor tally-clip',
    food: 'Hainanese chicken rice, spicy laksa noodles, kaya toast & iced kopi',
    hope: 'Graduating into a skilled shipping or factory job so your parents never worry about floodwater or rent again'
  },
  kidSummary: 'Suddenly becoming an independent tiny island country in 1965 with almost no farmland or oil, Singapore focused on schools, clean parks, and sea trade to thrive fast!',
  funFact: 'Singapore has almost no natural space for giant reservoirs—so it became a world leader in collecting rainwater and recycling water so cleanly it’s called "NEWater"!'
};

window.CHRONO_EVENT_LENSES['uae-union-1971'] = {
  causalChain: {
    cause: 'Decades after WWII reshaped British global commitments, Britain withdrew from the Gulf in 1971, leaving seven neighboring Trucial States deciding how to secure their future.',
    turningPoint: 'Guided by Sheikh Zayed bin Sultan Al Nahyan’s diplomacy, six emirates peacefully united on December 2, 1971 to form the United Arab Emirates. Ras Al Khaimah joined as the seventh in February 1972.',
    ripple: 'Investing oil revenues in schools, ports, and solar-era cities turned coastal pearling towns into global aviation and trade hubs—standing firm through regional crises like the 1991 Gulf War.',
    causeEventId: 'world-war-2',
    rippleEventId: 'gulf-war'
  },
  dailyLife: {
    persona: 'Wooden Dhow Boatbuilder’s Son in Dubai Creek (1971 CE)',
    scene: 'Salty Gulf breezes carry the scent of oiled teakwood shavings and cardamom coffee along the bustling creek where wooden dhows unload goods beside brand-new concrete piers. Hanging a fresh four-color federation flag from your workshop awning, you watch your younger sister carry brand-new schoolbooks to a brick classroom that didn’t exist five years ago.',
    tools: 'Hand adze, oakum caulking mallet & newly printed UAE postage stamps',
    food: 'Spiced fish machboos rice, grilled hammour, sweet luqaimat dumplings & Arabic coffee',
    hope: 'Watching seven coastal towns pull together as one peaceful nation with schools and hospitals for every family'
  },
  kidSummary: 'In 1971, seven small desert and coastal emirates peacefully teamed up under Sheikh Zayed to build the United Arab Emirates—home to some of Earth’s most futuristic skylines!',
  funFact: 'In less than 50 years after uniting in 1971, the UAE went from unpaved desert tracks to building the tallest skyscraper on Earth (Burj Khalifa) AND sending a probe to orbit Mars!'
};

window.CHRONO_EVENT_LENSES['mexico-independence'] = {
  causalChain: {
    cause: 'Inspired by the U.S. Declaration of Independence and Enlightenment rights, Mexicans grew resentful of three centuries of unequal Spanish colonial rule.',
    turningPoint: 'Beginning with Father Miguel Hidalgo’s 1810 Cry of Dolores, eleven years of struggle achieved Mexico’s independence in 1821—later crowned by the pioneering 1917 social Constitution.',
    ripple: 'Ended Spain’s richest North American empire and set an enduring precedent for constitutional labor, education, and land protections across Latin America.',
    causeEventId: 'us-independence',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Village Potter & Town-Square Listener in Guanajuato (1810–1821 CE)',
    scene: 'Adobe walls glow warm terracotta in the highland dusk as church bells ring across the valley, calling artisans, silver miners, and corn farmers into the plaza. Stirring clay slip on your wheel, you listen eagerly to riders passing hand-printed leaflets calling for an end to colonial caste taxes.',
    tools: 'Stone grinding metate, wood-fired pottery kiln & iron church-bell rope',
    food: 'Warm corn tortillas, black beans, roasted chilies, squash blossoms & frothy hot chocolate',
    hope: 'Owning the land your family farms and seeing every child born equal regardless of ancestry'
  },
  kidSummary: 'After 300 years under Spanish kings, people across Mexico fought from 1810 to 1821 to win freedom and build their own independent nation.',
  funFact: 'Every year on the night of September 15, Mexico’s president rings the exact same historic church bell that Father Miguel Hidalgo rang in 1810 to start the independence movement!'
};

// ================= WWII TURNING POINTS, COLD WAR & GULF WAR =================

window.CHRONO_EVENT_LENSES['enigma-bletchley'] = {
  causalChain: {
    cause: 'Early in World War II, Nazi Germany coordinated U-boats and armies using Enigma cipher machines believed to have 150 quintillion unbreakable combinations.',
    turningPoint: 'Building on brilliant Polish mathematical breakthroughs, Alan Turing, Gordon Welchman, and thousands of codebreakers at Bletchley Park engineered the Bombe and Colossus to crack daily codes.',
    ripple: 'Decrypted Ultra intelligence is thought to have shortened the war and saved very many lives, and the machines built there were among the first steps towards the electronic computer, though they stayed secret until the 1970s.',
    causeEventId: 'world-war-2',
    rippleEventId: 'transistor-1947'
  },
  dailyLife: {
    persona: '19-Year-Old Wren Bombe Operator in Hut 11, Bletchley Park (1943 CE)',
    scene: 'Deafening clicks and whirring bronze drums fill a chilly wooden hut as hundreds of spinning wheels test thousands of Enigma settings per minute. Wrapped in a heavy wool sweater with a strict oath never to tell even your parents what you do, you freeze the machine the instant a drum stops—knowing that single scrap of paper could steer a ship safely past torpedoes tonight.',
    tools: 'Electromechanical Bombe drums, Bakelite plug-cables & grid-paper logbooks',
    food: 'Canteen spam sandwiches, boiled cabbage, jam tarts & hot milky tea',
    hope: 'Spotting the daily naval key before midnight so Atlantic convoys reach port safely tomorrow'
  },
  kidSummary: 'Mathematicians like Alan Turing and thousands of secret codebreakers built early code-cracking machines in Britain to read Nazi secret messages and help win World War II!',
  funFact: 'Around 75% of the secret codebreakers working at Bletchley Park were women—and because the project was top-secret, many kept their amazing war work hidden for over 30 years!'
};

window.CHRONO_EVENT_LENSES['battle-of-atlantic'] = {
  causalChain: {
    cause: 'After Europe fell in 1940, Britain’s survival in World War II depended completely on North Atlantic merchant convoys carrying food, oil, and equipment from North America.',
    turningPoint: 'By May 1943 ("Black May"), improved radar, long-range aircraft, mass-built Liberty ships, and Bletchley’s cracked naval Enigma codes broke the U-boat wolfpacks.',
    ripple: 'Winning the Atlantic lifeline cleared the ocean highway for millions of troops and supplies to stage the 1944 D-Day landings.',
    causeEventId: 'enigma-bletchley',
    rippleEventId: 'd-day-normandy'
  },
  dailyLife: {
    persona: 'Merchant Mariner Radio Operator on a North Atlantic Convoy (1943 CE)',
    scene: 'Freezing spray turns lifeboat ropes to iron ice as forty dark cargo ships plow silently side by side through gray twenty-foot swells without running lights. Headphones clamped tight over chilled ears, you scan static for radar pings and escort signals, sleeping fully dressed in wool boots in case the alarm bell clangs.',
    tools: 'HF/DF radio direction finder, canvas signal flags & cork life-vest',
    food: 'Hot pea-and-ham soup from tin mugs, corned beef hash & thick buttered bread',
    hope: 'Spotting green Irish hills or Scottish coastal patrol planes emerging safely through morning fog'
  },
  kidSummary: 'During World War II, brave cargo sailors, radar planes, and codebreakers defeated German submarines to keep vital food and supply ships crossing the Atlantic Ocean.',
  funFact: 'To replace sunken cargo boats faster than submarines could sink them, shipbuilders used pre-made parts to assemble entire "Liberty ships"—setting a world speed record of building one whole steel cargo ship in just 4 days and 15 hours!'
};

window.CHRONO_EVENT_LENSES['d-day-normandy'] = {
  causalChain: {
    cause: 'With the Atlantic sea lanes secured in 1943, Western Allies prepared to reopen a western front in France to liberate occupied Europe.',
    turningPoint: 'On June 6, 1944, after decoy armies fooled German commanders, over 156,000 Allied troops landed by sea and air in Normandy, on five beaches and behind them, with nearly 7,000 ships and boats.',
    ripple: 'Breaching the Atlantic Wall liberated Paris in August 1944, ended Nazi rule eleven months later, and paved the way for nations to sign the UN Charter in 1945.',
    causeEventId: 'battle-of-atlantic',
    rippleEventId: 'un-charter'
  },
  dailyLife: {
    persona: 'Combat Engineer Unloading Portable Mulberry Docks off Normandy (June 1944)',
    scene: 'Salt spray stings your eyes above churning landing craft while barrage balloons bob beneath gray Channel clouds. Instead of waiting to capture a bombed harbor, your crew bolts giant floating concrete boxes together into an instant artificial port—watching tanks, ambulances, and fresh bread roll straight onto French sand.',
    tools: 'Steel pontoon wrenches, waterproofing canvas grease & signal whistle',
    food: 'Cold K-ration pork tin, hard chocolate bar, lemon powder drink & instant coffee',
    hope: 'Getting supplies ashore before Channel storms strike so troops inland aren’t stranded without medicine or food'
  },
  kidSummary: 'On June 6, 1944, over 150,000 Allied soldiers crossed the sea by boats and parachutes onto Normandy’s beaches to help free France and end World War II in Europe.',
  funFact: 'To fool enemy spies before D-Day, the Allies built fake inflatable rubber tanks, wooden airplanes, and fake radio broadcasts—convincing German generals the landing would happen somewhere completely different!'
};

window.CHRONO_EVENT_LENSES['cold-war'] = {
  causalChain: {
    cause: 'Once World War II ended in 1945, deep distrust split the democratic U.S.-led bloc and the communist Soviet Union over Europe’s future and nuclear weapons.',
    turningPoint: 'From 1947 to 1991, both superpowers avoided direct battle while competing in nuclear deterrence, proxy conflicts, the Berlin Wall standoff, and the Space Race.',
    ripple: 'Cold War tension brought the terrifying 1962 Cuban Missile Crisis yet also funded satellites, GPS, and ARPANET before ending peacefully when the USSR dissolved in 1991.',
    causeEventId: 'world-war-2',
    rippleEventId: 'cuban-missile-crisis'
  },
  dailyLife: {
    persona: '17-Year-Old Student Watching the Berlin Wall Fall (November 1989)',
    scene: 'For your whole life, concrete slabs and searchlights cut right across your city’s subway lines, separating cousins and friends two blocks apart. Tonight, thousands of cheering people climb straight atop the wall with hammers and sparklers, passing strangers up by the hand as East and West border gates swing open to champagne and tears.',
    tools: 'Hammer and chisel, pocket flashlight & cassette Walkman playing rock songs',
    food: 'Hot pretzel from a street cart, chocolate bars & warm spiced cider',
    hope: 'Walking down the whole length of your own city tomorrow morning without a single guard tower in the way'
  },
  kidSummary: 'For 44 years after World War II, the U.S. and Soviet Union competed in spies, nuclear missiles, and a race to the Moon instead of fighting directly—until the Berlin Wall came down in 1989!',
  funFact: 'During the Cold War, both countries raced so hard to beat each other in technology that they gave us satellites, GPS maps and the early internet.'
};

window.CHRONO_EVENT_LENSES['gulf-war'] = {
  causalChain: {
    cause: 'As the Cold War wound down in August 1990, Iraq invaded neighboring Kuwait over oil and debt disputes, prompting rare UN Security Council unity—including Gulf partners like the UAE.',
    turningPoint: 'In January–February 1991, a US-led coalition of about 35 countries, approved by the United Nations, launched Operation Desert Storm using stealth jets, GPS navigation, and a 100-hour ground campaign to liberate Kuwait.',
    ripple: 'The war demonstrated post-Cold War coalition diplomacy while ushering in 24-hour live satellite news and leaving lasting geopolitical ripples across the Middle East.',
    causeEventId: 'uae-union-1971',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Satellite Broadcast Technician in Riyadh & London (January 1991)',
    scene: 'Dish antennas hum on a hotel rooftop overlooking desert palm trees while glowing blue TV monitors beam live green night-vision footage straight into living rooms across forty time zones. Working through the night to keep audio feeds clear, you witness history’s first war watched in real time around the globe.',
    tools: 'Portable satellite uplink dish, Sony Betacam tapes & headset microphone',
    food: 'Falafel pita wraps, black tea with mint & late-night takeaway coffee',
    hope: 'Seeing families return safely to freed Kuwaiti neighborhoods and clear skies return over the Gulf'
  },
  kidSummary: 'In 1991, about 35 countries teamed up, with the approval of the United Nations, to free Kuwait after Iraq invaded—using GPS and stealth planes in the first war broadcast live on 24-hour TV.',
  funFact: 'GPS navigation was so new during the 1991 Gulf War that there weren’t enough military receivers to go around—so many soldiers had their families buy commercial handheld GPS units at sporting-goods stores back home and mail them over!'
};

// ================= KEY MISSED TECH & GENERAL MILESTONES =================

window.CHRONO_EVENT_LENSES['wright-brothers'] = {
  causalChain: {
    cause: 'Steam engines and lightweight materials showed artificial power could move heavy machines, yet soaring into the sky failed until someone solved three-axis steering.',
    turningPoint: 'On December 17, 1903 at Kitty Hawk, Ohio bicycle mechanics Orville and Wilbur Wright flew a 12-second controlled, powered flight after testing wing curves in a homemade wind tunnel.',
    ripple: 'Within 66 years, controlled winged flight evolved into passenger airliners, emergency airlifts, and the Apollo 11 Moon landing.',
    causeEventId: 'steam-engine',
    rippleEventId: 'apollo-11'
  },
  dailyLife: {
    persona: 'Local Lifesaving Crew Helper on the Sand Dunes at Kitty Hawk (December 1903)',
    scene: 'Freezing twenty-mile-an-hour Atlantic gusts whip dry sand against your oilskin coat as two quiet brothers in suits and flat caps wheel a fragile spruce-and-muslin biplane onto a sixty-foot wooden rail. Holding your breath as the twin propellers clatter to life, you snap a glass-plate camera shutter the exact instant the skids rise into empty air.',
    tools: 'Wooden launch rail, muslin wing fabric, stopwatch & tripod plate camera',
    food: 'Cornbread, fried salt pork, sweet potatoes & steaming camp coffee',
    hope: 'Proving to scoffing newspapers back in the cities that human beings really can fly under control'
  },
  kidSummary: 'Two bicycle-shop brothers named Orville and Wilbur Wright figured out how to steer wings in the wind—flying the first powered airplane for 12 seconds in 1903!',
  funFact: 'Orville and Wilbur’s dad didn’t like them flying together in case an accident happened—so the two brothers only ever flew in the same airplane ONCE in their entire lives, for six minutes in 1910!'
};

window.CHRONO_EVENT_LENSES['transistor-1947'] = {
  causalChain: {
    cause: 'Wartime computers like Bletchley Park’s Colossus relied on thousands of fragile glass vacuum tubes that ran scorching hot and burned out constantly.',
    turningPoint: 'In December 1947 at Bell Labs in New Jersey, John Bardeen and Walter Brattain, in William Shockley’s group, built the first tiny solid-state transistor switch.',
    ripple: 'Shrinking billions of transistors onto silicon microchips made smartphones, AI, satellites, and the World Wide Web physically possible.',
    causeEventId: 'enigma-bletchley',
    rippleEventId: 'world-wide-web'
  },
  dailyLife: {
    persona: 'Junior Lab Assistant at Bell Labs, Murray Hill (December 1947)',
    scene: 'Snow clings to bare New Jersey oaks outside while inside Lab 1E-455 Walter Brattain carefully presses a tiny gold-coated plastic triangle onto a sliver of shiny germanium crystal using a bent paperclip spring. When you speak into the test microphone and hear your voice jump out forty times louder with no warm-up glow, you know glass tubes are finished.',
    tools: 'Germanium crystal slab, gold foil strips, bent paperclip spring & oscilloscope',
    food: 'Cafeteria tuna sandwich, apple pie & black coffee in a ceramic mug',
    hope: 'Building portable radios and phone switches tiny enough to fit in a coat pocket instead of filling a whole room'
  },
  kidSummary: 'Scientists at Bell Labs replaced big hot glass bulbs with a tiny crystal switch called the transistor—which shrank into the billions of microscopic switches inside phones and computers today!',
  funFact: 'The very first transistor ever built was half the size of a paperclip and literally held together with a plastic triangle and a bent spring—yet today billions of them fit on a single chip smaller than your fingernail!'
};

// ================= ECONOMICS, CULTURE, MEDICINE & LAW =================

window.CHRONO_EVENT_LENSES['dutch-stock-exchange'] = {
  causalChain: {
    cause: 'Oceanic spice routes opened after 1492 were staggeringly expensive and risky for any single merchant or king to fund alone.',
    turningPoint: 'In 1602 in Amsterdam, the Dutch East India Company (VOC) sold tradable public shares to everyday citizens, creating the world’s first modern stock market.',
    ripple: 'Pooling shared capital funded vast global trade and engineering—and shares are still traded in this way today.',
    causeEventId: 'columbus-1492',
    rippleEventId: 'suez-canal'
  },
  dailyLife: {
    persona: 'Baker’s Apprentice Buying One Fractional Share in Amsterdam (1606 CE)',
    scene: 'Clattering wooden clogs echo across brick canal bridges as bells announce noon trading inside Hendrik de Keyser’s sunlit courtyard exchange. Clutching guilder coins saved from three years of kneading rye dough, you ink your name in the thick parchment ledger—becoming a tiny part-owner of giant spice galleons sailing halfway around the world.',
    tools: 'Parchment share ledger, goose-quill pen, silver guilder coins & brass scales',
    food: 'Buttered spiced rye bread, aged Gouda cheese, smoked eel & warm milk',
    hope: 'Collecting an annual spice dividend big enough to buy your own brick bakery oven someday'
  },
  kidSummary: 'Instead of one rich king paying for a giant ship, Amsterdam invented the first stock market so lots of regular people could pitch in together and share the profits!',
  funFact: 'One of the first people to buy a share in the VOC in 1602 was a maidservant in Amsterdam, Neeltgen Cornelis!'
};

window.CHRONO_EVENT_LENSES['suez-canal'] = {
  causalChain: {
    cause: 'Steamships powered by Watt’s engine and surging global markets after the Dutch exchange made looping all the way around Africa painfully slow and costly.',
    turningPoint: 'Over a decade of grueling desert excavation, engineers opened the 164-kilometre Suez Canal in November 1869, linking the Mediterranean and Red Seas directly.',
    ripple: 'Cutting weeks off Europe–Asia sea voyages remade world supply chains and set the stage for coordinated international commerce rules at Bretton Woods.',
    causeEventId: 'dutch-stock-exchange',
    rippleEventId: 'bretton-woods'
  },
  dailyLife: {
    persona: 'Egyptian Dredge-Boat Hand near Ismailia (1868 CE)',
    scene: 'Heat shimmers across white desert sand as clanking steam-powered bucket dredgers scoop endless tons of saltwater mud onto glowing embankments. Wiping grit from your brow beside palm-shaded camps along the freshwater supply ditch, you watch iron water gates lift—and suddenly Mediterranean blue water meets Red Sea tide in the desert.',
    tools: 'Iron dredging scoop, wooden water-bucket yoke & surveyor’s red-and-white pole',
    food: 'Warm baladi flatbread, stewed fava beans, fresh dates & sweet mint tea',
    hope: 'Seeing safe shipping jobs and fresh irrigation gardens bloom in new towns along the canal banks'
  },
  kidSummary: 'Workers dug a giant shortcut, a waterway 164 kilometres long, through the Egyptian desert in 1869 so ships between Europe and Asia didn’t have to sail all the way around Africa!',
  funFact: 'Around 12% of ALL global trade still squeezes through the Suez Canal every single day!'
};

window.CHRONO_EVENT_LENSES['bretton-woods'] = {
  causalChain: {
    cause: 'The 1930s Great Depression and World War II’s trade collapse showed that currency wars and economic panic helped fuel global conflict.',
    turningPoint: 'In July 1944, delegates from 44 Allied nations met in New Hampshire to design cooperative currency rules alongside the International Monetary Fund (IMF) and the World Bank.',
    ripple: 'Shared postwar financial stability helped rebuild Europe and Asia and complemented the political peacekeeping framework signed in the 1945 UN Charter.',
    causeEventId: 'world-war-2',
    rippleEventId: 'un-charter'
  },
  dailyLife: {
    persona: 'Stenographer Typing Currency Clauses at the Mount Washington Hotel (July 1944)',
    scene: 'Pine-scented mountain air drifts through grand hotel windows while tired economists from China, Brazil, India, Britain, and America argue past two in the morning over gold bars and exchange rates. Your typewriter keys clatter nonstop over carbon paper—knowing every comma you type will decide whether war-torn countries can afford food and tractors next year.',
    tools: 'Royal manual typewriter, purple carbon paper & thick wool-bound draft binders',
    food: 'Roast chicken, mashed potatoes, blueberry pie & pots of black diner coffee',
    hope: 'Finishing fair economic rules before delegates board trains home so the postwar world avoids another Depression'
  },
  kidSummary: 'While World War II was still ending, smart money experts from 44 countries sat down in a mountain hotel to invent fair rules so the whole world could trade and rebuild safely.',
  funFact: 'Nearly 730 delegates from 44 Allied countries negotiated the entire modern world money system in just 22 days inside one New Hampshire hotel!'
};

window.CHRONO_EVENT_LENSES['hangul-korea'] = {
  causalChain: {
    cause: 'Cheap paper and East Asian printing spread books, yet reading Korean required memorizing thousands of difficult classical Chinese characters—locking out farmers, artisans, and women.',
    turningPoint: 'In 1443, King Sejong the Great unveiled Hangul, an ingenious alphabet of 28 letters (24 are used today) whose consonants mirror the shape of the mouth, teeth, and tongue.',
    ripple: 'Ordinary Koreans could suddenly learn to read and write in days rather than years—preserving Korean culture and making Hangul celebrated by linguists worldwide.',
    causeEventId: 'cai-lun-paper',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Market Silk-Dyer’s Daughter Learning Letters in Seoul (1446 CE)',
    scene: 'After rinsing indigo cloth in a chilly stream, you trace crisp square-and-circle Hangul syllables in damp courtyard sand with a bamboo twig beside your mother. Watching your tongue touch your teeth as you say "n," you grin realizing the letter ㄴ literally draws that exact shape—unlocking every recipe, letter, and story in a single afternoon.',
    tools: 'Bamboo writing twig, pine-soot inkstick, Hanji mulberry paper & inkstone',
    food: 'Steamed barley rice, fermented cabbage kimchi, soy-simmered tofu & warm roasted-barley tea',
    hope: 'Writing letters in your own voice to relatives in distant villages without paying a scholar to translate'
  },
  kidSummary: 'A kind Korean king wanted everyone—not just rich scholars—to read books, so he invented an alphabet that is easy to learn, where many letters show the shape your mouth makes when you say them!',
  funFact: 'South Korea celebrates a national holiday—Hangul Day—every October 9 just to honor its alphabet!'
};

window.CHRONO_EVENT_LENSES['taj-mahal'] = {
  causalChain: {
    cause: 'Centuries of Silk Road artistic exchange blended Persian symmetry, Central Asian domes, and Indian stone carving across the prosperous Mughal Empire.',
    turningPoint: 'From 1632 to 1653 in Agra, over 20,000 artisans under architect Ustad Ahmad Lahori built the white marble Taj Mahal for Emperor Shah Jahan in memory of Mumtaz Mahal.',
    ripple: 'Its balanced gardens, inlaid gemstones, and earthquake-wise engineering became an enduring UNESCO emblem of South Asian craftsmanship.',
    causeEventId: 'silk-road',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Pietra-Dura Gemstone Inlayer beside the Yamuna River (1645 CE)',
    scene: 'Morning river mist softens the glare off carved Makrana marble slabs as bullock carts rumble up brick ramps three miles long. Using fine copper wire and emery dust, you slice translucent red carnelian and green malachite into paper-thin flower petals and fit them seamlessly into white stone sockets without a hairline gap.',
    tools: 'Bow-drill, copper cutting wire, emery abrasive paste & tiny carnelian petals',
    food: 'Saffron-scented biryani rice, flatbread, lentil curry & sweet mango lassi',
    hope: 'Seeing your delicate inlaid lotus flowers catch golden sunrise light across the finished tomb walls'
  },
  kidSummary: 'Mughal emperor Shah Jahan hired 20,000 artists to build a glowing white marble palace of love in India, decorated with sparkling gemstones from all over Asia.',
  funFact: 'The Taj Mahal’s four tall corner towers lean slightly outward on purpose—so if a big earthquake ever hits, they fall away from the main dome instead of crashing onto it!'
};

window.CHRONO_EVENT_LENSES['ibn-sina-canon'] = {
  causalChain: {
    cause: 'Baghdad’s House of Wisdom had gathered Greek, Indian, and Persian medical treatises, creating a pressing need to organize clinical knowledge and test treatments systematically.',
    turningPoint: 'In 1025 CE, Persian polymath Ibn Sina (Avicenna) completed the five-volume Canon of Medicine, with rules for testing medicines and the observation that some illnesses pass from person to person.',
    ripple: 'Translated into Latin, the Canon served as the premier medical textbook from Baghdad to Paris for about 600 years.',
    causeEventId: 'house-of-wisdom',
    rippleEventId: 'jenner-vaccine'
  },
  dailyLife: {
    persona: 'Hospital Pharmacy Student in Isfahan (1026 CE)',
    scene: 'Shelves of glazed ceramic jars filled with dried chamomile, willow bark, and rosewater line the cool stone dispensary while you copy passages from Master Ibn Sina’s new five-volume encyclopedia. Across the courtyard garden, fever patients rest in separate airy rooms so illness cannot leap from bed to bed.',
    tools: 'Brass mortar and pestle, glass distillation alembic & parchment medical scrolls',
    food: 'Pomegranate-glazed chicken, flatbread, fresh herbs, walnuts & warm almond milk',
    hope: 'Testing herbal remedies carefully one ingredient at a time so patients recover rather than relying on lucky guesses'
  },
  kidSummary: 'Nearly 1,000 years ago, a brilliant young Persian doctor wrote a medical guidebook that doctors from Persia to Europe used for centuries—with hundreds of medicines, and the advice to test each one with care. Nobody knew about germs yet.',
  funFact: 'Ibn Sina finished mastering all known medicine by the time he was just 18 years old!'
};

window.CHRONO_EVENT_LENSES['magna-carta'] = {
  causalChain: {
    cause: 'Drawing on ancient Roman ideals of written public law, English barons rebelled against King John’s crushing wartime taxes and arbitrary imprisonment without trial.',
    turningPoint: 'In a muddy meadow at Runnymede in June 1215, King John pressed his royal wax seal onto Magna Carta—proclaiming no free person could be jailed except by lawful judgment.',
    ripple: 'That core principle—that even rulers must obey the law—inspired Parliament, the 1776 U.S. Declaration of Independence, and modern human-rights constitutions.',
    causeEventId: 'roman-republic',
    rippleEventId: 'us-independence'
  },
  dailyLife: {
    persona: 'Monastery Scribe Drying Wax Seals at Runnymede (June 1215)',
    scene: 'Rain clouds hang low over the Thames water-meadow as knights in chainmail stand guard beside colorful silk pavilions. Kneeling beside a portable oak desk, you warm green beeswax over a brazier while King John’s seal presses onto sheepskin parchment—binding even the crown to written promises.',
    tools: 'Sheepskin vellum, goose-quill pen, iron-gall ink & royal beeswax seal matrix',
    food: 'Coarse wheat trencher bread, salted mutton, hard cheese & watered ale',
    hope: 'Traveling to market towns without royal sheriffs seizing your cart horses or throwing neighbors in dungeons without trial'
  },
  kidSummary: 'For the first time in 1215, English nobles made a king sign a big parchment promise saying: "Even YOU have to follow the rules and give people fair trials!"',
  funFact: 'Only four original 1215 parchment copies of Magna Carta still exist—two are in the British Library!'
};

window.CHRONO_EVENT_LENSES['un-charter'] = {
  causalChain: {
    cause: 'Two catastrophic World Wars and the collapse of the earlier League of Nations convinced leaders that humanity needed a stronger permanent forum to prevent global conflict.',
    turningPoint: 'In June 1945 in San Francisco, 50 countries signed the United Nations Charter, followed in 1948 by the Universal Declaration of Human Rights.',
    ripple: 'UN agencies eradicated smallpox, coordinated disaster aid, and built international pressure against colonialism and apartheid—helping bring democratic South Africa into being in 1994.',
    causeEventId: 'world-war-2',
    rippleEventId: 'south-africa-democracy'
  },
  dailyLife: {
    persona: 'Multilingual Typist & Radio Courier in San Francisco (June 1945)',
    scene: 'Flags of fifty war-weary nations ripple outside the Veterans Building while translators inside headsets convert speeches simultaneously into English, French, Russian, Chinese, and Spanish. Checking final typed pages of the Preamble—"to save succeeding generations from the scourge of war"—delegates line up silently beside a round blue table to sign.',
    tools: 'Simultaneous translation headphones, fountain pen & mimeograph stencil machine',
    food: 'Sourdough clam chowder, roast beef sandwich & warm apple cobbler',
    hope: 'Giving future kids a planet where countries argue inside conference halls instead of on battlefields'
  },
  kidSummary: 'After the worst war ever in 1945, 50 countries built a giant meeting house called the United Nations to solve arguments by talking and protect human rights everywhere.',
  funFact: 'The UN’s 1948 Universal Declaration of Human Rights has been translated into over 500 languages—a world record!'
};

window.CHRONO_EVENT_LENSES['italy-unification'] = {
  causalChain: {
    cause: 'Since the fall of Western Rome in 476 CE, Italy had been divided into rival duchies and foreign-ruled kingdoms, until Napoleonic and French Revolutionary nationalism sparked the Risorgimento.',
    turningPoint: 'Combining Camillo di Cavour’s diplomacy with Giuseppe Garibaldi’s daring "Thousand" volunteers, most of the peninsula unified as the Kingdom of Italy in 1861 (with Rome joining in 1870).',
    ripple: 'Forging one modern parliamentary nation from fragmented states inspired Otto von Bismarck’s push for German unification ten years later.',
    causeEventId: 'french-revolution',
    rippleEventId: 'germany-unification'
  },
  dailyLife: {
    persona: 'Red-Shirt Volunteer Cobbler Marching into Naples (1860 CE)',
    scene: 'Dust cakes your worn leather boots as crowds toss lemons and tricolor flags from wrought-iron balconies along sun-baked stone streets. Standing shoulder to shoulder with students from Milan, fishers from Sicily, and weavers from Tuscany, you realize for the first time all these different regional accents belong to one single country.',
    tools: 'Red wool flannel shirt, leather haversack & percussion musket',
    food: 'Warm tomato flatbread, fresh mozzarella, roasted chestnuts & spring water',
    hope: 'Trading foreign princes and border tolls for one free Italian parliament and shared schools'
  },
  kidSummary: 'After being split into separate little kingdoms for over 1,300 years, Italy’s regions came together in 1861 through smart politics and brave red-shirted volunteers!',
  funFact: 'People say that Margherita pizza was made in the colours of the new Italian flag: red tomato, white cheese, green basil. But people in Naples ate pizza like that before Italy was one country.'
};

window.CHRONO_EVENT_LENSES['germany-unification'] = {
  causalChain: {
    cause: 'Linked economically by railways and a customs union after Italy’s 1861 unification, dozens of German-speaking states still lacked a single national government.',
    turningPoint: 'Orchestrated through Chancellor Otto von Bismarck’s diplomacy and brief wars, the German Empire was proclaimed in 1871 (and later peacefully reunited in 1990 after Cold War division).',
    ripple: 'A united industrial giant in the center of Europe reshaped alliance systems and helped trigger World War I in 1914.',
    causeEventId: 'italy-unification',
    rippleEventId: 'world-war-1'
  },
  dailyLife: {
    persona: 'Steel-Mill Draftsman in the Ruhr Valley (1871 CE)',
    scene: 'Steam hammers shake the factory floor while telegraph wires outside carry word that dozens of separate kingdoms, duchies, and free cities now share one postal stamp, one silver mark coin, and one rail network. Unrolling locomotive bridge blueprints across a pine table, you no longer have to convert three different rulers’ inch-measures on one bridge.',
    tools: 'Brass drafting compass, unified Prussian-German ruler & steel slide gauge',
    food: 'Dark rye bread, roasted bratwurst, potato salad & warm apple strudel',
    hope: 'Building modern factories, universities, and railways across one connected nation without border delays'
  },
  kidSummary: 'Dozens of separate German kingdoms and towns joined into one powerhouse country in 1871—and after being split during the Cold War, peacefully reunited again in 1990!',
  funFact: 'Before unification, traveling across German states meant meeting other coins, other laws and even other clocks. Customs barriers had mostly gone in 1834, but there was still no single German money.'
};

window.CHRONO_EVENT_LENSES['turkey-republic'] = {
  causalChain: {
    cause: 'Defeat in World War I collapsed the 600-year Ottoman Empire and left Anatolian heartlands threatened by partition.',
    turningPoint: 'After defending Turkish independence, Mustafa Kemal Atatürk proclaimed the Republic of Turkey on October 29, 1923, moving the capital to Ankara and launching sweeping secular and educational reforms.',
    ripple: 'Replacing imperial monarchy with a modern constitutional republic opened schools and equal voting rights to women while inspiring reformers across the region.',
    causeEventId: 'world-war-1',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Young Schoolteacher Switching to the New Alphabet in Ankara (1928 CE)',
    scene: 'Chalk dust clings to your dark wool sleeve as you stand before a portable wooden blackboard set up right in a sunny village square. Grandparents sit alongside ten-year-olds on wooden benches, sounding out crisp new Latin letters together—astonished that reading Turkish words takes weeks instead of years.',
    tools: 'Portable chalk blackboard, newly printed Turkish alphabet primers & fountain pen',
    food: 'Sesame-crusted simit bread ring, white brined cheese, olives & tulip-glass black tea',
    hope: 'Watching boys and girls alike learn to read newspapers, science books, and cast equal votes'
  },
  kidSummary: 'When the old Ottoman Empire ended after World War I, Mustafa Kemal Atatürk founded the modern Republic of Turkey in 1923—building new schools and an easier alphabet!',
  funFact: 'To teach the new easy alphabet fast in 1928, President Atatürk himself traveled to village squares and parks with a chalkboard and gave free reading lessons!'
};

window.CHRONO_EVENT_LENSES['india-independence'] = {
  causalChain: {
    cause: 'Decades of mass non-violent resistance under Mahatma Gandhi collided with a Britain financially exhausted by World War II.',
    turningPoint: 'In August 1947, India won independence alongside the tragic trauma of Partition, and in 1950 adopted Dr. B. R. Ambedkar’s democratic Constitution guaranteeing universal adult voting.',
    ripple: 'Launching the world’s largest democracy inspired anti-colonial freedom movements across Asia and Africa, deeply influencing Nelson Mandela in South Africa.',
    causeEventId: 'world-war-2',
    rippleEventId: 'south-africa-democracy'
  },
  dailyLife: {
    persona: 'First-Time Village Voter in India’s 1951–1952 General Election',
    scene: 'Holding a fresh slip of paper inside a bamboo voting booth, you inspect bold printed symbols—two bullocks, a hut, an oil lamp—designed so every single citizen can cast a secret ballot even if they never had the chance to attend school. Stepping outside, a purple-ink mark dries on your left index finger like a badge of pride.',
    tools: 'Indelible silver-nitrate ink bottle, steel ballot box & illustrated symbol chart',
    food: 'Hot masala chai, spiced lentil samosas, steamed rice & sweet jalebi',
    hope: 'Seeing your daughter attend a free village school and grow up in an independent nation where every voice counts equally'
  },
  kidSummary: 'Led by peaceful protests and leaders like Gandhi, Nehru, and Ambedkar, India won freedom from British rule in 1947 and started the largest democracy on Earth!',
  funFact: 'India’s original 1950 Constitution wasn’t just typed—it was handwritten in flowing calligraphy and hand-painted with gold illustrations by artists from Santiniketan!'
};

window.CHRONO_EVENT_LENSES['south-africa-democracy'] = {
  causalChain: {
    cause: 'Decades of brave resistance against racial apartheid, global UN sanctions, and anti-colonial examples like India’s democracy pushed South Africa’s minority regime to negotiate.',
    turningPoint: 'Released from 27 years in prison, Nelson Mandela helped steer peaceful talks leading to April 1994—when millions voted in South Africa’s first fully multiracial democratic election.',
    ripple: 'Replacing apartheid with a human-rights constitution and Truth and Reconciliation Commission showed deeply divided nations a peaceful path forward.',
    causeEventId: 'india-independence',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Grandmother Standing in the Voting Queue in Soweto (April 27, 1994)',
    scene: 'Before sunrise, a peaceful line winds nearly a mile past brick houses under crisp autumn skies—young office workers sharing umbrellas with elders leaning on wooden canes. For seventy years you lived in the country of your birth without a vote; when your folded paper drops into the wooden box, strangers hug and sing quietly outside in the sun.',
    tools: 'Folded multiracial paper ballot, ultraviolet ink lamp & national identity book',
    food: 'Warm maize porridge, grilled boerewors sausage, chakalaka relish & rooibos tea',
    hope: 'Leaving behind passbooks and separated neighborhoods so grandchildren can walk into any library or university together'
  },
  kidSummary: 'In 1994, Nelson Mandela helped end South Africa’s unfair apartheid system peacefully, and millions of citizens of every race lined up for miles to vote together for the first time!',
  funFact: 'Some voting lines in South Africa in 1994 stretched over a mile long under the hot sun—yet people waited happily for hours sharing water and umbrellas because it was their very first vote!'
};
