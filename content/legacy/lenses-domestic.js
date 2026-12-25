/**
 * Chronos Atlas — Domestic Lenses & "If You Lived Here" Daily Life Snapshots
 * 1) window.CHRONO_NATION_DAILY_LIFE[nationId] for all 28 nations (2 eras each)
 * 2) window.CHRONO_EVENT_LENSES[domId] for all 140 domestic events
 */
window.CHRONO_EVENT_LENSES = window.CHRONO_EVENT_LENSES || {};
window.CHRONO_NATION_DAILY_LIFE = window.CHRONO_NATION_DAILY_LIFE || {};

// ============================================================================
// PART 1: "IF YOU LIVED HERE" DAILY LIFE SNAPSHOTS (28 NATIONS)
// ============================================================================

window.CHRONO_NATION_DAILY_LIFE['new-zealand'] = [
  {
    eraBadge: 'c. 1650 · Classic Māori Era',
    persona: 'Young Carver & Gardener at a Coastal Pā, Bay of Plenty',
    scene: 'At dawn you check stone-walled kūmara (sweet potato) gardens warmed with sun-heated gravel, then practice weaving flax cloaks and listening to elders chant genealogies tracing back to the ancestral ocean waka.',
    tools: 'Polished pounamu (greenstone) adzes, woven harakeke nets & wooden digging sticks (kō)',
    food: 'Roasted kūmara, fern root, snapper & preserved muttonbirds',
    hope: 'Keeping the winter storehouses (pātaka) dry and abundant for visiting kin'
  },
  {
    eraBadge: '1893 · Suffrage Era Christchurch',
    persona: '22-Year-Old Dressmaker & First-Time Voter',
    scene: 'After months gathering signatures door-to-door with Kate Sheppard’s petition, you walk past horse trams on election morning wearing a white camellia flower pinned to your coat to cast a legal ballot—before women in Britain or America could.',
    tools: 'Treadle sewing machine, ink fountain pen & paper electoral roll',
    food: 'Mutton pie, crusty colonial loaf, butter & strong billy tea',
    hope: 'Proving to skeptics around the world that women voting makes laws fairer and calmer'
  }
];

window.CHRONO_NATION_DAILY_LIFE['australia'] = [
  {
    eraBadge: 'c. 1700 · Yolŋu Country, Arnhem Land',
    persona: 'Teenage Tracker & Story-Keeper at Dry-Season Camp',
    scene: 'Before sunrise you walk with elders across gently burned savanna where controlled cool fires encourage fresh grass shoots and wallabies, stopping by sandstone overhangs to refresh ochre paintings that map seasonal waterholes.',
    tools: 'Woomera spear-thrower, woven pandanus dillybag & grinding stones',
    food: 'Roasted yam, barramundi cooked in paperbark, bush plums & wild honey',
    hope: 'Passing on the exact songlines for water and fire stewardship before the monsoon rains arrive'
  },
  {
    eraBadge: '1901 · Federation Day Sydney',
    persona: 'Apprentice Telegraph Operator near Circular Quay',
    scene: 'Flags snap above sandstone arcades while crowds gather in Centennial Park to hear the Commonwealth proclaimed, and your brass Morse key clacks non-stop sending news from Perth to Brisbane across newly unified states.',
    tools: 'Brass Morse telegraph key, paper tape & starched collar uniform',
    food: 'Roast lamb, damper bread with golden syrup & ginger beer',
    hope: 'Seeing the six separate colonies grow into a peaceful, inventive continental nation'
  }
];

window.CHRONO_NATION_DAILY_LIFE['japan'] = [
  {
    eraBadge: 'c. 1750 · Edo Merchant Quarter',
    persona: 'Woodblock Printer’s Apprentice in Nihonbashi',
    scene: 'At dusk you stack damp mulberry paper beside freshly carved cherrywood blocks illuminated by paper lanterns, then step outside to hear canal boatmen calling prices for rice bales unloaded from Osaka.',
    tools: 'Cherrywood carving chisels, horsehair baren burnishing pad & sumi inkstones',
    food: 'Buckwheat soba noodles with soy broth, grilled eel & roasted green tea',
    hope: 'Saving enough copper mon coins to open your own illustrated bookstall near the bridge'
  },
  {
    eraBadge: '1964 · Shinkansen Era Tokyo',
    persona: 'Young Electronics Technician in Akihabara',
    scene: 'After watching the sleek blue-and-white bullet train glide out of Tokyo Station on live television, you solder tiny transistors onto pocket radio boards while Olympic athletes walk past newly built concrete expressways.',
    tools: 'Soldering iron, oscilloscope, mechanical slide rule & transistor radio chassis',
    food: 'Steaming beef curry rice, pickled radish & a glass of milk from a street counter',
    hope: 'Turning precision postwar engineering into household inventions exported around the world'
  }
];

window.CHRONO_NATION_DAILY_LIFE['korea'] = [
  {
    eraBadge: 'c. 1460 · Early Joseon Seoul',
    persona: 'Village Potter & Night-School Learner',
    scene: 'After shaping celadon-glazed jars on a kick-wheel all afternoon, you sit by pine-resin light tracing King Sejong’s new 28-letter Hangul phonetic chart—finally able to write a letter to your cousin without memorizing thousands of classical characters.',
    tools: 'Wooden potter’s wheel, bamboo calligraphy brush & Hangul woodblock primer',
    food: 'Barley-mixed steamed rice, salted fermented vegetables (kimchi, not yet with chili) & dried anchovy soup',
    hope: 'Reading farming manuals aloud so every household in the valley survives the next drought'
  },
  {
    eraBadge: '1988 · Democratic & Industrial Seoul',
    persona: 'University Engineering Student near Han River',
    scene: 'Subway trains rattle beneath newly widened boulevards where citizens celebrate direct presidential elections, and in your dorm room you debug code on an early Korean PC while shipyards in Ulsan launch supertankers.',
    tools: 'Dot-matrix printer, 3.5-inch floppy disks & bilingual engineering textbooks',
    food: 'Hot kimchi stew, rice wrapped in roasted seaweed & sweet barley tea',
    hope: 'Building a free, high-tech Korea where both civic rights and global creativity thrive'
  }
];

window.CHRONO_NATION_DAILY_LIFE['malaysia'] = [
  {
    eraBadge: 'c. 1470 · Malacca Sultanate Waterfront',
    persona: '16-Year-Old Harbor Interpreter at Malacca Port',
    scene: 'Monsoon winds bring Gujarati cotton ships and Ming porcelain junks into the river mouth on the same tide, so you spend the morning translating clove and nutmeg weights between Malay, Arabic, and Hokkien merchants.',
    tools: 'Brass dacing balance scale, palm-leaf tally strips & betel-nut pouch',
    food: 'Coconut-steamed nasi lemak with grilled mackerel, pepper-and-shrimp relish & mangosteen',
    hope: 'Earning your harbor master’s seal before the northeast monsoon shifts the fleet home'
  },
  {
    eraBadge: '1957 · Merdeka Square Kuala Lumpur',
    persona: 'Secondary School Teacher on Independence Morning',
    scene: 'You iron your crisp batik shirt at dawn and walk toward Stadium Merdeka where Malays, Chinese, and Indians stand shoulder-to-shoulder cheering Tunku Abdul Rahman’s seven cries of "Merdeka!" echoing across the humid sky.',
    tools: 'Fountain pen, chalk slate & battery-powered shortwave radio',
    food: 'Roti canai flatbread with dhal curry & frothy pulled milk tea (teh tarik)',
    hope: 'Teaching a multilingual generation of students to build one harmonious independent nation'
  }
];

window.CHRONO_NATION_DAILY_LIFE['singapore'] = [
  {
    eraBadge: 'c. 1885 · Singapore River Boat Quay',
    persona: 'Dockside Tally Clerk & Shophouse Resident',
    scene: 'Wooden bumboats (twakow) bob against stone steps loaded with tin ingots and gambier bales while rickshaw bells ring down crowded streets lined with pastel Peranakan shophouses and fragrant spice warehouses.',
    tools: 'Wooden abacus, brass ink stamp & canvas sun hat',
    food: 'Hainanese chicken rice, prawn noodles & iced sugar-cane juice',
    hope: 'Sending enough silver dollars back to family while building a home in the port'
  },
  {
    eraBadge: '1972 · Toa Payoh New Town',
    persona: 'Factory Quality Inspector & HDB Flat Dweller',
    scene: 'You ride an elevator up to your bright 10th-floor apartment with clean piped water, then meet neighbors of every ethnicity downstairs at the open-air hawker center before catching the morning bus to Jurong’s electronics parks.',
    tools: 'Precision micrometer, bus concession pass & transistor clock',
    food: 'Char kway teow stir-fried flat noodles, laksa & kopi-o black coffee',
    hope: 'Seeing your children graduate from university in a green, self-reliant island city'
  }
];

window.CHRONO_NATION_DAILY_LIFE['taiwan'] = [
  {
    eraBadge: 'c. 1660 · Tainan Coastal Plain',
    persona: 'Young Sugar-Mill Cart Driver near Fort Zeelandia',
    scene: 'Oxen pull squeaking wooden carts heaped with harvested sugarcane past brick trading houses where Dutch silver coins, Fujian tea jars, and Japanese copper exchange hands beside mudflat oyster beds.',
    tools: 'Stone sugar-crushing rollers, bamboo carrying pole & woven rain cape',
    food: 'Braised pork over steamed rice, milkfish soup & oolong tea',
    hope: 'Clearing enough irrigated fields for a peaceful harvest before typhoon season strikes'
  },
  {
    eraBadge: '1992 · Hsinchu & Taipei Tech Boom',
    persona: 'Cleanroom Photolithography Technician at Hsinchu',
    scene: 'Dressed in a white bunny suit inside an ultra-filtered lab, you inspect silicon wafers etched with microscopic circuits destined for laptops worldwide, then ride the evening train back to lively night markets full of political debate.',
    tools: 'Silicon wafer tweezers, cleanroom hood & optical wafer microscope',
    food: 'Beef noodle soup, pan-fried scallion pancake & freshly brewed pearl milk tea',
    hope: 'Turning a small mountainous island into the indispensable workshop of the digital age'
  }
];

window.CHRONO_NATION_DAILY_LIFE['china'] = [
  {
    eraBadge: 'c. 1100 · Song Dynasty Hangzhou',
    persona: 'Canal Silk Weaver & Teahouse Regular',
    scene: 'Water-powered spinning frames hum beside willow-lined canals while paper money changes hands in bustling night markets—centuries before Europe has printed money or movable type.',
    tools: 'Foot-treadle drawloom, iron-tipped bamboo stylus & woodblock printed paper banknotes',
    food: 'Steamed pork dumplings, West Lake vinegar fish & fragrant jasmine tea',
    hope: 'Sending your younger brother to pass the imperial civil service exams in the capital'
  },
  {
    eraBadge: '1988 · Reform-Era Shenzhen',
    persona: '20-Year-Old Assembly Worker & Night-Class Student',
    scene: 'Construction cranes tower above rice paddies turning overnight into sunlit electronics avenues, and after assembling cassette players all day you rush to an evening English and accounting class with coworkers from five provinces.',
    tools: 'Digital multimeter, bilingual pocket dictionary & factory ID badge',
    food: 'Roast duck over rice, stir-fried bok choy & bottled soy milk',
    hope: 'Saving enough wages to send home for a brick family house and start your own workshop'
  }
];

window.CHRONO_NATION_DAILY_LIFE['india'] = [
  {
    eraBadge: 'c. 245 BCE · Mauryan Pataliputra (Patna)',
    persona: 'Stone Mason’s Apprentice near the Ganga River',
    scene: 'River barges unload sandstone blocks from Chunar while scribes read Emperor Ashoka’s newly carved pillar edicts aloud in local Prakrit—urging kindness to animals, travelers, and neighbors of every faith.',
    tools: 'Iron-headed mallet, sandstone polishing grit & copper plumb bob',
    food: 'Steamed lentil khichdi, flatbreads with ghee, mangoes & spiced buttermilk',
    hope: 'Planting shade banyan trees and digging rest-house wells along the royal highway'
  },
  {
    eraBadge: '1952 · First Republic Election, Pune',
    persona: 'Schoolteacher Volunteering at a Polling Booth',
    scene: 'Crowds stretching half a mile down dusty mango-lined roads—many casting a ballot for the very first time in independent India—match printed animal and plow symbols to help both scholars and non-readers vote freely.',
    tools: 'Indelible purple voter ink bottle, steel ballot boxes & fountain pen',
    food: 'Crispy masala dosa, spiced potato bhaji & sweet cardamom masala chai',
    hope: 'Seeing universal suffrage unite hundreds of languages into one enduring democracy'
  }
];

window.CHRONO_NATION_DAILY_LIFE['russia'] = [
  {
    eraBadge: 'c. 1680 · Wooden Moscow',
    persona: 'Bell-Founder’s Helper near Kitai-Gorod',
    scene: 'Sleigh runners hiss across packed snow while golden onion domes gleam in frosty sunlight, and inside a roaring brick foundry your master pours molten bronze into clay molds to cast church bells heard for ten versts.',
    tools: 'Birch-bark sandals (lapti), iron foundry tongs & wooden abacus (schoty)',
    food: 'Sourdough black rye bread, buckwheat kasha, cabbage shchi soup & warm honey sbiten',
    hope: 'Surviving the long January freeze with firewood stacked high and good river ice for spring trade'
  },
  {
    eraBadge: '1903 · Trans-Siberian Irkutsk',
    persona: 'Railway Station Clerk & Evening Library Reader',
    scene: 'Locomotives hiss steam under timber-trimmed station eaves linking Moscow all the way to Vladivostok, bringing fresh St. Petersburg newspapers, chemistry books, and tea caravans from China right into the heart of Siberia.',
    tools: 'Brass pocket watch, ticket punch & kerosene reading lamp',
    food: 'Steaming beef pelmeni dumplings, pickled mushrooms & glass-holder black tea',
    hope: 'Exploring the vast science and literature arriving on every westbound and eastbound train'
  }
];

window.CHRONO_NATION_DAILY_LIFE['uae'] = [
  {
    eraBadge: 'c. 1890 · Trucial Coast Pearl Fleet',
    persona: '17-Year-Old Pearl Diver (Ghais) off Dubai Creek',
    scene: 'Aboard a wooden sambuk dhow during the summer diving season, you clip a horn nose-peg over your nostrils, drop to the seabed weighted by a stone, and surface clutching oyster shells while deckhands chant rhythmic sea songs.',
    tools: 'Turtle-shell nose clip, leather finger guards (khabt) & braided hemp dive rope',
    food: 'Sun-dried dates, grilled kingfish with spiced rice & cardamom-infused Arabic coffee (gahwa)',
    hope: 'Finding a rare luminous dana pearl to pay off family debts before the monsoon ends'
  },
  {
    eraBadge: '2021 · Abu Dhabi & Dubai Innovation Corridor',
    persona: 'Young Aerospace Telemetry Analyst',
    scene: 'From a glass-walled control room overlooking palm-lined boulevards and high-speed metros, you monitor clean telemetry signals beaming back across millions of kilometers from the UAE’s Hope Probe orbiting Mars.',
    tools: 'Satellite telemetry console, dual-language mission logs & fiber-optic workstations',
    food: 'Machboos spiced lamb rice, crispy date-syrup luqaimat & saffron karak chai',
    hope: 'Inspiring young Arab scientists to treat desert engineering as a launchpad to the stars'
  }
];

window.CHRONO_NATION_DAILY_LIFE['iran'] = [
  {
    eraBadge: 'c. 1615 · Safavid Isfahan',
    persona: 'Ceramic Tile-Maker near Naqsh-e Jahan Square',
    scene: 'You mix cobalt and turquoise glazes in sunlit courtyards while polo riders gallop across the royal plaza and Armenian silk merchants, Persian poets, and Indian cloth traders bargain beneath vaulted brick bazaars.',
    tools: 'Brass compass dividers, cobalt pigment bowls & hand-thrown kiln saggars',
    food: 'Saffron steamed rice, pomegranate-walnut stew (fesenjan) & rosewater sherbet',
    hope: 'Seeing your seven-color mosaic panels shimmer on the new mosque dome for centuries'
  },
  {
    eraBadge: '1907 · Constitutional Era Tehran',
    persona: 'Typesetter at an Independent Newspaper Shop',
    scene: 'Behind shuttered wooden doors off Lalehzar Street, you set lead type for lively satirical journals debating Iran’s brand-new elected Parliament (Majlis) while neighbors crowd around teahouses to hear the morning paper read aloud.',
    tools: 'Hand-cranked printing press, lead type tray & brass samovar',
    food: 'Sangak pebble-baked flatbread, fresh herbs with feta cheese & steaming black tea',
    hope: 'Protecting constitutional law and public schools for every boy and girl across Persia'
  }
];

window.CHRONO_NATION_DAILY_LIFE['iraq'] = [
  {
    eraBadge: 'c. 835 · Abbasid Baghdad',
    persona: 'Paper-Maker & Apprentice Copyist near the Round City',
    scene: 'Mule caravans unload Greek manuscripts from Syria and linen rags for Baghdad’s new paper mills while scholars in the House of Wisdom debate algebra and star charts beneath cool courtyard palms along the Tigris.',
    tools: 'Reed qalam pen, iron-gall inkpot & rag-pulp bamboo paper screen',
    food: 'Masgouf grilled Tigris carp, sesame flatbread, dates & fruit sherbet',
    hope: 'Mastering both Arabic poetry and Indian numerals to earn a stipend at the royal library'
  },
  {
    eraBadge: '1922 · Riverfront Basra & Baghdad',
    persona: 'Young Municipal Schoolteacher',
    scene: 'Wooden guffa coracles spin across the Tigris beneath newly hung electric streetlamps as neighbors—Sunni, Shia, Christian, and Jewish families—send their children to new public schools debating Iraq’s future self-rule.',
    tools: 'Slate chalkboard, Arabic grammar primers & brass oil-and-electric lamps',
    food: 'Spiced lamb qoozi, crispy chickpea falafel, fresh dates & sweet cardamom tea',
    hope: 'Building modern Iraqi hospitals and universities worthy of Mesopotamia’s ancient legacy'
  }
];

window.CHRONO_NATION_DAILY_LIFE['palestine'] = [
  {
    eraBadge: 'c. 1765 · Galilean Port of Acre',
    persona: 'Cotton Weigher & Olive-Oil Merchant’s Daughter',
    scene: 'Donkey trains wind down limestone hills from Nazareth carrying snowy sacks of raw cotton to Acre’s stone quays, where French and Levantine captains load cargo while church bells and the call to prayer echo across the bay.',
    tools: 'Steelyard iron balance beam, woven burlap sacks & carved olive-wood tally beads',
    food: 'Warm flatbread dipped in olive oil and wild thyme (za’atar), roasted chicken & coffee',
    hope: 'Keeping the autumn olive harvest plentiful and sea lanes safe from winter storms'
  },
  {
    eraBadge: '1995 · Olive-Terraced Ramallah',
    persona: 'Community Pharmacist & Civic Organizer',
    scene: 'Along bustling stone streets lined with bookshops and small bakeries, families tune radios to newly launched local broadcasts and celebrate their children opening brand-new school textbooks printed under Palestinian civil administration.',
    tools: 'Apothecary mortar and pestle, Arabic medical ledgers & landline telephone',
    food: 'Sumac-spiced musakhan chicken on taboon bread, cucumber-yogurt salad & sage tea',
    hope: 'Turning local clinics, universities, and olive groves into pillars of peaceful dignity'
  }
];

window.CHRONO_NATION_DAILY_LIFE['egypt'] = [
  {
    eraBadge: 'c. 240 BCE · Ptolemaic Alexandria',
    persona: 'Papyrus Scroll Restorer at the Great Library',
    scene: 'Salt spray from the Pharos lighthouse drifts through colonnaded courtyards where Eratosthenes checks shadow lengths in brass bowls while sailors’ ships from Athens and India unload fresh scrolls to be copied and cataloged.',
    tools: 'Split-reed calamus pen, cedarwood scroll cases & pumice smoothing stone',
    food: 'Emmer wheat bread, stewed fava beans, salted Nile perch & fig cakes',
    hope: 'Cataloging every scroll in the harbor before humidity or moths can damage a single line'
  },
  {
    eraBadge: '1970 · Electrification Era Cairo & Aswan',
    persona: 'Electrical Grid Technician in Aswan',
    scene: 'For the first time in five millennia, the Nile’s autumn flood arrives tamed behind the massive rock wall of the High Dam, sending high-voltage power humming north to illuminate village classrooms and cotton mills from Luxor to the Delta.',
    tools: 'Insulated voltage tester, copper wiring spools & blueprints',
    food: 'Koshari lentils and pasta with crispy onions, ful medames & hibiscus karkadeh tea',
    hope: 'Seeing every rural village gain electric light and steady year-round irrigation water'
  }
];

window.CHRONO_NATION_DAILY_LIFE['turkey'] = [
  {
    eraBadge: 'c. 1555 · Ottoman Istanbul & Bursa',
    persona: 'Silk Guild Apprentice in Koza Han, Bursa',
    scene: 'Caravans of Bactrian camels arrive from Tabriz laden with raw white silk cocoons while stone fountains splash inside the two-story caravanserai courtyard and merchants sip coffee in newly opened neighborhood coffeehouses.',
    tools: 'Silk-reeling wooden frame, brass dirham weights & copper cezve coffee pot',
    food: 'Sesame-crusted simit rings, skewered lamb kebab, yogurt & thick Turkish coffee',
    hope: 'Earning your master weaver’s license to supply imperial brocades to Topkapı Palace'
  },
  {
    eraBadge: '1928 · New Republic Ankara',
    persona: 'Primary School Teacher Introducing the New Alphabet',
    scene: 'In a bright newly built schoolroom in Ankara, children and grandparents alike lean over chalkboards learning the crisp 29-letter phonetic Turkish alphabet while Atatürk’s mobile reading vans tour Anatolian villages.',
    tools: 'Chalkboard slate, phonetic alphabet wall chart & fountain pen',
    food: 'Red lentil soup, crusty pide bread, white cheese & tulip-glass black tea',
    hope: 'Helping every citizen across Anatolia read newspapers and science books within a single generation'
  }
];

window.CHRONO_NATION_DAILY_LIFE['united-kingdom'] = [
  {
    eraBadge: '1599 · Shakespearean London',
    persona: 'Thames Waterman & Groundling Playgoer',
    scene: 'After rowing passengers across the crowded Thames past London Bridge’s timber shops, you pay a single silver penny to stand in the open yard of the new Globe Theatre—cheering swordfights and catching every pun in Hamlet.',
    tools: 'Ashwood sculling oars, leather coin purse & wool flat cap',
    food: 'Spiced mutton pasty, roasted chestnuts, sharp cheddar & small ale',
    hope: 'Affording a dry gallery seat by next winter while keeping your skiff busy in the fog'
  },
  {
    eraBadge: '1835 · Railway-Age Manchester',
    persona: '24-Year-Old Locomotive Stoker on the Liverpool Line',
    scene: 'Soot and white steam billow over brick cotton mills as your iron locomotive thunders down iron rails at thirty miles an hour—astonishing farmhands who have never seen anything move faster than a galloping horse.',
    tools: 'Coal shovel, brass pressure gauge & heavy wool railway coat',
    food: 'Beef stew with potatoes, oatcakes & hot sweetened tea from a tin flask',
    hope: 'Winning shorter shifts and safer tracks while cheap rail travel connects working families'
  }
];

window.CHRONO_NATION_DAILY_LIFE['france'] = [
  {
    eraBadge: '1805 · Jacquard Loom Era Lyon',
    persona: 'Silk Weaver’s Daughter on Croix-Rousse Hill',
    scene: 'Tall windows flood your family’s high-ceilinged workshop with daylight as chains of punched pasteboard cards clatter above the loom, automatically lifting silk threads into intricate floral brocades in a fraction of the old time.',
    tools: 'Punched cardboard pattern cards, wooden shuttle & brass thread shears',
    food: 'Crusty hearth bread, poached egg in red-wine sauce, soft cheese & roasted chicory',
    hope: 'Keeping the family workshop thriving without hurting weavers’ wages'
  },
  {
    eraBadge: '1970 · Aerospace Era Toulouse',
    persona: 'Aerodynamics Drafter at Airbus',
    scene: 'Over shared croissants in the drafting hall, French, German, and British engineers speak three languages over huge vellum wing blueprints—designing the twin-aisle A300 jetliner that will soon challenge aviation giants across the Atlantic.',
    tools: 'Drafting compass, aluminum wing-rib models & slide rule',
    food: 'Warm baguette with butter, cassoulet bean stew & café au lait',
    hope: 'Proving peaceful European cooperation can build the safest commercial jets in the sky'
  }
];

window.CHRONO_NATION_DAILY_LIFE['germany'] = [
  {
    eraBadge: '1725 · Musical Leipzig',
    persona: '15-Year-Old Choir Scholar at St. Thomas School',
    scene: 'Before dawn you copy fresh ink from Johann Sebastian Bach’s still-wet cantata parts by candlelight, then run across cobbled market squares where Leipzig’s great book fair brings scholars and sheet-music printers from across Europe.',
    tools: 'Goose-quill pen, oak-gall inkwell & bound parchment music book',
    food: 'Rye bread with smoked sausage, baked apples, pretzels & warm spiced beer soup',
    hope: 'Singing cleanly through Sunday morning’s premiere without smudging a single bar of Bach’s score'
  },
  {
    eraBadge: '1926 · Quantum Era Göttingen',
    persona: 'Physics Lab Assistant & Bicycle Commuter',
    scene: 'You pedal through leafy medieval streets to the university physics institute where young scientists scribble strange matrix equations on blackboards—rewriting the rules of atoms over afternoon coffee and plum cake.',
    tools: 'Blackboard chalk, vacuum discharge tubes & precision spectroscope',
    food: 'Potato pancakes with applesauce, dark rye bread & roast coffee',
    hope: 'Discovering how subatomic particles behave so new electronics and chemistry can follow'
  }
];

window.CHRONO_NATION_DAILY_LIFE['italy'] = [
  {
    eraBadge: 'c. 1310 · Maritime Republic of Venice',
    persona: 'Shipwright’s Apprentice at the Arsenale',
    scene: 'Teams of carpenters, rope-twisters, and caulkers pass standardized oak ribs down an assembly canal, turning raw timber into an armed merchant galley in days while gold ducats jingle in nearby Rialto counting houses.',
    tools: 'Caulking mallet, tarred hemp oakum & brass navigational dividers',
    food: 'Polenta with salted sardines, spiced Venetian biscotti & diluted red wine',
    hope: 'Joining a summer convoy to Alexandria and returning with silk, glass sand, and spices'
  },
  {
    eraBadge: '1958 · Economic Miracle Milan & Rome',
    persona: 'Scooter Assembly Mechanic & Evening Cinema Fan',
    scene: 'Sunlight flashes off chrome Vespa handlebars humming down cobblestone piazzas while neon espresso bars hiss with steam, and families gather around black-and-white televisions cheering Italy’s postwar burst of design and science.',
    tools: 'Metric socket wrench, drafting calipers & leather tool roll',
    food: 'Tomato-basil spaghetti, crusty focaccia, espresso & lemon gelato',
    hope: 'Driving your family up to the coast on Sunday in a brand-new compact Fiat 500'
  }
];

window.CHRONO_NATION_DAILY_LIFE['spain'] = [
  {
    eraBadge: 'c. 1145 · Medieval Toledo',
    persona: '19-Year-Old Scribe at the Translation School',
    scene: 'Inside a cool vaulted courtyard overlooking the Tagus gorge, you sit beside Jewish, Christian, and Muslim scholars turning Arabic treatises on astronomy and medicine into Castilian and Latin for students arriving from Paris and Oxford.',
    tools: 'Calfskin parchment, brass astrolabe & dual-language glossary scrolls',
    food: 'Chickpea stew with olive oil, flatbread, roasted almonds & honeyed figs',
    hope: 'Preserving lost Greek and Islamic science before rival wars scatter the library’s manuscripts'
  },
  {
    eraBadge: '1978 · Democratic Transition Madrid',
    persona: 'University Law Student at Puerta del Sol',
    scene: 'Bookstalls open late into warm autumn evenings buzzing with once-banned novels and lively debates, and on referendum morning you stand in line with your grandparents to ratify Spain’s new democratic Constitution.',
    tools: 'Ballpoint pen, pocket copy of the 1978 Constitution & acoustic guitar',
    food: 'Potato tortilla omelette, crisp churros dipped in thick hot chocolate & café con leche',
    hope: 'Building a modern, open Spain connected freely with Europe and Latin America'
  }
];

window.CHRONO_NATION_DAILY_LIFE['greece'] = [
  {
    eraBadge: 'c. 430 BCE · Classical Athens & Kos',
    persona: 'Ceramic Painter & Agora Listener',
    scene: 'In the Kerameikos potteries you brush black slip onto red clay amphorae showing athletes and ships, then walk into the shaded Agora to hear physicians from Kos debate natural causes of fever and citizens vote with bronze ballots.',
    tools: 'Fine squirrel-hair brush, potter’s calipers & bronze citizen jury token',
    food: 'Barley bread, black olives, goat cheese, dried figs & wine mixed with spring water',
    hope: 'Earning renown for your vase signatures and keeping peace across the Aegean sea lanes'
  },
  {
    eraBadge: '1902 · Maritime Revival Athens & Piraeus',
    persona: 'Archaeology Museum Draftsman',
    scene: 'Steamboats blow whistles in Piraeus harbor while you lean over a magnifying glass at the National Museum, sketching corroded bronze gears recovered by sponge divers off Antikythera—astonished to realize ancient Greeks built mechanical planetariums.',
    tools: 'Brass magnifying loupe, India-ink ruling pen & millimeter grid paper',
    food: 'Grilled sardines, crusty village bread, lemon-oregano salad & thick Greek coffee',
    hope: 'Uncovering more sunken ships that prove how deep ancient Mediterranean science truly ran'
  }
];

window.CHRONO_NATION_DAILY_LIFE['netherlands'] = [
  {
    eraBadge: '1675 · Golden Age Delft',
    persona: 'Glass-Grinder & Linen Draper’s Assistant',
    scene: 'Canal barges glide quietly past stepped brick gables as church bells chime, and after measuring bolts of cloth you peer through Antonie van Leeuwenhoek’s tiny bead lens at a drop of rainwater—gasping at microscopic creatures swimming inside.',
    tools: 'Hand-ground glass bead lens, brass specimen screw & linen measuring yardstick',
    food: 'Aged Gouda cheese, dark rye bread, pickled herring & spiced speculaas biscuits',
    hope: 'Sketching unseen "little animals" clearly enough to convince skeptics at London’s Royal Society'
  },
  {
    eraBadge: '1985 · High-Tech Eindhoven & Rotterdam',
    persona: 'Optical Lithography Engineer',
    scene: 'You cycle to work past flat green fields at dawn, then spend the day lining up lenses at the young company ASML near Eindhoven—never imagining those precision lenses will one day print nearly every advanced smartphone chip on Earth.',
    tools: 'Laser interferometer, cleanroom optics bench & bicycle rain poncho',
    food: 'Warm caramel stroopwafel, hearty pea soup (snert) & filter coffee',
    hope: 'Turning Dutch optical craftsmanship into the quiet engine of global computing'
  }
];

window.CHRONO_NATION_DAILY_LIFE['poland'] = [
  {
    eraBadge: 'c. 1515 · Renaissance Kraków',
    persona: 'Astronomy Student at Jagiellonian University',
    scene: 'Trumpet calls echo hourly from St. Mary’s brick tower across Europe’s largest market square while you walk beneath university arcades where Nicolaus Copernicus studied twenty years ago. A few friends are passing round a short text of his that says Earth itself circles the Sun.',
    tools: 'Wooden triquetrum star-sighting rod, parchment tables & brass dividers',
    food: 'Rye sour soup (żurek), poppy-seed pastries, roasted apples & warm mead',
    hope: 'Publishing accurate planetary tables while religious tolerance keeps Polish scholarship open'
  },
  {
    eraBadge: '1980 · Solidarity Era Gdańsk',
    persona: '26-Year-Old Shipyard Electrician',
    scene: 'Under towering steel cranes along the Baltic docks, thousands of workers gather behind flower-draped gates singing hymns and printing independent bulletins—winning the Soviet bloc’s first free trade union without firing a single shot.',
    tools: 'Insulated pliers, hand-cranked mimeograph stencil & red-and-white armband',
    food: 'Cabbage-filled pierogi dumplings, rye bread with lard & hot glass-mug tea',
    hope: 'Living in a free, democratic Poland where workers and citizens speak without fear'
  }
];

window.CHRONO_NATION_DAILY_LIFE['united-states'] = [
  {
    eraBadge: '1869 · Transcontinental Frontier',
    persona: 'Young Telegrapher along the Union Pacific Line',
    scene: 'Steam locomotives hiss across sagebrush plains where stagecoaches once took months, and your brass telegraph key taps out the single word "DONE" from Promontory Summit—ringing fire bells in New York and San Francisco on the very same afternoon.',
    tools: 'Brass telegraph key, iron rail spike maul & pocket railroad timetable',
    food: 'Sourdough biscuits, salted bacon, stewed beans & tin-cup black coffee',
    hope: 'Building a small homestead town beside the depot as coast-to-coast trade transforms the continent'
  },
  {
    eraBadge: '1956 · Civil Rights Montgomery',
    persona: '19-Year-Old Carpool Volunteer & College Student',
    scene: 'Before sunrise you check tire pressure on a church station wagon, picking up domestic workers and teachers who refuse to ride segregated city buses for 381 straight days—proving peaceful community organization can topple unjust laws.',
    tools: 'Mimeographed carpool route sheet, church bulletin & spare tire wrench',
    food: 'Buttermilk biscuits, fried catfish, collard greens & sweet iced tea',
    hope: 'Walking onto any public bus—and into any voting booth—with equal constitutional dignity'
  }
];

window.CHRONO_NATION_DAILY_LIFE['canada'] = [
  {
    eraBadge: '1640 · Early St. Lawrence Settlement',
    persona: 'Canoe Fur-Trader & Winter Woodcutter near Quebec',
    scene: 'Birchbark canoes glide past autumn maple cliffs carrying beaver pelts traded with Wendat and Algonquin partners, while thick snowshoes hang beside the stone hearth ready for five frozen months along the St. Lawrence.',
    tools: 'Birchbark canoe paddle, snowshoes & wrought-iron wood axe',
    food: 'Split-pea soup, baked tourtière meat pie, smoked trout & maple sugar',
    hope: 'Keeping peaceful trade alliances strong and clearing enough riverbank soil before spring thaw'
  },
  {
    eraBadge: '1922 · Insulin Era Toronto',
    persona: 'Medical Ward Nurse at Toronto General Hospital',
    scene: 'Inside a quiet brick ward where children with Type 1 diabetes once faced certain death within months, you measure out clear vials of newly purified insulin—watching gaunt young patients sit up smiling and regain strength within weeks.',
    tools: 'Glass syringe, urinalysis test tubes & starched nursing chart',
    food: 'Roast beef with mashed potatoes, apple crumble & hot black tea',
    hope: 'Seeing Banting and Best’s one-dollar patent share life-saving medicine with every clinic on Earth'
  }
];

window.CHRONO_NATION_DAILY_LIFE['mexico'] = [
  {
    eraBadge: 'c. 1490 · Mexica Tenochtitlan',
    persona: 'Young Chinampa Farmer on Lake Texcoco',
    scene: 'At first light you pole a flat wooden canoe between willow-anchored floating gardens rich with lake-bottom mud, harvesting bright squash blossoms, chilies, and maize bound for Tlatelolco’s bustling 60,000-person market.',
    tools: 'Wooden coa planting stick, cedar canoe pole & woven maguey basket',
    food: 'Warm corn tortillas, black beans, squash blossoms, avocado & frothy cacao drink',
    hope: 'Maintaining clean lake sluice-gates so both floods and salt water stay out of the chinampas'
  },
  {
    eraBadge: '1858 · Liberal Reform Era Oaxaca',
    persona: 'Village Printer’s Apprentice',
    scene: 'Bell towers chime across stone plazas as mule couriers bring proclamations from Zapotec-born President Benito Juárez—establishing public civil registries and free secular schools across rugged mountain valleys.',
    tools: 'Hand-inked roller press, lead type blocks & woven wool serape',
    food: 'Black mole tamales, fire-roasted corn tortillas, fresh queso & cinnamon hot chocolate',
    hope: 'Learning to read the new Constitution so small mountain communities know and defend their rights'
  }
];

window.CHRONO_NATION_DAILY_LIFE['cuba'] = [
  {
    eraBadge: '1882 · Science & Reform Era Havana',
    persona: 'Laboratory Assistant to Dr. Carlos Finlay',
    scene: 'Sea breezes cool tiled courtyards while steamships crowd Havana Harbor, and inside a small study you carefully label glass jars of striped Aedes aegypti mosquitoes—gathering proof of Dr. Finlay’s mocked theory that mosquitoes spread yellow fever.',
    tools: 'Glass mosquito breeding jars, brass microscope & handwritten fever logs',
    food: 'Roast pork with garlic mojo, black beans over white rice, fried plantains & café cubano',
    hope: 'Convincing skeptics so tropical ports from Havana to Panama can finally conquer deadly fevers'
  },
  {
    eraBadge: '1961 · Literacy Brigade in Camagüey',
    persona: '16-Year-Old Volunteer Literacy Teacher (Alfabetizador)',
    scene: 'Carrying a green backpack, a kerosene lantern, and two primers, you stay in a palm-thatched farmhouse helping cane-cutters and grandparents read their very first sentences at night after field work ends.',
    tools: 'Coleman-style kerosene lantern, "Venceremos" reading primer & slate chalk',
    food: 'Stewed chicken with yellow rice, boiled yuca with garlic & sweet sugar-cane juice',
    hope: 'Seeing your adult students sign their own names with pride before the year ends'
  }
];

// ============================================================================
// PART 2: EVENT LENSES FOR ALL 140 DOMESTIC EVENTS
// ============================================================================

// ---------------- NEW ZEALAND (dom-nz-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-nz-1'] = {
  causalChain: {
    cause: 'Growing numbers of European whalers, traders, and settlers in the Bay of Islands sparked urgent calls for legal order and protection of Māori lands.',
    turningPoint: 'Over 500 Māori chiefs and British Crown representatives signed Te Tiriti o Waitangi in 1840, establishing a shared bicultural compact.',
    ripple: 'Divergent Māori and English treaty texts shaped New Zealand law for generations and later anchored the Waitangi Tribunal and cultural revival.',
    causeEventId: null,
    rippleEventId: 'dom-nz-2'
  },
  dailyLife: {
    persona: 'Young Māori Translator’s Assistant at Waitangi (1840)',
    scene: 'Woodsmoke drifts from cooking fires beside white canvas marquees while canoes crowd the Bay of Islands shoreline and rangatira debate every word of kāwanatanga versus rangatiratanga.',
    tools: 'Quill pen, goose-feather inkpot, flax cloak & parchment treaty sheet',
    food: 'Pit-roasted kūmara, steamed fern root, fresh snapper & sweetened ship biscuit',
    hope: 'Securing fair trade and lasting protection for ancestral lands across Aotearoa'
  }
};

window.CHRONO_EVENT_LENSES['dom-nz-2'] = {
  causalChain: {
    cause: 'New Zealand sheep farms produced millions of surplus carcasses that could only be sold for wool or tallow because fresh meat spoiled on long ocean voyages.',
    turningPoint: 'Engineers fitted a coal-powered Bell-Coleman freezing engine onto the sailing ship Dunedin in 1882, delivering nearly 5,000 frozen carcasses safely to London.',
    ripple: 'Refrigerated meat and dairy exports transformed New Zealand into a prosperous agricultural nation and funded rural towns, railways, and social reforms.',
    causeEventId: 'dom-nz-1',
    rippleEventId: 'dom-nz-3'
  },
  dailyLife: {
    persona: 'Ship’s Stoker & Refrigeration Watchman at Port Chalmers (1882)',
    scene: 'Frost coats iron pipes inside the cargo hold while coal smoke pours from the deck boiler, and harbor crowds cheer as the heavily laden clipper casts off toward Cape Horn.',
    tools: 'Brass cargo thermometer, coal shovel & grease-stained steam logbook',
    food: 'Salted mutton stew, thick ship bread & hot billy tea',
    hope: 'Keeping the cooling compressor running steady across the boiling equator without sparking the sails'
  }
};

window.CHRONO_EVENT_LENSES['dom-nz-3'] = {
  causalChain: {
    cause: 'Women campaigners led by Kate Sheppard argued that citizens who obeyed laws and paid taxes deserved an equal voice in shaping them.',
    turningPoint: 'Backed by massive door-to-door petitions totaling nearly 32,000 signatures, New Zealand passed the 1893 Electoral Act granting all women the vote.',
    ripple: 'Became the world’s first self-governing nation with universal women’s suffrage, inspiring suffragists across Australia, Britain, and North America.',
    causeEventId: 'dom-nz-2',
    rippleEventId: 'dom-au-3'
  },
  dailyLife: {
    persona: 'Canvasser & Shop Clerk in Christchurch (1893)',
    scene: 'You unroll long glued parchment strips of signatures along wooden parlor tables, then walk to the polling hall on election morning wearing a white camellia buttonhole.',
    tools: 'Glued petition scrolls, fountain pen & white camellia badge',
    food: 'Scones with raspberry jam, cheddar cheese & Ceylon tea',
    hope: 'Watching women’s votes pass fairer temperance, workplace, and family laws'
  }
};

window.CHRONO_EVENT_LENSES['dom-nz-4'] = {
  causalChain: {
    cause: 'Rapid postwar population growth and industrial demand pushed New Zealand to seek reliable, homegrown electricity beyond seasonal rivers.',
    turningPoint: 'Engineers tapped high-pressure volcanic steam fields north of Lake Taupō in 1958, launching the world’s first wet-steam geothermal power station at Wairakei.',
    ripple: 'Positioned New Zealand as a global pioneer in renewable geothermal energy and clean-power engineering.',
    causeEventId: null,
    rippleEventId: 'dom-nz-5'
  },
  dailyLife: {
    persona: 'Geothermal Bore-Field Engineer near Taupō (1958)',
    scene: 'White plumes of sulfur-scented steam roar skyward through steel silencers over pumice hills as crews bolt heavy turbines onto concrete pads.',
    tools: 'Steel pressure gauge, ear muffs, wrench set & survey theodolite',
    food: 'Corned beef sandwiches, Pavlovas & thermos black tea',
    hope: 'Turning volcanic heat beneath the North Island into clean, affordable lights for every town'
  }
};

window.CHRONO_EVENT_LENSES['dom-nz-5'] = {
  causalChain: {
    cause: 'Urbanization and decades of English-only schooling had sharply reduced the number of young fluent speakers of te reo Māori by the 1970s.',
    turningPoint: 'Māori elders opened the first Te Kōhanga Reo immersion preschool near Wellington in 1982 so toddlers learned directly from fluent grandparents.',
    ripple: 'Sparked a nationwide Māori language renaissance, leading to official language status in 1987 and thriving bilingual education.',
    causeEventId: 'dom-nz-1',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Volunteer Kuia (Grandmother) at Pukeatua Kōhanga Reo (1982)',
    scene: 'Sunlight pours into a cozy community hall where preschoolers sing waiata action songs, paint flax patterns, and greet every visitor solely in warm te reo Māori.',
    tools: 'Hand-lettered Māori picture cards, guitar & woven floor mats',
    food: 'Steamed rēwena sourdough bread, sliced apples & warm milk',
    hope: 'Hearing the next generation speak their ancestors’ language naturally in every playground'
  }
};

// ---------------- AUSTRALIA (dom-au-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-au-1'] = {
  causalChain: {
    cause: 'Overcrowded British prisons and Britain’s loss of American penal colonies prompted plans for a distant convict settlement in the South Pacific.',
    turningPoint: 'Eleven ships of the First Fleet anchored in Sydney Cove (Warrane) in January 1788, raising the British flag and founding modern Sydney.',
    ripple: 'Began permanent European settlement on the Australian continent while triggering tragic frontier conflict and displacement for Aboriginal peoples.',
    causeEventId: 'us-independence',
    rippleEventId: 'dom-au-2'
  },
  dailyLife: {
    persona: 'Teenage Marine Drummer & Camp Gardener at Sydney Cove (1788)',
    scene: 'Under towering eucalyptus trees buzzing with cicadas, convicts haul sandstone blocks and pitch canvas tents while officers struggle to grow English wheat in sandy coastal soil.',
    tools: 'Iron hoe, wooden wheelbarrows & canvas ration bags',
    food: 'Salted pork, hardtack biscuit, wild native spinach & boiled tea',
    hope: 'Seeing the delayed supply ships arrive before winter rations run empty'
  }
};

window.CHRONO_EVENT_LENSES['dom-au-2'] = {
  causalChain: {
    cause: 'Resentment over costly gold-mining licenses, heavy-handed police raids, and zero political representation boiled over among Ballarat diggers.',
    turningPoint: 'Miners swore an oath beneath the Southern Cross flag and fought troopers at the Eureka Stockade in December 1854.',
    ripple: 'Though defeated in battle, miners won parliamentary representation, secret ballots, and fairer voting laws that accelerated Australian democracy.',
    causeEventId: 'dom-au-1',
    rippleEventId: 'dom-au-3'
  },
  dailyLife: {
    persona: '23-Year-Old Gold Panning Partner at Ballarat (1854)',
    scene: 'Canvas tents stretch for miles across churned red clay gullies while tin dishes swirl gravel in muddy creeks and miners gather by lantern light to debate the Eureka Charter.',
    tools: 'Tin gold pan, wooden cradle rocker & iron pickaxe',
    food: 'Campfire damper bread, grilled mutton chops & strong billy tea',
    hope: 'Striking a rich quartz vein while winning the right to vote without paying unfair license fees'
  }
};

window.CHRONO_EVENT_LENSES['dom-au-3'] = {
  causalChain: {
    cause: 'South Australian suffragists argued that women needed not only the ballot, but also the legal right to help write the laws in Parliament.',
    turningPoint: 'In 1894, South Australia passed a landmark bill granting women both the vote and the right to run as parliamentary candidates, a first in the British Empire.',
    ripple: 'Paved the way for women’s national voting rights across federated Australia in 1902 and set a global democratic benchmark.',
    causeEventId: 'dom-au-2',
    rippleEventId: 'australia-federation'
  },
  dailyLife: {
    persona: 'Typist & Suffrage League Volunteer in Adelaide (1894)',
    scene: 'In sunlit sandstone committee rooms, volunteers sort celebratory telegrams from London and Melbourne after Parliament passes both suffrage and candidate rights.',
    tools: 'Typewriter, ink blotter & ribbon-tied petition ledgers',
    food: 'Sponge cake with cream, cucumber sandwiches & afternoon tea',
    hope: 'Seeing the first woman candidate take her seat in an Australian parliament'
  }
};

window.CHRONO_EVENT_LENSES['dom-au-4'] = {
  causalChain: {
    cause: 'Profoundly deaf people with damaged inner-ear hair cells could not benefit from ordinary acoustic hearing aids.',
    turningPoint: 'Inspired by watching seashells and blades of grass, Melbourne surgeon Graeme Clark implanted his multi-channel cochlear implant in 1978. It grew into the first widely used one.',
    ripple: 'Restored speech comprehension to hundreds of thousands of children and adults worldwide and anchored Australia’s medical-tech sector.',
    causeEventId: null,
    rippleEventId: 'dom-au-5'
  },
  dailyLife: {
    persona: 'Biomedical Acoustic Tester in Melbourne (1978)',
    scene: 'Inside a quiet university sound booth, engineers trace electrical pulses on glowing oscilloscopes as patient Rod Saunders hears spoken words through a tiny electrode array.',
    tools: 'Micro-soldering iron, spiral seashell model & speech-frequency synthesizer',
    food: 'Meat pie with tomato sauce, lamington sponge cake & flat white coffee',
    hope: 'Hearing a deaf child recognize their mother’s voice for the very first time'
  }
};

window.CHRONO_EVENT_LENSES['dom-au-5'] = {
  causalChain: {
    cause: 'Decades of Aṉangu campaigning sought recognition of their unbroken spiritual and custodial connection to Uluṟu and Kata Tjuṯa.',
    turningPoint: 'In October 1985, the Australian Government formally handed back the title deeds of Uluṟu–Kata Tjuṯa to Aṉangu traditional owners under joint management.',
    ripple: 'Became a landmark model for Indigenous land rights, cultural respect, and shared national park stewardship across Australia.',
    causeEventId: 'dom-au-1',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Young Aṉangu Ranger at Mutitjulu Community (1985)',
    scene: 'Red desert dust rises as elders dance and celebrate beneath the glowing sandstone monolith of Uluṟu after receiving the signed title deeds in front of hundreds of guests.',
    tools: 'Hand-carved wooden digging bowl (piti), ranger radio & park boundary maps',
    food: 'Kangaroo tail roasted in coals, bush tomatoes & sweet damper',
    hope: 'Welcoming visitors to learn Tjukurpa stories while keeping sacred rock sites protected forever'
  }
};

// ---------------- JAPAN (dom-jp-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-jp-1'] = {
  causalChain: {
    cause: 'Peaceful Heian court life in Kyoto cultivated refined literacy in native Japanese kana script among aristocratic women.',
    turningPoint: 'Court lady Murasaki Shikibu was writing The Tale of Genji. By 1008 people at court were already reading parts of it.',
    ripple: 'Set enduring literary standards for Japanese prose, seasonal aesthetics, and storytelling across East Asia and the world.',
    causeEventId: null,
    rippleEventId: 'dom-jp-2'
  },
  dailyLife: {
    persona: 'Palace Paper-Maker & Copyist in Heian Kyoto (c. 1008)',
    scene: 'Rain patters softly on cypress shingle roofs while silk-robed attendants pass hand-bound notebooks of freshly copied Genji chapters scented with incense.',
    tools: 'Fine squirrel-hair brush, pine-soot inkstick & dyed mulberry paper',
    food: 'Steamed white rice, pickled plums, grilled sweetfish & whisked green tea',
    hope: 'Securing the next borrowed chapter from Lady Murasaki before winter court festivities begin'
  }
};

window.CHRONO_EVENT_LENSES['dom-jp-2'] = {
  causalChain: {
    cause: 'Over a century of Sengoku civil wars had fractured Japan into rival domains hungry for stability and unified governance.',
    turningPoint: 'After decisive victory at Sekigahara, Tokugawa Ieyasu became shogun in 1603 and built his administrative capital at Edo (modern Tokyo).',
    ripple: 'Inaugurated more than 250 years of peace, thriving castle towns, kabuki theater, high literacy, and merchant culture.',
    causeEventId: 'dom-jp-1',
    rippleEventId: 'meiji-restoration'
  },
  dailyLife: {
    persona: 'Canal Mason & Timber Carpenter in Early Edo (1603)',
    scene: 'Thousands of workers haul volcanic boulders from Izu barges to raise massive castle moats while wooden merchant shops spring up along newly drained marshlands.',
    tools: 'Iron stone-splitting wedge, bamboo measuring pole & cypress wood plane',
    food: 'Warm rice with miso soup, salted radish & roasted barley tea',
    hope: 'Building a permanent family workshop in a peaceful capital free from samurai battles'
  }
};

window.CHRONO_EVENT_LENSES['dom-jp-3'] = {
  causalChain: {
    cause: 'Following the Meiji Restoration, Japan urgently needed domestic steel to build railways, bridges, and steamships without relying on costly imports.',
    turningPoint: 'Blast furnaces lit up at the state-built Yawata Steel Works in Kitakyushu in 1901, launching modern Japanese heavy industry.',
    ripple: 'Supplied the structural backbone for rapid 20th-century industrialization across shipbuilding, manufacturing, and rail.',
    causeEventId: 'meiji-restoration',
    rippleEventId: 'dom-jp-4'
  },
  dailyLife: {
    persona: 'Apprentice Furnace Stoker at Yawata, Kyushu (1901)',
    scene: 'Orange sparks cascade across the night sky beside Dokai Bay as molten pig iron pours into sand molds amid the deafening roar of coal-fired blast blowers.',
    tools: 'Asbestos-lined leather apron, iron slag skimmer & tinted furnace goggles',
    food: 'Steamed rice bento with grilled mackerel, pickled ginger & hot green tea',
    hope: 'Mastering German-engineered blast furnaces so Japanese engineers can run the plant independently'
  }
};

window.CHRONO_EVENT_LENSES['dom-jp-4'] = {
  causalChain: {
    cause: 'Nuclear devastation in 1945 and World War II’s collapse forced Japan to rebuild its cities and political system from ashes.',
    turningPoint: 'Enacted in May 1947, Japan’s postwar Constitution enshrined popular sovereignty and pacifism while Hiroshima vowed to become an international City of Peace.',
    ripple: 'Anchored decades of peaceful democratic stability, rapid economic recovery, and global nuclear disarmament advocacy.',
    causeEventId: 'world-war-2',
    rippleEventId: 'dom-jp-5'
  },
  dailyLife: {
    persona: 'High School Volunteer & Streetcar Rider in Rebuilding Hiroshima (1947)',
    scene: 'Wooden tramcars rattle past green shoots sprouting from burnt camphor trees as families clear rubble by hand and read the new Constitution printed in local newspapers.',
    tools: 'Wooden shovel, chalk school slate & newspaper broadsheet',
    food: 'Okonomiyaki savory pancake cooked on scrap iron griddles, rice balls & roasted tea',
    hope: 'Turning scarred riverbanks into tree-lined peace parks where future generations never know war'
  }
};

window.CHRONO_EVENT_LENSES['dom-jp-5'] = {
  causalChain: {
    cause: 'Red and green LEDs existed for decades, but engineers worldwide struggled to make an efficient blue LED needed to create bright white solid-state light.',
    turningPoint: 'Working at Nichia Chemical in Tokushima, Shuji Nakamura perfected gallium nitride crystal growth in 1993 to create the practical bright blue LED.',
    ripple: 'Unlocked energy-saving white LED lighting, crisp flat-screen displays, and Blu-ray lasers, saving massive global electricity.',
    causeEventId: null,
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Semiconductor Lab Technician in Anan, Tokushima (1993)',
    scene: 'Inside a quiet rural chemical plant surrounded by rice fields, researchers lean over custom quartz reactors and cheer as a tiny diode bursts into dazzling cobalt-blue light.',
    tools: 'MOCVD crystal reactor, sapphire wafers & optical spectrum analyzer',
    food: 'Sudachi-citrus udon noodles, grilled sea bream & chilled green tea',
    hope: 'Proving a determined small-town engineer can out-invent the world’s largest electronics giants'
  }
};

// ---------------- SOUTH KOREA (dom-kr-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-kr-1'] = {
  causalChain: {
    cause: 'After uniting the Three Kingdoms, the Silla court sought monumental architecture expressing harmony between royal order and Buddhist devotion.',
    turningPoint: 'Chief minister Kim Daeseong launched construction of Bulguksa Temple and the precision-cut granite Seokguram Grotto above Gyeongju around 751 CE.',
    ripple: 'Created a pinnacle of East Asian stone engineering and artistic grace still studied as a UNESCO world treasure.',
    causeEventId: null,
    rippleEventId: 'dom-kr-2'
  },
  dailyLife: {
    persona: 'Granite Mason’s Assistant on Mount Toham (c. 751)',
    scene: 'Chisels ring against pale white granite overlooking the East Sea as master sculptors interlock curved ceiling slabs without mortar around a serene stone Buddha.',
    tools: 'Tempered iron chisel, wooden mallet & silk plumb line',
    food: 'Steamed millet and rice, wild mountain greens & fermented soybean soup',
    hope: 'Fitting every arched stone cleanly so the mountain sanctuary endures a thousand winters'
  }
};

window.CHRONO_EVENT_LENSES['dom-kr-2'] = {
  causalChain: {
    cause: 'Carving individual wooden printing blocks for long Buddhist texts took years and wore down over repeated printings.',
    turningPoint: 'Monks at Heungdeoksa Temple in Cheongju cast individual metal characters in 1377 to print Jikji—78 years before Gutenberg’s press.',
    ripple: 'Demonstrated Korea’s pioneering leadership in metallurgy and movable-type book publishing across medieval Eurasia.',
    causeEventId: 'dom-kr-1',
    rippleEventId: 'dom-kr-3'
  },
  dailyLife: {
    persona: 'Temple Foundry Apprentice in Cheongju (1377)',
    scene: 'Bellows fan glowing charcoal inside the temple courtyard while monks arrange tiny bronze characters upside-down in beeswax trays and press mulberry paper onto inked type.',
    tools: 'Cast bronze type pieces, beeswax setting tray & horsehair ink brush',
    food: 'Steamed rice with lotus root, pickled radish & wild pine-needle tea',
    hope: 'Printing crisp, error-free volumes so teachings survive fire and invasion'
  }
};

window.CHRONO_EVENT_LENSES['dom-kr-3'] = {
  causalChain: {
    cause: 'Difficult classical Chinese characters kept literacy confined to elite scholars, leaving ordinary farmers unable to read laws or farming manuals.',
    turningPoint: 'King Sejong proclaimed Hunminjeongeum in 1446 in Seoul, unveiling the scientific 28-letter Hangul alphabet modeled on vocal organs.',
    ripple: 'Made Korean one of the easiest scripts on Earth to learn, powering modern Korea’s near-universal literacy and digital communication.',
    causeEventId: 'hangul-korea',
    rippleEventId: 'dom-kr-4'
  },
  dailyLife: {
    persona: 'Market Scribe Teaching Farmers in Seoul (1446)',
    scene: 'Beside wooden market stalls beneath Bukhansan’s peaks, ordinary weavers trace simple circles and angles in sand—amazed to sound out their own names in a single afternoon.',
    tools: 'Woodblock Hangul chart, bamboo stylus & hanji mulberry sheets',
    food: 'Buckwheat noodles in cold broth, barley rice & roasted rice tea',
    hope: 'Reading official tax notices and crop guides for yourself without paying a scholar'
  }
};

window.CHRONO_EVENT_LENSES['dom-kr-4'] = {
  causalChain: {
    cause: 'Resource-poor South Korea needed export industries capable of earning foreign capital and creating skilled manufacturing jobs in the 1970s.',
    turningPoint: 'On a quiet fishing bay in Ulsan, workers built shipyard docks and giant oil tankers simultaneously—launching two massive ships in 1974.',
    ripple: 'Propelled South Korea into the world’s top shipbuilding power and anchored the "Miracle on the Han River" industrial surge.',
    causeEventId: null,
    rippleEventId: 'dom-kr-5'
  },
  dailyLife: {
    persona: '22-Year-Old Hull Welder at Ulsan Shipyard (1974)',
    scene: 'Blue welding arcs flare across towering steel hull plates rising directly from empty coastal mudflats as thousands of young workers race to finish the 260,000-ton tanker ahead of schedule.',
    tools: 'Electric arc welder, steel helmet & rolled ship-hull blueprints',
    food: 'Spicy pork bulgogi, steamed white rice, kimchi & bottled milk',
    hope: 'Earning steady skilled wages to send siblings to high school in Seoul'
  }
};

window.CHRONO_EVENT_LENSES['dom-kr-5'] = {
  causalChain: {
    cause: 'Military authoritarian rule and harsh suppression of peaceful student protests sparked widespread anger in the southwestern city of Gwangju.',
    turningPoint: 'In May 1980, Gwangju citizens, taxi drivers, and students briefly drove out martial-law troops and organized peaceful self-rule before being crushed.',
    ripple: 'Became the moral touchstone of South Korea’s democracy movement, directly inspiring the nationwide June Struggle that won free elections in 1987.',
    causeEventId: 'dom-kr-4',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'University Volunteer & Clinic Helper in Gwangju (1980)',
    scene: 'Citizens line up outside hospitals to donate blood while neighbors share rice balls in Geumnamno Square, turning a city under siege into a model of civic solidarity.',
    tools: 'Hand-lettered news posters, megaphone & first-aid bandages',
    food: 'Hand-pressed rice balls (jumeokbap) with seaweed & warm barley tea',
    hope: 'Ensuring the truth of Gwangju is remembered until every Korean votes freely'
  }
};

// ---------------- MALAYSIA (dom-my-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-my-1'] = {
  causalChain: {
    cause: 'Rich iron ore deposits in Kedah and safe sheltered river estuaries along the Strait of Malacca invited early maritime trade.',
    turningPoint: 'Around 110 CE, ancient artisans at Sungai Batu built brick jetties and clay iron-smelting furnaces, exporting forged iron across the Indian Ocean.',
    ripple: 'Established the Malay Peninsula as one of Southeast Asia’s earliest metallurgical and international trading hubs.',
    causeEventId: null,
    rippleEventId: 'dom-my-2'
  },
  dailyLife: {
    persona: 'Charcoal Burner & Smelter’s Helper at Sungai Batu (c. 110)',
    scene: 'Mangrove smoke curls above circular brick-lined furnaces where twin bamboo piston bellows roar until bright molten iron flows beside wooden river jetties.',
    tools: 'Bamboo piston bellows, clay tuyere pipes & iron tongs',
    food: 'Steamed hillside rice, grilled river catfish & fresh coconut water',
    hope: 'Trading high-grade iron ingots for Indian glass beads before the monsoon winds shift'
  }
};

window.CHRONO_EVENT_LENSES['dom-my-2'] = {
  causalChain: {
    cause: 'Sheltered deep-water harbors halfway between India and China offered natural shelter when seasonal monsoon winds reversed.',
    turningPoint: 'Around 1400 CE, Parameswara founded the Malacca Sultanate, pairing low port taxes and clear maritime law with diplomatic ties to Ming China.',
    ripple: 'Turned Malacca into Asia’s premier 15th-century spice entrepôt and spread Malay language and Islamic scholarship across the archipelago.',
    causeEventId: 'dom-my-1',
    rippleEventId: 'dom-my-3'
  },
  dailyLife: {
    persona: 'Young Spice Weigher along the Malacca River (c. 1400)',
    scene: 'Cloves from Maluku and cinnamon from Ceylon fill thatched godowns while Chinese silk merchants, Javanese captains, and Arab sailors bargain in eighty languages along wooden piers.',
    tools: 'Brass steelyard scale, palm-leaf receipt book & woven rattan baskets',
    food: 'Coconut-milk rice, grilled stingray with tamarind & sweet tropical rambutan',
    hope: 'Keeping harbor warehouses dry and peaceful so fleets return every sailing season'
  }
};

window.CHRONO_EVENT_LENSES['dom-my-3'] = {
  causalChain: {
    cause: 'Expanding East India Company sea routes needed a sheltered port at the northern entrance to the Strait of Malacca.',
    turningPoint: 'Declared a free port in 1786, George Town on Penang Island drew Malay, Chinese, Indian, Arab, and European families into one vibrant city.',
    ripple: 'Created a living architectural and culinary crossroads whose multicultural streetscapes remain iconic today.',
    causeEventId: 'dom-my-2',
    rippleEventId: 'dom-my-4'
  },
  dailyLife: {
    persona: 'Shophouse Plasterer & Apprentice Cook in George Town (1786)',
    scene: 'Freshly whitewashed shophouses rise beside wooden jetties while aromas of roasting star anise, nutmeg, and curry leaves drift down shaded five-foot walkways.',
    tools: 'Lime-plaster trowel, wooden spice mortar & brass oil lantern',
    food: 'Aromatic nutmeg-spiced curry, flatbread & chilled sugarcane juice',
    hope: 'Opening a busy family corner shop serving sailors from every corner of Asia'
  }
};

window.CHRONO_EVENT_LENSES['dom-my-4'] = {
  causalChain: {
    cause: 'After World War II, broad multi-ethnic coalitions in Malaya campaigned peacefully for self-government from British colonial rule.',
    turningPoint: 'On August 31, 1957, Tunku Abdul Rahman proclaimed Merdeka (Independence) before thousands cheering in Kuala Lumpur’s Stadium Merdeka.',
    ripple: 'Launched sovereign parliamentary nationhood built on constitutional monarchy and power-sharing across diverse communities.',
    causeEventId: 'dom-my-3',
    rippleEventId: 'dom-my-5'
  },
  dailyLife: {
    persona: 'Teenage Scout & Flag-Bearer at Stadium Merdeka (1957)',
    scene: 'Dressed in crisp khaki shorts beneath fluttering hibiscus-red and yellow flags, you raise your voice with 20,000 spectators echoing seven booming shouts of "Merdeka!"',
    tools: 'Cotton national flag, brass whistle & souvenir independence program',
    food: 'Satay skewers with peanut sauce, coconut rice & iced rose syrup bandung',
    hope: 'Growing up in an independent country where every community shares the future'
  }
};

window.CHRONO_EVENT_LENSES['dom-my-5'] = {
  causalChain: {
    cause: 'Neighboring territories on Borneo and the Malay Peninsula sought shared security, economic integration, and decolonization in Southeast Asia.',
    turningPoint: 'On September 16, 1963, Malaya united with Sabah, Sarawak, and (briefly) Singapore to form the Federation of Malaysia.',
    ripple: 'Bound peninsular states and Borneo’s rainforest cultures into one diverse federation spanning the South China Sea.',
    causeEventId: 'dom-my-4',
    rippleEventId: 'dom-sg-4'
  },
  dailyLife: {
    persona: 'Coastal Boatman & Radio Listener in Kota Kinabalu (1963)',
    scene: 'Wooden boats decorated with colorful pennants bob along Jesselton’s waterfront while families gather around battery radios to hear Sabah’s proclamation uniting Borneo with Malaysia.',
    tools: 'Outboard wooden boat, shortwave radio & bamboo fish trap',
    food: 'Grilled coral fish with lime chili, bamboo-cooked rice & sweet sago pudding',
    hope: 'Seeing new roads, clinics, and schools reach coastal and highland villages across Borneo'
  }
};

// ---------------- SINGAPORE (dom-sg-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-sg-1'] = {
  causalChain: {
    cause: 'Ships sailing between India and Song-Yuan China needed fresh water and safe anchorage at the southern tip of the Malay Peninsula.',
    turningPoint: 'By c. 1320 CE, medieval Temasek (Singapura) grew around Fort Canning Hill into a walled royal port trading Chinese celadon, glass, and gold.',
    ripple: 'Established Singapore’s centuries-old role as a maritime crossroads long before modern colonial founding.',
    causeEventId: null,
    rippleEventId: 'dom-sg-2'
  },
  dailyLife: {
    persona: 'Hilltop Potter & Harbor Look-out at Fort Canning (c. 1320)',
    scene: 'From the breezy orchard terrace above the Singapore River, you watch Chinese junks anchor near sandy shoals while glass beadmakers tend glowing clay furnaces nearby.',
    tools: 'Carved wooden potter’s paddle, clay crucible & bamboo water bucket',
    food: 'Steamed rice, cockles roasted over charcoal & fresh jackfruit',
    hope: 'Trading locally forged iron knives for blue-and-white porcelain bowls'
  }
};

window.CHRONO_EVENT_LENSES['dom-sg-2'] = {
  causalChain: {
    cause: 'Early planters hacked wild incisions into Amazonian rubber trees, killing trunks quickly and keeping rubber costly just as bicycles and cars boomed.',
    turningPoint: 'At the Singapore Botanic Gardens in 1897, Henry Ridley perfected gentle herringbone bark tapping that kept trees yielding latex for decades.',
    ripple: 'Triggered Southeast Asia’s rubber boom, transforming Malaysia and Singapore’s economies and supplying tires for the modern world.',
    causeEventId: 'dom-sg-1',
    rippleEventId: 'dom-sg-3'
  },
  dailyLife: {
    persona: 'Botanic Gardens Tapper & Apprentice in Tanglin (1897)',
    scene: 'At cool dawn before tropical heat slows the sap, you shave a paper-thin spiral groove into grey bark and watch creamy white latex drip steadily into tiny clay cups.',
    tools: 'Curved steel gouge knife, ceramic latex cups & wooden carrying yoke',
    food: 'Kaya coconut-jam toast, soft-boiled eggs & spiced black coffee',
    hope: 'Proving gentle tapping works so planters stop laughing at "Mad Ridley" and plant thousands of acres'
  }
};

window.CHRONO_EVENT_LENSES['dom-sg-3'] = {
  causalChain: {
    cause: 'With entrepôt trade alone unable to employ Singapore’s fast-growing young population, planners needed factories to create tens of thousands of jobs.',
    turningPoint: 'Starting in 1961, Finance Minister Goh Keng Swee flattened red hills and drained crocodile-filled mangrove swamps in Jurong to build industrial estates.',
    ripple: 'Transformed swamp into Singapore’s manufacturing powerhouse and drew global electronics and engineering investment.',
    causeEventId: 'dom-sg-2',
    rippleEventId: 'dom-sg-4'
  },
  dailyLife: {
    persona: 'Bulldozer Surveyor’s Assistant at Jurong Swamp (1961)',
    scene: 'Yellow earthmovers rumble through red laterite mud beside deepwater wharves under construction while mosquitoes buzz over soon-to-be factory avenues.',
    tools: 'Surveyor’s tripod level, rubber mud boots & steel measuring tape',
    food: 'Fried rice wrapped in banana leaf, braised tofu & iced lime juice',
    hope: 'Seeing busy factories rise from empty swamp so every school-leaver finds skilled work'
  }
};

window.CHRONO_EVENT_LENSES['dom-sg-4'] = {
  causalChain: {
    cause: 'Sharp political, economic, and constitutional disagreements within Malaysia led to Singapore’s sudden separation in August 1965.',
    turningPoint: 'On August 9, 1965, Singapore proclaimed itself a sovereign, multiracial republic pledged to meritocracy and global trade.',
    ripple: 'Launched one of the fastest economic and civic transformations in modern history, turning a resource-poor island into a global city-state.',
    causeEventId: 'dom-sg-3',
    rippleEventId: 'dom-sg-5'
  },
  dailyLife: {
    persona: 'Young Office Clerk Listening near the Padang (1965)',
    scene: 'Humid air hangs heavy over Victoria Theatre as worried neighbors gather around radios hearing Prime Minister Lee Kuan Yew pledge to build a multiracial home for everyone.',
    tools: 'Shortwave transistor radio, fountain pen & rationed tap-water bucket',
    food: 'Fishball noodle soup, steamed rice cake & hot kopi-c coffee',
    hope: 'Proving to skeptics that a tiny island without natural resources can survive and thrive'
  }
};

window.CHRONO_EVENT_LENSES['dom-sg-5'] = {
  causalChain: {
    cause: 'Crowded wooden slums and fires left hundreds of thousands of Singapore families lacking clean water, sanitation, and safe homes.',
    turningPoint: 'Beginning in 1966, Toa Payoh rose as Singapore’s first fully planned HDB New Town pairing high-rise apartments with clinics, schools, and hawker centers.',
    ripple: 'Created Singapore’s signature public-housing model, turning over 80% of citizens into homeowners and building vibrant neighborhood hawker culture.',
    causeEventId: 'dom-sg-4',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'First-Generation Flat Resident & Hawker Stall Helper in Toa Payoh (1966)',
    scene: 'Breezes blow through spotless concrete corridors overlooking bustling open-air hawker stalls where neighbors of Chinese, Malay, and Indian heritage share dinner tables.',
    tools: 'Heavy steel wok, bamboo noodle strainer & apartment key ring',
    food: 'Fried carrot cake (chai tow kway), satay & freshly pressed sugar-cane juice',
    hope: 'Raising children with indoor plumbing, neighborhood schools, and friendly neighbors across every floor'
  }
};

// ---------------- TAIWAN (dom-tw-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-tw-1'] = {
  causalChain: {
    cause: 'Austronesian seafaring communities along Taiwan’s eastern valleys developed settled agriculture and rich nephrite jade craft.',
    turningPoint: 'Around 500 BCE, Beinan villagers in Taitung built stone-lined settlements and carved distinctive nephrite jade earrings traded across the South China Sea.',
    ripple: 'Left extraordinary archaeological proof of Taiwan’s deep Austronesian heritage connecting the Pacific and Southeast Asia.',
    causeEventId: null,
    rippleEventId: 'dom-tw-2'
  },
  dailyLife: {
    persona: 'Apprentice Jade Carver in Beinan Village, Taitung (c. 500 BCE)',
    scene: 'In the shadow of coastal mountains, you drip quartz sand and water beneath a bamboo bow-drill, patiently polishing pale green nephrite stone into curved earrings.',
    tools: 'Bamboo sand-drill, sandstone polishing slab & slate digging blade',
    food: 'Steamed foxtail millet, roasted wild boar, coastal shellfish & mountain taro',
    hope: 'Crafting flawless jade ornaments honored at village harvest festivals and across sea trade routes'
  }
};

window.CHRONO_EVENT_LENSES['dom-tw-2'] = {
  causalChain: {
    cause: 'European and East Asian merchants sought a strategic neutral port linking Ming silk, Japanese silver, and Southeast Asian spices.',
    turningPoint: 'Dutch merchants built brick Fort Zeelandia at Tainan in 1624, plugging Taiwan directly into early global maritime commerce.',
    ripple: 'Transformed southwestern Taiwan into an agricultural and trade crossroads of Indigenous peoples, Fujian settlers, and global ships.',
    causeEventId: 'dom-tw-1',
    rippleEventId: 'dom-tw-3'
  },
  dailyLife: {
    persona: 'Brick-Kiln Loader & Harbor Porter at Tainan (1624)',
    scene: 'Red Dutch bricks baked in Fujian travel by sampan onto sandy Anping spits while deer-hide bundles and porcelain bowls load onto high-masted East Indiamen.',
    tools: 'Bamboo shoulder pole, wooden cargo tally & iron kiln rake',
    food: 'Oyster omelet, steamed sweet potatoes, pickled radish & oolong tea',
    hope: 'Earning silver coins from bustling port trade while keeping coastal villages safe'
  }
};

window.CHRONO_EVENT_LENSES['dom-tw-3'] = {
  causalChain: {
    cause: 'Rugged rivers and mountain spurs divided northern and southern Taiwan, forcing goods and travelers onto slow coastal boats or foot trails.',
    turningPoint: 'In 1908, engineers completed the North–South Trunk Railway through Taichung, unifying Taiwan’s western corridor from Keelung to Kaohsiung.',
    ripple: 'Slashed cross-island travel from days to hours, uniting rice markets, sugar mills, and modern cities along the western plain.',
    causeEventId: 'dom-tw-2',
    rippleEventId: 'dom-tw-4'
  },
  dailyLife: {
    persona: 'Young Station Ticket Collector in Taichung (1908)',
    scene: 'Brass station bells ring beneath red-brick arches as farmers carrying baskets of bananas and merchants in linen suits board the shiny express train bound for Taipei.',
    tools: 'Steel ticket punch, railway pocket watch & enamel station lantern',
    food: 'Wooden-box railway pork-chop bento, braised egg & hot oolong tea',
    hope: 'Connecting distant family towns along one fast, reliable steel highway'
  }
};

window.CHRONO_EVENT_LENSES['dom-tw-4'] = {
  causalChain: {
    cause: 'Chip designers worldwide faced soaring costs to build their own billion-dollar fabrication plants.',
    turningPoint: 'In 1987 at Hsinchu Science Park, Morris Chang founded TSMC—inventing the pure-play semiconductor foundry making chips solely for other companies.',
    ripple: 'Enabled the global "fabless" chip revolution powering smartphones, AI, and laptops, making Taiwan indispensable to modern computing.',
    causeEventId: 'transistor-1947',
    rippleEventId: 'world-wide-web'
  },
  dailyLife: {
    persona: 'Cleanroom Wafer Inspector in Hsinchu (1987)',
    scene: 'Through yellow ultraviolet-filtered windows, engineers align silicon discs inside gleaming steel steppers while bicycles and scooters crowd bustling university gates outside.',
    tools: 'Vacuum wafer wand, yellow cleanroom gown & digital inspection scope',
    food: 'Hsinchu rice noodles with pork meatballs, steamed dumplings & bubble milk tea',
    hope: 'Winning skeptical international customers by hitting higher chip yields than anyone imagined'
  }
};

window.CHRONO_EVENT_LENSES['dom-tw-5'] = {
  causalChain: {
    cause: 'Decades of civic activism, overseas advocacy, and Taiwan’s educated middle class demanded political freedom after 38 years of martial law.',
    turningPoint: 'In July 1987, martial law was lifted in Taipei, legalizing opposition parties and free newspapers on the path to direct presidential elections.',
    ripple: 'Transformed Taiwan peacefully into one of Asia’s most vibrant, open democracies with a free press and strong civil society.',
    causeEventId: 'dom-tw-3',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Newspaper Typesetter & Night-Market Shopper in Taipei (1987)',
    scene: 'Freshly uncensored afternoon dailies fly off sidewalk newsstands while citizens gather around night-market noodle stalls openly debating political reform for the first time.',
    tools: 'Offset printing plates, ballpoint notebook & cassette voice recorder',
    food: 'Braised beef noodle soup, pepper pork bun & fresh papaya milk',
    hope: 'Seeing free elections and open journalism flourish peacefully for the next generation'
  }
};

// ---------------- CHINA (dom-cn-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-cn-1'] = {
  causalChain: {
    cause: 'Seasonal snowmelt and rain turned the Min River into a deadly flood in summer and left the Chengdu plain dry in winter.',
    turningPoint: 'Around 256 BCE, Governor Li Bing carved a spillway channel and fish-mouth levee at Dujiangyan that divided floodwater naturally without blocking the river.',
    ripple: 'Turned the Chengdu plain into China’s "Land of Abundance" and still irrigates vast farmland more than 2,200 years later.',
    causeEventId: null,
    rippleEventId: 'dom-cn-2'
  },
  dailyLife: {
    persona: 'Bamboo-Cage Weaver on the Min River Bank (256 BCE)',
    scene: 'Working crews lash long woven bamboo baskets packed with river cobbles into place, watching silt-laden torrents split smoothly around the carved rocky hill.',
    tools: 'Split-bamboo weaving knife, hemp cord & wooden carrying pole',
    food: 'Steamed rice, fermented soybean paste, Sichuan greens & spring water',
    hope: 'Keeping floodwaters tamed so every paddy across the plain yields two rich harvests a year'
  }
};

window.CHRONO_EVENT_LENSES['dom-cn-2'] = {
  causalChain: {
    cause: 'Centuries of Warring States conflict left China divided by incompatible scripts, axle widths, laws, and currencies.',
    turningPoint: 'In 221 BCE, King Ying Zheng conquered rival states, ruled near Xi’an as Qin Shi Huang, and standardized Chinese script, weights, coinage, and roads.',
    ripple: 'Forged the unified cultural and administrative framework of imperial China that endured across two millennia.',
    causeEventId: 'dom-cn-1',
    rippleEventId: 'silk-road'
  },
  dailyLife: {
    persona: 'Bronze Mint Worker & Road-Builder near Xianyang (221 BCE)',
    scene: 'Wagons with matching wheel tracks roll past stone mile markers while smiths pour molten bronze into molds stamping uniform square-holed Ban Liang coins.',
    tools: 'Bronze coin mold, iron wheel-gauge rod & bamboo-strip legal ledger',
    food: 'Steamed millet porridge, wheat flatbread, salted turnip & warm rice wine',
    hope: 'Using one common coin and written script when trading goods from the Yellow River to the Yangtze'
  }
};

window.CHRONO_EVENT_LENSES['dom-cn-3'] = {
  causalChain: {
    cause: 'Ming Emperor Yongle moved the imperial capital northward to Beijing and sought a grand palace symbolizing cosmic harmony and dynastic authority.',
    turningPoint: 'Completed in 1420 by over a million artisans and laborers, the Forbidden City became the largest surviving wooden palace complex on Earth.',
    ripple: 'Anchored Beijing as China’s political heart for five centuries and showcased masterful interlocking joinery built to flex during earthquakes.',
    causeEventId: 'dom-cn-2',
    rippleEventId: 'dom-cn-4'
  },
  dailyLife: {
    persona: 'Glazed-Tile Kiln Apprentice outside Beijing (1420)',
    scene: 'Ox-carts haul towering nanmu timber logs floated up the Grand Canal while kilns glow gold baking yellow imperial roof tiles shaped like dragon ridges.',
    tools: 'Mortise-and-tenon chisel, wooden square & yellow-glaze brush',
    food: 'Hand-pulled wheat noodles, steamed buns, garlic chives & hot green tea',
    hope: 'Fitting every carved beam without a single iron nail so the palace halls stand steady for centuries'
  }
};

window.CHRONO_EVENT_LENSES['dom-cn-4'] = {
  causalChain: {
    cause: 'Qing dynasty defeats, foreign concessions, and failed top-down reforms convinced revolutionaries that only a republic could modernize China.',
    turningPoint: 'An accidental bomb blast in Hankou on 9 October 1911 sparked a soldiers’ uprising in Wuchang the next evening. It rapidly spread across provinces and ended imperial rule.',
    ripple: 'Overthrew over 2,000 years of dynastic monarchy and opened China’s turbulent search for modern republican governance.',
    causeEventId: 'dom-cn-3',
    rippleEventId: 'dom-cn-5'
  },
  dailyLife: {
    persona: 'Teahouse Apprentice & Telegraph Runner in Wuhan (1911)',
    scene: 'Gunfire echoes across the Yangtze riverbank as soldiers tie white cloth bands around their sleeves and citizens snip off Qing braided queues in jubilant streets.',
    tools: 'White cotton revolutionary armband, hand-cranked telephone & brass teapot',
    food: 'Sesame hot-dry noodles (reganmian), steamed rice dumplings & jasmine tea',
    hope: 'Building a strong, modern republic free from foreign domination and famine'
  }
};

window.CHRONO_EVENT_LENSES['dom-cn-5'] = {
  causalChain: {
    cause: 'After decades of isolation and economic stagnation, China’s leaders sought an experimental gateway to test market incentives and foreign technology.',
    turningPoint: 'Established in 1980 across quiet fishing villages near Hong Kong, Shenzhen became China’s flagship Special Economic Zone.',
    ripple: 'Triggered the fastest urban industrial rise in history, turning Shenzhen into the world’s "Silicon Valley of Hardware" and lifting millions out of poverty.',
    causeEventId: 'dom-cn-4',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Young Draftsman & Bicycle Commuter in Shenzhen (1980)',
    scene: 'Muddy village lanes buzz with surveying crews unrolling blueprints for glass skyscrapers and electronics factories right beside coastal fishponds.',
    tools: 'Steel drafting ruler, bicycle pump & pocket calculator',
    food: 'Cantonese roast goose rice, steamed greens & lemon iced tea',
    hope: 'Learning modern engineering and business skills inside China’s brand-new open window to the world'
  }
};

// ---------------- INDIA (dom-in-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-in-1'] = {
  causalChain: {
    cause: 'Horrified by the bloodshed of his Kalinga war, Mauryan Emperor Ashoka renounced conquest in favor of moral governance.',
    turningPoint: 'Around 250 BCE from Patna, Ashoka erected polished sandstone pillars across South Asia preaching non-violence, hospitals, and religious tolerance.',
    ripple: 'Preserved South Asia’s earliest deciphered stone records of civic ethics and inspired modern India’s national lion emblem.',
    causeEventId: 'ashoka-edicts',
    rippleEventId: 'dom-in-2'
  },
  dailyLife: {
    persona: 'Stone-Polisher’s Son near Pataliputra (c. 250 BCE)',
    scene: 'Chisels ring against mirror-smooth sandstone capitals crowned with carved lions as travelers rest beneath newly planted mango trees along the royal road.',
    tools: 'Iron chisel, river-quartz polishing paste & copper plumb line',
    food: 'Spiced moong dal khichdi, warm millet flatbread, yogurt & fresh mangoes',
    hope: 'Keeping roadside wells full and animals protected under the king’s new Dharma laws'
  }
};

window.CHRONO_EVENT_LENSES['dom-in-2'] = {
  causalChain: {
    cause: 'Rich delta irrigation and Chola maritime trade across the Bay of Bengal financed monumental granite architecture in Tamil Nadu.',
    turningPoint: 'Completed in 1010 CE by Raja Raja Chola I, Thanjavur’s granite Brihadeeswarar Temple, about 60 metres high, crowned South Indian stone engineering.',
    ripple: 'Showcased Chola bronze casting, temple administration, and cultural links reaching across Southeast Asia.',
    causeEventId: 'dom-in-1',
    rippleEventId: 'dom-in-3'
  },
  dailyLife: {
    persona: 'Bronze Lamp-Maker & Dancer’s Helper in Thanjavur (1010)',
    scene: 'Workers guide an 80-ton capstone up a six-kilometer earthen ramp while courtyard artisans pour lost-wax bronze statues and temple bells echo at dusk.',
    tools: 'Beeswax sculpting stylus, clay casting mold & granite wedge',
    food: 'Steamed rice with tamarind lentil sambar, coconut chutney & sweet banana',
    hope: 'Seeing your family’s brass oil lamps glow beside the soaring granite tower for centuries'
  }
};

window.CHRONO_EVENT_LENSES['dom-in-3'] = {
  causalChain: {
    cause: 'Cotton merchants and British administrators wanted fast bulk transport linking inland farms with Bombay’s deep-water port.',
    turningPoint: 'On April 16, 1853, three steam locomotives pulled 400 passengers 34 kilometers from Bombay to Thane—opening Asia’s first passenger railway.',
    ripple: 'Grew into the world’s largest single-network rail employer, knitting India’s diverse regions, markets, and independence leaders together.',
    causeEventId: 'steam-engine',
    rippleEventId: 'dom-in-4'
  },
  dailyLife: {
    persona: 'Railway Signal Flagman outside Bombay (1853)',
    scene: 'Crowds line stone embankments cheering wildly as brass whistles shriek and black coal smoke trails behind gleaming carriages named Sultan, Sindh, and Sahib.',
    tools: 'Red-and-green hand signal flags, brass pocket watch & track wrench',
    food: 'Spiced chickpea snack (chana), flatbread & sweet cardamom tea',
    hope: 'Connecting coastal ports to distant inland villages in hours instead of dusty weeks by bullock cart'
  }
};

window.CHRONO_EVENT_LENSES['dom-in-4'] = {
  causalChain: {
    cause: 'While sailing across the Mediterranean, physicist C.V. Raman wondered why the deep ocean glows brilliant blue rather than simply reflecting the sky.',
    turningPoint: 'Using modest mirrors and a quartz spectrograph in Kolkata in 1928, Raman proved light shifts wavelength when scattered by molecules.',
    ripple: 'Earned Asia’s first Nobel Prize in Physics and created Raman spectroscopy—now used from cancer screening to Mars rovers.',
    causeEventId: null,
    rippleEventId: 'dom-in-5'
  },
  dailyLife: {
    persona: 'Graduate Lab Assistant at Bowbazar Street, Kolkata (1928)',
    scene: 'Inside a darkened brick laboratory cooled by ceiling fans, you align mercury lamps and glass vials of benzene until faint shifted spectrum lines appear on photographic plates.',
    tools: 'Quartz spectrograph, mercury vapor lamp & darkroom glass plates',
    food: 'Steamed rice with mustard fish curry, sweet sandesh & Darjeeling tea',
    hope: 'Proving world-class Nobel science can be achieved right inside an Indian laboratory with simple tools'
  }
};

window.CHRONO_EVENT_LENSES['dom-in-5'] = {
  causalChain: {
    cause: 'Independence in 1947 required a unified legal charter guaranteeing equal rights across hundreds of languages, castes, and religions.',
    turningPoint: 'Enacted in New Delhi on January 26, 1950 under B.R. Ambedkar’s drafting committee, India’s Constitution launched the world’s largest democracy.',
    ripple: 'Guaranteed universal adult suffrage immediately—decades before several Western democracies—and anchored India’s peaceful transitions of power.',
    causeEventId: 'india-independence',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Printing Press Folder & Civic Parade Viewer in New Delhi (1950)',
    scene: 'Crisp newly bound copies of the Constitution leave the press while brass bands march down Rajpath under winter sun as citizens celebrate becoming a sovereign Republic.',
    tools: 'Calligraphy nib, gold-embossed Constitution cover & cloth national flag',
    food: 'Hot potato samosas, sweet chickpea ladoo & spiced masala chai',
    hope: 'Seeing every adult citizen—rich or poor, woman or man—cast an equal ballot in the coming election'
  }
};

// ---------------- RUSSIA (dom-ru-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-ru-1'] = {
  causalChain: {
    cause: 'After throwing off Mongol overlordship, Moscow’s rulers sought centralized authority and imperial prestige equal to fallen Constantinople.',
    turningPoint: 'In 1547 inside the Moscow Kremlin, Grand Prince Ivan IV was crowned Russia’s first "Tsar," followed by eastern expansion and St. Basil’s era.',
    ripple: 'Consolidated the Russian state from a regional principality into a vast Eurasian empire stretching toward Siberia.',
    causeEventId: null,
    rippleEventId: 'dom-ru-2'
  },
  dailyLife: {
    persona: 'Bricklayer’s Helper near Red Square, Moscow (1547)',
    scene: 'Snow crunches under wooden sledges carrying limestone blocks toward the Kremlin while church bells ring and merchants trade squirrel pelts along bustling market stalls.',
    tools: 'Wooden mortar hod, iron trowel & notched tally stick',
    food: 'Rye loaf, salted herring, buckwheat porridge & warm honey kvass',
    hope: 'Finishing sturdy stone walls that protect Moscow’s timber houses from fire and steppe raids'
  }
};

window.CHRONO_EVENT_LENSES['dom-ru-2'] = {
  causalChain: {
    cause: 'Young noble officers demanding constitutional reform and an end to serfdom staged the failed Decembrist Uprising in 1825.',
    turningPoint: 'Exiled to Irkutsk near Lake Baikal starting in 1826—joined by devoted wives—the Decembrists built schools, libraries, theaters, and clinics across Siberia.',
    ripple: 'Transformed distant frontier towns into vibrant centers of literacy, music, and civic reform.',
    causeEventId: 'dom-ru-1',
    rippleEventId: 'dom-ru-3'
  },
  dailyLife: {
    persona: 'Town Carpenter’s Daughter Attending a Decembrist School in Irkutsk (1826)',
    scene: 'Inside a warm timber house overlooking the rushing Angara River, exiled scholars teach Siberian girls French, piano, and botany beside crackling birchwood stoves.',
    tools: 'Chalk slate, pressed Siberian wildflowers & borrowed Petersburg books',
    food: 'Steaming beef pelmeni, smoked Lake Baikal omul fish & hot samovar tea',
    hope: 'Learning science and music once reserved only for distant Moscow palaces'
  }
};

window.CHRONO_EVENT_LENSES['dom-ru-3'] = {
  causalChain: {
    cause: 'Chemistry students faced a chaotic jumble of 63 known elements with no clear pattern explaining why properties repeated.',
    turningPoint: 'Arranging element cards in St. Petersburg in 1869 while writing a chemistry textbook, Dmitri Mendeleev formulated the Periodic Table—leaving blanks for undiscovered elements.',
    ripple: 'Turned chemistry into a predictive science when gallium, scandium, and germanium matched his exact blank-space predictions.',
    causeEventId: null,
    rippleEventId: 'dom-ru-4'
  },
  dailyLife: {
    persona: 'University Print-Shop Proofreader in St. Petersburg (1869)',
    scene: 'Snow swirls past tall frosted windows while you double-check Mendeleev’s handwritten grid of atomic weights, puzzled at first by the empty question marks he insists must remain blank.',
    tools: '63 hand-inked element cards, magnifying glass & lead typeset plate',
    food: 'Beef stroganoff over buckwheat, sour rye bread & lemon black tea',
    hope: 'Seeing European chemists soon discover the missing elements hidden right inside Mendeleev’s empty squares'
  }
};

window.CHRONO_EVENT_LENSES['dom-ru-4'] = {
  causalChain: {
    cause: 'Connecting European Russia to Pacific Vladivostok by sea or horse-cart took months, leaving eastern Siberia isolated.',
    turningPoint: 'By 1903, continuous Trans-Siberian Railway service linked Moscow across the Urals and taiga to Vladivostok on the Pacific.',
    ripple: 'Became the longest continuous railway on Earth, carrying millions of settlers, Siberian grain, and Eurasian trade.',
    causeEventId: 'dom-ru-2',
    rippleEventId: 'dom-ru-5'
  },
  dailyLife: {
    persona: 'Train Porter & Tea-Samovar Attendant near Vladivostok (1903)',
    scene: 'Coal smoke curls over pine taiga as brass tea glasses clink inside swaying wooden sleeping cars carrying engineers, merchants, and settlers toward Golden Horn Bay.',
    tools: 'Brass coal samovar, heavy wool greatcoat & conductor’s ticket punch',
    food: 'Boiled potatoes with dill, cured sausage, black bread & sweet black tea',
    hope: 'Crossing nine thousand kilometers safely in nine days instead of half a hazardous year'
  }
};

window.CHRONO_EVENT_LENSES['dom-ru-5'] = {
  causalChain: {
    cause: 'In 1942, Nazi Germany drove deep toward the Volga River and Caucasus oil fields, threatening to cut Soviet supply lifelines.',
    turningPoint: 'Through brutal winter street fighting in 1942–1943, Soviet armies encircled and captured Germany’s Sixth Army at Stalingrad (modern Volgograd).',
    ripple: 'Marked the decisive military turning point of World War II in Europe, breaking Axis momentum on the Eastern Front.',
    causeEventId: 'dom-ru-4',
    rippleEventId: 'world-war-2'
  },
  dailyLife: {
    persona: 'Volga Ferry Medic & Nurse in Stalingrad (1943)',
    scene: 'Under freezing searchlights across ice-choked Volga waters, small barges unload ammunition and evacuate wounded soldiers amid shattered brick factories.',
    tools: 'Wool greatcoat, canvas stretcher & field bandage kit',
    food: 'Frozen rye bread, hot buckwheat soup & boiled snow-water tea',
    hope: 'Surviving until spring thaw brings peace back to the scarred banks of the Volga'
  }
};

// ---------------- UNITED ARAB EMIRATES (dom-uae-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-uae-1'] = {
  causalChain: {
    cause: 'Arid desert plains around Al Ain received scarce rainfall, threatening oasis communities once ancient rivers dried.',
    turningPoint: 'Around 600 BCE, Iron Age engineers dug underground gravity-fed aflaj channels tapping mountain aquifers and carrying cool water miles to date groves.',
    ripple: 'Sustained flourishing oasis settlements for over 2,600 years—an engineering heritage still honored as a UNESCO site today.',
    causeEventId: null,
    rippleEventId: 'dom-uae-2'
  },
  dailyLife: {
    persona: 'Aflaj Tunnel Digger & Date-Palm Tender in Al Ain (c. 600 BCE)',
    scene: 'Cool clear water emerges from shaded stone shafts into green date-palm gardens where families measure fair irrigation shares using sundial shadows.',
    tools: 'Bronze digging pick, leather water basket & palm-frond shade hat',
    food: 'Sun-ripened dates, roasted barley cakes, goat yogurt & desert herbs',
    hope: 'Keeping the underground mountain channels clear of sand so every family’s palms bear sweet fruit'
  }
};

window.CHRONO_EVENT_LENSES['dom-uae-2'] = {
  causalChain: {
    cause: 'Monsoon traders sailing between the Persian Gulf, East Africa, and India relied on oral memory that risked shipwrecks in shifting storms.',
    turningPoint: 'Around 1490 CE, navigator Ahmad ibn Majid of Julfar wrote comprehensive astronomical and wind manuals codifying Indian Ocean seafaring.',
    ripple: 'Elevated Gulf maritime science and shaped centuries of transoceanic navigation across Asia and East Africa.',
    causeEventId: 'dom-uae-1',
    rippleEventId: 'dom-uae-3'
  },
  dailyLife: {
    persona: 'Young Dhow Deckhand & Apprentice Navigator at Julfar (c. 1490)',
    scene: 'On the moonlit deck of a stitched-plank boom dhow, you sight the North Star above the horizon through a wooden kamal tablet while lateen sails catch steady monsoon winds.',
    tools: 'Wooden kamal star-sighter, knotted plumb line & stitched palm-fiber sail needle',
    food: 'Salted kingfish, spiced rice with dried limes & sweet dates',
    hope: 'Charting every reef and monsoon shift accurately enough to captain your own trade vessel to Calicut'
  }
};

window.CHRONO_EVENT_LENSES['dom-uae-3'] = {
  causalChain: {
    cause: 'The collapse of natural pearl markets after cultured pearls and the Great Depression plunged coastal Trucial States families into severe hardship.',
    turningPoint: 'In 1958, drillers struck commercial offshore oil at Umm Shaif near Das Island, unlocking transformative national revenue.',
    ripple: 'Funded modern schools, hospitals, paved roads, and ports across Abu Dhabi and laid economic groundwork for federation.',
    causeEventId: 'dom-uae-2',
    rippleEventId: 'dom-uae-4'
  },
  dailyLife: {
    persona: 'Emirati Rig Deckhand on Das Island (1958)',
    scene: 'Out in turquoise Gulf waters once dotted only by pearl dhows, steel drilling towers roar as black crude oil surges up the pipe onto a tiny sunlit island camp.',
    tools: 'Steel pipe wrench, canvas work gloves & sea-water distiller cup',
    food: 'Grilled hammour fish, saffron rice & cardamom Arabic coffee',
    hope: 'Bringing clinics, electric lights, and clean drinking water home to families along the coast'
  }
};

window.CHRONO_EVENT_LENSES['dom-uae-4'] = {
  causalChain: {
    cause: 'Britain’s withdrawal from the Gulf in 1971 left seven small emirates vulnerable unless they united their resources and diplomacy.',
    turningPoint: 'On December 2, 1971 at Union House in Dubai, rulers signed the agreement establishing the sovereign United Arab Emirates.',
    ripple: 'Transformed seven coastal emirates into a stable, fast-growing global hub of trade, aviation, and renewable investment.',
    causeEventId: 'dom-uae-3',
    rippleEventId: 'dom-uae-5'
  },
  dailyLife: {
    persona: 'High School Student Watching the Flag Raising in Dubai (1971)',
    scene: 'Warm winter sun illuminates whitewashed arches along Jumeirah Beach as elders embrace and the new red-green-white-and-black flag rises above Union House.',
    tools: 'Fountain pen, transistor radio & hand-stitched Union flag',
    food: 'Spiced chicken machboos, sweet vermicelli balaleet & saffron tea',
    hope: 'Becoming the first generation in your family to attend a brand-new Emirati university'
  }
};

window.CHRONO_EVENT_LENSES['dom-uae-5'] = {
  causalChain: {
    cause: 'Seeking to diversify beyond oil into space engineering and inspire Arab youth, the UAE committed to a high-risk interplanetary science mission.',
    turningPoint: 'In February 2021, the Emirati-built Hope Probe successfully entered Martian orbit, marking the Arab world’s first mission to another planet.',
    ripple: 'Created a thriving domestic aerospace workforce and shared open Martian weather data with scientists worldwide.',
    causeEventId: 'dom-uae-4',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Mission Ground-Station Engineer in Abu Dhabi & Dubai (2021)',
    scene: 'Engineers hold their breath watching orbital-burn graphs glow green across control room walls before erupting into cheers as "Hope" locks safely into Mars orbit.',
    tools: 'Deep-space telemetry console, orbital trajectory tablet & mission patch',
    food: 'Date-syrup luqaimat dumplings, shawarma wrap & hot karak tea',
    hope: 'Encouraging girls and boys across the Middle East to dream of designing spacecraft and planetary probes'
  }
};

// ---------------- IRAN (dom-iran-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-iran-1'] = {
  causalChain: {
    cause: 'Ruling the vast Achaemenid Persian Empire required a ceremonial capital displaying imperial harmony across dozens of peoples.',
    turningPoint: 'Beginning in 515 BCE, Darius the Great built Persepolis on a monumental stone terrace near Shiraz, adorned with reliefs of tribute-bearers from every satrapy.',
    ripple: 'Created an enduring masterpiece of ancient Persian engineering, subterranean stone drainage, and multicultural imperial art.',
    causeEventId: 'cyrus-cylinder',
    rippleEventId: 'dom-iran-2'
  },
  dailyLife: {
    persona: 'Limestone Relief Carver at Persepolis (515 BCE)',
    scene: 'Paid in silver coins and grain rations recorded on clay tablets, artisans from Egypt, Ionia, and Media chisel crisp lotus blossoms and processions along grand stone stairways.',
    tools: 'Bronze stone chisel, wooden mallet & Elamite clay wage tablet',
    food: 'Barley flatbread, stewed lentils with pomegranates, pistachios & yogurt',
    hope: 'Finishing the sunlit Apadana stairway in time for the spring Nowruz festival delegations'
  }
};

window.CHRONO_EVENT_LENSES['dom-iran-2'] = {
  causalChain: {
    cause: 'Drifting seasonal calendars disrupted Persian spring tax collection, farming schedules, and traditional Nowruz celebrations.',
    turningPoint: 'In 1079 CE, astronomer-poet Omar Khayyam led scholars in Isfahan to design the Jalali solar calendar, which begins each year at the spring equinox.',
    ripple: 'Gave Iran one of the most astronomically exact calendars in human history, still used for the Iranian solar year today.',
    causeEventId: 'dom-iran-1',
    rippleEventId: 'dom-iran-3'
  },
  dailyLife: {
    persona: 'Observatory Apprentice Measuring Noon Shadows in Nishapur (1079)',
    scene: 'Under crisp Khorasan skies, you record the exact angle of the spring equinox sun through a towering brick sextant slit while Khayyam scribbles algebraic fractions beside oil lamps.',
    tools: 'Brass astrolabe, graduated sighting quadrant & reed pen',
    food: 'Saffron rice with barberries, roasted lamb & chilled mint-vinegar sekanjabin',
    hope: 'Locking the spring New Year permanently to the exact astronomical moment of the vernal equinox'
  }
};

window.CHRONO_EVENT_LENSES['dom-iran-3'] = {
  causalChain: {
    cause: 'Safavid Shah Abbas I wanted a safer central capital equipped with grand public plazas, silk workshops, and international trade routes.',
    turningPoint: 'Moving the capital to Isfahan in 1598 launched an architectural renaissance of turquoise-tiled mosques, arched bridges, and tree-lined boulevards.',
    ripple: 'Made Isfahan a jewel of Islamic urban planning and Persian miniature painting, earning the proverb "Isfahan is half the world."',
    causeEventId: 'dom-iran-2',
    rippleEventId: 'dom-iran-4'
  },
  dailyLife: {
    persona: 'Bridge-Builder & Silk Apprentice in Isfahan (1598)',
    scene: 'Masons raise graceful stone arches over the Zayandeh River while Armenian, Persian, and Venetian merchants unpack colorful brocades around vast Naqsh-e Jahan Square.',
    tools: 'Brass plumb bob, glazed cobalt tiles & silk pattern book',
    food: 'Herb-stuffed stew (ghormeh sabzi), sangak flatbread & rosewater ice',
    hope: 'Turning wide irrigated gardens and shaded bazaars into a thriving haven for artists and merchants'
  }
};

window.CHRONO_EVENT_LENSES['dom-iran-4'] = {
  causalChain: {
    cause: 'Royal debt, foreign concessions, and arbitrary rule sparked broad demands from merchants, clergy, and intellectuals for constitutional limits on power.',
    turningPoint: 'Mass peaceful protests in Tehran forced the Qajar Shah in 1906 to sign Iran’s first Constitution and convene an elected parliament (Majlis).',
    ripple: 'Gave Iran its first parliament and constitution, one of the earliest in the Middle East, and inspired hopes for democracy across the region.',
    causeEventId: 'dom-iran-3',
    rippleEventId: 'dom-iran-5'
  },
  dailyLife: {
    persona: 'Teahouse Reader & Bazaar Apprentice in Tehran (1906)',
    scene: 'Shopkeepers shutter their stalls in peaceful solidarity while crowds camp in garden courtyards drinking samovar tea and reading newly printed constitutional charters aloud.',
    tools: 'Pocket constitution pamphlet, brass samovar & quill pen',
    food: 'Warm barbari flatbread, feta cheese with walnuts & steaming black tea',
    hope: 'Seeing fair courts and elected lawmakers replace unchecked royal decrees'
  }
};

window.CHRONO_EVENT_LENSES['dom-iran-5'] = {
  causalChain: {
    cause: 'The 1908 discovery of oil in southwestern Iran required a massive tidewater refinery to process crude for global steamships.',
    turningPoint: 'Commissioned in 1912 on the Shatt al-Arab, the Abadan Refinery grew into the world’s largest oil plant—and the heart of Iran’s 1951 nationalization movement.',
    ripple: 'Placed energy sovereignty at the center of modern Iranian politics and global Middle Eastern diplomacy.',
    causeEventId: 'dom-iran-4',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Pipefitter Apprentice at Abadan Refinery (1912)',
    scene: 'Silver distillation towers shimmer beside palm-lined riverbanks while tankers dock along mudflats and Iranian workers learn modern industrial mechanics.',
    tools: 'Heavy pipe wrench, brass pressure valve & canvas sun helmet',
    food: 'Tamarind-spiced Gulf fish stew, steamed rice & chilled lime sherbet',
    hope: 'Seeing Iran’s natural wealth build schools, clinics, and dignity for local working families'
  }
};

// ---------------- IRAQ (dom-iraq-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-iraq-1'] = {
  causalChain: {
    cause: 'Assyrian King Ashurbanipal sought to collect every known medical, astronomical, legal, and literary work across Mesopotamia before tablets vanished.',
    turningPoint: 'Around 650 BCE at Nineveh (near Mosul), royal scribes cataloged over 30,000 baked clay cuneiform tablets in a library sorted by subject, one of the oldest that we know.',
    ripple: 'Preserved the Epic of Gilgamesh, ancient astronomy, and dictionaries that later unlocked Mesopotamian history for modern scholars.',
    causeEventId: null,
    rippleEventId: 'dom-iraq-2'
  },
  dailyLife: {
    persona: 'Junior Cuneiform Scribe at Nineveh Palace (c. 650 BCE)',
    scene: 'In sunlit clay-brick halls overlooking the Tigris, you press wedge-shaped reed marks into damp clay tablets and stamp library ownership tags before firing them in kilns.',
    tools: 'Triangular reed stylus, damp river clay tablet & wooden shelving tag',
    food: 'Barley flatbread, roasted sesame seeds, dates & fermented barley beer',
    hope: 'Copying the ancient flood tablets cleanly without smudging a single wedge sign'
  }
};

window.CHRONO_EVENT_LENSES['dom-iraq-2'] = {
  causalChain: {
    cause: 'Neo-Babylonian rulers rebuilt Babylon as an awe-inspiring imperial metropolis showcasing mathematics, astronomy, and monumental engineering.',
    turningPoint: 'Around 575 BCE, Nebuchadnezzar II erected the cobalt-blue glazed Ishtar Gate and Processional Way adorned with molded dragons and bulls.',
    ripple: 'Defined urban monumental art in antiquity and left dazzling glazed architecture admired in museums worldwide.',
    causeEventId: 'dom-iraq-1',
    rippleEventId: 'cyrus-cylinder'
  },
  dailyLife: {
    persona: 'Glazed-Brick Kiln Worker in Babylon (c. 575 BCE)',
    scene: 'Along the Euphrates canal, artisans brush luminous lapis-blue mineral glaze onto molded brick lions while astronomer-priests climb nearby ziggurat steps at dusk.',
    tools: 'Wooden brick mold, copper-blue mineral glaze & clay kiln scoop',
    food: 'Date syrup cakes, Euphrates catfish, garlic leeks & flatbread',
    hope: 'Watching festival crowds march proudly beneath the gleaming blue archway at spring New Year'
  }
};

window.CHRONO_EVENT_LENSES['dom-iraq-3'] = {
  causalChain: {
    cause: 'Abbasid Baghdad’s booming economy demanded a deep maritime gateway linking Mesopotamia’s rivers to the Indian Ocean.',
    turningPoint: 'By c. 765 CE, Basra flourished on the Shatt al-Arab estuary as a cosmopolitan port connecting Arab dhows to India, East Africa, and Tang China.',
    ripple: 'Birthed legendary Sinbad-era seafaring tales, Arabic grammar scholarship, and thriving intercontinental trade.',
    causeEventId: 'dom-iraq-2',
    rippleEventId: 'dom-iraq-4'
  },
  dailyLife: {
    persona: 'Date-Packer & Harbor Scribe in Abbasid Basra (c. 765)',
    scene: 'Tidal canals weave through endless emerald date groves as sewn-plank ships unload Chinese celadon bowls, Malabar pepper, and East African timber at busy stone quays.',
    tools: 'Woven palm-frond date crate, reed pen & ivory seal',
    food: 'Spiced river fish, stuffed dates with walnuts, sesame bread & cool pomegranate juice',
    hope: 'Joining a merchant convoy bound down the Gulf toward monsoon ports in India'
  }
};

window.CHRONO_EVENT_LENSES['dom-iraq-4'] = {
  causalChain: {
    cause: 'Abbasid scholars needed practical mathematical methods for inheritance law, land surveying, astronomy, and trade across a vast empire.',
    turningPoint: 'Around 830 CE at Baghdad’s House of Wisdom, Muhammad ibn Musa al-Khwarizmi fused Greek geometry and Indian numerals in his foundational treatise on algebra.',
    ripple: 'Gave the world both the word "algebra" (al-jabr) and "algorithm" (from his Latinized name), powering all modern science and computing.',
    causeEventId: 'dom-iraq-3',
    rippleEventId: 'dom-iraq-5'
  },
  dailyLife: {
    persona: 'Paper-Shop Apprentice beside the House of Wisdom, Baghdad (c. 830)',
    scene: 'Inside cool courtyard arcades beside the Tigris, scholars trace unknown-quantity equations on erasable dust boards while translators turn Greek astronomy into crisp Arabic.',
    tools: 'Sand-covered calculating dust board (takht), brass compass & rag-paper quire',
    food: 'Chickpea stew with lamb, warm tannour bread, figs & mint tea',
    hope: 'Mastering Indian zero and place-value calculation so merchants balance ledgers in half the time'
  }
};

window.CHRONO_EVENT_LENSES['dom-iraq-5'] = {
  causalChain: {
    cause: 'Direct British Mandate administration after World War I frustrated Iraqi hopes for self-rule promised during the collapse of Ottoman control.',
    turningPoint: 'In summer 1920, towns, tribes, and religious leaders across Najaf, Karbala, and the Euphrates united in the Great Iraqi Revolution.',
    ripple: 'Forced Britain to end direct Mandate administration, leading to Iraq’s constitutional monarchy and League of Nations independence in 1932.',
    causeEventId: 'world-war-1',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Young Messenger & Tea-Server in Najaf (1920)',
    scene: 'Under fierce July sun along Euphrates palm groves, poets recite patriotic verses in courtyard gatherings where Sunni and Shia neighbors pledge unity for an independent Iraq.',
    tools: 'Hand-printed broadsheet, copper coffee pot & canvas messenger bag',
    food: 'Stewed okra over rice, warm flatbread, dates & sweet cardamom black tea',
    hope: 'Seeing Iraqis govern their own courts, schools, and rivers without foreign rule'
  }
};

// ---------------- PALESTINE (dom-pal-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-pal-1'] = {
  causalChain: {
    cause: 'Mediterranean temples and households prized Arabian frankincense and myrrh, requiring a fortified port at the end of the desert caravan trail.',
    turningPoint: 'By 332 BCE Gaza was already a rich port where Arabian incense reached the Mediterranean. In the next centuries the Nabataeans built up their own road across the Negev desert.',
    ripple: 'Connected southern Arabia and East Africa directly to Greek, Egyptian, and Roman maritime commerce for centuries.',
    causeEventId: null,
    rippleEventId: 'dom-pal-2'
  },
  dailyLife: {
    persona: 'Incense Weigher’s Apprentice at Gaza Port (c. 332 BCE)',
    scene: 'Bells jingle on tired pack camels arriving at stone warehouses fragrant with resinous frankincense and myrrh ready to load onto Greek merchant galleys.',
    tools: 'Bronze balance scale, clay amphora seal & Phoenician-Greek tally ostracon',
    food: 'Barley flatbread, grilled sea mullet, olives & pressed fig cakes',
    hope: 'Keeping the caravan route peaceful so ships and desert traders prosper together'
  }
};

window.CHRONO_EVENT_LENSES['dom-pal-2'] = {
  causalChain: {
    cause: 'Below-sea-level Jericho baked in desert heat despite rich natural springs nearby that needed channeling to sustain orchards.',
    turningPoint: 'Around 50 BCE, ancient engineers built stone-arched aqueducts carrying water from Wadi Qelt and Ein es-Sultan springs into Jericho’s fields.',
    ripple: 'Turned the ancient oasis into a lush producer of dates, balsam perfume, and winter crops famed across the Mediterranean.',
    causeEventId: 'dom-pal-1',
    rippleEventId: 'dom-pal-3'
  },
  dailyLife: {
    persona: 'Orchard Gatekeeper along a Jericho Aqueduct (c. 50 BCE)',
    scene: 'Cool clear spring water rushes along lime-plastered stone channels past palm groves and fragrant balsam shrubs thriving beneath red desert cliffs.',
    tools: 'Wooden sluice paddle, lime-mortar trowel & woven date basket',
    food: 'Sweet Jericho dates, fresh flatbread with olive oil & roasted almonds',
    hope: 'Keeping plaster aqueduct linings watertight so palms flourish through scorching summer months'
  }
};

window.CHRONO_EVENT_LENSES['dom-pal-3'] = {
  causalChain: {
    cause: 'Early Umayyad rulers sought a radiant architectural landmark crowning Jerusalem’s sacred plateau and welcoming diverse craft traditions.',
    turningPoint: 'Completed in 691 CE under Caliph Abd al-Malik, the octagonal Dome of the Rock fused Byzantine mosaic art with geometric symmetry and Arabic calligraphy.',
    ripple: 'Stood as an iconic landmark of Jerusalem’s skyline and one of the earliest masterpieces of Islamic architecture.',
    causeEventId: 'dom-pal-2',
    rippleEventId: 'dom-pal-4'
  },
  dailyLife: {
    persona: 'Mosaic Glass-Setter’s Apprentice in Jerusalem (691)',
    scene: 'Golden and emerald glass tesserae shimmer in angled morning sunlight as artisans press tiny jewel-like cubes into wet plaster high inside the octagonal drum.',
    tools: 'Iron mosaic nippers, plaster trowel & wooden scaffolding rope',
    food: 'Sesame ka’ak bread rings, chickpeas, olives & sage-infused tea',
    hope: 'Setting every gilded tile at a slight angle so candlelight makes the dome glow like stars'
  }
};

window.CHRONO_EVENT_LENSES['dom-pal-4'] = {
  causalChain: {
    cause: 'European textile booms created fierce demand for high-quality Levantine raw cotton, if farmers had safe ports and fair local security.',
    turningPoint: 'Around 1750, Galilean leader Zahir al-Umar fortified Acre and revitalized cotton trade, linking northern Palestinian villages directly with Marseille merchants.',
    ripple: 'Turned Acre into a flourishing walled port and fostered multi-confessional coexistence across Galilee.',
    causeEventId: 'dom-pal-3',
    rippleEventId: 'dom-pal-5'
  },
  dailyLife: {
    persona: 'Cotton Ginning Helper in Acre Bazaar (c. 1750)',
    scene: 'White bales of Galilean cotton stack beneath vaulted Crusader-era stone arches while French captains count silver coins beside olive-oil soap workshops.',
    tools: 'Wooden roller cotton gin, iron bale hook & brass coin scale',
    food: 'Spiced baked fish with tahini, warm taboon bread & mint tea',
    hope: 'Seeing steady harvests and safe coastal walls bring prosperity to hillside farming families'
  }
};

window.CHRONO_EVENT_LENSES['dom-pal-5'] = {
  causalChain: {
    cause: 'Decades of statelessness and the 1993 Oslo Accords opened a framework for Palestinian civil administration in parts of the West Bank and Gaza.',
    turningPoint: 'In 1994, the Palestinian Authority began civil self-governance in Ramallah and Gaza, establishing public schools, clinics, ministries, and elections.',
    ripple: 'Built enduring educational and civic institutions even amid unresolved political conflict.',
    causeEventId: 'dom-pal-4',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Printing-Shop Technician Preparing Schoolbooks in Ramallah (1994)',
    scene: 'Stacks of freshly printed Arabic geography and science textbooks roll off presses as families gather in limestone neighborhoods hopeful for peaceful self-rule.',
    tools: 'Offset press plates, fountain pen & school curriculum binders',
    food: 'Baked chicken musakhan with sumac and onions, hummus & cardamom coffee',
    hope: 'Giving every child steady schools, clinics, and open roads toward a peaceful future'
  }
};

// ---------------- EGYPT (dom-egypt-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-egypt-1'] = {
  causalChain: {
    cause: 'Alexandria’s scholars noticed travelers reporting that noon summer solstice sunlight reached the bottom of a deep well in Syene while casting shadows north in Alexandria.',
    turningPoint: 'Around 240 BCE, Chief Librarian Eratosthenes measured the shadow angle in Alexandria and used geometry to calculate Earth’s circumference within a few percent.',
    ripple: 'Proved human reason and simple observation could measure an entire planet accurately without leaving the Mediterranean.',
    causeEventId: 'euclid-elements',
    rippleEventId: 'dom-egypt-2'
  },
  dailyLife: {
    persona: 'Junior Geographer & Scroll Copyist in Alexandria (c. 240 BCE)',
    scene: 'Beneath cool marble colonnades beside the Great Harbor, you hold a bronze plumb bob over a hemispherical sundial bowl (skaphe) while Eratosthenes sketches parallel sun rays.',
    tools: 'Bronze sundial bowl, graduated sighting rod & papyrus geometry roll',
    food: 'Warm emmer bread, stewed fava beans, salted mullet & honeyed figs',
    hope: 'Hiring royal road-surveyors (bematists) to pace off the exact distance south to Syene'
  }
};

window.CHRONO_EVENT_LENSES['dom-egypt-2'] = {
  causalChain: {
    cause: 'For over 1,400 years after ancient temples closed, no one on Earth could read Egyptian hieroglyphs—leaving three millennia of history silent.',
    turningPoint: 'Unearthed at Rashid (Rosetta) in 1799, a trilingual granite decree inscribed in Hieroglyphs, Demotic, and Greek gave Jean-François Champollion the key to crack the script in 1822.',
    ripple: 'Unlocked 3,000 years of Egyptian literature, science, royal letters, and everyday life, birthing modern Egyptology.',
    causeEventId: 'dom-egypt-1',
    rippleEventId: 'dom-egypt-3'
  },
  dailyLife: {
    persona: 'Canal Mason’s Helper at Rashid Fort (1799)',
    scene: 'Shovels strike an unexpected slab of dark granodiorite buried in an old fortress wall near the Nile mouth, revealing three distinct bands of finely carved ancient lettering.',
    tools: 'Iron digging mattock, wooden pry lever & canvas dust cloth',
    food: 'Lentil soup, crusty baladi flatbread, white cheese & mint tea',
    hope: 'Seeing scholars finally decode the voices of ancient pharaohs and ordinary scribes alike'
  }
};

window.CHRONO_EVENT_LENSES['dom-egypt-3'] = {
  causalChain: {
    cause: 'European and Asian steamships faced a grueling 10,000-kilometer detour around southern Africa to trade between the Mediterranean and Indian Ocean.',
    turningPoint: 'Opened in 1869 across the Isthmus of Suez at Ismailia, the 164-kilometer sea-level Suez Canal joined the Mediterranean and Red Seas directly.',
    ripple: 'Transformed global maritime trade routes forever and placed Egypt at the strategic crossroads of world commerce.',
    causeEventId: 'dom-egypt-2',
    rippleEventId: 'dom-egypt-4'
  },
  dailyLife: {
    persona: 'Canal Tugboat Deckhand at Ismailia (1869)',
    scene: 'Flags flutter across desert dunes turned into lakeside boulevards as illuminated royal yachts glide southward between sunlit sandbanks toward the Red Sea.',
    tools: 'Heavy hemp mooring hawser, brass signal whistle & sun turban',
    food: 'Stewed fava ful with lemon, sesame tahini, warm pita & sweet mint tea',
    hope: 'Making Egyptian ports vibrant hubs of engineering and maritime skill'
  }
};

window.CHRONO_EVENT_LENSES['dom-egypt-4'] = {
  causalChain: {
    cause: 'Widespread anger over royal corruption, stark inequality, and lingering British military influence boiled over after the 1952 Free Officers Revolution.',
    turningPoint: 'On June 18, 1953 in Cairo, Egypt abolished the monarchy and proclaimed itself a sovereign Republic.',
    ripple: 'Launched land reform, expanded public universities, and inspired anti-colonial independence movements across Africa and the Arab world.',
    causeEventId: 'dom-egypt-3',
    rippleEventId: 'dom-egypt-5'
  },
  dailyLife: {
    persona: 'University Student & Radio Listener near Tahrir Square, Cairo (1953)',
    scene: 'Cairenes lean from wrought-iron balconies cheering brass military bands while loudspeakers announce the end of the monarchy and promise free public schools for every village.',
    tools: 'Fountain pen, student notebooks & tabletop tube radio',
    food: 'Crispy ta’ameya falafel, warm baladi bread & glass-cup hibiscus tea',
    hope: 'Seeing ordinary Egyptian farmers and engineers shape their own country’s destiny'
  }
};

window.CHRONO_EVENT_LENSES['dom-egypt-5'] = {
  causalChain: {
    cause: 'Unpredictable Nile floods either drowned Egyptian harvests or left fields parched in drought years while growing towns needed electricity.',
    turningPoint: 'Completed across the Nile at Aswan in 1970, the monumental Aswan High Dam created Lake Nasser, taming floods and generating hydroelectric power.',
    ripple: 'Ended catastrophic Nile droughts, enabled multiple harvests per year, and powered rural electrification across Egypt.',
    causeEventId: 'dom-egypt-4',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Turbine Control Apprentice at Aswan High Dam (1970)',
    scene: 'Cool spray rises off granite cliffs beneath soaring power pylons as Lake Nasser fills behind the rock-fill wall and twelve giant turbines hum steadily.',
    tools: 'Voltage meter, hard hat & turbine logbook',
    food: 'Nubian spiced lentil stew, warm sun-baked bread & sweet black tea',
    hope: 'Bringing steady electric pumps and lights to every Delta and Upper Egyptian village'
  }
};

// ---------------- TURKEY (dom-tur-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-tur-1'] = {
  causalChain: {
    cause: 'Cosmopolitan Ionian ports exchanged Egyptian geometry and Babylonian star tables, prompting thinkers to look beyond mythic tales for causes.',
    turningPoint: 'Around 585 BCE in Miletus, Thales proposed that natural phenomena follow rational physical principles—reportedly predicting a solar eclipse.',
    ripple: 'Sparked the Ionian philosophical revolution that laid the foundations for Western natural science and deductive geometry.',
    causeEventId: null,
    rippleEventId: 'athens-democracy'
  },
  dailyLife: {
    persona: 'Harbor Apprentice & Listener in Miletus (c. 585 BCE)',
    scene: 'In sunlit marble porticoes smelling of olive pressings and Aegean brine, Thales demonstrates how to measure a distant ship’s distance using simple similar triangles.',
    tools: 'Wax writing tablet, bronze sighting rod & magnetic lodestone sample',
    food: 'Grilled Aegean sardines, barley bread, figs & olive-brined cheese',
    hope: 'Understanding hidden patterns in stars, triangles, and amber static without fear of omens'
  }
};

window.CHRONO_EVENT_LENSES['dom-tur-2'] = {
  causalChain: {
    cause: 'Turbulent Mongol invasions and sectarian strife drove scholars and families across Central Asia and Iran into peaceful Seljuk Konya.',
    turningPoint: 'Working in Konya until 1273, mystic poet Jalal ad-Din Rumi composed the Masnavi and lyrical verses celebrating compassion, music, and spiritual unity.',
    ripple: 'Inspired Mevlevi cultural heritage and made Rumi one of the most widely read poets across languages eight centuries later.',
    causeEventId: 'dom-tur-1',
    rippleEventId: 'ottoman-founding'
  },
  dailyLife: {
    persona: 'Reed-Flute (Ney) Maker & Calligraphy Student in Konya (1273)',
    scene: 'Whirling robes turn gently to reed-flute music in sunlit courtyards while Persian and Turkish merchants copy Rumi’s couplets into leather-bound notebooks.',
    tools: 'Seasoned Anatolian reed flute, reed calligraphy pen & copper inkpot',
    food: 'Thin minced-lamb flatbread (etli ekmek), sheep yogurt & rose sherbet',
    hope: 'Carrying gentle tolerance and poetry into everyday neighborhood disputes'
  }
};

window.CHRONO_EVENT_LENSES['dom-tur-3'] = {
  causalChain: {
    cause: 'Strategic control of the narrow Bosphorus strait meant uniting Ottoman territories across Anatolia and the Balkans under one imperial capital.',
    turningPoint: 'In May 1453, 21-year-old Sultan Mehmed II captured Constantinople, transforming it into Istanbul—the cosmopolitan Ottoman capital.',
    ripple: 'Opened the Ottoman golden age of dome architecture, global diplomacy, and spurred European voyages seeking alternate spice routes.',
    causeEventId: 'ottoman-founding',
    rippleEventId: 'dom-tur-4'
  },
  dailyLife: {
    persona: 'Bazaar Carpenter Rebuilding Istanbul’s Covered Market (1453)',
    scene: 'Hammering rings through bustling alleys below the converted Hagia Sophia as artisans from Bursa, Thessaloniki, and Trabzon settle in to rebuild aqueducts and vaulted shops.',
    tools: 'Adze, chalk snap-line & walnut timber planes',
    food: 'Simit sesame ring, roasted lamb, yogurt soup & pomegranate juice',
    hope: 'Watching crowded ferries cross the Golden Horn again in lasting civic peace'
  }
};

window.CHRONO_EVENT_LENSES['dom-tur-4'] = {
  causalChain: {
    cause: 'Raw Persian silk traveling west along caravan trails needed a secure marketplace where weavers, dyers, and Italian buyers could trade reliably.',
    turningPoint: 'Built in 1491 in Bursa, the grand two-story Koza Han (Silk Cocoon Caravanserai) anchored the Ottoman silk trade with Europe.',
    ripple: 'Kept Bursa renowned for luxury silk brocades and fostered thriving urban merchant guilds and early Ottoman coffee culture.',
    causeEventId: 'dom-tur-3',
    rippleEventId: 'suleiman-ottoman'
  },
  dailyLife: {
    persona: 'Silk Cocoon Weigher inside Koza Han Courtyard, Bursa (1491)',
    scene: 'Under vaulted brick arches surrounding an octagonal stone fountain, silk merchants untie plump white cocoon sacks while tailors bargain for crimson velvet bolts.',
    tools: 'Brass cocoon balance, wooden bolt-yardstick & mulberry leaf basket',
    food: 'Chestnut candy, roasted lamb over flatbread (İskender), ayran yogurt drink & tea',
    hope: 'Selling fine Bursa silk brocade to merchants bound for Venice and Vienna'
  }
};

window.CHRONO_EVENT_LENSES['dom-tur-5'] = {
  causalChain: {
    cause: 'After the collapse of the Ottoman Empire in World War I, Turkish citizens fought a War of Independence to preserve national sovereignty.',
    turningPoint: 'On October 29, 1923 in Ankara, Mustafa Kemal Atatürk proclaimed the Republic of Turkey—launching secular courts, public schools, women’s rights, and alphabet reform.',
    ripple: 'Transformed an Anatolian rail town into a modern capital and reshaped Turkey as a parliamentary republic.',
    causeEventId: 'world-war-1',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Young Typesetter in New Republic Ankara (1923)',
    scene: 'Flags flutter across dusty hillside boulevards around the first Grand National Assembly as citizens cheer the midnight 101-gun salute heralding the Republic.',
    tools: 'Printing composing stick, pocket watch & wool kalpak cap',
    food: 'Red lentil soup, warm flatbread, white brined cheese & hot black tea',
    hope: 'Building modern railways, factories, and universal schools across every Anatolian province'
  }
};

// ---------------- UNITED STATES (dom-us-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-us-1'] = {
  causalChain: {
    cause: 'Under the weak Articles of Confederation after independence, the young United States lacked power to tax, regulate interstate trade, or resolve state disputes.',
    turningPoint: 'In summer 1787 in Philadelphia, fifty-five delegates drafted the U.S. Constitution, creating a federal republic with checks and balances.',
    ripple: 'Became the world’s longest-lived written national constitution and inspired constitutional democracies worldwide, even as struggles over slavery and rights persisted.',
    causeEventId: 'us-independence',
    rippleEventId: 'dom-us-2'
  },
  dailyLife: {
    persona: 'Printer’s Apprentice near Independence Hall, Philadelphia (1787)',
    scene: 'Shutters stay latched inside the State House against August heat and buzzing flies while sentries guard the doors and neighbors trade rumors along cobbled Chestnut Street.',
    tools: 'Hand-inked wooden printing press, lead type stick & leather ink balls',
    food: 'Cornmeal johnnycakes, pickled oysters, roasted apples & spruce beer',
    hope: 'Printing a clear charter of liberties soon—complete with a Bill of Rights for ordinary citizens'
  }
};

window.CHRONO_EVENT_LENSES['dom-us-2'] = {
  causalChain: {
    cause: 'Traveling between East Coast cities and California required six dangerous months by covered wagon or ocean voyage around Cape Horn.',
    turningPoint: 'On May 10, 1869 at Promontory Summit, Utah, Chinese, Irish, and American rail crews joined Union Pacific and Central Pacific tracks with a Golden Spike.',
    ripple: 'Slashed coast-to-coast travel to one week, united national markets and time zones, and reshaped the American West.',
    causeEventId: 'dom-us-1',
    rippleEventId: 'wright-brothers'
  },
  dailyLife: {
    persona: 'Chinese Track Crew Water-Carrier at Promontory Summit (1869)',
    scene: 'Under glaring high-desert sky, two steam locomotives nose gently together while telegraph wires hum overhead and weary grading crews cheer beside polished iron rails.',
    tools: 'Iron spike maul, bamboo shoulder yoke & wooden tea cask',
    food: 'Steamed rice with dried oysters and vegetables, sourdough biscuits & warm tea',
    hope: 'Seeing years of backbreaking blasting through Sierra granite connect families across the continent'
  }
};

window.CHRONO_EVENT_LENSES['dom-us-3'] = {
  causalChain: {
    cause: 'In port-city New Orleans, African rhythmic traditions, blues, church spirituals, ragtime, and Creole brass bands collided in vibrant neighborhood parades.',
    turningPoint: 'By 1917, New Orleans musicians turned improvised polyphony into the first jazz recordings, launching jazz onto the national and global stage.',
    ripple: 'Transformed 20th-century music worldwide, shaping swing, rock, hip-hop, and modern cultural expression.',
    causeEventId: null,
    rippleEventId: 'dom-us-4'
  },
  dailyLife: {
    persona: 'Teenage Brass-Band Cornet Apprentice in Tremé, New Orleans (1917)',
    scene: 'Warm evening air vibrates with syncopated snare drums and soaring clarinets from neighborhood social halls while steamboats whistle along the Mississippi levee.',
    tools: 'Polished brass cornet, spare valve oil & sheet-music street folder',
    food: 'Red beans and rice, crispy oyster po’boy sandwich & chicory coffee',
    hope: 'Saving enough tips from weekend porch gigs to buy a sleek new horn and record a 78-rpm disc'
  }
};

window.CHRONO_EVENT_LENSES['dom-us-4'] = {
  causalChain: {
    cause: 'Jim Crow segregation forced Black passengers in Montgomery to give up bus seats to white riders while enduring daily humiliation.',
    turningPoint: 'After Rosa Parks’s arrest in December 1955, Black citizens organized a disciplined 381-day bus boycott led by Dr. Martin Luther King Jr. and Jo Ann Robinson.',
    ripple: 'Won a U.S. Supreme Court ruling desegregating buses and ignited the nonviolent mass Civil Rights Movement.',
    causeEventId: 'dom-us-1',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Church Carpool Coordinator & High School Senior in Montgomery (1955)',
    scene: 'Before dawn, neighbors gather peacefully at pickup corners clutching thermos flasks, choosing sore feet and shared station wagons over segregated city buses.',
    tools: 'Mimeograph flyers, carpool dispatch clipboard & sturdy walking shoes',
    food: 'Fried chicken biscuit, collard greens & sweet iced tea',
    hope: 'Winning equal seats and full voting rights for every citizen without answering hatred with violence'
  }
};

window.CHRONO_EVENT_LENSES['dom-us-5'] = {
  causalChain: {
    cause: 'Bulky vacuum tubes and hand-soldered transistor circuits overheated and limited early computers and space guidance systems.',
    turningPoint: 'In 1959 in Palo Alto, Robert Noyce of Fairchild Semiconductor worked out how to print a whole circuit on one tiny silicon chip. His colleagues, led by Jay Last, had the first ones working in 1960.',
    ripple: 'Launched Silicon Valley and enabled microprocessors, personal computers, smartphones, and spacecraft navigation.',
    causeEventId: 'transistor-1947',
    rippleEventId: 'apollo-11'
  },
  dailyLife: {
    persona: 'Photomask Lab Assistant in Palo Alto (1959)',
    scene: 'Surrounded by blooming apricot orchards just outside Stanford, young engineers peer through binocular microscopes aligning hair-thin aluminum traces across shimmering silicon wafers.',
    tools: 'Glass photomask, wafer tweezers & binocular microscope',
    food: 'Roast beef deli sandwich, fresh Santa Clara apricots & diner coffee',
    hope: 'Shrinking room-sized computers small enough to ride inside rockets and sit on everyday desks'
  }
};

// ---------------- CANADA (dom-ca-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-ca-1'] = {
  causalChain: {
    cause: 'French fur traders and explorers needed a permanent fortified river settlement controlling access to the Great Lakes trade routes.',
    turningPoint: 'In July 1608, Samuel de Champlain built the wooden Habitation beneath Cape Diamond, founding Quebec City.',
    ripple: 'Anchored enduring French-Canadian language, law, and culture alongside complex alliances with Indigenous nations.',
    causeEventId: null,
    rippleEventId: 'dom-ca-2'
  },
  dailyLife: {
    persona: 'Young Ship’s Carpenter at Quebec Habitation (1608)',
    scene: 'Fresh pine sawdust scents the riverbank below steep cliffs as colonists raise timber storerooms and trade copper kettles with Wendat and Innu canoe parties.',
    tools: 'Broadaxe, wooden plumb level & iron auger drill',
    food: 'Salted cod, split-pea soup, roasted squash & spruce-needle tea',
    hope: 'Surviving the deep St. Lawrence winter healthy until spring supply ships return from France'
  }
};

window.CHRONO_EVENT_LENSES['dom-ca-2'] = {
  causalChain: {
    cause: 'British North American colonies faced trade barriers, U.S. Civil War tensions, and costly railway debts unless they pooled strength.',
    turningPoint: 'At the September 1864 Charlottetown Conference on Prince Edward Island, John A. Macdonald, George-Étienne Cartier, and delegates mapped out Canadian Confederation.',
    ripple: 'Paved the direct path to the 1867 British North America Act uniting Quebec, Ontario, Nova Scotia, and New Brunswick into Canada.',
    causeEventId: 'dom-ca-1',
    rippleEventId: 'canada-confederation'
  },
  dailyLife: {
    persona: 'Harbor Inn Waiter & Newspaper Reader in Charlottetown (1864)',
    scene: 'Red island soil lines quiet streets as steamer ships dock carrying frock-coated delegates, circus performers, and spirited dinner debates inside Province House.',
    tools: 'Silver serving tray, ink quill & printed conference banquet card',
    food: 'Malpeque oysters, steamed lobster, buttered oatcakes & apple cider',
    hope: 'Connecting small Maritime towns to railways and markets stretching far inland'
  }
};

window.CHRONO_EVENT_LENSES['dom-ca-3'] = {
  causalChain: {
    cause: 'British Columbia agreed to join Canada only if promised a transcontinental railway linking the Pacific coast with eastern provinces.',
    turningPoint: 'On November 7, 1885 at Craigellachie in the mountains of British Columbia, Donald Smith drove the iron Last Spike completing the Canadian Pacific Railway.',
    ripple: 'Bound Atlantic to Pacific across rugged shield and mountain ranges, transforming prairie settlement and Canadian nationhood.',
    causeEventId: 'canada-confederation',
    rippleEventId: 'dom-ca-4'
  },
  dailyLife: {
    persona: 'Surveyor’s Rod-Bearer in Eagle Pass, British Columbia (1885)',
    scene: 'Morning mist clings to towering Douglas firs while battered crews of Chinese, European, and Canadian navvies gather silently to watch the final iron spike hammered home.',
    tools: 'Surveyor’s striped rod, iron spike maul & woolen Mackinaw jacket',
    food: 'Sourdough flapjacks, bacon, baked beans & tin-mug boiled coffee',
    hope: 'Riding the first warm passenger coach eastward after years carving railbeds out of granite cliffs'
  }
};

window.CHRONO_EVENT_LENSES['dom-ca-4'] = {
  causalChain: {
    cause: 'Before 1921, children diagnosed with Type 1 diabetes faced fatal wasting within months on near-starvation diets.',
    turningPoint: 'In a hot University of Toronto attic lab in 1921, Frederick Banting, Charles Best, J.J.R. Macleod, and James Collip isolated and purified insulin.',
    ripple: 'Transformed diabetes from a death sentence into a manageable condition and saved tens of millions of lives worldwide.',
    causeEventId: null,
    rippleEventId: 'dom-ca-5'
  },
  dailyLife: {
    persona: 'Glassware Cleaner & Lab Helper at University of Toronto (1921)',
    scene: 'Through sweltering summer nights beside whirring centrifuges, you scrub flasks while Banting and Best test clear pancreatic extracts that revive limp diabetic lab dogs.',
    tools: 'Glass pipette, centrifuge tubes & hand-logged blood-sugar notebook',
    food: 'Peameal bacon sandwich, baked apple & hot tea',
    hope: 'Hearing the first frail boy in Toronto General Hospital sit up asking for dinner after his injection'
  }
};

window.CHRONO_EVENT_LENSES['dom-ca-5'] = {
  causalChain: {
    cause: 'Canada’s 1867 foundational constitutional act remained an act of the British Parliament, requiring Westminster approval for major amendments.',
    turningPoint: 'In April 1982 in Ottawa, Canada patriated its Constitution with a domestic amending formula and enacted the Charter of Rights and Freedoms.',
    ripple: 'Completed Canada’s legal sovereignty while enshrining bilingualism, equality rights, and Indigenous treaty protections.',
    causeEventId: 'dom-ca-2',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'High School Civics Student Watching on Parliament Hill, Ottawa (1982)',
    scene: 'Raindrops streak across spring umbrellas on Parliament Hill as crowds cheer Queen Elizabeth II and Prime Minister Pierre Trudeau signing the proclamation outdoors.',
    tools: 'Bilingual pocket Charter booklet, umbrella & school history notebook',
    food: 'Maple-sugar taffy, warm French-onion soup & hot chocolate',
    hope: 'Growing up under a homegrown Constitution that protects minority languages and civil rights nationwide'
  }
};

// ---------------- MEXICO (dom-mx-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-mx-1'] = {
  causalChain: {
    cause: 'Maya agriculture, sacred festivals, and calendar cycles depended on precise tracking of equinoxes and Venus appearances.',
    turningPoint: 'Around 900 CE at Chichén Itzá, Maya astronomers built the spiral-stair El Caracol observatory with stone windows aligned to Venus and sunset angles.',
    ripple: 'Showcased Mesoamerican mathematical mastery—including zero, a long calendar count and tables that stayed close to the real Venus for a century.',
    causeEventId: null,
    rippleEventId: 'dom-mx-2'
  },
  dailyLife: {
    persona: 'Apprentice Star-Recorder at Chichén Itzá (c. 900)',
    scene: 'As dusk settles over limestone plazas and cenote pools, you climb the dark winding steps of the round stone tower to mark Venus vanishing precisely through a narrow western slit.',
    tools: 'Lime-stucco sighting marker, deerskin codex & mineral-ink brush',
    food: 'Nixtamalized corn tortillas, squash seeds, black beans & foamy spiced cacao',
    hope: 'Predicting seasonal rains accurately so Yucatán maize fields flourish through dry months'
  }
};

window.CHRONO_EVENT_LENSES['dom-mx-2'] = {
  causalChain: {
    cause: 'Migrating into the Valley of Mexico with limited dry shoreline, the Mexica needed fertile farmland and defensible terrain.',
    turningPoint: 'Founded in 1325 on marshy Lake Texcoco islands, Tenochtitlan expanded through engineered chinampa garden beds, staked into the shallow lake, and grand stone causeways.',
    ripple: 'Fed over 200,000 inhabitants with up to seven harvests a year, creating one of the world’s largest 15th-century metropolises.',
    causeEventId: 'dom-mx-1',
    rippleEventId: 'dom-mx-3'
  },
  dailyLife: {
    persona: 'Young Chinampa Planter on Lake Texcoco (1325)',
    scene: 'Willow roots anchor narrow rectangular garden plots rising out of calm blue water while canoes glide silently past gleaming stucco temples and aqueduct dikes.',
    tools: 'Hardwood coa digging stick, reed dredging scoop & cedar canoe',
    food: 'Amaranth seed cakes, steamed maize tamales, lake spirulina & wild tomato salsa',
    hope: 'Raising lush harvests of maize, chilies, and bright marigolds right atop the lake'
  }
};

window.CHRONO_EVENT_LENSES['dom-mx-3'] = {
  causalChain: {
    cause: 'European and Asian empires hungered for reliable silver coinage to finance global ocean trade.',
    turningPoint: 'The massive 1546 silver strike at Zacatecas made New Spain one of the world’s great silver producers, minting silver "pieces of eight."',
    ripple: 'Circulated Mexican silver coins from Europe to Manila and Ming China, becoming the first truly global currency.',
    causeEventId: 'columbus-1492',
    rippleEventId: 'dom-mx-4'
  },
  dailyLife: {
    persona: 'Ore-Sorter & Patio-Amalgam Worker in Zacatecas (1546)',
    scene: 'Mule teams turn heavy stone arrastre mills in sunlit courtyards while silver-bearing rock from deep desert shafts is washed, smelted, and stamped into gleaming coins.',
    tools: 'Rawhide ore bucket, iron hammer & wooden mercury-mixing rake',
    food: 'Charred corn gorditas, pinto beans, chili stew & prickly-pear tuna fruit',
    hope: 'Surviving hazardous mine shafts safely and keeping silver wages for family ranchos'
  }
};

window.CHRONO_EVENT_LENSES['dom-mx-4'] = {
  causalChain: {
    cause: 'Deep inequality under Spanish colonial rule and Napoleon’s invasion of Spain sparked secret independence conspiracies across central Mexico.',
    turningPoint: 'At dawn on September 16, 1810, Father Miguel Hidalgo rang his church bell in Dolores, issuing the Grito de Dolores that ignited Mexico’s independence war.',
    ripple: 'Mobilized Indigenous, mestizo, and criollo communities across an eleven-year struggle that achieved Mexican independence in 1821.',
    causeEventId: 'dom-mx-3',
    rippleEventId: 'mexico-independence'
  },
  dailyLife: {
    persona: 'Town Potter & Bell-Ringer’s Nephew in Dolores Hidalgo (1810)',
    scene: 'In cool pre-dawn darkness, iron church bells clang urgently over tiled roofs as farmers grab machetes, slings, and banners of Guadalupe in the cobblestone atrium.',
    tools: 'Parish rope bell, potter’s clay wheel & hand-painted banner',
    food: 'Warm corn atole drink, beans, roasted chilies & sweet pan dulce',
    hope: 'Ending colonial tribute taxes and living as free, equal citizens of an independent Mexico'
  }
};

window.CHRONO_EVENT_LENSES['dom-mx-5'] = {
  causalChain: {
    cause: 'Even after independence, entrenched military and church privileges kept lands locked up and blocked equal civil law.',
    turningPoint: 'Led by Zapotec jurist Benito Juárez from Oaxaca, the 1857 Constitution and Reform Laws separated church and state and established civil equality.',
    ripple: 'Overcame foreign French intervention to forge modern Mexico’s secular, constitutional republican tradition.',
    causeEventId: 'mexico-independence',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Law Clerk’s Assistant in Oaxaca City (1857)',
    scene: 'Beneath jacaranda trees in stone courtyards, young clerks bind copies of the new 1857 Constitution while Zapotec market vendors trade woven textiles and fresh coffee.',
    tools: 'Fountain nib pen, bound civil registry ledger & linen coat',
    food: 'Oaxacan black mole over chicken, tlayuda crisp tortilla & spiced hot chocolate',
    hope: 'Seeing public secular schools reach mountain villages so every child learns like Juárez did'
  }
};

// ---------------- CUBA (dom-cuba-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-cuba-1'] = {
  causalChain: {
    cause: 'After Haiti’s 1791 revolution ended Saint-Domingue’s sugar dominance, global prices surged and planters poured capital into Cuba.',
    turningPoint: 'By c. 1795, Trinidad’s nearby Valley of the Sugar Mills boomed with water- and ox-driven cane mills and Cuba was on its way to becoming the world’s top sugar producer, which it was by about 1830.',
    ripple: 'Built dazzling colonial fortunes at the tragic cost of massive enslaved African labor, transforming Cuban music, culture, and demography.',
    causeEventId: null,
    rippleEventId: 'dom-cuba-2'
  },
  dailyLife: {
    persona: 'Cooper’s Apprentice Making Molasses Barrels near Trinidad (c. 1795)',
    scene: 'Sweet boiled cane juice steams from stone boiling houses across green hills while ox-carts creak toward cobblestone ports and watchtowers overlook sweeping cane fields.',
    tools: 'Iron barrel hoop driver, wooden stave plane & machete',
    food: 'Boiled malanga root, black beans, rice & fresh sugarcane juice',
    hope: 'Enduring grueling harvest months and dreaming of freedom and dignity beyond the mill gates'
  }
};

window.CHRONO_EVENT_LENSES['dom-cuba-2'] = {
  causalChain: {
    cause: 'Heavy Spanish colonial taxation, lack of representation, and the injustice of slavery pushed eastern Cubans toward revolution.',
    turningPoint: 'On October 10, 1868 near Bayamo, Carlos Manuel de Céspedes freed his enslaved workers, rang the sugar-mill bell, and launched Cuba’s Ten Years’ War.',
    ripple: 'Forged shared Cuban national identity uniting formerly enslaved fighters and creole patriots toward eventual abolition and independence.',
    causeEventId: 'dom-cuba-1',
    rippleEventId: 'dom-cuba-3'
  },
  dailyLife: {
    persona: 'Young Bugler & Courier near Bayamo (1868)',
    scene: 'Beneath royal palms along the Cauto plain, freed workers and small farmers hoist the newly stitched independence banner while church bells celebrate the liberated town of Bayamo.',
    tools: 'Brass bugle, woven straw hat & machete',
    food: 'Roasted pork, cassava bread (casabe), plantains & dark Cuban coffee',
    hope: 'Winning both freedom from Spain and complete abolition of slavery across every Cuban province'
  }
};

window.CHRONO_EVENT_LENSES['dom-cuba-3'] = {
  causalChain: {
    cause: 'Devastating outbreaks of yellow fever paralyzed tropical ports and baffled doctors who blamed foul night air or dirty clothes.',
    turningPoint: 'In August 1881 in Havana, physician Carlos J. Finlay argued that Aedes aegypti mosquitoes carry yellow fever from person to person. His first tests did not settle the question.',
    ripple: 'Once confirmed in 1900, Finlay’s discovery eradicated yellow fever in Havana, enabled construction of the Panama Canal, and saved millions across the tropics.',
    causeEventId: null,
    rippleEventId: 'dom-cuba-4'
  },
  dailyLife: {
    persona: 'Clinical Specimen Recorder in Havana (1881)',
    scene: 'Inside shaded colonial offices overlooking breezy Malecón sea spray, you sketch wing patterns of captive striped mosquitoes while skeptical physicians debate Finlay’s charts.',
    tools: 'Glass mosquito vial, fine insect pins & brass microscope',
    food: 'Stewed shredded beef (ropa vieja), black beans, sweet plantains & cortado coffee',
    hope: 'Convincing international medical boards so tropical cities stop losing thousands every summer'
  }
};

window.CHRONO_EVENT_LENSES['dom-cuba-4'] = {
  causalChain: {
    cause: 'Widespread poverty, rural neglect, and Fulgencio Batista’s authoritarian dictatorship fueled armed rebellion from the Sierra Maestra.',
    turningPoint: 'On January 1, 1959 in Santiago de Cuba, Fidel Castro proclaimed the triumph of the Cuban Revolution after Batista fled the island.',
    ripple: 'Ended U.S.-backed dictatorship, launched sweeping land and literacy reforms, and placed Cuba at the center of Cold War geopolitics.',
    causeEventId: 'dom-cuba-2',
    rippleEventId: 'dom-cuba-5'
  },
  dailyLife: {
    persona: 'Radio Technician & Crowd Member at Céspedes Park, Santiago de Cuba (1959)',
    scene: 'Red-and-black flags wave across crowded balconies overlooking cobbled plazas while church bells ring and crowds cheer speeches promising rural clinics and schools.',
    tools: 'Microphone cable reel, portable radio & revolutionary armband',
    food: 'Moros y cristianos rice and beans, fried yuca & sweet espresso',
    hope: 'Seeing electricity, doctors, and clean drinking water reach remote mountain villages'
  }
};

window.CHRONO_EVENT_LENSES['dom-cuba-5'] = {
  causalChain: {
    cause: 'In 1959, nearly a quarter of Cuba’s population—and far more in rural provinces—could not read or write.',
    turningPoint: 'In 1961, about 250,000 volunteers (some 100,000 of them teenagers) traveled to farms and villages in provinces like Camagüey, teaching 707,000 Cubans to read and write in one year.',
    ripple: 'Dropped Cuba’s illiteracy rate below 4% almost overnight and built a lasting culture of universal education and medical training.',
    causeEventId: 'dom-cuba-4',
    rippleEventId: 'cuban-missile-crisis'
  },
  dailyLife: {
    persona: '15-Year-Old Brigadista Teacher in Rural Camagüey (1961)',
    scene: 'After helping your host family harvest sugarcane by daylight, you hang a bright paraffin lantern on a palm post and guide weathered hands tracing letters on wooden slates.',
    tools: 'Kerosene lantern, "Alfabeticemos" manual & chalk slate',
    food: 'Vegetable-bean stew, boiled boniato sweet potato & roasted sugar-cane coffee',
    hope: 'Watching proud grandparents mail the first handwritten letter they ever wrote to Havana'
  }
};

// ---------------- UNITED KINGDOM (dom-uk-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-uk-1'] = {
  causalChain: {
    cause: 'Repeated Viking invasions had overrun nearly every Anglo-Saxon kingdom, pushing Wessex to the brink of collapse.',
    turningPoint: 'In 878 CE, King Alfred defeated Viking forces at Edington, built fortified burh towns, and launched English-language learning from Winchester.',
    ripple: 'Preserved Anglo-Saxon literacy and laid legal and administrative foundations for the unified Kingdom of England.',
    causeEventId: null,
    rippleEventId: 'magna-carta'
  },
  dailyLife: {
    persona: 'Scribe’s Apprentice & Town Watchman in Winchester (878)',
    scene: 'Inside stone-walled Wessex streets smelling of damp thatch and woodsmoke, monks copy laws and chronicles into Old English instead of Latin so town elders can read them aloud.',
    tools: 'Goose-quill pen, oak-gall inkhorn & ashwood watch spear',
    food: 'Coarse oat loaves, salted pork, leeks & small barley ale',
    hope: 'Keeping fortified burh gates strong so winter raids stay away from Winchester’s farms'
  }
};

window.CHRONO_EVENT_LENSES['dom-uk-2'] = {
  causalChain: {
    cause: 'Playwrights and actors needed a permanent, roomy theater outside strict city limits to reach London’s booming diverse audience.',
    turningPoint: 'In 1599, the Lord Chamberlain’s Men dismantled their old timber frame and rebuilt the open-air Globe Theatre in Southwark, staging Hamlet and Macbeth.',
    ripple: 'Created a golden age of English drama whose vocabulary and characters still shape global theater and literature.',
    causeEventId: 'dom-uk-1',
    rippleEventId: 'dom-uk-3'
  },
  dailyLife: {
    persona: 'Orange-Seller & Groundling Spectator at the Globe, London (1599)',
    scene: 'Standing shoulder-to-shoulder on crushed hazelnut shells beneath open sky, crowds gasp at trapdoor ghosts and cheer clever swordplay inches from the wooden stage.',
    tools: 'Wicker fruit basket, silver penny coins & printed playbill',
    food: 'Sweet Seville oranges, roasted hazelnuts, meat pie & cider',
    hope: 'Catching Shakespeare’s newest tragedy before rain clouds roll across the Thames'
  }
};

window.CHRONO_EVENT_LENSES['dom-uk-3'] = {
  causalChain: {
    cause: 'Following Scotland’s failed Darien colony and shared royal succession fears, English and Scottish leaders negotiated political union.',
    turningPoint: 'In 1707, the Scottish and English parliaments ratified the Acts of Union in Edinburgh and Westminster, creating the Kingdom of Great Britain.',
    ripple: 'Opened vast colonial trade to Scottish ports like Glasgow while preserving Scotland’s separate legal system, churches, and universities—fueling the Scottish Enlightenment.',
    causeEventId: 'dom-uk-2',
    rippleEventId: 'steam-engine'
  },
  dailyLife: {
    persona: 'Law Clerk’s Messenger along the Royal Mile, Edinburgh (1707)',
    scene: 'Crowds gather around stone closes beneath Edinburgh Castle debating Union pamphlets while merchants calculate how tariff-free Atlantic shipping will transform Clyde harbors.',
    tools: 'Wax-sealed parchment treaty copy, wool plaid cloak & inkpot',
    food: 'Oatmeal porridge, smoked haddock soup, crusty bannocks & ale',
    hope: 'Protecting Scots law and parish schools while opening peaceful trade across the island'
  }
};

window.CHRONO_EVENT_LENSES['dom-uk-4'] = {
  causalChain: {
    cause: 'Canal barges moved too slowly to carry booming Lancashire cotton bales and coal between Liverpool docks and Manchester mills.',
    turningPoint: 'On September 15, 1830, George Stephenson’s Rocket-powered Liverpool and Manchester Railway opened as the world’s first inter-city steam passenger line.',
    ripple: 'Proved mechanical rail speed was practical, launching global railway fever, standardized clock time, and modern mass commuting.',
    causeEventId: 'steam-engine',
    rippleEventId: 'dom-uk-5'
  },
  dailyLife: {
    persona: 'Trackside Flagman & Quarry Mason near Liverpool (1830)',
    scene: 'Cheering thousands line the deep stone cutting at Olive Mount as brass steam boilers roar past at thirty miles an hour, outrunning every carriage horse on Earth.',
    tools: 'Cast-iron rail chair, coal hammer & pocket brass watch',
    food: 'Lancashire hotpot lamb stew, crusty bread & hot sweetened tea',
    hope: 'Riding home to Manchester in ninety minutes instead of jolting all day on muddy toll roads'
  }
};

window.CHRONO_EVENT_LENSES['dom-uk-5'] = {
  causalChain: {
    cause: 'Early wartime machines like Colossus had to be rewired manually with patch cords for each new mathematical problem.',
    turningPoint: 'On June 21, 1948 at the University of Manchester, the "Manchester Baby" ran the first electronic stored-program computation from memory.',
    ripple: 'Demonstrated the stored-program computer architecture still underlying every laptop, server, and smartphone today.',
    causeEventId: 'enigma-bletchley',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Graduate Lab Wireman in Manchester (1948)',
    scene: 'Inside a brick laboratory humming with warm cathode-ray tubes, researchers watch glowing green dots march across a Williams-Kilburn memory screen after a 52-minute calculation completes.',
    tools: 'Cathode-ray memory tube, soldering gun & binary switch panel',
    food: 'Ration-era sausage and mash, buttered toast & milky tea',
    hope: 'Proving electronic memory works reliably enough to build full-scale computers for science and industry'
  }
};

// ---------------- FRANCE (dom-fr-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-fr-1'] = {
  causalChain: {
    cause: 'During the Hundred Years’ War, English forces occupied northern France and barred the uncrowned French Dauphin from sacred Reims.',
    turningPoint: 'After lifting the siege of Orléans in 1429, teenage peasant Joan of Arc escorted Charles VII through enemy territory to be crowned at Reims Cathedral.',
    ripple: 'Revived French national morale, united fractured provinces, and helped turn the tide toward France’s eventual victory.',
    causeEventId: null,
    rippleEventId: 'french-revolution'
  },
  dailyLife: {
    persona: 'Stone-Carver’s Apprentice outside Reims Cathedral (1429)',
    scene: 'Church bells thunder from twin Gothic towers as dusty banners enter the square and citizens whisper in awe at the armored farm girl standing beside the newly anointed king.',
    tools: 'Limestone mallet, wool tunic & pewter water flask',
    food: 'Coarse rye bread, onion soup, soft Brie cheese & diluted vineyard wine',
    hope: 'Seeing foreign armies withdraw so farmers across Champagne can harvest wheat in peace'
  }
};

window.CHRONO_EVENT_LENSES['dom-fr-2'] = {
  causalChain: {
    cause: 'Weaving complex brocade silk patterns required a young assistant ("drawboy") perched high above the loom manually lifting thousands of warp threads.',
    turningPoint: 'In 1804 in Lyon, Joseph-Marie Jacquard perfected an automated loom controlled by interchangeable chains of punched cardboard cards.',
    ripple: 'Transformed European textile weaving and directly inspired Charles Babbage and Ada Lovelace’s vision of programmable punched-card computers.',
    causeEventId: 'dom-fr-1',
    rippleEventId: 'dom-uk-5'
  },
  dailyLife: {
    persona: 'Silk Pattern-Card Puncher in Croix-Rousse, Lyon (1804)',
    scene: 'Clattering wooden levers overhead read rows of holes punched into stiff cardboard loops, weaving glistening floral silk ten times faster beneath tall workshop skylights.',
    tools: 'Hand card-punching press, wooden bobbin shuttle & silk thread scissors',
    food: 'Crusty sourdough bread, herb omelet, goat cheese & warm milk',
    hope: 'Turning pattern-card punching into skilled, safer work for young silk families'
  }
};

window.CHRONO_EVENT_LENSES['dom-fr-3'] = {
  causalChain: {
    cause: 'Before 1885, a bite from a rabid dog meant nearly certain, agonizing death with no known treatment.',
    turningPoint: 'In July 1885 in Paris, Louis Pasteur administered a series of weakened-virus inoculations to nine-year-old Joseph Meister, saving his life.',
    ripple: 'Crowned the germ theory of disease, spawned Pasteur Institutes worldwide, and launched modern laboratory immunology.',
    causeEventId: 'jenner-vaccine',
    rippleEventId: 'dom-fr-4'
  },
  dailyLife: {
    persona: 'Glass-Flask Washer at Pasteur’s Rue d’Ulm Lab, Paris (1885)',
    scene: 'Tension fills the quiet brick courtyard lab as Pasteur checks young Joseph’s fever chart day after day while horse-drawn omnibuses clatter down the Latin Quarter street.',
    tools: 'Sterilized glass pipette, swan-neck flask & spirit Bunsen burner',
    food: 'Warm baguette with salted butter, lentil stew & café au lait',
    hope: 'Watching the boy heal cleanly—proving laboratory vaccines can defeat terrifying incurable plagues'
  }
};

window.CHRONO_EVENT_LENSES['dom-fr-4'] = {
  causalChain: {
    cause: 'Conceived in 1939 to counter fascist propaganda at Venice’s festival, the Cannes project was halted by World War II.',
    turningPoint: 'Launched peacefully in September 1946 on the French Riviera, the first Cannes Film Festival celebrated international filmmakers from twenty-one nations.',
    ripple: 'Turned Cannes into world cinema’s premier stage for artistic freedom and postwar cultural reconnection.',
    causeEventId: 'world-war-2',
    rippleEventId: 'dom-fr-5'
  },
  dailyLife: {
    persona: 'Projectionist’s Assistant along La Croisette, Cannes (1946)',
    scene: 'Mediterranean waves sparkle past palm promenades as crews rush to finish the brand-new screening hall and splice 35-mm reels arriving from Mexico, India, and Britain.',
    tools: '35-mm film splicer, carbon-arc projector lens & velvet seat tickets',
    food: 'Chickpea socca flatbread, Provençal tomatoes with olives & espresso',
    hope: 'Seeing stories from every continent bring scarred postwar nations together in dark movie theaters'
  }
};

window.CHRONO_EVENT_LENSES['dom-fr-5'] = {
  causalChain: {
    cause: 'Single European nations lacked the capital and airline market scale to compete alone against dominant U.S. aircraft makers.',
    turningPoint: 'Founded in Toulouse in December 1970, French, German, and European partners pooled engineering into Airbus to build the wide-body twin-engine A300.',
    ripple: 'Pioneered fly-by-wire avionics and turned European cross-border industrial cooperation into a global commercial aviation leader.',
    causeEventId: 'dom-fr-4',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Junior Wind-Tunnel Technician in Toulouse (1970)',
    scene: 'Engineers speaking French, German, and English cluster around polished aluminum wing models at Blagnac airfield while giant cargo planes fly wing sections in from Hamburg.',
    tools: 'Wind-tunnel pressure probe, metric vernier caliper & bilingual blueprint roll',
    food: 'Warm croissant, duck confit with white beans & strong black coffee',
    hope: 'Proving two engines and smart European aerodynamics can beat four-engine American jets safely'
  }
};

// ---------------- GERMANY (dom-de-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-de-1'] = {
  causalChain: {
    cause: 'Centuries after Rome’s collapse, Western Europe suffered scattered handwriting scripts, scarce books, and fragmented schools.',
    turningPoint: 'Around 800 CE at Aachen, Emperor Charlemagne gathered scholars like Alcuin to standardize clear Carolingian minuscule script and cathedral schools.',
    ripple: 'Preserved classical Latin manuscripts across monasteries and formed the basis of modern lowercase European lettering.',
    causeEventId: null,
    rippleEventId: 'gutenberg-press'
  },
  dailyLife: {
    persona: 'Novice Copyist at the Palace Scriptorium, Aachen (800)',
    scene: 'Steam rises from Aachen’s warm Roman baths nearby while scribes trace crisp rounded lowercase letters onto calfskin parchment so scholars everywhere can read easily.',
    tools: 'Goose-quill pen, pumice stone scraper & bone line-ruler',
    food: 'Spelt porridge, roasted apples, smoked ham & herbal honey tea',
    hope: 'Copying clean grammar and geometry books before winter darkness shortens daylight hours'
  }
};

window.CHRONO_EVENT_LENSES['dom-de-2'] = {
  causalChain: {
    cause: 'Leipzig’s wealthy trade fairs and Lutheran church traditions created keen civic appetite for ambitious sacred and instrumental music.',
    turningPoint: 'Appointed Cantor of St. Thomas in Leipzig in 1723, Johann Sebastian Bach composed weekly cantatas, Passions, and keyboard masterworks.',
    ripple: 'Elevated polyphonic harmony to heights that reshaped Mozart, Beethoven, and modern musical composition worldwide.',
    causeEventId: 'dom-de-1',
    rippleEventId: 'dom-de-3'
  },
  dailyLife: {
    persona: 'Violin Student & Copyist in Bach’s Leipzig Household (1723)',
    scene: 'Children and apprentices sit around long oak tables copying fresh ink parts for Sunday’s brand-new cantata while street vendors call prices in Leipzig’s bustling book fair.',
    tools: 'Maple violin bow, lined music manuscript paper & pewter inkstand',
    food: 'Rye bread with butter, spiced roast goose, braised red cabbage & coffee',
    hope: 'Playing fast fugue passages cleanly in St. Thomas Church before the town councilors'
  }
};

window.CHRONO_EVENT_LENSES['dom-de-3'] = {
  causalChain: {
    cause: 'Dozens of tiny German principalities collected customs tolls at every river bridge and border, choking trade and industry.',
    turningPoint: 'In 1834, eighteen German states joined the Zollverein customs union led by Prussia, abolishing internal tariffs.',
    ripple: 'Sparked rapid railway construction, industrial coal-steel growth, and paved the economic road toward German unification.',
    causeEventId: 'dom-de-2',
    rippleEventId: 'germany-unification'
  },
  dailyLife: {
    persona: 'Wagon Freight Clerk at Frankfurt Customs Gate (1834)',
    scene: 'Wooden toll barriers swing permanently open at midnight on New Year’s Day while merchants cheer and wagons loaded with Saxon cloth roll unimpeded down cobbled roads.',
    tools: 'Brass freight scale, leather ledger & wax stamp',
    food: 'Warm soft pretzel, boiled beef with green herb sauce & apple wine',
    hope: 'Seeing one unified German rail and market network replace thirty-eight tangled toll booths'
  }
};

window.CHRONO_EVENT_LENSES['dom-de-4'] = {
  causalChain: {
    cause: 'Classical physics completely failed to explain why electrons inside atoms only emit crisp specific colors of light.',
    turningPoint: 'In 1925 in Göttingen, Max Born, Werner Heisenberg, and Pascual Jordan formulated matrix quantum mechanics, replacing orbits with mathematical probability laws.',
    ripple: 'Unlocked atomic physics, semiconductors, lasers, MRI scanners, and the entire modern electronics era.',
    causeEventId: 'einstein-relativity',
    rippleEventId: 'dom-de-5'
  },
  dailyLife: {
    persona: 'Physics Seminar Note-Taker in Göttingen (1925)',
    scene: 'Chalk dust floats in sunlit lecture halls as young twenty-somethings argue fiercely over non-commuting arrays of numbers before walking through leafy medieval ramparts for coffee.',
    tools: 'Slide rule, chalk sticks & bound graph-paper notebooks',
    food: 'Sourdough rye rolls with cheese, plum cake & roasted coffee',
    hope: 'Cracking the hidden rules inside hydrogen and helium atoms once and for all'
  }
};

window.CHRONO_EVENT_LENSES['dom-de-5'] = {
  causalChain: {
    cause: 'Uncompressed digital CD audio files were far too large to stream or store cleanly over 1990s phone lines and early chips.',
    turningPoint: 'By 1993 in Erlangen, Karlheinz Brandenburg and Fraunhofer engineers standardized MP3 psychoacoustic compression, shrinking audio files tenfold.',
    ripple: 'Transformed global music listening, digital players, and streaming audio across the internet.',
    causeEventId: 'dom-de-4',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Acoustic Listening-Test Student in Erlangen (1993)',
    scene: 'Wearing studio headphones inside a quiet engineering lab, you listen again and again to Suzanne Vega’s acapella voice testing whether subtle compressed tones sound crystal clear.',
    tools: 'Studio reference headphones, digital signal workstation & cassette deck',
    food: 'Nuremberg grilled sausages in a crusty roll, potato salad & apple spritzer',
    hope: 'Fitting an entire shelf of music albums onto a tiny digital memory chip without losing warmth'
  }
};

// ---------------- ITALY (dom-it-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-it-1'] = {
  causalChain: {
    cause: 'Fertile volcanic soil along the Bay of Naples drew thriving Roman towns close to Mount Vesuvius, whose quiet slopes hid centuries of pressure.',
    turningPoint: 'In 79 CE, Vesuvius erupted catastrophically, burying Pompeii under meters of ash and pumice in hours.',
    ripple: 'Unintentionally sealed bakeries, frescoes, graffiti, and Roman street life intact—giving modern historians an unmatched window into antiquity.',
    causeEventId: 'augustus-empire',
    rippleEventId: 'dom-it-2'
  },
  dailyLife: {
    persona: 'Bakery Apprentice near the Forum, Pompeii (79 CE)',
    scene: 'Before ash darkens the midday sun, round scored loaves bake inside brick ovens while election slogans painted in red ochre line bustling stone sidewalks outside.',
    tools: 'Wooden baker’s peel paddle, bronze weighing pan & clay oil lamp',
    food: 'Scored spelt bread, salted olives, garum-seasoned chickpeas & watered wine',
    hope: 'Escaping safely down the coastal road before roof beams buckle under falling pumice stones'
  }
};

window.CHRONO_EVENT_LENSES['dom-it-2'] = {
  causalChain: {
    cause: 'Growing medieval Italian cities needed trained jurists and administrators well-versed in rediscovered Roman civil law.',
    turningPoint: 'Teaching in Bologna began around 1088. In the next hundred years or so foreign students formed guilds, and out of them grew faculties and degrees.',
    ripple: 'Established academic autonomy, lecture halls, and the very word "universitas" copied across Europe and the world.',
    causeEventId: 'dom-it-1',
    rippleEventId: 'dom-it-3'
  },
  dailyLife: {
    persona: 'Foreign Law Student in Brick-Porticoed Bologna (1088)',
    scene: 'Under sheltering brick arcades echoing with Latin debates, students from Spain, Germany, and Tuscany pool coins to hire renowned legal masters and set strict lecture rules.',
    tools: 'Rolled parchment Digest of Roman Law, reed pen & leather book satchel',
    food: 'Hand-rolled egg pasta with meat ragù, crusty bread & red wine',
    hope: 'Completing years of legal disputation to earn a respected doctorate recognized across Christendom'
  }
};

window.CHRONO_EVENT_LENSES['dom-it-3'] = {
  causalChain: {
    cause: 'Expanding Mediterranean spice and silk trade demanded a trusted, un-debased gold coin accepted from Flanders to Cairo.',
    turningPoint: 'In 1284, Venice minted the pure 24-karat gold ducat alongside state shipyards and marine insurance contracts.',
    ripple: 'Anchored commercial banking, double-entry bookkeeping, and Venice’s maritime golden age.',
    causeEventId: 'dom-it-2',
    rippleEventId: 'renaissance-florence'
  },
  dailyLife: {
    persona: 'Mint Assayer’s Assistant near the Rialto, Venice (1284)',
    scene: 'Lanterns gleam off lagoon canals as moneychangers test shiny newly struck gold ducats on touchstones beside spice sacks arriving on armed galleys from Alexandria.',
    tools: 'Touchstone gold tester, iron coin die & double-entry parchment ledger',
    food: 'Creamy polenta with salted lagoon shrimp, sweet almond biscuits & spiced wine',
    hope: 'Keeping Venetian coins pure enough that merchants everywhere accept them on sight'
  }
};

window.CHRONO_EVENT_LENSES['dom-it-4'] = {
  causalChain: {
    cause: 'Luigi Galvani’s twitching frog-leg experiments sparked debate over whether electricity came from animal tissue or dissimilar metals.',
    turningPoint: 'In 1800 in Como, Alessandro Volta stacked alternating zinc and copper discs separated by brine-soaked cardboard to invent the electric battery.',
    ripple: 'Provided humanity’s first continuous electric current—immediately enabling electrochemistry, telegraphs, and Faraday’s breakthroughs.',
    causeEventId: null,
    rippleEventId: 'faraday-electricity'
  },
  dailyLife: {
    persona: 'Glassblower & Instrument Helper in Como (1800)',
    scene: 'On a lakeside workbench smelling of salty brine and warm brass, sparks snap steadily from the stacked column of copper and zinc coins every time wires touch.',
    tools: 'Alternating zinc-copper discs, saltwater felt pads & glass support rods',
    food: 'Steamed lake perch with lemon, polenta & espresso-style dark coffee',
    hope: 'Watching chemists across London and Paris use your steady electric pile to split water into hydrogen and oxygen'
  }
};

window.CHRONO_EVENT_LENSES['dom-it-5'] = {
  causalChain: {
    cause: 'Fast neutrons fired at heavy atomic nuclei tended to zip right past without triggering many nuclear transformations.',
    turningPoint: 'In 1934 on Via Panisperna in Rome, Enrico Fermi and his young team discovered that passing neutrons through paraffin wax slowed them down and multiplied reactions.',
    ripple: 'Laid essential experimental groundwork for nuclear physics, medical radioisotopes, and atomic energy.',
    causeEventId: 'dom-it-4',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'University Lab Glass-Technician in Rome (1934)',
    scene: 'Young physicists sprint down wooden institute corridors carrying freshly irradiated silver cylinders toward Geiger counters before tiny radioactive signals fade away.',
    tools: 'Paraffin wax block, handmade Geiger-Müller counter & stopwatch',
    food: 'Crisp Roman pizza bianca, fried artichokes & short hot espresso',
    hope: 'Uncovering why ordinary wooden tables and water fountains make neutrons so much more powerful'
  }
};

// ---------------- SPAIN (dom-es-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-es-1'] = {
  causalChain: {
    cause: 'Prosperous Umayyad Córdoba gathered vast libraries, paper workshops, and royal patronage for medicine and astronomy.',
    turningPoint: 'Around 975 CE, surgeon Al-Zahrawi illustrated over 200 surgical instruments while astronomer Maslama al-Majriti advanced star tables in Córdoba.',
    ripple: 'Turned Al-Andalus into Europe’s premier medieval scientific light, shaping surgical practice for five centuries.',
    causeEventId: null,
    rippleEventId: 'dom-es-2'
  },
  dailyLife: {
    persona: 'Surgical Instrument Apprentice in Córdoba (c. 975)',
    scene: 'Orange blossoms perfume courtyard fountains near Madinat al-Zahra while smiths forge delicate bronze forceps, catgut sutures, and brass astrolabes for hospital wards.',
    tools: 'Forged bronze surgical scalpel, brass astrolabe & illustrated medical parchment',
    food: 'Cold almond-garlic soup, roasted lamb with saffron, olive oil bread & pomegranate',
    hope: 'Learning safe stitch techniques that save mothers and injured craftsmen from infection'
  }
};

window.CHRONO_EVENT_LENSES['dom-es-2'] = {
  causalChain: {
    cause: 'Latin-speaking Western Europe had lost direct access to Greek mathematics, Aristotelian philosophy, and centuries of Arabic scientific discoveries.',
    turningPoint: 'Around 1140 in Toledo, Christian, Jewish, and Muslim scholars collaborated closely to translate Arabic and Greek masterworks into Castilian and Latin.',
    ripple: 'Fed European universities with algebra, optics, medicine, and Ptolemaic astronomy, helping ignite Europe’s intellectual awakening.',
    causeEventId: 'dom-es-1',
    rippleEventId: 'dom-es-3'
  },
  dailyLife: {
    persona: 'Bilingual Page-Turner & Scribe in Toledo (c. 1140)',
    scene: 'In sunlit stone alcoves above the Tagus River, a Mozarab scholar reads Arabic aloud into Castilian while a Latin clerk writes furiously across fresh sheets of parchment.',
    tools: 'Dual Arabic-Latin dictionary, reed pen & iron-gall ink',
    food: 'Chickpea and spinach stew, crusty wheat bread & sweet marzipan almonds',
    hope: 'Carrying newly translated geometry and star books north across the Pyrenees to eager students'
  }
};

window.CHRONO_EVENT_LENSES['dom-es-3'] = {
  causalChain: {
    cause: 'Sudden transatlantic voyages after 1492 demanded coordinated maps, ship inspections, and trained ocean navigators.',
    turningPoint: 'In 1503, Spain founded the Casa de Contratación in Seville, centralizing Atlantic trade, nautical charts (Padrón Real), and pilot licensing.',
    ripple: 'Turned inland river-port Seville into Europe’s richest 16th-century metropolis and systematized oceanic cartography.',
    causeEventId: 'columbus-1492',
    rippleEventId: 'dom-es-4'
  },
  dailyLife: {
    persona: 'Cartographer’s Apprentice at Seville’s Guadalquivir Quays (1503)',
    scene: 'Bitter orange trees shade busy docks as treasure galleons unload silver bars, cochineal dye, and tomatoes while sea captains verify updated coastline charts inside the House of Trade.',
    tools: 'Vellum portolan sea chart, brass compass dividers & mariner’s cross-staff',
    food: 'Fried anchovies, gazpacho tomato soup, crusty bread & sweet sherry',
    hope: 'Drawing accurate Atlantic islands so ocean crews sail safely home without hitting hidden reefs'
  }
};

window.CHRONO_EVENT_LENSES['dom-es-4'] = {
  causalChain: {
    cause: 'Most 19th-century scientists believed the human brain was one continuous fused web of fibers rather than separate cells.',
    turningPoint: 'Working in Barcelona in 1888 with silver-chromate staining, Santiago Ramón y Cajal proved the nervous system consists of distinct individual cells—neurons.',
    ripple: 'Founded modern neuroscience, earning the 1906 Nobel Prize and revealing how memories and thoughts cross tiny synaptic gaps.',
    causeEventId: null,
    rippleEventId: 'dom-es-5'
  },
  dailyLife: {
    persona: 'Microscope Slide Preparer in Barcelona (1888)',
    scene: 'Inside a quiet sunlit apartment lab filled with ink drawings of branching Purkinje cells, Cajal peers through a brass Zeiss microscope sketching brain circuits with breathtaking precision.',
    tools: 'Brass Zeiss microscope, silver nitrate stain & India-ink drawing pen',
    food: 'Tomato-rubbed grilled bread, cured ham, seafood rice & cortado coffee',
    hope: 'Proving to skeptical European anatomists that each brain cell speaks across a tiny open gap'
  }
};

window.CHRONO_EVENT_LENSES['dom-es-5'] = {
  causalChain: {
    cause: 'After nearly forty years of Franco’s dictatorship ended in 1975, Spaniards across regions and parties sought peaceful democratic reconciliation.',
    turningPoint: 'On December 6, 1978, Spanish citizens overwhelmingly ratified the democratic Constitution drafted in Madrid, guaranteeing civil liberties and regional autonomy.',
    ripple: 'Anchored decades of peaceful democratic stability, rapid modernization, and Spain’s integration into Europe.',
    causeEventId: 'dom-es-4',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'First-Time Voter & Bookshop Clerk in Madrid (1978)',
    scene: 'Long peaceful queues wind down tree-lined boulevards on crisp December morning while neighbors carry fresh newspapers celebrating free speech, regional languages, and equal ballots.',
    tools: 'Referendum ballot paper, ballpoint pen & pocket Constitution',
    food: 'Potato tortilla omelette, crusty bread, hot chocolate & churros',
    hope: 'Ensuring Spain never returns to censorship or civil conflict again'
  }
};

// ---------------- GREECE (dom-gr-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-gr-1'] = {
  causalChain: {
    cause: 'Warring Greek city-states needed shared sacred festivals to honor Zeus and forge cultural unity despite fierce rivalries.',
    turningPoint: 'From 776 BCE, by the later Greek count, runners raced at Olympia every four years. Wrestling, discus and chariot races were added in the centuries after.',
    ripple: 'Ran for over a thousand years and inspired the modern international Olympic Games founded in 1896.',
    causeEventId: null,
    rippleEventId: 'dom-gr-2'
  },
  dailyLife: {
    persona: 'Olive-Oil Carrier & Stadium Spectator at Olympia (776 BCE)',
    scene: 'Dust rises from the packed-earth running track beside the Alpheios River while runners smear olive oil on sunburned shoulders and heralds announce truce across Peloponnesian roads.',
    tools: 'Bronze oil flask (aryballos), scraping strigil & olive-branch wreath',
    food: 'Barley cakes, goat cheese, dried figs & spring water',
    hope: 'Seeing your hometown sprinter return crowned with sacred wild-olive leaves'
  }
};

window.CHRONO_EVENT_LENSES['dom-gr-2'] = {
  causalChain: {
    cause: 'Weighing jagged silver bullion bars in bustling Aegean markets slowed down everyday trade and tempted dishonest clipping.',
    turningPoint: 'Around 595 BCE, maritime island Aegina struck Europe’s earliest standardized silver coinage stamped with its iconic sea-turtle emblem.',
    ripple: 'Accelerated retail markets, wage labor, and maritime commerce across mainland Greece and the Mediterranean.',
    causeEventId: 'dom-gr-1',
    rippleEventId: 'athens-democracy'
  },
  dailyLife: {
    persona: 'Coin-Striker’s Apprentice on Aegina Island (c. 595 BCE)',
    scene: 'Tongs pull glowing silver blanks from charcoal braziers as your master slams an iron hammer onto engraved turtle dies beside harbor stalls brimming with grain and pottery.',
    tools: 'Engraved bronze coin die, iron sledgehammer & balance pan',
    food: 'Grilled sea bream, barley bread, black olives & watered red wine',
    hope: 'Seeing trusted "silver turtles" accepted at every dock from Corinth to Egypt'
  }
};

window.CHRONO_EVENT_LENSES['dom-gr-3'] = {
  causalChain: {
    cause: 'Ancient healing relied heavily on temple dreams and charms rather than systematic bedside observation.',
    turningPoint: 'Around 410 BCE on the island of Kos, Hippocrates and his medical school taught that illnesses have natural physical causes, pioneering careful patient charts and ethics.',
    ripple: 'Earned Hippocrates the title "Father of Medicine" and shaped clinical observation and the Hippocratic medical oath.',
    causeEventId: 'athens-democracy',
    rippleEventId: 'euclid-elements'
  },
  dailyLife: {
    persona: 'Medical Student Recording Fever Charts on Kos (c. 410 BCE)',
    scene: 'Under giant plane trees cooled by Aegean breezes, you observe patients’ breathing, diet, and daily temperatures carefully on waxed tablets rather than blaming angry spirits.',
    tools: 'Hinged wooden wax tablet, bronze stylus & herbal mortar',
    food: 'Warm barley gruel (ptisane), honeyed figs, fresh herbs & clean spring water',
    hope: 'Predicting crisis days accurately so gentle diet and rest help patients recover safely'
  }
};

window.CHRONO_EVENT_LENSES['dom-gr-4'] = {
  causalChain: {
    cause: 'After winning freedom in the Greek War of Independence, war-torn towns lacked unified schools, courts, or stable currency.',
    turningPoint: 'In 1828, Governor Ioannis Kapodistrias arrived in Nafplio, soon the capital, to launch public schools, orphanages, and the phoenix silver coin.',
    ripple: 'Laid the administrative institutions of the modern Greek state before the capital moved to Athens in 1834.',
    causeEventId: 'dom-gr-3',
    rippleEventId: 'dom-gr-5'
  },
  dailyLife: {
    persona: 'Schoolhouse Slate-Maker in Nafplio (1828)',
    scene: 'Beneath sunlit Venetian fortresses overlooking the Argolic Gulf, barefoot children clutch brand-new reading primers while carpenters nail desks together in newly opened schools.',
    tools: 'Slate writing board, printing type & new silver phoenix coin',
    food: 'Lentil soup, crusty village bread, feta cheese & roasted chestnuts',
    hope: 'Watching the first generation raised in free Greece learn history and science openly'
  }
};

window.CHRONO_EVENT_LENSES['dom-gr-5'] = {
  causalChain: {
    cause: 'Storm-tossed sponge divers sheltering off tiny Antikythera island spotted marble statues on the seafloor in 1900–1901.',
    turningPoint: 'By 1901, divers and museum researchers recovered corroded bronze gearwheels—the Antikythera Mechanism, a 2,100-year-old analog astronomical computer.',
    ripple: 'Forced historians to rewrite ancient engineering history after revealing Hellenistic Greeks built precision differential gears predicting eclipses and Olympic cycles.',
    causeEventId: 'dom-gr-4',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Sponge-Boat Deckhand & Pump-Tender off Antikythera (1901)',
    scene: 'Hand-cranked air pumps hiss aboard a wooden caique bobbing over deep turquoise water while a canvas-suited diver surfaces holding green-crusted marble arms and mysterious toothed bronze wheels.',
    tools: 'Copper diving helmet, hand-cranked air pump & museum crate',
    food: 'Salted octopus, hard rusks (paximadi) soaked in olive oil & thick Greek coffee',
    hope: 'Lifting every fragile bronze fragment safely to Athens before deep currents sweep the wreck away'
  }
};

// ---------------- NETHERLANDS (dom-nl-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-nl-1'] = {
  causalChain: {
    cause: 'Heavy Spanish taxation and religious persecution drove northern Low Countries provinces into prolonged revolt.',
    turningPoint: 'In January 1579 the first northern provinces signed the Union of Utrecht, and others joined within months, pledging mutual defense and guaranteeing freedom of conscience.',
    ripple: 'Formed the constitutional backbone of the Dutch Republic, nurturing religious tolerance, science, painting, and maritime commerce.',
    causeEventId: null,
    rippleEventId: 'dutch-stock-exchange'
  },
  dailyLife: {
    persona: 'Canal Lock-Keeper & Pamphlet Reader in Utrecht (1579)',
    scene: 'Church bells chime above frozen canals as burghers in dark wool cloaks gather around brick hearths celebrating a compact protecting households from religious persecution.',
    tools: 'Iron sluice crank, printed Union pamphlet & peat-fire tongs',
    food: 'Buttered rye bread, aged Edam cheese, smoked eel & warm spiced beer',
    hope: 'Keeping floodgates steady and welcoming skilled weavers and scholars seeking peaceful shelter'
  }
};

window.CHRONO_EVENT_LENSES['dom-nl-2'] = {
  causalChain: {
    cause: 'Prosperous Amsterdam civic militia guards commissioned a group portrait expecting neat, identical rows of posed faces.',
    turningPoint: 'In 1642, Rembrandt van Rijn shattered stiff portrait conventions with The Night Watch, plunging citizens into swirling light, shadow, and motion.',
    ripple: 'Crowned the Dutch Golden Age of painting and turned ordinary civic defenders into timeless masterworks of Baroque drama.',
    causeEventId: 'dom-nl-1',
    rippleEventId: 'dom-nl-3'
  },
  dailyLife: {
    persona: 'Pigment-Grinder’s Apprentice in Rembrandt’s Breestraat Studio (1642)',
    scene: 'Smelling of linseed oil and lead white, you grind glowing yellow ochre on marble slabs while costumed militia captains step onto wooden scaffolds checking how Rembrandt catches sunlight on brass muskets.',
    tools: 'Stone pigment muller, hog-bristle brushes & stretched linen canvas',
    food: 'Pickled herring on rye, thick pea soup & roasted malt beer',
    hope: 'Seeing the finished monumental canvas astonish the entire civic guard hall'
  }
};

window.CHRONO_EVENT_LENSES['dom-nl-3'] = {
  causalChain: {
    cause: 'Cloth merchant Antonie van Leeuwenhoek wanted sharper magnifying lenses to count fine linen threads.',
    turningPoint: 'By 1674 in Delft, Leeuwenhoek’s tiny single-lens brass microscopes revealed single-celled protozoa and bacteria swimming in pond water—microbes unseen before.',
    ripple: 'Founded microbiology, eventually transforming medicine, food safety, and cell biology worldwide.',
    causeEventId: 'dom-nl-2',
    rippleEventId: 'dom-nl-4'
  },
  dailyLife: {
    persona: 'Lens-Grinder’s Assistant & Pond-Water Collector in Delft (1674)',
    scene: 'Beside quiet canal houses, you scoop cloudy green water from a rain barrel into thin glass tubes so Leeuwenhoek can peer at tiny dancing "animalcules" against candlelight.',
    tools: 'Pocket brass single-lens microscope, glass capillary tube & quill pen',
    food: 'Fresh buttered wheat bread, gouda cheese, baked apple & hot chocolate',
    hope: 'Convincing London’s Royal Society that invisible living creatures truly teem in every drop of water'
  }
};

window.CHRONO_EVENT_LENSES['dom-nl-4'] = {
  causalChain: {
    cause: 'Rotterdam’s port lay shattered after World War II bombing, yet Europe’s rapid postwar reconstruction demanded a deep-water North Sea gateway.',
    turningPoint: 'Expanding westward to the sea, Rotterdam’s Europort surpassed New York in 1962 to become the world’s busiest port.',
    ripple: 'Pioneered automated container cranes and anchored European industrial trade from the Rhine delta worldwide.',
    causeEventId: 'dom-nl-3',
    rippleEventId: 'dom-nl-5'
  },
  dailyLife: {
    persona: 'Harbor Crane Operator at Rotterdam Europort (1962)',
    scene: 'Sea gulls wheel above towering steel cranes loading gleaming cargo ships bound up the Rhine and out across the Atlantic while newly rebuilt glass towers shine behind the docks.',
    tools: 'Steel crane levers, VHF harbor radio & heavy waterproof oilskin',
    food: 'Warm fried kibbeling fish bites, hearty stamppot potato mash & black coffee',
    hope: 'Turning wartime rubble into Europe’s fastest, cleanest maritime crossroads'
  }
};

window.CHRONO_EVENT_LENSES['dom-nl-5'] = {
  causalChain: {
    cause: 'As integrated circuits shrank rapidly in the 1980s, chipmakers needed ultra-precise optical wafer-stepper machines.',
    turningPoint: 'Launched in Eindhoven in 1984 as a joint venture between Philips and ASM International, ASML began building advanced lithography systems.',
    ripple: 'Grew into the world’s sole supplier of extreme-ultraviolet (EUV) lithography machines powering cutting-edge microchips globally.',
    causeEventId: 'dom-nl-4',
    rippleEventId: null
  },
  dailyLife: {
    persona: 'Cleanroom Assembly Technician in Eindhoven Sheds (1984)',
    scene: 'In a modest leaky prefab shed beside Philips labs, young Dutch engineers polish ultra-flat mirrors and debug stepper motors aiming to print circuit lines thinner than human hair.',
    tools: 'Optical alignment laser, cleanroom gloves & torque screwdriver',
    food: 'Cheese sandwich on brown bread, caramel stroopwafel & filter coffee',
    hope: 'Surviving tough startup winters until global chipmakers trust Eindhoven’s optical machines'
  }
};

// ---------------- POLAND (dom-pl-1..5) ----------------
window.CHRONO_EVENT_LENSES['dom-pl-1'] = {
  causalChain: {
    cause: 'Growing Poland needed trained scholars, physicians, and lawyers at home rather than sending students far across Europe.',
    turningPoint: 'In 1364, King Casimir the Great chartered the University of Kraków (later Jagiellonian University)—Central Europe’s second-oldest university.',
    ripple: 'Cultivated centuries of astronomy and humanist learning, later educating Nicolaus Copernicus.',
    causeEventId: null,
    rippleEventId: 'copernicus-heliocentric'
  },
  dailyLife: {
    persona: 'First-Year Astronomy Scholar in Kraków (1364)',
    scene: 'Church bells chime over Wawel Hill and the vast Cloth Hall market as students in woolen gowns copy geometry tables onto parchment inside timber-beamed lecture rooms.',
    tools: 'Wooden astronomical quadrant, quill pen & parchment notebook',
    food: 'Barley kasha porridge, baked carp, rye bread & warm honey mead',
    hope: 'Mastering mathematics and medicine without spending a fortune traveling all the way to Bologna'
  }
};

window.CHRONO_EVENT_LENSES['dom-pl-2'] = {
  causalChain: {
    cause: 'A broken noble veto system had paralyzed Poland’s parliament, leaving the Polish-Lithuanian Commonwealth vulnerable to neighboring empires.',
    turningPoint: 'On May 3, 1791 inside Warsaw’s Royal Castle, reformers passed Europe’s first modern codified national constitution.',
    ripple: 'Though foreign partitions soon erased the state temporarily, May 3 became a lasting beacon of Polish civic pride and constitutional liberty.',
    causeEventId: 'dom-pl-1',
    rippleEventId: 'dom-pl-3'
  },
  dailyLife: {
    persona: 'Parliament Gallery Clerk in Warsaw (1791)',
    scene: 'Spring sunlight streams into the Royal Castle chamber as cheering crowds carry Marshal Małachowski through cobblestone Old Town celebrating the end of chaotic vetoes.',
    tools: 'Printed Constitution broadsheet, inkwell & cockade ribbon',
    food: 'Sour rye soup (żurek), roast pork, poppy-seed cake & tea',
    hope: 'Strengthening cities and protecting peasant rights before neighboring armies intervene'
  }
};

window.CHRONO_EVENT_LENSES['dom-pl-3'] = {
  causalChain: {
    cause: 'Rail links connecting central Poland to vast eastern textile markets sparked massive factory investment in Łódź.',
    turningPoint: 'By 1872, brick steam-powered cotton mills—like Izrael Poznański’s vast complex—transformed quiet Łódź into a booming industrial metropolis.',
    ripple: 'Created a vibrant multicultural city of Polish, Jewish, German, and Russian workers famed for architecture, film, and labor solidarity.',
    causeEventId: 'dom-pl-2',
    rippleEventId: 'dom-pl-4'
  },
  dailyLife: {
    persona: '18-Year-Old Power-Loom Weaver in Łódź (1872)',
    scene: 'Red-brick factory chimneys stretch down Piotrkowska Street as roaring steam looms weave bright cotton bolts while multilingual neighbors trade snacks at shift change.',
    tools: 'Wooden spinning bobbin, brass oil can & factory brass time-token',
    food: 'Potato pancakes, boiled buckwheat, rye bread & hot chicory coffee',
    hope: 'Winning shorter factory hours and evening literacy classes for mill workers’ children'
  }
};

window.CHRONO_EVENT_LENSES['dom-pl-4'] = {
  causalChain: {
    cause: 'German military Enigma cipher machines constantly scrambled rotors, leaving Western intelligence agencies convinced the code was unbreakable.',
    turningPoint: 'Recruited from Poznań University in 1932, Polish mathematicians Marian Rejewski, Jerzy Różycki, and Henryk Zygalski cracked Enigma using pure group theory.',
    ripple: 'Shared working Enigma replicas and "bomba" designs with Britain and France in 1939—laying the vital foundation for Bletchley Park’s wartime victory.',
    causeEventId: 'dom-pl-3',
    rippleEventId: 'enigma-bletchley'
  },
  dailyLife: {
    persona: 'Cipher Bureau Draftsman from Poznań Working in Warsaw (1932)',
    scene: 'Quietly locked inside brick offices, young mathematicians sketch permutation cycles over endless cups of tea—astonished when abstract university algebra cracks military gears.',
    tools: 'Permuted alphabet sheets, mechanical Enigma replica & slide rule',
    food: 'Cabbage pierogi, buttered rye roll & lemon black tea',
    hope: 'Staying one mathematical step ahead of German rotor changes to protect Poland’s borders'
  }
};

window.CHRONO_EVENT_LENSES['dom-pl-5'] = {
  causalChain: {
    cause: 'Rising food prices, censorship, and crushed earlier strikes fueled deep frustration among Polish shipyard and factory workers.',
    turningPoint: 'In August 1980 at the Gdańsk Shipyard, Lech Wałęsa and strikers won the Gdańsk Agreement—creating Solidarity, the Soviet bloc’s first independent trade union.',
    ripple: 'Sparked a massive peaceful civic movement of ten million Poles that survived martial law to achieve free elections in 1989.',
    causeEventId: 'cold-war',
    rippleEventId: null
  },
  dailyLife: {
    persona: '24-Year-Old Crane Painter & Strike Bulletin Helper in Gdańsk (1980)',
    scene: 'White-and-red flags flutter beside flower-covered Gate No. 2 as shipyard workers share donated loaves and cheer the historic 21 Demands signed live on television.',
    tools: 'Hand-inked strike poster, cassette tape recorder & Solidarnosc pin',
    food: 'Sausage with mustard, thick sourdough bread & hot glass-cup tea',
    hope: 'Winning free trade unions, truthful news, and peaceful dignity without bloodshed'
  }
};
