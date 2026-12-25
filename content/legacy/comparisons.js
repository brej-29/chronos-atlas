// Country comparison presets and side-by-side historical era snapshots
// Defines window.CHRONO_COMPARISONS = { nationPresets: [...], eraSnapshots: [...] };

window.CHRONO_COMPARISONS = {
  nationPresets: [
    {
      left: 'new-zealand',
      right: 'australia',
      label: 'Aotearoa NZ vs. Australia',
      hook: 'Two Pacific neighbors with vastly different Indigenous & constitutional paths.'
    },
    {
      left: 'japan',
      right: 'united-kingdom',
      label: 'Japan vs. United Kingdom',
      hook: 'Two island monarchies that industrialized fast and reshaped global trade.'
    },
    {
      left: 'india',
      right: 'china',
      label: 'India vs. China',
      hook: 'Two 4,000-year civilizations that reinvented themselves in the late 1940s.'
    },
    {
      left: 'singapore',
      right: 'uae',
      label: 'Singapore vs. UAE',
      hook: 'How two small maritime ports became 21st-century global crossroads in one lifetime.'
    },
    {
      left: 'greece',
      right: 'italy',
      label: 'Greece vs. Italy',
      hook: 'Mediterranean cradles of classical democracy, republics, and modern 19th-century nationhood.'
    },
    {
      left: 'united-states',
      right: 'canada',
      label: 'United States vs. Canada',
      hook: 'Revolution in 1776 vs. peaceful Confederation in 1867 across North America.'
    },
    {
      left: 'korea',
      right: 'taiwan',
      label: 'South Korea vs. Taiwan',
      hook: 'Postwar resilience, democratization in 1987, and world-leading semiconductor tech.'
    },
    {
      left: 'iran',
      right: 'egypt',
      label: 'Iran vs. Egypt',
      hook: 'Ancient imperial heartlands navigating modernization, canals, oil, and republics.'
    },
    {
      left: 'germany',
      right: 'france',
      label: 'Germany vs. France',
      hook: 'From centuries of European rivalry to co-architects of a peaceful continent.'
    },
    {
      left: 'mexico',
      right: 'spain',
      label: 'Mexico vs. Spain',
      hook: 'Ancient Mesoamerican empires, 300 years of colonial entanglement, and modern rebirth.'
    }
  ],

  eraSnapshots: [
    {
      id: 'rome-vs-han-100',
      title: 'Roman Empire vs. Han Dynasty China',
      yearLabel: 'c. 100 CE',
      year: 100,
      questionForStudents: 'How did two superpowers on opposite ends of Eurasia govern ~60 million people each without phones, trains, or printing presses?',
      sharedConnection: 'Linked indirectly by 4,000 miles of Silk Road caravans—Romans prized Chinese silk while Han courts admired Roman glassware.',
      left: {
        name: 'Roman Empire (Pax Romana)',
        countryId: 'italy',
        eventId: 'augustus-empire',
        governance: 'Emperor backed by Senate, professional legions, and municipal self-rule across Mediterranean provinces.',
        scienceAndTech: 'Waterproof volcanic concrete, soaring arches & aqueducts, 50,000 miles of paved stone highways, Julian calendar.',
        economyAndTrade: 'Silver denarius coin used from Britain to Syria; massive grain fleets from Alexandria feeding Rome’s million residents.',
        dailyLife: 'Bustling public baths, apartment blocks (insulae), olive oil lamps, Latin & Greek street signs, forum law courts.'
      },
      right: {
        name: 'Han Dynasty China',
        countryId: 'china',
        eventId: 'cai-lun-paper',
        governance: 'Emperor supported by salaried Confucian scholar-officials chosen for merit and trained at the Imperial University.',
        scienceAndTech: 'Cai Lun’s true paper (105 CE), blast-furnace cast iron, seismoscope to detect distant earthquakes, wheelbarrow.',
        economyAndTrade: 'Silk Road oasis trade westward from Chang’an; busy salt and iron workshops, bronze wuzhu coins, and public grain reserves.',
        dailyLife: 'Walled neighborhood wards, millet & rice markets, hemp or silk robes, newly affordable paper notebooks replacing heavy bamboo.'
      },
      keyTakeaway: 'Rome held its empire together through Roman citizenship, legions, and coastal shipping; Han China endured through a shared non-phonetic script and a trained civil-service bureaucracy that future dynasties revived again and again.'
    },
    {
      id: 'baghdad-vs-song-1020',
      title: 'Abbasid Baghdad & Cairo vs. Song Dynasty China',
      yearLabel: 'c. 1020 CE',
      year: 1020,
      questionForStudents: 'Why were both the Islamic world and Song China centuries ahead of medieval Europe in science, cities, and trade around the year 1000?',
      sharedConnection: 'Papermaking traveled westward from China to Baghdad and Cairo, sparking a boom in affordable science manuscripts, medical textbooks, and merchant ledgers.',
      left: {
        name: 'Abbasid Baghdad & Fatimid Cairo',
        countryId: 'egypt',
        eventId: 'ibn-al-haytham',
        governance: 'Caliphates governing cosmopolitan capitals where judges, governors, and Viziers oversaw multi-faith cities under Islamic and civil law.',
        scienceAndTech: 'Ibn al-Haytham’s camera obscura & experimental optics (1021), Ibn Sina’s Canon of Medicine (1025), algebra, astrolabes, and public hospitals.',
        economyAndTrade: 'Gold dinars, paper checks (sakk), and Indian Ocean dhow fleets linking Cairo, Baghdad, East Africa, India, and China.',
        dailyLife: 'Shaded bazaars, public libraries, tiled courtyard houses, paper and spice merchants, and vibrant Arabic translation academies.'
      },
      right: {
        name: 'Northern Song Dynasty China',
        countryId: 'china',
        eventId: 'silk-road',
        governance: 'Civilian scholar-officials selected via nationwide imperial exams outranking military generals and managing vast river canals.',
        scienceAndTech: 'Magnetic compass navigation, gunpowder formulas, Bi Sheng’s movable clay type (c. 1040), water-powered astronomical clocktowers.',
        economyAndTrade: 'World’s first government-backed paper money (jiaozi), booming porcelain and iron foundries, and busy Grand Canal barge traffic.',
        dailyLife: 'Million-person capital Kaifeng staying open past midnight with teahouses, street food stalls, shadow puppet theaters, and printed books.'
      },
      keyTakeaway: 'When paper, urban markets, and state support for scholars met open trade routes, both Islamic cities and Song China ignited golden ages of practical invention.'
    },
    {
      id: 'istanbul-vs-florence-1500',
      title: 'Ottoman Istanbul vs. Renaissance Italy',
      yearLabel: 'c. 1500 CE',
      year: 1500,
      questionForStudents: 'How could Renaissance Venice and Florence rival and trade with the mighty Ottoman Empire at the exact same moment?',
      sharedConnection: 'Italian painters, Ottoman sultans, and Mediterranean spice ships constantly crossed paths—even as their armies fought over sea lanes, Istanbul welcomed Venetian diplomats and artists.',
      left: {
        name: 'Ottoman Empire (Istanbul)',
        countryId: 'turkey',
        eventId: 'fall-of-constantinople',
        governance: 'Centralized Sultanate administering Anatolia, the Balkans, and soon the Levant through merit-trained palace officials and self-governing religious millets.',
        scienceAndTech: 'Giant bronze siege artillery, earthquake-resistant dome engineering inspired by Hagia Sophia, naval cartography (Piri Reis).',
        economyAndTrade: 'Commanding the Bosporus crossroads of Black Sea grain, Persian silk, and Asian spices flowing toward European buyers.',
        dailyLife: 'Bustling Grand Bazaar, imperial mosque complexes with free soup kitchens and schools, storytellers and shadow plays, and multi-lingual port neighborhoods.'
      },
      right: {
        name: 'Renaissance Italy (Florence & Venice)',
        countryId: 'italy',
        eventId: 'renaissance-florence',
        governance: 'Competitive merchant city-states ruled by banking oligarchies, civic councils, and wealthy patron families like Florence’s Medici.',
        scienceAndTech: 'Linear perspective, double-entry bookkeeping, Leonardo da Vinci’s anatomy and machine notebooks, and Venice’s glass-lens workshops.',
        economyAndTrade: 'International wool cloth guilds, florin & ducat gold coins, marine insurance, and Venetian spice galleys sailing from Alexandria.',
        dailyLife: 'Artisan workshops training painters and sculptors together, Latin humanist academies, stone palazzos, and lively piazza markets.'
      },
      keyTakeaway: 'Renaissance Italy thrived on fierce competition among small trading city-states, while Ottoman Istanbul thrived on imperial scale—yet trade and shared classical knowledge bound both shores of the Mediterranean together.'
    },
    {
      id: 'amsterdam-vs-edo-1630',
      title: 'Open Dutch Republic vs. Tokugawa Edo Japan',
      yearLabel: 'c. 1630 CE',
      year: 1630,
      questionForStudents: 'Can a country grow rich and peaceful by opening to every ocean—or by closing its borders to almost the entire world?',
      sharedConnection: 'From 1641, under Japan’s strict seclusion (sakoku), the Dutch were the only Europeans allowed to trade, from Nagasaki’s artificial island of Dejima—exchanging telescopes and medical books for Japanese silver and copper.',
      left: {
        name: 'Dutch Republic (Amsterdam)',
        countryId: 'netherlands',
        eventId: 'dutch-stock-exchange',
        governance: 'Federal republic of seven provinces run by merchant city councils, religious toleration, and independent provincial estates.',
        scienceAndTech: 'Wind-powered sawmills, precision optical telescopes and microscopes, world-leading ocean cartography, and land-reclaiming polder dikes.',
        economyAndTrade: 'World’s first stock exchange (1602), VOC joint-stock monopoly fleets spanning Asia, central banking, and global Baltic-to-Spice shipping.',
        dailyLife: 'Brick canal townhouses, booming print shops publishing banned European books, bustling docks, and middle-class homes filled with oil paintings.'
      },
      right: {
        name: 'Tokugawa Shogunate (Edo / Tokyo)',
        countryId: 'japan',
        eventId: 'meiji-restoration',
        governance: 'Military shogunate keeping strict peace across 250+ feudal samurai domains while tightly limiting foreign travel and trade.',
        scienceAndTech: 'Precision hydraulic irrigation, woodblock printing, and later "Dutch Learning" (rangaku) translating European anatomy and astronomy texts.',
        economyAndTrade: 'Self-sufficient rice-tax economy, standardized coastal shipping, and rapid growth of domestic merchant houses in Osaka and Edo.',
        dailyLife: 'A peaceful, fast-growing capital (a million people by about 1720) filled with kabuki theaters, poetry clubs, high urban literacy, public baths, and thriving craft guilds.'
      },
      keyTakeaway: 'The Dutch Republic bet everything on open global finance and sea trade, while Tokugawa Japan chose 250 years of domestic peace and internal culture—two opposite paths that still met quietly on Nagasaki harbor.'
    },
    {
      id: 'meiji-vs-britain-1875',
      title: 'Meiji Japan vs. Victorian Industrial Britain',
      yearLabel: 'c. 1875 CE',
      year: 1875,
      questionForStudents: 'How did Britain spend a century inventing the Industrial Age while Japan caught up in barely a single generation?',
      sharedConnection: 'Japan sent the Iwakura Mission directly to British shipyards, cotton mills, and rail offices in 1872. British engineers were already in Japan, building the first railway from Tokyo to Yokohama.',
      left: {
        name: 'Meiji Japan',
        countryId: 'japan',
        eventId: 'meiji-restoration',
        governance: 'New centralized imperial cabinet abolishing feudal samurai domains (1871), building a national army, and drafting a modern legal system.',
        scienceAndTech: 'Rapid adoption of steam railways, telegraph wires, Western medicine, modern brick spinning mills, and compulsory nationwide primary schools.',
        economyAndTrade: 'State-seeded model factories handed to private conglomerates (zaibatsu), silk exports paying for imported steel machinery and locomotives.',
        dailyLife: 'Cities shifting overnight from wooden rickshaws and samurai topknots to gas streetlamps, brick train stations, Western suits, and daily newspapers.'
      },
      right: {
        name: 'Victorian Britain',
        countryId: 'united-kingdom',
        eventId: 'steam-engine',
        governance: 'Constitutional monarchy governed by an elected Parliament gradually expanding voting rights across the world’s largest maritime empire.',
        scienceAndTech: 'Bessemer steel converters, global undersea telegraph cables, steam ironclads, Faraday’s electric generators, and urban sewer sanitation.',
        economyAndTrade: 'World’s industrial workshop—London’s banks financed railways on five continents while Manchester mills imported cotton and exported cloth worldwide.',
        dailyLife: 'Dense coal-smoke mill towns, London’s Underground metro, cheap penny postage, public libraries, and sharp divides between factory owners and workers.'
      },
      keyTakeaway: 'Britain pioneered industrialization slowly through private coal, steam, and colonial trade; Meiji Japan compressed the same leap into 30 years through deliberate state education, borrowed engineering, and national urgency.'
    },
    {
      id: 'nz-vs-australia-1901',
      title: 'Bicultural Aotearoa NZ vs. Newly Federated Australia',
      yearLabel: '1901 CE',
      year: 1901,
      questionForStudents: 'Why did six Australian colonies unite into a federal nation in 1901 while neighboring New Zealand politely said "no thanks" and stayed separate?',
      sharedConnection: 'Australia’s draft 1901 constitution literally listed New Zealand as a potential seventh state—but New Zealanders prized their own Treaty history, social reforms, and separate Pacific identity.',
      left: {
        name: 'Aotearoa New Zealand',
        countryId: 'new-zealand',
        eventId: 'nz-treaty-waitangi',
        governance: 'Single unitary Parliament shaped by the 1840 Treaty of Waitangi, 4 reserved Māori seats (1867), and world-first universal women’s suffrage (1893).',
        scienceAndTech: 'Refrigerated ships (since 1882) enabling butter, cheese, and lamb exports to reach London fresh across 12,000 miles of ocean.',
        economyAndTrade: 'Pastoral farming exports, state-backed rail and hydro-electric planning, and pioneering old-age pensions and industrial arbitration courts.',
        dailyLife: 'Small coastal towns and rural farms, growing Māori–Pākehā civic engagement, and pride in being a progressive "social laboratory" of the South Seas.'
      },
      right: {
        name: 'Commonwealth of Australia',
        countryId: 'australia',
        eventId: 'australia-federation',
        governance: 'Six self-governing colonies uniting via public referendums into a federal Commonwealth (Jan 1, 1901) with a Senate, House, and High Court—while leaving First Nations people out of the national count and, in most places, the vote.',
        scienceAndTech: 'Overland Telegraph linking Adelaide to London, stump-jump plows, and drought-resistant Federation wheat varieties.',
        economyAndTrade: 'Erasing internal colonial tariffs to create one continent-wide common market built on wool, gold, wheat, and coastal shipping.',
        dailyLife: 'Fast-growing port capitals (Melbourne serving as temporary federal seat, Sydney), suburban brick cottages, cricket pitches, and fierce union labor politics.'
      },
      keyTakeaway: 'Though cousins across the Tasman Sea, Aotearoa New Zealand kept a compact unitary parliament anchored by a founding treaty and early women’s suffrage, while Australia forged a continental federation to unite six colonies—leaving Indigenous justice unfinished for decades.'
    },
    {
      id: 'usa-vs-ussr-1962',
      title: 'Cold War United States vs. Soviet Russia',
      yearLabel: '1962 CE',
      year: 1962,
      questionForStudents: 'How did two rival superpowers lock the entire planet in nuclear suspense during 1962—and still race toward the stars at the same time?',
      sharedConnection: 'During the 13-day Cuban Missile Crisis in October 1962, Washington and Moscow realized how close miscommunication came to nuclear war—prompting the direct Moscow–Washington "Hotline" and the 1963 Nuclear Test Ban Treaty.',
      left: {
        name: 'United States',
        countryId: 'united-states',
        eventId: 'cuban-missile-crisis',
        governance: 'Federal constitutional republic under President John F. Kennedy balancing NATO alliances, Congress, and a rising domestic Civil Rights Movement.',
        scienceAndTech: 'John Glenn orbiting Earth (Feb 1962), transistorized mainframe computers, U-2 reconnaissance photography, and Telstar’s first live transatlantic TV satellite.',
        economyAndTrade: 'World’s largest consumer economy—suburban highways, booming aerospace firms, Bretton Woods dollar supremacy, and surging university research.',
        dailyLife: 'Suburban supermarkets, color TV broadcasts, school "duck-and-cover" nuclear drills, rock-and-roll radio, and Freedom Riders challenging segregation.'
      },
      right: {
        name: 'Soviet Union (USSR)',
        countryId: 'russia',
        eventId: 'cold-war',
        governance: 'One-party Communist superpower led by Premier Nikita Khrushchev managing the Warsaw Pact and central five-year economic plans.',
        scienceAndTech: 'Fresh off Yuri Gagarin’s 1961 first human spaceflight, massive R-7 rockets, MiG jets, nuclear icebreakers, and world-class theoretical physics.',
        economyAndTrade: 'State-owned heavy industry and collective farms excelling at steel, dams, and missiles, while struggling to supply everyday consumer shoes or fresh groceries.',
        dailyLife: 'Mass-built concrete apartment blocks (khrushchyovki) relieving housing shortages, free universal schooling and healthcare, crowded trams, and state-censored press.'
      },
      keyTakeaway: 'Both superpowers poured immense scientific genius into rockets and deterrence in 1962, proving that central planning could match market capitalism in space engineering—yet pulling back from Cuba’s brink forced both rivals to invent modern crisis diplomacy.'
    },
    {
      id: 'singapore-vs-dubai-1975',
      title: 'Early Independent Singapore vs. Newly United UAE',
      yearLabel: 'c. 1975 CE',
      year: 1975,
      questionForStudents: 'How did two tiny, resource-scarce coastal ports transform themselves from modest trading towns in the 1970s into indispensable global hubs?',
      sharedConnection: 'Both nations turned geography, open maritime ports, reliable rule of law, and strategic infrastructure into wealth—and today Singapore and Dubai study each other’s airports, ports, and urban greenery directly.',
      left: {
        name: 'Republic of Singapore',
        countryId: 'singapore',
        eventId: 'singapore-independence',
        governance: 'Meritocratic parliamentary city-state just 10 years after 1965 independence, enforcing strict anti-corruption laws, English-plus-mother-tongue schooling, and multiracial housing.',
        scienceAndTech: 'Containerized deepwater port cranes, electronics assembly factories, Changi airport planning, and early urban rainwater-catchment reservoirs.',
        economyAndTrade: 'With zero natural oil or farmland, Singapore courted global manufacturers with free-port logistics, stable courts, and a disciplined skilled workforce.',
        dailyLife: 'Families moving rapidly from crowded wooden kampungs into bright high-rise HDB public flats surrounded by hawker centers and newly planted "Garden City" trees.'
      },
      right: {
        name: 'United Arab Emirates (UAE)',
        countryId: 'uae',
        eventId: 'uae-union-1971',
        governance: 'Four-year-old federation of seven emirates (six in December 1971, the seventh in February 1972) uniting Abu Dhabi’s leadership and oil wealth with Dubai’s agile merchant tradition.',
        scienceAndTech: 'Rapid construction of desalination plants turning seawater into drinking water, deepwater Port Rashid & Jebel Ali harbor dredging, and desert highways.',
        economyAndTrade: 'Reinvesting early oil revenues into duty-free port infrastructure, Gulf air corridors, and modern banking so trade would outlast oil.',
        dailyLife: 'Pearl-diving and mud-brick creek towns transforming almost overnight as concrete villas, free modern clinics, new schools, and international workers arrived.'
      },
      keyTakeaway: 'Whether fueled by oil revenues (UAE) or pure human logistics (Singapore), small nations thrive when leaders invest windfalls and discipline into ports, education, water security, and long-term global trust.'
    }
  ]
};
