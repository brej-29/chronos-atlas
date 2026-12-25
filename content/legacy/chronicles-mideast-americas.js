/**
 * Chronos Atlas — Deep Country Chronicles: Middle East, Egypt & the Americas
 * Rich domestic histories, 5 chronological eras, 4 thematic pillars, iconic figures,
 * and 5 geolocated domestic events per nation (50 total events).
 */
window.CHRONO_DEEP_CHRONICLES = window.CHRONO_DEEP_CHRONICLES || {};

// ============================================================================
// 1. UNITED ARAB EMIRATES
// ============================================================================
window.CHRONO_DEEP_CHRONICLES['uae'] = {
  tagline: 'From ancient desert oases and Gulf pearling fleets to a seven-emirate federation reaching for Mars.',
  zoom: 4.3,
  quickFacts: {
    roots: 'Umm an-Nar Bronze Age trade & Iron Age falaj oases (c. 2500–600 BCE)',
    statehood: 'December 2, 1971 (Union of six emirates; Ras Al Khaimah joined February 1972)',
    turningPoint: '1958 offshore oil discovery and Sheikh Zayed’s 1971 federation pact',
    legacy: 'Pioneering desert hydrology, maritime navigation, and Arab interplanetary exploration'
  },
  eras: [
    {
      period: '3000 BCE – 600 CE',
      title: 'Copper, Pearls & Oasis Trade',
      narrative: 'Long before modern skyscrapers, communities along the southeastern Gulf smelted Hajar Mountain copper and harvested natural pearls for export to Mesopotamia and the Indus Valley. Inland at Al Ain and Mleiha, ingenious Iron Age engineers built underground falaj channels to turn arid gravel plains into lush date-palm gardens. By late antiquity, bustling ports like Dibba and Julfar linked Arabian incense caravans with Indian Ocean dhows.',
      keyMoment: 'Around 600 BCE, Iron Age communities in Al Ain perfected subterranean aflaj aqueducts that sustained oasis agriculture for millennia.'
    },
    {
      period: '630 – 1820 CE',
      title: 'Islamic Maritime Crossroads',
      narrative: 'Following the arrival of Islam in the 7th century, coastal towns along the Gulf grew into skilled shipbuilding and navigational centers sailing seasonal monsoon winds to East Africa, India, and China. Local clans—including the maritime Qawasim in the north and the Bani Yas confederation across Abu Dhabi’s desert and coast—balanced pearl diving, date farming, and regional trade. In the 15th century, navigator Ahmad ibn Majid codified generations of Gulf seafaring knowledge into enduring astronomical manuals.',
      keyMoment: 'In the late 1400s, Julfar-born master mariner Ahmad ibn Majid authored treatises on star-altitude navigation across the Indian Ocean.'
    },
    {
      period: '1820 – 1958 CE',
      title: 'Pearling & the Trucial Coast',
      narrative: 'In 1820, coastal sheikhdoms signed maritime peace treaties with Britain, becoming known as the Trucial States while retaining internal autonomy. For over a century, seasonal pearl diving (ghaws) formed the backbone of local society, financing coastal souqs in Dubai, Sharjah, and Abu Dhabi. When Japanese cultured pearls and the Great Depression collapsed natural pearl prices in the 1930s, the coast endured severe hardship before turning toward aviation stopovers and re-export trade.',
      keyMoment: 'In 1902, Dubai abolished customs duties at its creek, drawing merchants from across the Gulf and establishing its commercial culture.'
    },
    {
      period: '1958 – 1990 CE',
      title: 'Oil Discovery & Founding the Union',
      narrative: 'The discovery of commercial oil at Umm Shaif (1958) and onshore Bab (1960) transformed Abu Dhabi’s economy within a single decade, funding roads, schools, clinics, and desalinated water. When Britain announced its withdrawal from the Gulf, Abu Dhabi’s Sheikh Zayed bin Sultan Al Nahyan and Dubai’s Sheikh Rashid bin Saeed Al Maktoum championed a peaceful political union. Six emirates signed the founding federation pact on December 2, 1971, joined by Ras Al Khaimah in February 1972.',
      keyMoment: 'On December 2, 1971, rulers gathered at Union House in Dubai to raise the new flag of the United Arab Emirates.'
    },
    {
      period: '1990 CE – Present',
      title: 'Global Hub & Post-Oil Vision',
      narrative: 'Anticipating a post-oil future, the UAE invested heavily in deepwater ports like Jebel Ali, global aviation networks, renewable energy, and cultural institutions across all seven emirates. Abu Dhabi built Masdar City and sovereign wealth funds, Sharjah earned recognition as a UNESCO cultural capital, and Dubai reshaped urban skylines around finance and tourism. In 2021, the UAE’s Hope Probe entered Mars orbit, making it the first Arab nation to reach the Red Planet.',
      keyMoment: 'On February 9, 2021, the Emirates Mars Mission "Hope" Probe successfully entered Martian orbit to study the planet’s upper atmosphere.'
    }
  ],
  pillars: {
    formation: 'For over a century after 1820, seven Gulf sheikhdoms operated as autonomous Trucial States bound to Britain by maritime security treaties. Facing Britain’s 1968 announcement of withdrawal, Sheikh Zayed bin Sultan Al Nahyan and Sheikh Rashid bin Saeed Al Maktoum negotiated a constitutional federation balancing federal unity with each emirate’s local authority. On December 2, 1971, six emirates formed the United Arab Emirates, with Ras Al Khaimah completing the seven-emirate union two months later.',
    science: 'Emirati science began with hydraulic mastery: Iron Age aflaj channels tapped mountain aquifers through gravity-fed tunnels without pumps, and 15th-century navigator Ahmad ibn Majid refined celestial star-compass tables. Modern breakthroughs shifted toward desert sustainability, solar power, and aerospace engineering at the Mohammed bin Rashid Space Centre. In 2020–2021, Emirati engineers designed and operated the Hope Mars Probe, sharing real-time Martian atmospheric data with scientists worldwide.',
    economics: 'For centuries, the Gulf economy depended on seasonal pearl diving, date cultivation, and dhow trade connecting Basra, Muscat, and Bombay. After cultured pearls devastated the market in the 1930s, the 1958 discovery of oil financed rapid infrastructure while Dubai simultaneously expanded its creek, ports, and free zones. Today, non-oil sectors—aviation, logistics, tourism, finance, and clean energy—drive the majority of the UAE’s GDP.',
    culture: 'Emirati culture blends Bedouin desert hospitality—poetry, falconry, camel racing, and Arabic coffee (gahwa) majlis traditions—with cosmopolitan coastal seafaring heritage. Coral-stone wind-tower (barjeel) houses in Al Fahidi and Sharjah reflect climate-smart vernacular architecture built to catch sea breezes. Modern institutions from Sharjah’s museums and book fairs to Louvre Abu Dhabi celebrate both Arab heritage and global artistic exchange.'
  },
  figures: [
    { name: 'Sheikh Zayed bin Sultan Al Nahyan', role: 'Founding Father and first President of the UAE, architect of the 1971 federation' },
    { name: 'Sheikh Rashid bin Saeed Al Maktoum', role: 'Co-founder of the UAE and visionary builder of Dubai’s modern port and trade economy' },
    { name: 'Ahmad ibn Majid', role: '15th-century navigator from Julfar known as the "Lion of the Sea"' },
    { name: 'Sarah Al Amiri', role: 'Chair of the UAE Space Agency and Science Lead for the Emirates Mars Mission' }
  ],
  domesticEvents: [
    {
      id: 'dom-uae-1',
      title: 'Iron Age Aflaj Irrigation Engineering in Al Ain',
      year: -600,
      yearLabel: 'c. 600 BCE',
      era: 'antiquity',
      aspect: 'science',
      domain: 'science',
      category: 'Hydraulic Engineering',
      location: 'Al Ain, United Arab Emirates',
      country: 'United Arab Emirates',
      coords: [55.7606, 24.2075],
      domestic: true,
      summary: 'Ancient oasis engineers in Al Ain dug underground gravity-fed channels to carry mountain groundwater miles across the desert.',
      kidSummary: 'Nearly 2,600 years ago, desert builders in Al Ain dug clever underground tunnels that carried fresh mountain water straight to palm trees without any electricity or pumps!',
      funFact: 'Some ancient aflaj water channels in Al Ain still flow today using the exact same gentle downhill slope dug by Iron Age builders!',
      story: [
        'At the oasis of Hili and Bidaa Bint Saud near modern Al Ain, Iron Age communities solved one of Arabia’s hardest survival puzzles: how to keep fresh water from evaporating under scorching desert sun. By excavating deep mother wells into the Hajar foothills and linking them to gently sloped subterranean tunnels called aflaj, they delivered cool water directly to walled date-palm gardens.',
        'Archaeological excavations revealed distribution sluices and mudbrick assembly halls where water shares were carefully measured by sundials and stars. That collective engineering turned Al Ain into a permanent agricultural anchor on inland caravan routes for nearly three millennia.'
      ],
      whyItMattered: [
        'Demonstrates sophisticated pre-Islamic hydraulic engineering capable of sustaining permanent cities in hyper-arid Arabia.',
        'Laid the social foundation for cooperative oasis governance and water-sharing law across the Emirates.'
      ],
      evidence: 'Excavated Iron Age falaj galleries at Hili 15 and Bidaa Bint Saud, recognized as UNESCO World Heritage sites.',
      articles: [
        { label: 'Aflaj Irrigation Systems of Oman and the UAE', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Aflaj_Irrigation_Systems_of_Oman' }
      ],
      books: [
        { title: 'Archaeology of the United Arab Emirates', author: 'Daniel T. Potts', year: '2003', note: 'Authoritative survey of ancient Al Ain oases and Gulf archaeology.' }
      ]
    },
    {
      id: 'dom-uae-2',
      title: 'Ahmad ibn Majid Codifies Indian Ocean Navigation',
      year: 1490,
      yearLabel: 'c. 1490 CE',
      era: 'renaissance',
      aspect: 'history',
      domain: 'culture',
      category: 'Maritime Scholarship',
      location: 'Julfar (Ras Al Khaimah), United Arab Emirates',
      country: 'United Arab Emirates',
      coords: [55.9762, 25.8180],
      domestic: true,
      summary: 'Master navigator Ahmad ibn Majid of Julfar wrote comprehensive astronomical and wind guides that shaped Indian Ocean seafaring.',
      kidSummary: 'Born in the Gulf port of Julfar, captain Ahmad ibn Majid memorized the stars, winds, and reefs of the Indian Ocean and wrote a handbook that sailors used like GPS!',
      funFact: 'Ibn Majid wrote many of his sailing rules in rhyming Arabic poetry so captains could memorize latitudes and monsoon dates while steering at night!',
      story: [
        'Growing up in a family of hereditary Red Sea and Gulf pilots at Julfar in present-day Ras Al Khaimah, Ahmad ibn Majid spent decades commanding merchant vessels between Arabia, East Africa, and India. Around 1490, he compiled Kitab al-Fawa’id fi Usul ‘Ilm al-Bahr wa’l-Qawa’id, uniting trigonometry, Pole Star altitude measurements, compass bearings, and seasonal monsoon calendars.',
        'His writings preserve an unmatched portrait of pre-European Indian Ocean seamanship—detailing coastal landmarks, currents, bird flight clues, and maritime ethics. Revered as Shihab al-Din ("Shooting Star of the Faith"), he remains an enduring symbol of Gulf seafaring heritage.'
      ],
      whyItMattered: [
        'Preserved centuries of Arab, Persian, and Indian Ocean empirical navigation science in systematic written form.',
        'Established Julfar and the northern Emirates as a historic center of maritime literacy and cartography.'
      ],
      evidence: 'Surviving 15th-century manuscripts of Kitab al-Fawa’id preserved in the Bibliothèque nationale de France and Damascus.',
      articles: [
        { label: 'Ahmad ibn Majid', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Ahmad_ibn_Majid' }
      ],
      books: [
        { title: 'Arab Navigation in the Indian Ocean Before the Coming of the Portuguese', author: 'G. R. Tibbetts', year: '1971', note: 'Complete English translation and study of Ibn Majid’s masterwork.' }
      ]
    },
    {
      id: 'dom-uae-3',
      title: 'Offshore Oil Strike at Umm Shaif Transforms Abu Dhabi',
      year: 1958,
      yearLabel: '1958 CE',
      era: 'modern',
      aspect: 'history',
      domain: 'economics',
      category: 'Energy & Trade',
      location: 'Das Island, United Arab Emirates',
      country: 'United Arab Emirates',
      coords: [52.8744, 25.1475],
      domestic: true,
      summary: 'The 1958 discovery of commercial offshore oil off Das Island ended decades of post-pearling poverty and financed modern infrastructure.',
      kidSummary: 'After the pearl trade collapsed, workers drilling from tiny Das Island struck oil beneath the Gulf seabed in 1958, turning quiet fishing towns into modern cities.',
      funFact: 'Before oil exports began from Das Island in 1962, Abu Dhabi had no paved roads, only one hospital clinic, and depended on rainwater and wells!',
      story: [
        'Following the 1930s collapse of the natural pearl trade, towns across the Trucial Coast faced severe scarcity with few exportable resources. In 1958, exploration teams operating out of Das Island struck commercial oil at the offshore Umm Shaif field, followed closely by major onshore discoveries at Bab and Murban.',
        'By 1962, the first tanker of Abu Dhabi crude departed Das Island, initiating an extraordinary economic transformation. Under Sheikh Zayed from 1966 onward, oil revenues were channeled into free schools, hospitals, housing, ports, and a sovereign fund to safeguard future generations.'
      ],
      whyItMattered: [
        'Ended the post-pearling economic crisis and financed universal education, healthcare, and modern utilities.',
        'Provided the fiscal bedrock that enabled Abu Dhabi to champion and fund the 1971 federation.'
      ],
      evidence: '1958 Umm Shaif drilling logs and 1962 Das Island export terminal shipping records.',
      articles: [
        { label: 'Das Island', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Das_Island' }
      ],
      books: [
        { title: 'From Trucial States to United Arab Emirates', author: 'Frauke Heard-Bey', year: '1982', note: 'Essential eyewitness history of pre-oil life and the oil transition.' }
      ]
    },
    {
      id: 'dom-uae-4',
      title: 'Signing of the Union Agreement at Union House',
      year: 1971,
      yearLabel: '1971 CE',
      era: 'modern',
      aspect: 'history',
      domain: 'history',
      category: 'National Founding',
      location: 'Dubai, United Arab Emirates',
      country: 'United Arab Emirates',
      coords: [55.2708, 25.2428],
      domestic: true,
      summary: 'On December 2, 1971, rulers met at Union House in Dubai to establish the sovereign United Arab Emirates.',
      kidSummary: 'Instead of staying tiny separate towns, the rulers of six desert and seaside emirates met in Dubai in 1971 and shook hands to become one united country!',
      funFact: 'The UAE flag—with red, green, white, and black stripes—was designed by a 19-year-old Emirati named Abdullah Mohammed Al Maainah just days before Union Day!',
      story: [
        'When Britain announced in 1968 that it would end its protective treaties across the Gulf, nine regional rulers debated forming a broad confederation. When Bahrain and Qatar opted for separate independence in 1971, Sheikh Zayed of Abu Dhabi and Sheikh Rashid of Dubai led tireless negotiations to unite the remaining emirates.',
        'On December 2, 1971, the rulers of Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, and Fujairah signed the provisional constitution at Jumeirah’s Union House, electing Sheikh Zayed as President. Ras Al Khaimah joined on February 10, 1972, completing a rare peaceful voluntary federation in the modern Middle East.'
      ],
      whyItMattered: [
        'Created the Arab world’s most enduring modern federal union through peaceful diplomacy rather than conquest.',
        'Established the Supreme Council of Rulers and federal institutions that balanced local heritage with national unity.'
      ],
      evidence: 'Original 1971 Provisional Constitution and photographic archives preserved at Etihad Museum (Union House), Dubai.',
      articles: [
        { label: 'History of the United Arab Emirates', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_the_United_Arab_Emirates' }
      ],
      books: [
        { title: 'Zayed: From Challenges to Union', author: 'National Archives of the UAE', year: '2018', note: 'Documented chronicle of the diplomatic road to December 2, 1971.' }
      ]
    },
    {
      id: 'dom-uae-5',
      title: 'Emirates Mars Mission "Hope" Probe Reaches Mars Orbit',
      year: 2021,
      yearLabel: '2021 CE',
      era: 'modern',
      aspect: 'science',
      domain: 'science',
      category: 'Space Exploration',
      location: 'Abu Dhabi, United Arab Emirates',
      country: 'United Arab Emirates',
      coords: [54.3773, 24.4539],
      domestic: true,
      summary: 'Coordinated by the UAE Space Agency, the Hope Probe entered Martian orbit in 2021, marking the Arab world’s first interplanetary mission.',
      kidSummary: 'Just 50 years after becoming a country, Emirati scientists and engineers built a robotic spaceship named Hope and flew it all the way to Mars!',
      funFact: 'Nearly 80% of the Hope Probe’s science team were women, led by mission science lead Sarah Al Amiri!',
      story: [
        'Announced in 2014 as part of the UAE’s strategy to build a knowledge-based economy, the Emirates Mars Mission tasked a young team of Emirati engineers and scientists—working alongside international university partners—with designing an orbiter within six years. Overseen by the UAE Space Agency in Abu Dhabi and operated from Dubai, the team built Al-Amal ("Hope") to study Mars’s weather cycles and atmospheric escape.',
        'Launched in July 2020 and executing a tense 27-minute orbital insertion burn on February 9, 2021, the UAE became only the fifth entity worldwide to reach Mars. Its open-access dataset quickly revealed new details about Martian dust storms and discrete auroras.'
      ],
      whyItMattered: [
        'Demonstrated how strategic investment in STEM education propelled a young nation into deep-space science.',
        'Provided planetary scientists globally with the first complete day-and-night picture of the Martian atmosphere.'
      ],
      evidence: 'UAE Space Agency telemetry logs and peer-reviewed Martian atmospheric datasets released publicly since 2021.',
      articles: [
        { label: 'Emirates Mars Mission', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Emirates_Mars_Mission' }
      ],
      books: [
        { title: 'The Emirates Mars Mission', author: 'Omran Sharaf & Sarah Al Amiri (mission papers)', year: '2021', note: 'Technical and human overview of building the Arab world’s first Mars orbiter.' }
      ]
    }
  ]
};

// ============================================================================
// 2. IRAN
// ============================================================================
window.CHRONO_DEEP_CHRONICLES['iran'] = {
  tagline: 'Three millennia of Persian empires, silk-road scholarship, exquisite poetry, and constitutional revolutions.',
  zoom: 2.6,
  quickFacts: {
    roots: 'Elamite civilization (c. 3200 BCE) & Achaemenid Persian Empire (550 BCE)',
    statehood: '1501 (Safavid reunification) · 1906 (Constitutional Monarchy) · 1979 (Islamic Republic)',
    turningPoint: '1906 Constitutional Revolution introducing Iran’s first elected parliament',
    legacy: 'Persian literature, qanat irrigation, algebra/astronomy, and enduring architectural geometry'
  },
  eras: [
    {
      period: '3200 BCE – 651 CE',
      title: 'Elam, Cyrus & Imperial Persia',
      narrative: 'From ancient Elamite cities in Khuzestan to Cyrus the Great’s founding of the Achaemenid Empire in 550 BCE, Persia forged one of antiquity’s best-organized realms. Royal roads, postal relays, and underground qanat irrigation bound mountains and deserts together while respecting local customs and faiths. Later Parthian and Sasanian dynasties rivaled Rome, patronized Gondishapur’s medical academy, and refined Persian statecraft.',
      keyMoment: 'In 539 BCE, Cyrus the Great entered Babylon and issued the Cyrus Cylinder proclaiming restoration of displaced peoples and temples.'
    },
    {
      period: '651 – 1501 CE',
      title: 'Islamic Golden Age & Persian Renaissance',
      narrative: 'After the Arab conquest, Iranian cities like Nishapur, Shiraz, Rayy, and Bukhara became powerhouses of the Islamic Golden Age. Thinkers such as Ibn Sina (Avicenna), Al-Razi, and Omar Khayyam wrote pioneering works in medicine, chemistry, and mathematics while poets Ferdowsi, Rumi, Saadi, and Hafez reborn the Persian language as a literary jewel. Even devastating Mongol invasions under Hulagu Khan sparked scientific patronage at the Maragheh Observatory.',
      keyMoment: 'Around 1010 CE, Ferdowsi completed the Shahnameh ("Book of Kings"), preserving pre-Islamic Iranian myth and language in 50,000 couplets.'
    },
    {
      period: '1501 – 1796 CE',
      title: 'The Safavid Empire & Isfahan',
      narrative: 'In 1501, Shah Ismail I established the Safavid Dynasty, reuniting Iran after centuries of fragmentation and making Twelver Shia Islam the state religion—a defining pillar of modern Iranian identity. Under Shah Abbas the Great, Iran centralized its military, boosted silk exports through Armenian and Persian merchant networks, and relocated its capital to Isfahan. Turquoise-tiled mosques, arched bridges, and royal squares turned Isfahan into one of the early modern world’s grandest cities.',
      keyMoment: 'In 1598, Shah Abbas transformed Isfahan around Naqsh-e Jahan Square, famously celebrated as "half the world."'
    },
    {
      period: '1796 – 1979 CE',
      title: 'Constitutional Struggle & Pahlavi Modernization',
      narrative: 'Under the Qajar Dynasty, Iran lost Caucasian territories to Russia and faced intense British-Russian imperial rivalry alongside the 1901 D’Arcy oil concession. Civic outrage over foreign domination culminated in the 1906 Constitutional Revolution, creating Iran’s first parliament (Majlis) and written constitution. After Reza Shah took power in 1925, the Pahlavi state built railways, universities, and secular courts, though Prime Minister Mohammad Mossadegh’s 1951 oil nationalization ended in a 1953 coup.',
      keyMoment: 'In August 1906, mass sit-ins by merchants, clerics, and reformers forced Shah Mozaffar ad-Din to grant Iran’s first parliament.'
    },
    {
      period: '1979 CE – Present',
      title: 'The Islamic Republic & Modern Society',
      narrative: 'Deep resentment over autocracy, rapid unequal modernization, and foreign intervention erupted into the 1979 Revolution, which toppled the monarchy and established the Islamic Republic under Ayatollah Khomeini. Soon after, Iran endured the devastating eight-year Iran–Iraq War (1980–1988), forging deep national resilience alongside strict political and social controls. Today, a highly urbanized, university-educated Iranian society continues to debate reform, economic sanctions, and civic freedoms while producing acclaimed cinema and science.',
      keyMoment: 'In February 1979, the Pahlavi monarchy collapsed and a national referendum established the Islamic Republic of Iran.'
    }
  ],
  pillars: {
    formation: 'Iran’s modern borders took shape through the 1501 Safavid reunification and 19th-century treaties with the Russian and British empires. Its civic consciousness crystallized in the 1906 Constitutional Revolution, which curtailed absolute monarchy with an elected Majlis and codified legal equality. Following 20th-century oil nationalism and the 1979 Revolution, the country adopted a unique hybrid constitution pairing elected institutions with clerical oversight.',
    science: 'Iranian scholarship bridged ancient Greek, Indian, and Islamic science across centuries—from Ibn Sina’s Canon of Medicine and Al-Razi’s clinical observation of smallpox to Nasir al-Din al-Tusi’s trigonometry at Maragheh. In 1079, poet-mathematician Omar Khayyam helped devise the Jalali solar calendar, still one of the most accurate calendars ever engineered. Modern Iran retains strong traditions in mathematics, medicine, aerospace, and engineering, reflected in figures like Fields Medalist Maryam Mirzakhani.',
    economics: 'Historically, Iran prospered along Silk Road caravan arteries connecting China to the Mediterranean through thriving bazaars in Tabriz, Isfahan, and Shiraz, supported by qanat-fed agriculture and fine carpets. The 1908 discovery of oil in Khuzestan and the Abadan Refinery integrated Iran into global energy markets, sparking fierce struggles over resource sovereignty in 1951. Today, Iran balances vast oil and gas reserves with domestic manufacturing, petrochemicals, and agriculture under decades of international sanctions.',
    culture: 'Persian culture is anchored in lyric and epic poetry—Ferdowsi, Hafez, Saadi, and Rumi—whose verses are still recited from memory in everyday conversation. Masterpieces of calligraphy, miniature painting, hand-knotted carpets, and turquoise-domed muqarnas architecture reflect centuries of refined geometry and gardens (the origin of the English word "paradise"). In the modern era, Iranian cinema led by Abbas Kiarostami and Asghar Farhadi has earned worldwide acclaim.'
  },
  figures: [
    { name: 'Cyrus the Great', role: 'Founder of the Achaemenid Persian Empire and pioneer of imperial tolerance (6th century BCE)' },
    { name: 'Ibn Sina (Avicenna)', role: 'Polymath whose Canon of Medicine served as a standard textbook across Eurasia for centuries' },
    { name: 'Omar Khayyam', role: '11th-century astronomer, algebraist, and Rubaiyat poet who reformed the solar calendar' },
    { name: 'Mohammad Mossadegh', role: 'Demarcating 20th-century Prime Minister who nationalized Iran’s oil industry in 1951' }
  ],
  domesticEvents: [
    {
      id: 'dom-iran-1',
      title: 'Construction of Persepolis, Ceremonial Capital of Persia',
      year: -515,
      yearLabel: '515 BCE',
      era: 'antiquity',
      aspect: 'history',
      domain: 'history',
      category: 'Imperial Architecture',
      location: 'Persepolis (Marvdasht), Iran',
      country: 'Iran',
      coords: [52.8916, 29.9352],
      domestic: true,
      summary: 'Darius the Great began building Persepolis in 515 BCE as the grand spring capital showcasing the diversity of the Achaemenid Empire.',
      kidSummary: 'Persian king Darius built a dazzling stone city on a mountain terrace where visitors from 23 different nations brought gifts every spring!',
      funFact: 'Carvings on Persepolis’s staircases show emissaries holding hands gently—unusual in ancient art, which usually showed conquered peoples in chains!',
      story: [
        'Around 515 BCE, King Darius I ordered artisans, stonemasons, and architects from Egypt, Lydia, Babylon, and Media to carve an immense limestone terrace at the foot of Kuh-e Rahmat near modern Shiraz. Named Parsa by the Persians and Persepolis by the Greeks, the complex served as a ceremonial showcase for Nowruz (Persian New Year) delegations.',
        'Clay fortification tablets unearthed at the site reveal something remarkable: workers—including women, artisans, and travelers—received documented wages in silver and grain rather than being depicted solely as anonymous forced labor. Though Alexander the Great burned its palaces in 330 BCE, its winged bulls and processional reliefs still stand.'
      ],
      whyItMattered: [
        'Became an enduring symbol of Iranian architectural synthesis, uniting Mesopotamian, Egyptian, and Anatolian craftsmanship.',
        'Its administrative clay tablets revolutionized historians’ understanding of ancient Persian wages, bureaucracy, and roads.'
      ],
      evidence: 'Surviving monumental ruins of Apadana Palace and thousands of Elamite Persepolis Fortification Tablets.',
      articles: [
        { label: 'Persepolis', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Persepolis' }
      ],
      books: [
        { title: 'Shadows in the Desert: Ancient Persia at War', author: 'Kaveh Farrokh', year: '2007', note: 'Accessible illustrated look at Achaemenid and Sasanian Persia.' }
      ]
    },
    {
      id: 'dom-iran-2',
      title: 'Omar Khayyam & the Jalali Solar Calendar Reform',
      year: 1079,
      yearLabel: '1079 CE',
      era: 'postclassical',
      aspect: 'science',
      domain: 'science',
      category: 'Astronomy & Mathematics',
      location: 'Nishapur, Iran',
      country: 'Iran',
      coords: [58.7958, 36.2133],
      domestic: true,
      summary: 'Working under Seljuk patronage, Nishapur polymath Omar Khayyam calculated the length of the solar year with extraordinary precision.',
      kidSummary: 'Nearly 500 years before Europe fixed its leap-year calendar, Iranian scientist Omar Khayyam helped to measure the year so well that his calendar kept in step with the seasons for centuries.',
      funFact: 'Khayyam also wrote a groundbreaking book on algebra that solved cubic equations geometrically using intersecting curves!',
      story: [
        'Born in the Silk Road metropolis of Nishapur in Khorasan, Omar Khayyam was celebrated in his lifetime far more as a master mathematician and astronomer than as a poet. Invited by Sultan Malik-Shah I and vizier Nizam al-Mulk to lead a team of astronomers, he helped to measure the length of the year very precisely. His exact figure is not known. The very long numbers on some websites are modern.',
        'Completed in 1079 CE, the resulting Jalali calendar anchored New Year’s Day (Nowruz) directly to the exact astronomical vernal equinox. It keeps closer to the seasons than the Gregorian calendar introduced in Europe five centuries later, and a version of it remains the basis of Iran’s civil calendar today.'
      ],
      whyItMattered: [
        'Delivered one of the most astronomically accurate calendars in human history.',
        'Advanced geometric algebra and mathematical proof traditions across the Islamic world and later Europe.'
      ],
      evidence: 'Medieval astronomical zij tables and Khayyam’s surviving Treatise on Demonstration of Problems of Algebra.',
      articles: [
        { label: 'Omar Khayyam', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Omar_Khayyam' }
      ],
      books: [
        { title: 'Omar Khayyam the Mathematician', author: 'Roshdi Rashed & B. Vahabzadeh', year: '2000', note: 'Clear translation and commentary on Khayyam’s scientific breakthroughs.' }
      ]
    },
    {
      id: 'dom-iran-3',
      title: 'Shah Abbas Transforms Isfahan into a Safavid Jewel',
      year: 1598,
      yearLabel: '1598 CE',
      era: 'renaissance',
      aspect: 'history',
      domain: 'culture',
      category: 'Urbanism & Art',
      location: 'Isfahan, Iran',
      country: 'Iran',
      coords: [51.6660, 32.6546],
      domestic: true,
      summary: 'Moving the Safavid capital to Isfahan in 1598 launched a golden age of tilework, garden boulevards, and cosmopolitan trade.',
      kidSummary: 'In 1598, Shah Abbas redesigned the city of Isfahan around a giant royal square lined with glowing blue-tiled mosques, shady tree avenues, and bustling workshops!',
      funFact: 'The Shah Mosque’s acoustic dome in Isfahan was engineered so a soft whisper directly beneath the center echoes clearly across the entire hall!',
      story: [
        'When Shah Abbas I moved the Safavid capital southward to Isfahan in 1598, he envisioned a planned metropolis where royalty, faith, commerce, and nature met seamlessly. At its heart stood Naqsh-e Jahan ("Image of the World") Square—one of the largest public plazas on Earth—framed by the Shah Mosque, Sheikh Lotfollah Mosque, Ali Qapu Palace, and the Grand Bazaar.',
        'Tree-lined Chahar Bagh Boulevard led down to multi-arched bridges across the Zayandeh River, while Armenian merchants resettled in New Julfa turned Isfahan into a global hub of Persian raw silk. Foreign visitors marveled at its clean water channels, coffeehouses, and painted workshops.'
      ],
      whyItMattered: [
        'Created the defining masterpiece of Safavid architecture, urban planning, and cobalt-blue ceramic art.',
        'Linked Iran directly to global European and Asian silk commerce in the 17th century.'
      ],
      evidence: 'Standing Safavid monuments around Naqsh-e Jahan Square and 17th-century Persian and European travelogues.',
      articles: [
        { label: 'Naqsh-e Jahan Square', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Naqsh-e_Jahan_Square' }
      ],
      books: [
        { title: 'Isfahan: Pearl of Persia', author: 'Wilfrid Blunt', year: '1966', note: 'Vivid cultural portrait of Shah Abbas’s architectural renaissance.' }
      ]
    },
    {
      id: 'dom-iran-4',
      title: 'Iranian Constitutional Revolution Establishes First Parliament',
      year: 1906,
      yearLabel: '1906 CE',
      era: 'modern',
      aspect: 'history',
      domain: 'history',
      category: 'Constitutional Reform',
      location: 'Tehran, Iran',
      country: 'Iran',
      coords: [51.3890, 35.6892],
      domestic: true,
      summary: 'Grassroots protests in 1906 forced the Qajar monarchy to grant Iran’s first elected parliament (Majlis) and written constitution.',
      kidSummary: 'In 1906, shopkeepers, students, and thinkers in Tehran staged giant peaceful sit-ins until the king agreed to share power with an elected parliament!',
      funFact: 'Over 14,000 Tehran residents camped peacefully in tent cities for weeks during the summer of 1906, organizing their own kitchens and debates until the royal decree was signed!',
      story: [
        'By the early 1900s, Iranians were outraged by corrupt royal finances, punishing foreign loans, and unequal concessions handed to Britain and Russia. When merchants were publicly flogged over sugar prices in late 1905, Tehran’s bazaars closed in protest and thousands sought sanctuary (bast) demanding a House of Justice.',
        'In August 1906, an ailing Mozaffar ad-Din Shah relented and signed the decree establishing the National Consultative Assembly (Majlis). The resulting 1906–1907 Constitution introduced separation of powers and civil rights—marking the first modern democratic constitutional movement in the Middle East.'
      ],
      whyItMattered: [
        'Created Iran’s first written constitution and parliamentary tradition, inspiring constitutional movements across neighboring empires.',
        'Forged modern Iranian civic politics uniting merchants, intellectuals, and constitutionalist clerics.'
      ],
      evidence: 'Original signed 1906 Royal Proclamation and Fundamental Law manuscripts in Tehran’s Majlis Library.',
      articles: [
        { label: 'Persian Constitutional Revolution', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Persian_Constitutional_Revolution' }
      ],
      books: [
        { title: 'The Iranian Constitutional Revolution, 1906–1911', author: 'Janet Afary', year: '1996', note: 'Rich social history highlighting everyday citizens, women’s associations, and debates.' }
      ]
    },
    {
      id: 'dom-iran-5',
      title: 'Abadan Oil Refinery & the Struggle for Oil Sovereignty',
      year: 1912,
      yearLabel: '1912 CE',
      era: 'modern',
      aspect: 'history',
      domain: 'economics',
      category: 'Industrial Economy',
      location: 'Abadan, Iran',
      country: 'Iran',
      coords: [48.3043, 30.3392],
      domestic: true,
      summary: 'Commissioned in 1912 on the Shatt al-Arab, the Abadan Refinery became the world’s largest oil plant and epicenter of Iran’s 1951 nationalization.',
      kidSummary: 'Starting in 1912, a giant oil refinery in Abadan fueled ships across the oceans—and sparked Iran’s historic fight to own its own natural resources!',
      funFact: 'At its mid-20th-century peak, Abadan hosted one of the first planned industrial towns in the Middle East—complete with cinemas, sports clubs, and an international airport!',
      story: [
        'Four years after oil gushed at Masjed Soleyman in 1908, pipelines carried Khuzestan crude to the river island of Abadan, where the Anglo-Persian Oil Company opened a massive refinery in 1912. When Britain’s Royal Navy switched from coal to oil, Abadan became one of the most strategically vital industrial sites on Earth.',
        'Yet Iranian workers and citizens received only a fraction of the profits, fueling intense resentment over colonial-style contracts. In 1951, Prime Minister Mohammad Mossadegh nationalized the refinery and the oil industry, triggering a global crisis that still shapes Iranian economic nationalism.'
      ],
      whyItMattered: [
        'Inaugurated the Middle East’s modern petroleum economy and transformed Iran’s industrial workforce.',
        'Made Abadan the symbolic heart of resource sovereignty movements across the Global South.'
      ],
      evidence: 'Abadan Refinery industrial archives, 1951 Oil Nationalization Act, and British/Iranian diplomatic records.',
      articles: [
        { label: 'Abadan Refinery', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Abadan_Refinery' }
      ],
      books: [
        { title: 'All the Shah’s Men', author: 'Stephen Kinzer', year: '2003', note: 'Gripping narrative of Abadan, Mossadegh’s oil nationalization, and 1953.' }
      ]
    }
  ]
};

// ============================================================================
// 3. IRAQ
// ============================================================================
window.CHRONO_DEEP_CHRONICLES['iraq'] = {
  tagline: 'The Cradle of Civilization between the Tigris and Euphrates, where writing, law, and algebra were born.',
  zoom: 3.6,
  quickFacts: {
    roots: 'Sumerian city-states of Uruk and Ur (c. 3500 BCE), Akkad, Babylon, and Assyria',
    statehood: '1921 (Kingdom of Iraq) · 1932 (Independence) · 1958 (Republic)',
    turningPoint: '762 CE founding of circular Baghdad as the Abbasid scientific capital',
    legacy: 'Cuneiform writing, 60-minute hours, Hammurabi’s law code, and Abbasid algebra'
  },
  eras: [
    {
      period: '3500 – 539 BCE',
      title: 'Sumer, Babylon & Assyria',
      narrative: 'Between the fertile floodplains of the Tigris and Euphrates, Sumerians built humanity’s first cities, invented cuneiform writing on clay tablets, and counted in sixties, which is why our hours still have 60 minutes and our circles 360 degrees. Subsequent Akkadian, Babylonian, and Assyrian empires codified written law under Hammurabi, erected ziggurats, and compiled royal libraries. By the 6th century BCE, Nebuchadnezzar II turned Babylon into antiquity’s most dazzling walled metropolis.',
      keyMoment: 'Around 650 BCE, Assyrian King Ashurbanipal assembled over 30,000 clay tablets at Nineveh, preserving the Epic of Gilgamesh.'
    },
    {
      period: '539 BCE – 637 CE',
      title: 'Persian & Hellenistic Crossroads',
      narrative: 'After Cyrus the Great absorbed Babylon into the Persian Empire, Mesopotamia served as an agricultural breadbasket and commercial hub connecting the Mediterranean to India. Alexander the Great died in Babylon in 323 BCE, leaving Greek-speaking Seleucid cities alongside enduring Aramaic and Babylonian astronomical schools. Later, Parthian and Sasanian rulers governed from twin capitals at Seleucia-Ctesiphon on the Tigris.',
      keyMoment: 'Babylonian scribes in the Hellenistic era perfected mathematical astronomy capable of predicting eclipses and the paths of the planets.'
    },
    {
      period: '637 – 1258 CE',
      title: 'The Abbasid Golden Age',
      narrative: 'In 762 CE, Caliph al-Mansur founded Baghdad as a planned circular "City of Peace," quickly turning Iraq into the wealthiest and most intellectually vibrant region on Earth. Scholars at the House of Wisdom translated Greek, Persian, and Sanskrit science into Arabic while making original leaps in algebra, optics, and medicine. Basra flourished as an Indian Ocean trade gateway until Mongol armies sacked Baghdad in 1258, shattering its irrigation canals.',
      keyMoment: 'Around 830 CE in Baghdad, Al-Khwarizmi authored the foundational treatise on algebra (al-jabr) and Hindu-Arabic numerals.'
    },
    {
      period: '1534 – 1920 CE',
      title: 'Ottoman Provinces of Mesopotamia',
      narrative: 'For nearly four centuries, the lands of modern Iraq formed three distinct Ottoman provinces—Mosul in the north, Baghdad in the center, and Basra in the south. Rival Ottoman and Safavid empires contested the shrine cities of Najaf and Karbala while tribal confederations, Kurdish emirates, and river merchants shaped daily life. World War I shattered Ottoman rule, bringing British military occupation and sparking the nationwide 1920 anti-colonial revolt.',
      keyMoment: 'In 1920, Iraqis across Sunni, Shia, and tribal communities rose together in the Great Iraqi Revolution against British mandate rule.'
    },
    {
      period: '1921 CE – Present',
      title: 'Kingdom, Republic & Modern Reconstruction',
      narrative: 'Britain joined Mosul, Baghdad, and Basra into the Kingdom of Iraq in 1921 under King Faisal I, achieving formal independence and League of Nations membership in 1932. Growing oil wealth and anti-colonial nationalism led to the 1958 republican revolution, followed later by decades of Ba’athist dictatorship, destructive wars with Iran and Kuwait, and international sanctions. Following the 2003 overthrow of Saddam Hussein, Iraq adopted a federal parliamentary constitution in 2005 and continues rebuilding its diverse cities and heritage.',
      keyMoment: 'On October 3, 1932, Iraq became the first League of Nations mandate territory to achieve recognized sovereign independence.'
    }
  ],
  pillars: {
    formation: 'Modern Iraq emerged from the post–World War I collapse of the Ottoman Empire when Britain merged the three former provinces of Mosul, Baghdad, and Basra under a League of Nations Mandate. Following the 1920 uprising, Iraq became a constitutional monarchy in 1921 and won formal independence in 1932, making it the first Arab mandate state to enter the League of Nations. A 1958 military revolution replaced the monarchy with a republic, and the current federal constitution was ratified in 2005.',
    science: 'Iraq gave humanity its first systematic arithmetic and astronomy: Mesopotamian scribes invented base-60 timekeeping, geometric land surveying, and clay-tablet star tables. More than a millennium later, Abbasid Baghdad’s House of Wisdom sparked another scientific revolution—Al-Khwarizmi created algebra, the Banu Musa brothers engineered programmable automata, and Al-Kindi pioneered cryptanalysis. Today’s Iraqi universities and heritage labs also lead global efforts to digitize surviving cuneiform archives.',
    economics: 'Ancient Mesopotamia’s wealth rested on canal-irrigated barley, dates, wool textiles, and river barges trading timber and lapis lazuli. Under the Abbasids, Basra’s ports and Baghdad’s paper mills anchored Eurasian trade from China to Spain. In the 20th century, massive petroleum discoveries—beginning at Kirkuk’s Baba Gurgur in 1927 and expanding across Basra—made oil Iraq’s dominant economic engine.',
    culture: 'Iraq’s cultural legacy stretches from the world’s earliest written epic (Gilgamesh) and the towering Ishtar Gate to the golden domes of Najaf, Karbala, and Samarra. Baghdad’s medieval literary salons inspired One Thousand and One Nights, while modern Iraq gave the Arab world pioneering free-verse poetry through Badr Shakir al-Sayyab and Nazik al-Malaika. Traditional maqam music, reed-marsh architecture in the south, and vibrant Baghdad book markets on Mutanabbi Street keep that heritage alive.'
  },
  figures: [
    { name: 'Hammurabi', role: 'Babylonian king whose 18th-century BCE stele stands among history’s most famous written legal codes' },
    { name: 'Muhammad ibn Musa al-Khwarizmi', role: '9th-century Baghdad scholar whose name gave us "algorithm" and whose book named "algebra"' },
    { name: 'Nazik al-Malaika', role: 'Baghdad-born poet (1923–2007) who pioneered modern Arabic free-verse poetry' },
    { name: 'Zaha Hadid', role: 'Baghdad-born Pritzker Prize–winning architect celebrated globally for visionary curves' }
  ],
  domesticEvents: [
    {
      id: 'dom-iraq-1',
      title: 'Royal Library of Ashurbanipal at Nineveh',
      year: -650,
      yearLabel: 'c. 650 BCE',
      era: 'antiquity',
      aspect: 'history',
      domain: 'culture',
      category: 'Literature & Archives',
      location: 'Nineveh (Mosul), Iraq',
      country: 'Iraq',
      coords: [43.1525, 36.3594],
      domestic: true,
      summary: 'Assyrian King Ashurbanipal gathered over 30,000 baked clay tablets at Nineveh, in one of the oldest libraries that we know, sorted by subject.',
      kidSummary: 'Around 650 BCE, an Assyrian king sent scribes across Mesopotamia to copy every poem, medical recipe, and star chart onto clay tablets for his giant library in Nineveh!',
      funFact: 'When Nineveh burned in 612 BCE, the fire actually baked the clay library tablets rock-hard—saving the Epic of Gilgamesh for archaeologists 2,500 years later!',
      story: [
        'Unlike earlier kings who boasted only of military conquests, Assyria’s Ashurbanipal prided himself on reading ancient Sumerian and Akkadian scripts. From his palace at Nineveh across the Tigris from modern Mosul, he dispatched agents to collect and copy medical texts, dictionaries, astronomy omens, contracts, and literary epics.',
        'Organized by subject in labeled rooms and baskets, the collection held more than 30,000 cuneiform tablets—including the clearest surviving version of the Epic of Gilgamesh. When Nineveh fell in 612 BCE, the blazing fire hardened the clay archive rather than destroying it.'
      ],
      whyItMattered: [
        'Preserved nearly half of all surviving Mesopotamian literature, science, and mythology for the modern world.',
        'Demonstrated early library cataloging, colophons, and scholarly preservation practices.'
      ],
      evidence: 'Over 30,000 cuneiform tablets excavated at Kouyunjik (Nineveh) in the 1840s–1850s, now archived in Mosul and London.',
      articles: [
        { label: 'Library of Ashurbanipal', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Library_of_Ashurbanipal' }
      ],
      books: [
        { title: 'The Buried Book', author: 'David Damrosch', year: '2006', note: 'Fascinating story of Nineveh’s library and the rediscovery of Gilgamesh.' }
      ]
    },
    {
      id: 'dom-iraq-2',
      title: 'Ishtar Gate & Neo-Babylonian Urban Renaissance',
      year: -575,
      yearLabel: 'c. 575 BCE',
      era: 'antiquity',
      aspect: 'history',
      domain: 'history',
      category: 'Ancient Cities',
      location: 'Babylon, Iraq',
      country: 'Iraq',
      coords: [44.4209, 32.5364],
      domestic: true,
      summary: 'Nebuchadnezzar II rebuilt Babylon with glazed cobalt-blue brick walls, the Ishtar Gate, and monumental ziggurats.',
      kidSummary: 'Around 575 BCE, Babylon’s builders covered a gigantic city gate in shimmering blue bricks stamped with golden lions, bulls, and dragons!',
      funFact: 'Babylon’s Processional Way was lined with 120 glazed roaring lions—built so wide that several chariots could parade side by side!',
      story: [
        'Under King Nebuchadnezzar II in the 6th century BCE, Babylon became the largest and most celebrated city of the ancient world, straddling the Euphrates River behind massive double walls. Its northern ceremonial entrance, the Ishtar Gate, rose in luminous lapis-lazuli-colored glazed brick adorned with reliefs of sacred bulls and dragon-serpents (mushhushshu).',
        'Beyond its defensive might, Neo-Babylonian Babylon pulsed as an astronomical and commercial capital whose astronomers tracked planetary cycles with remarkable precision. Its urban grandeur left an indelible mark on ancient Greek, Persian, and biblical imagination.'
      ],
      whyItMattered: [
        'Set a benchmark for monumental urban architecture and glazed ceramic engineering in antiquity.',
        'Anchored late Mesopotamian astronomical and mathematical scholarship.'
      ],
      evidence: 'Excavated foundations and glazed brick fragments of Babylon, inscribed Nebuchadnezzar foundation cylinders.',
      articles: [
        { label: 'Ishtar Gate', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Ishtar_Gate' }
      ],
      books: [
        { title: 'Babylon: Mesopotamia and the Birth of Civilization', author: 'Paul Kriwaczek', year: '2010', note: 'Lively sweep from Sumerian origins through Nebuchadnezzar’s Babylon.' }
      ]
    },
    {
      id: 'dom-iraq-3',
      title: 'Basra Flourishes as the Abbasid Indian Ocean Gateway',
      year: 765,
      yearLabel: 'c. 765 CE',
      era: 'postclassical',
      aspect: 'history',
      domain: 'economics',
      category: 'Maritime Trade',
      location: 'Basra, Iraq',
      country: 'Iraq',
      coords: [47.7804, 30.5085],
      domestic: true,
      summary: 'Positioned near the Shatt al-Arab estuary, Basra linked Iraq’s river networks with dhow voyages reaching India, East Africa, and Tang China.',
      kidSummary: 'In the 700s, merchants in Basra loaded wooden dhows with dates, glassware, and textiles and sailed all the way to India and China—inspiring Sinbad the Sailor!',
      funFact: 'Basra’s scholar Al-Jahiz wrote a 7-volume Book of Animals in the 800s that described food chains and how environments shape creatures centuries before Darwin!',
      story: [
        'Founded in 636 CE near the confluence of the Tigris and Euphrates, Basra rapidly grew from a desert garrison into the maritime lung of the Abbasid Caliphate. Canal networks turned its surrounds into vast date-palm plantations, while its docks welcomed silk, porcelain, camphor, and spices arriving from Guangzhou, Malabar, and Zanzibar.',
        'Alongside bustling bazaars and banking houses using early credit notes (suftaja), Basra nurtured Arabic grammar, rationalist philosophy, and natural history. Its daring long-distance captains inspired the legendary Voyages of Sinbad.'
      ],
      whyItMattered: [
        'Connected Mesopotamian river trade directly into the first truly global Afro-Eurasian maritime network.',
        'Fostered early Arabic prose literature, linguistics, and empirical natural observation.'
      ],
      evidence: 'Abbasid maritime geographies (Akhbar al-Sin wa’l-Hind), Tang ceramic sherds in Gulf ports, and Al-Jahiz’s manuscripts.',
      articles: [
        { label: 'Basra', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Basra' }
      ],
      books: [
        { title: 'Iraq’s Golden Age: The Rise and Fall of the Abbasids', author: 'Hugh Kennedy (When Baghdad Ruled the Muslim World)', year: '2004', note: 'Engaging portrait of Abbasid Baghdad, Basra, and court life.' }
      ]
    },
    {
      id: 'dom-iraq-4',
      title: 'House of Wisdom & Al-Khwarizmi’s Treatise on Algebra',
      year: 830,
      yearLabel: 'c. 830 CE',
      era: 'postclassical',
      aspect: 'science',
      domain: 'science',
      category: 'Mathematics & Science',
      location: 'Baghdad, Iraq',
      country: 'Iraq',
      coords: [44.3661, 33.3152],
      domestic: true,
      summary: 'At Caliph al-Ma’mun’s House of Wisdom in Baghdad, Al-Khwarizmi unified Greek geometry and Indian numerals to create modern algebra.',
      kidSummary: 'In 830 CE in Baghdad, a genius mathematician named Al-Khwarizmi wrote a step-by-step puzzle book that invented algebra and helped spread the numbers 0 through 9!',
      funFact: 'Every time you hear the word "algorithm" in coding or math, you are saying a Latinized version of Al-Khwarizmi’s own name!',
      story: [
        'Under Caliph al-Ma’mun in early 9th-century Baghdad, scholars of Muslim, Christian, Jewish, and Sabian backgrounds gathered at the Bayt al-Hikma (House of Wisdom) to translate scientific treasures from Greek, Syriac, Pahlavi, and Sanskrit into Arabic. Paper-making workshops in Baghdad made books vastly cheaper and more abundant than parchment.',
        'Around 830 CE, Persian-born scholar Muhammad ibn Musa al-Khwarizmi published Al-Kitab al-Mukhtasar fi Hisab al-Jabr wal-Muqabala—establishing algebra as an independent discipline for solving linear and quadratic equations. A companion book introduced Hindu-Arabic positional decimals and zero to the Islamic world and eventually Europe.'
      ],
      whyItMattered: [
        'Gave mathematics the discipline of algebra ("al-jabr") and popularized the algorithmic method.',
        'Synthesized ancient Eurasian knowledge into a shared Arabic scientific language.'
      ],
      evidence: 'Surviving Arabic and medieval Latin manuscripts of Al-Khwarizmi’s Al-Jabr preserved in Oxford and Europe.',
      articles: [
        { label: 'House of Wisdom', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/House_of_Wisdom' }
      ],
      books: [
        { title: 'The House of Wisdom: How Arabic Science Saved Ancient Knowledge', author: 'Jim Al-Khalili', year: '2010', note: 'Warm, crystal-clear journey through Baghdad’s scientific Golden Age by an Iraqi-born physicist.' }
      ]
    },
    {
      id: 'dom-iraq-5',
      title: 'The Great Iraqi Revolution Sparks Modern Independence',
      year: 1920,
      yearLabel: '1920 CE',
      era: 'modern',
      aspect: 'history',
      domain: 'history',
      category: 'Independence Movement',
      location: 'Najaf, Iraq',
      country: 'Iraq',
      coords: [44.3463, 31.9996],
      domestic: true,
      summary: 'Centered along the Euphrates in Najaf and Karbala, the 1920 uprising united diverse Iraqis against British Mandate rule and paved the way for statehood.',
      kidSummary: 'In 1920, towns across Iraq joined together to protest foreign rule, convincing Britain to end direct control and create an Iraqi government!',
      funFact: 'During the 1920 uprising, poets and clerics in Najaf and Baghdad held joint ceremonies in mosques and synagogues to show national unity!',
      story: [
        'When the League of Nations awarded Britain a Mandate over Mesopotamia in April 1920 rather than granting promised self-rule, widespread anger boiled over across Iraq. Starting along the lower Euphrates near Rumaitha, Najaf, and Karbala in June 1920, tribal fighters, urban nationalists, and religious leaders launched a coordinated revolt that spread to Diyala and northern Iraq.',
        'Although British forces suppressed the uprising by autumn using air power and reinforcements, the immense cost convinced London that direct colonial rule was untenable. Britain swiftly convened the 1921 Cairo Conference, establishing the Kingdom of Iraq under King Faisal I and setting the country on the path to 1932 independence.'
      ],
      whyItMattered: [
        'Forged cross-sectarian Iraqi national consciousness across urban and rural communities.',
        'Directly forced Britain to transition from military occupation to an Iraqi national government.'
      ],
      evidence: '1920 Mandate dispatches, Najaf and Baghdad nationalist petitions, and 1921 Cairo Conference minutes.',
      articles: [
        { label: 'Iraqi Revolt of 1920', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Iraqi_Revolt' }
      ],
      books: [
        { title: 'A History of Iraq', author: 'Charles Tripp', year: '2007', note: 'Standard, lucid history from late Ottoman provinces through modern Iraq.' }
      ]
    }
  ]
};

// ============================================================================
// 4. PALESTINE
// ============================================================================
window.CHRONO_DEEP_CHRONICLES['palestine'] = {
  tagline: 'An ancient crossroads of olive terraces, sacred stone, Levantine scholarship, and resilient civic identity.',
  zoom: 4.3,
  quickFacts: {
    roots: 'Neolithic Jericho (c. 9000 BCE) & Bronze Age Canaanite city-states',
    statehood: '1920–1948 (Mandate) · 1988 (Declaration of Independence) · 1994 (Palestinian Authority)',
    turningPoint: '1948 partition, war, and Nakba displacement followed by 1988–1994 statehood efforts',
    legacy: 'Sacred heritage of Jerusalem, Levantine craftsmanship, poetry, and oasis agriculture'
  },
  eras: [
    {
      period: '3000 BCE – 637 CE',
      title: 'Canaanite Cities & Classical Levant',
      narrative: 'Between the Jordan Valley and the Mediterranean coast, ancient Jericho, Megiddo, and Jerusalem grew as fortified Bronze Age cities trading olive oil, wine, and incense with Egypt and Mesopotamia. Over the next millennium, Israelite and Judean kingdoms, Persian governors, Hellenistic cities, and the Roman and Byzantine empires each left deep architectural and spiritual layers across the land. In late antiquity, Gaza’s rhetorical academy and Jerusalem’s churches anchored vibrant Mediterranean learning.',
      keyMoment: 'Around 332 BCE and after, Gaza’s port linked Arabian frankincense caravans from Petra directly to Mediterranean shipping.'
    },
    {
      period: '637 – 1517 CE',
      title: 'Umayyad, Crusader & Mamluk Eras',
      narrative: 'Following the 7th-century Muslim arrival, Umayyad caliphs built Jerusalem’s glittering Dome of the Rock and Al-Aqsa Mosque alongside winter palaces in Jericho and a new provincial capital at Ramla. Two centuries of Crusader rule (1099–1291) clashed with Saladin’s Ayyubid forces before Mamluk sultans adorned Jerusalem, Hebron, and Gaza with ornate madrasas, stone baths, and covered markets. Throughout this era, Arabic became the everyday language shared by Palestinian Muslim, Christian, and Jewish townspeople.',
      keyMoment: 'Completed in 691 CE under Caliph Abd al-Malik, the Dome of the Rock became an enduring architectural icon of Jerusalem.'
    },
    {
      period: '1517 – 1917 CE',
      title: 'Ottoman Palestine & Coastal Boom',
      narrative: 'Under four centuries of Ottoman rule, rural highland villages cultivated terraced olives, wheat, and sesame while autonomous local leaders like Zahir al-Umar in 18th-century Galilee revived fortified ports such as Acre. Nablus grew famous across the Levant for pure olive-oil soap, Hebron for hand-blown cobalt glass, and Bethlehem for mother-of-pearl carving. By the late 1800s, Jaffa’s citrus groves exported world-renowned "Jaffa oranges" across Europe as railroads and printing presses transformed coastal cities.',
      keyMoment: 'By the 1880s, Jaffa’s expanding port exported millions of thick-skinned Shamouti oranges to Europe every winter.'
    },
    {
      period: '1917 – 1967 CE',
      title: 'British Mandate, 1948 & the Nakba',
      narrative: 'After British forces ended Ottoman rule in World War I, the League of Nations placed Palestine under a British Mandate amid conflicting wartime promises to Arab independence and a Zionist national home. Escalating tensions between Arab Palestinians, Jewish immigrants, and British authorities culminated in the 1947 UN Partition Plan and the 1948 war. Israel was established on roughly 78% of Mandate Palestine while over 700,000 Palestinians fled or were expelled in the Nakba ("Catastrophe"), leaving the West Bank under Jordanian rule and Gaza under Egyptian administration until 1967.',
      keyMoment: 'In 1948, war and mass displacement shattered Palestinian urban and rural society, creating an enduring refugee diaspora.'
    },
    {
      period: '1967 CE – Present',
      title: 'Occupation, Oslo & Modern Resilience',
      narrative: 'Israel’s capture of the West Bank, East Jerusalem, and Gaza Strip in the June 1967 War placed millions of Palestinians under military occupation and sparked decades of international diplomacy and resistance. Following the grassroots First Intifada (1987) and the 1988 Palestinian Declaration of Independence, the 1993–1995 Oslo Accords established the Palestinian Authority in Gaza and parts of the West Bank. Today, over 140 UN member states recognize the State of Palestine while Palestinians sustain vibrant universities, literature, and olive harvests despite ongoing conflict and division.',
      keyMoment: 'In 1994, following the Oslo Accords, the Palestinian Authority assumed initial civil self-governance in Gaza and Jericho.'
    }
  ],
  pillars: {
    formation: 'For four centuries prior to 1918, Palestine formed districts within Ottoman Greater Syria before Britain carved out Mandate Palestine after World War I. The 1948 war divided the territory, leaving East Jerusalem and the West Bank annexed by Jordan and Gaza under Egyptian administration until Israel captured both in 1967. In 1988, the Palestine Liberation Organization proclaimed the State of Palestine, and the 1993 Oslo Accords created the Palestinian Authority as an interim self-governing body.',
    science: 'Living in a semi-arid landscape with seasonal rains, Palestinian communities mastered terraced hillside farming, rock-cut rainwater cisterns, and Jericho’s spring-fed oasis aqueducts dating back over two millennia. In the early 20th century, Jerusalem physician Dr. Tawfiq Canaan conducted pioneering epidemiological studies on leprosy and malaria alongside ethnographic research. Today, Palestinian universities like Birzeit and An-Najah advance solar microgrids, drought-resilient agriculture, and medical sciences.',
    economics: 'Historically, Palestine’s economy blended rain-fed olive oil, grain, and stone masonry in the highlands with bustling Mediterranean trade from Gaza, Acre, and Jaffa. From the 17th through 19th centuries, Nablus olive-oil soap factories and Jaffa’s world-famous orange exports linked Palestinian merchants to Cairo, Damascus, and London. Modern Palestinian economic life depends on agriculture, limestone quarrying, pharmaceuticals, information technology, and diaspora remittances.',
    culture: 'Palestinian culture is deeply woven into ancestral land and craft—from cross-stitched tatreez embroidery motifs unique to each village to Nablus knafeh pastries and dabke line dances. Classic Levantine stone houses, Jerusalem’s Mamluk doorways, and Gaza’s ancient coastal mosques reflect centuries of craftsmanship. Modern Palestinian voices such as poets Mahmoud Darwish and Fadwa Tuqan, alongside historian-thinker Edward Said, shaped global literature and cultural criticism.'
  },
  figures: [
    { name: 'Zahir al-Umar', role: '18th-century Galilean ruler who fortified Acre and promoted cotton trade and religious coexistence' },
    { name: 'Tawfiq Canaan', role: 'Early 20th-century Jerusalem physician, medical researcher, and preserver of Palestinian heritage' },
    { name: 'Fadwa Tuqan', role: 'Nablus-born poet (1917–2003) celebrated across the Arab world for poignant lyric verse' },
    { name: 'Mahmoud Darwish', role: 'Palestine’s national poet whose verses on memory and homeland won global acclaim' }
  ],
  domesticEvents: [
    {
      id: 'dom-pal-1',
      title: 'Gaza as Mediterranean Terminus of the Incense Route',
      year: -332,
      yearLabel: 'c. 332 BCE',
      era: 'antiquity',
      aspect: 'history',
      domain: 'economics',
      category: 'Caravan Trade',
      location: 'Gaza, Palestine',
      country: 'Palestine',
      coords: [34.4668, 31.5017],
      domestic: true,
      summary: 'By the 4th century BCE, Gaza’s coastal port served as the vital Mediterranean outlet for Arabian frankincense caravans arriving across the Negev.',
      kidSummary: 'Over 2,300 years ago, camel trains carrying precious frankincense across scorching deserts ended their long march at Gaza’s port to be loaded onto Greek ships.',
      funFact: 'Ancient Gaza was so strongly fortified on its desert hilltop that Alexander the Great had to besiege the city for two full months in 332 BCE!',
      story: [
        'Long before modern borders, Gaza stood at the strategic hinge where desert caravan trails from southern Arabia, and later from Petra of the Nabataeans, met the open Mediterranean Sea. Nabataean and local merchants guided hundreds of camels laden with frankincense, myrrh, and Indian spices into Gaza’s warehouses, transferring cargo onto ships bound for Athens, Alexandria, and Rome.',
        'When Alexander the Great marched toward Egypt in 332 BCE, Gaza’s stubborn defense showed the immense wealth and autonomy of this commercial crossroads. Over the following centuries, Gaza prospered both as a maritime entrepôt and later as a renowned classical school of rhetoric and philosophy.'
      ],
      whyItMattered: [
        'Connected inland Arabian and Nabataean trade networks directly to Mediterranean maritime commerce.',
        'Established Gaza as one of the Levant’s longest-continuously-inhabited port cities.'
      ],
      evidence: 'Classical accounts by Herodotus and Arrian, Hellenistic coinage minted in Gaza, and archaeological port remains at Anthedon.',
      articles: [
        { label: 'History of Gaza', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_Gaza' }
      ],
      books: [
        { title: 'Gaza: A History', author: 'Jean-Pierre Filiu', year: '2014', note: 'Comprehensive, deeply researched history from antiquity to modern times.' }
      ]
    },
    {
      id: 'dom-pal-2',
      title: 'Jericho’s Spring-Fed Aqueducts & Oasis Hydraulic Engineering',
      year: -50,
      yearLabel: 'c. 50 BCE',
      era: 'antiquity',
      aspect: 'science',
      domain: 'science',
      category: 'Hydraulic Engineering',
      location: 'Jericho, Palestine',
      country: 'Palestine',
      coords: [35.4599, 31.8611],
      domestic: true,
      summary: 'Ancient engineers harnessed Wadi Qelt and Ein es-Sultan springs with stone aqueducts to irrigate Jericho’s famous oasis below sea level.',
      kidSummary: 'Sitting in the lowest city on Earth, ancient engineers in Jericho built stone water bridges through dry canyons so springs could water sweet date palms and spice gardens!',
      funFact: 'Jericho lies roughly 258 meters (846 feet) below sea level—making it the lowest permanently inhabited ancient city on Earth!',
      story: [
        'Nestled in the warm, hyper-arid Jordan Rift Valley, Jericho has relied on careful water management since Neolithic times around 9000 BCE. During the 1st century BCE, hydraulic engineers constructed miles of stone-lined aqueducts, arched bridges, and settling basins along Wadi Qelt and Ein Duyuk to capture mountain winter runoff and perennial karst springs.',
        'Calibrated to gentle gradients, these gravity-fed conduits expanded Jericho’s green agricultural belt across thousands of acres, supporting royal date-palm groves and rare medicinal balsam trees exported across the Roman world. Centuries later, Umayyad builders reused the same hydraulic network to feed Hisham’s Palace.'
      ],
      whyItMattered: [
        'Demonstrated sophisticated desert hydrology capable of sustaining high-value agriculture in the Jordan Valley.',
        'Provided continuous water infrastructure reused from antiquity through Islamic and modern eras.'
      ],
      evidence: 'Surviving stone aqueduct arches in Wadi Qelt, plastered cisterns, and ancient agricultural terraces around Jericho.',
      articles: [
        { label: 'Jericho', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Jericho' }
      ],
      books: [
        { title: 'Ancient Jericho', author: 'Kathleen Kenyon (Digging Up Jericho)', year: '1957', note: 'Classic firsthand archaeological account of the world’s oldest walled city.' }
      ]
    },
    {
      id: 'dom-pal-3',
      title: 'Completion of the Dome of the Rock in Jerusalem',
      year: 691,
      yearLabel: '691 CE',
      era: 'postclassical',
      aspect: 'history',
      domain: 'culture',
      category: 'Sacred Architecture',
      location: 'Jerusalem, Palestine',
      country: 'Palestine',
      coords: [35.2354, 31.7780],
      domestic: true,
      summary: 'Completed in 691 CE under Caliph Abd al-Malik, the Dome of the Rock blended Byzantine craft with Islamic geometry and calligraphy.',
      kidSummary: 'Finished in 691 CE, Jerusalem’s octagonal Dome of the Rock sparkles with a golden dome and colourful mosaics showing trees, jewels, and graceful Arabic writing!',
      funFact: 'The Dome of the Rock is the oldest great Islamic building still standing. It is more than 1,330 years old!',
      story: [
        'Rising above the ancient limestone plateau of the Haram al-Sharif (Temple Mount), the Dome of the Rock was commissioned by Umayyad Caliph Abd al-Malik and completed around 691–692 CE. Master artisans trained in Syrian and Byzantine workshops crafted an octagonal ambulatory crowned by a soaring wooden double dome.',
        'Inside, dazzling glass and mother-of-pearl mosaics depict winged crowns, scrolling vines, and the earliest monumental Quranic calligraphy band in architectural history. Over the centuries, Ayyubid, Mamluk, and Ottoman restorations refreshed its outer ceramic tiles while preserving its iconic silhouette.'
      ],
      whyItMattered: [
        'Created the defining architectural landmark of Jerusalem and a foundational masterpiece of Islamic art.',
        'Pioneered octagonal geometry and decorative Arabic epigraphy on a monumental scale.'
      ],
      evidence: 'Original 691–692 CE mosaic inscriptions inside the inner octagonal arcade naming Caliph Abd al-Malik.',
      articles: [
        { label: 'Dome of the Rock', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Dome_of_the_Rock' }
      ],
      books: [
        { title: 'The Dome of the Rock', author: 'Oleg Grabar', year: '2006', note: 'Masterful architectural and historical study by a preeminent scholar of Islamic art.' }
      ]
    },
    {
      id: 'dom-pal-4',
      title: 'Zahir al-Umar Revitalizes Acre & Galilean Cotton Trade',
      year: 1750,
      yearLabel: 'c. 1750 CE',
      era: 'enlightenment',
      aspect: 'history',
      domain: 'economics',
      category: 'Regional Trade',
      location: 'Acre, Palestine',
      country: 'Palestine',
      coords: [35.0764, 32.9278],
      domestic: true,
      summary: 'Galilean ruler Zahir al-Umar rebuilt Acre into a fortified port whose cotton exports linked northern Palestinian villages directly to European markets.',
      kidSummary: 'In the 1700s, a local leader named Zahir al-Umar rebuilt the stone walls of Acre and turned northern Palestine’s cotton farms into a booming coastal trade hub!',
      funFact: 'In 1799 Napoleon Bonaparte besieged Acre and had to give up. By then a later ruler had made Zahir al-Umar’s walls stronger.',
      story: [
        'In the mid-18th century, Ottoman provincial authority weakened while European textile mills hungered for raw cotton. Sensing an opportunity, local Galilean strongman Zahir al-Umar established an autonomous administration centered in Acre around 1750, curbing highway banditry and offering tax incentives to farmers.',
        'By clearing Acre’s silted harbor and dealing directly with French merchants in Marseille, Zahir transformed northern Palestine into a thriving cash-crop economy that funded fortified khans, mosques, churches, and tolerant urban life across Acre, Nazareth, and Haifa.'
      ],
      whyItMattered: [
        'Marked an early modern moment of autonomous Palestinian regional governance and coastal urban revival.',
        'Integrated Galilean agriculture directly into European industrial-era trade.'
      ],
      evidence: 'Standing 18th-century fortifications and khans in Acre alongside French Marseille Chamber of Commerce archives.',
      articles: [
        { label: 'Zahir al-Umar', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Zahir_al-Umar' }
      ],
      books: [
        { title: 'Rediscovering Palestine: Merchants and Peasants in Jabal Nablus', author: 'Beshara Doumani', year: '1995', note: 'Illuminating economic and social portrait of 18th–19th century Palestinian society.' }
      ]
    },
    {
      id: 'dom-pal-5',
      title: 'Launch of Palestinian Self-Governance in Gaza & West Bank',
      year: 1994,
      yearLabel: '1994 CE',
      era: 'modern',
      aspect: 'history',
      domain: 'history',
      category: 'Modern Governance',
      location: 'Ramallah, Palestine',
      country: 'Palestine',
      coords: [35.2062, 31.9038],
      domestic: true,
      summary: 'Following the Oslo Accords, the Palestinian Authority began civil administration in 1994, establishing ministries, schools, and elections.',
      kidSummary: 'In 1994, Palestinian leaders returned to build their own schools, city councils, and ministries in cities like Ramallah and Gaza for the first time in modern history.',
      funFact: 'In 1996, Palestinians held their first-ever general elections for a Legislative Council and President with over 75% voter turnout!',
      story: [
        'After decades of statelessness following 1948 and military occupation in the West Bank and Gaza Strip since 1967, the grassroots First Intifada (1987) and the 1988 Declaration of Independence pushed diplomacy forward. Under the 1993–1994 Oslo Accords, the Palestinian Authority (PA) was established in 1994, first taking charge in Gaza and Jericho before expanding civil jurisdiction to Ramallah and major West Bank towns.',
        'Within years, Ramallah evolved into the de facto administrative and cultural capital—hosting ministries, an elected Legislative Council (1996), cultural centers, and emerging technology firms—even as peace talks stalled over borders, settlements, and Jerusalem.'
      ],
      whyItMattered: [
        'Created the first internationally recognized Palestinian civil administrative institutions inside historic Palestine.',
        'Expanded Palestinian-led public education, municipal planning, and cultural life despite ongoing political deadlock.'
      ],
      evidence: '1994 Gaza–Jericho Agreement, 1996 Palestinian Central Elections Commission records, and Oslo II Accords texts.',
      articles: [
        { label: 'Palestinian National Authority', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Palestinian_National_Authority' }
      ],
      books: [
        { title: 'The Hundred Years’ War on Palestine', author: 'Rashid Khalidi', year: '2020', note: 'Sweeping modern history weaving diplomatic archives with family testimony.' }
      ]
    }
  ]
};

// ============================================================================
// 5. EGYPT
// ============================================================================
window.CHRONO_DEEP_CHRONICLES['egypt'] = {
  tagline: 'Five thousand years along the Nile—from pyramids and Alexandria’s scholars to the Suez Canal and modern Cairo.',
  zoom: 2.6,
  quickFacts: {
    roots: 'Unification of Upper & Lower Egypt under Narmer (c. 3100 BCE)',
    statehood: '1922 (Nominal Independence) · 1953 (Republic of Egypt)',
    turningPoint: '1869 Suez Canal opening and the 1952 Free Officers Revolution',
    legacy: 'Monumental stone architecture, papyrus & geometry, Al-Azhar scholarship, and Nile engineering'
  },
  eras: [
    {
      period: '3100 – 332 BCE',
      title: 'Pharaonic Kingdoms of the Nile',
      narrative: 'Unified around 3100 BCE along the predictable annual flooding of the Nile, ancient Egypt became humanity’s longest-lived centralized state. Old, Middle, and New Kingdom pharaohs built the Great Pyramids of Giza, carved temples at Karnak and Abu Simbel, and mastered surveying, embalming medicine, and solar calendars. Even after Nubian, Assyrian, and Persian conquests, pharaonic art and hieroglyphic culture endured across three millennia.',
      keyMoment: 'Around 2560 BCE, Old Kingdom engineers completed the Great Pyramid of Khufu at Giza, the tallest structure on Earth for 3,800 years.'
    },
    {
      period: '332 BCE – 641 CE',
      title: 'Ptolemaic Alexandria & Roman Granary',
      narrative: 'Alexander the Great founded Alexandria on the Mediterranean coast in 332 BCE, turning Egypt under the Ptolemaic dynasty into a Hellenistic scientific capital. At the Mouseion and Great Library, Euclid systematized geometry, Eratosthenes calculated Earth’s circumference, and Cleopatra VII navigated the rise of Rome. As a Roman and later Byzantine province, Egypt supplied grain to imperial capitals while nurturing early Christian monasticism and Coptic heritage.',
      keyMoment: 'Around 240 BCE in Alexandria, Eratosthenes used noon shadow angles in two cities to measure the circumference of the Earth.'
    },
    {
      period: '641 – 1805 CE',
      title: 'Islamic Cairo, Fatimids & Mamluks',
      narrative: 'Muslim forces entered Egypt in 641 CE, establishing Fustat before the Fatimid Caliphate founded Cairo ("Al-Qahira") and Al-Azhar University in 969–970 CE. Under Saladin’s Ayyubids and later the Mamluk Sultanate, Cairo became the Islamic world’s premier center of scholarship, metalwork, and vaulted mosque architecture after Baghdad’s fall. Absorbed into the Ottoman Empire in 1517, Egypt remained a vital bridge between Mediterranean trade, Red Sea spice routes, and Mecca.',
      keyMoment: 'Founded in 970 CE, Cairo’s Al-Azhar grew into one of the world’s oldest continuously operating universities.'
    },
    {
      period: '1805 – 1952 CE',
      title: 'Modernization, Suez Canal & Independence Struggle',
      narrative: 'Following Napoleon’s brief 1798 expedition, ambitious governor Muhammad Ali modernized Egypt’s army, irrigation canals, cotton economy, and printing presses. In 1869, the opening of the Suez Canal placed Egypt at the center of global maritime trade—prompting debt crises and British occupation in 1882. Mass nationalist protests in 1919 led by Saad Zaghloul won nominal independence in 1922 under a parliamentary monarchy.',
      keyMoment: 'In November 1869, the Suez Canal opened between Port Said and Suez, cutting sea voyages between Europe and Asia in half.'
    },
    {
      period: '1952 CE – Present',
      title: 'The Republic & Contemporary Egypt',
      narrative: 'In July 1952, the Free Officers led by Gamal Abdel Nasser overthrew the monarchy, proclaiming the Republic of Egypt in 1953, nationalizing the Suez Canal in 1956, and building the Aswan High Dam to tame Nile floods. Subsequent decades under Anwar Sadat and Hosni Mubarak brought peace with Israel (1979), economic liberalization, and mounting demands for dignity that erupted in the 2011 Tahrir Square uprising. Today, over 100 million Egyptians sustain the Arab world’s cultural capital alongside massive new infrastructure and energy projects.',
      keyMoment: 'Completed in 1970, the Aswan High Dam ended destructive Nile floods and powered Egypt’s rapid electrification.'
    }
  ],
  pillars: {
    formation: 'Egypt is one of the rare modern nations occupying nearly the exact core geography of its ancient civilization along the Nile Valley and Delta. After centuries of Mamluk and Ottoman rule, 19th-century reforms under Muhammad Ali built modern state institutions before Britain occupied the country in 1882 to guard the Suez Canal. The 1919 Revolution secured formal independence in 1922, and the 1952–1953 Free Officers Revolution established the sovereign Egyptian Republic.',
    science: 'From ancient solar calendars and surgical papyri to Ptolemaic Alexandria’s Euclid, Archimedes’s peers, and Eratosthenes measuring Earth’s size, Egypt has repeatedly shaped global science. In medieval Cairo, Ibn al-Haytham conducted controlled light-box experiments that birthed modern optics and the scientific method. In the 20th century, Egypt engineered the Aswan High Dam and celebrated Nobel Prize chemist Ahmed Zewail for inventing femtochemistry.',
    economics: 'For millennia, the Nile’s black silt made Egypt the breadbasket of the ancient Mediterranean, exporting papyrus, linen, and wheat. In the 19th century, long-staple Egyptian cotton and the 1869 Suez Canal transformed Egypt into an indispensable hub of world commerce. Today, Suez Canal transit fees, tourism, natural gas, agriculture, remittances, and manufacturing anchor North Africa’s largest diversified economy.',
    culture: 'Egyptian culture weaves pharaonic stone heritage, Coptic Christian liturgy, and Islamic Cairo’s thousand minarets into a remarkably cohesive national identity. Over the last century, Cairo’s music legends like Umm Kulthum, Nobel laureate novelist Naguib Mahfouz, and Egypt’s pioneering cinema studio system made Egyptian Arabic understood across the entire Arab world. Museums from Alexandria to Giza’s Grand Egyptian Museum safeguard treasures spanning 5,000 years.'
  },
  figures: [
    { name: 'Eratosthenes of Cyrene', role: 'Chief Librarian of Alexandria who calculated Earth’s circumference around 240 BCE' },
    { name: 'Umm Kulthum', role: 'Legendary 20th-century Egyptian singer hailed as the "Voice of Egypt" across the Arab world' },
    { name: 'Naguib Mahfouz', role: 'Cairo novelist and 1988 Nobel Prize in Literature laureate chronicling modern Egyptian life' },
    { name: 'Ahmed Zewail', role: 'Egyptian-American Nobel laureate chemist who pioneered ultrafast laser femtochemistry' }
  ],
  domesticEvents: [
    {
      id: 'dom-egypt-1',
      title: 'Eratosthenes Measures the Earth from Alexandria',
      year: -240,
      yearLabel: 'c. 240 BCE',
      era: 'antiquity',
      aspect: 'science',
      domain: 'science',
      category: 'Geography & Math',
      location: 'Alexandria, Egypt',
      country: 'Egypt',
      coords: [29.9187, 31.2001],
      domestic: true,
      summary: 'Alexandria’s Chief Librarian Eratosthenes used summer solstice shadow angles and geometry to calculate Earth’s circumference within a few percent.',
      kidSummary: 'In 240 BCE, scientist Eratosthenes compared noon shadows in two Egyptian cities and calculated how big around Planet Earth is—using only sticks, geometry, and camel pace measurements!',
      funFact: 'Eratosthenes also invented the word "geography" and designed a famous number-filtering trick called the Sieve of Eratosthenes to find prime numbers!',
      story: [
        'Serving as chief scholar of the Great Library of Alexandria around 240 BCE, Eratosthenes read a report that at noon on the summer solstice in southern Syene (modern Aswan), sunlight fell straight down a deep well without casting any shadow. At that exact same moment in Alexandria far to the north, an upright rod cast a shadow measuring about 7.2 degrees—one-fiftieth of a full circle.',
        'Multiplying the surveyed road distance between Alexandria and Syene by 50, Eratosthenes arrived at a planetary circumference remarkably close to the true 40,075 kilometers. It was one of antiquity’s purest triumphs of observation paired with simple Euclidean geometry.'
      ],
      whyItMattered: [
        'Demonstrated that human beings could measure planetary-scale phenomena without leaving the ground.',
        'Anchored Alexandria as the ancient world’s premier center of mathematical geography and cartography.'
      ],
      evidence: 'Detailed astronomical accounts preserved in Cleomedes’s De motu circulari and Strabo’s Geography.',
      articles: [
        { label: 'Eratosthenes', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Eratosthenes' }
      ],
      books: [
        { title: 'The Rise and Fall of Alexandria', author: 'Justin Pollard & Howard Reid', year: '2006', note: 'Vivid portrait of Alexandria’s scholars, library, and scientific breakthroughs.' }
      ]
    },
    {
      id: 'dom-egypt-2',
      title: 'Discovery of the Rosetta Stone Unlocks Hieroglyphs',
      year: 1799,
      yearLabel: '1799 CE',
      era: 'enlightenment',
      aspect: 'history',
      domain: 'culture',
      category: 'Archaeology & Language',
      location: 'Rosetta (Rashid), Egypt',
      country: 'Egypt',
      coords: [30.4164, 31.4044],
      domestic: true,
      summary: 'Unearthed at Rashid in 1799, the trilingual Rosetta Stone enabled scholars to decipher Egyptian hieroglyphs and recover 3,000 years of written history.',
      kidSummary: 'In 1799, builders digging near the Nile town of Rashid found a black stone carved with the exact same royal message in three scripts—creating the secret key to read ancient Egyptian hieroglyphs!',
      funFact: 'The Rosetta Stone’s message isn’t actually a magical spell—it’s a tax exemption decree thanking young King Ptolemy V in 196 BCE!',
      story: [
        'For more than fourteen centuries after the last hieroglyphic inscription was carved in 394 CE, no one on Earth could read the picture-scripts covering Egypt’s temples and tombs. Then in July 1799, French soldiers fortifying Fort Julien near the Delta port of Rashid (Rosetta) uncovered a dark granodiorite slab built into an old wall.',
        'Carved in 196 BCE, the stone repeated the same priestly decree in three scripts: sacred hieroglyphs, everyday Egyptian Demotic, and ancient Greek. Using Coptic—the living liturgical descendant of ancient Egyptian—Jean-François Champollion cracked the phonetic code in 1822, suddenly giving Egypt’s ancient monuments their own voice again.'
      ],
      whyItMattered: [
        'Founded modern Egyptology and restored 3,000 years of pharaonic literature, science, and history to humanity.',
        'Showed the vital linguistic continuity between ancient Egyptian and living Coptic.'
      ],
      evidence: 'The 196 BCE Rosetta Stone stela and Champollion’s 1822 Lettre à M. Dacier.',
      articles: [
        { label: 'Rosetta Stone', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Rosetta_Stone' }
      ],
      books: [
        { title: 'The Keys of Egypt', author: 'Lesley & Roy Adkins', year: '2000', note: 'Engaging race-to-decipher story of Champollion, Thomas Young, and the Rosetta Stone.' }
      ]
    },
    {
      id: 'dom-egypt-3',
      title: 'Opening of the Suez Canal Reshapes Global Trade',
      year: 1869,
      yearLabel: '1869 CE',
      era: 'enlightenment',
      aspect: 'history',
      domain: 'economics',
      category: 'Maritime Infrastructure',
      location: 'Ismailia, Egypt',
      country: 'Egypt',
      coords: [32.2735, 30.5965],
      domestic: true,
      summary: 'Opened in 1869 across the Isthmus of Suez, the 164-kilometer canal linked the Mediterranean and Red Seas and revolutionized global shipping.',
      kidSummary: 'In 1869, hundreds of thousands of workers finished digging a giant water highway across Egypt’s desert, letting ships sail straight from Europe to Asia without going around Africa!',
      funFact: 'The Suez Canal has no water locks at all because the Mediterranean and Red Seas sit at almost the exact same sea level!',
      story: [
        'After ten years of grueling excavation across desert sands and salt lakes—initially relying on tens of thousands of conscripted Egyptian laborers before steam dredgers took over—the Suez Canal opened in grand ceremony at Ismailia in November 1869. Connecting Port Said on the Mediterranean with Suez on the Red Sea, the sea-level waterway slashed the London-to-Bombay voyage by more than 7,000 kilometers.',
        'Yet construction debts saddled Egypt’s treasury, enabling Britain to buy Cairo’s canal shares in 1875 and occupy the country in 1882. When President Gamal Abdel Nasser nationalized the canal in 1956, it became a proud symbol of Egyptian sovereignty and remains one of the busiest trade arteries on Earth.'
      ],
      whyItMattered: [
        'Transformed global maritime commerce, cutting travel times and costs between Europe, Asia, and East Africa.',
        'Became the focal point of Egyptian anti-colonial politics until its 1956 nationalization.'
      ],
      evidence: '1854–1869 Suez Canal Company engineering surveys, Ismailia headquarters archives, and international shipping logs.',
      articles: [
        { label: 'Suez Canal', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Suez_Canal' }
      ],
      books: [
        { title: 'Parting the Desert: The Creation of the Suez Canal', author: 'Zachary Karabell', year: '2003', note: 'Dramatic account of the engineering marvel and political drama.' }
      ]
    },
    {
      id: 'dom-egypt-4',
      title: 'Cairo Proclaims the Sovereign Republic of Egypt',
      year: 1953,
      yearLabel: '1953 CE',
      era: 'modern',
      aspect: 'history',
      domain: 'history',
      category: 'National Sovereignty',
      location: 'Cairo, Egypt',
      country: 'Egypt',
      coords: [31.2357, 30.0444],
      domestic: true,
      summary: 'Following the 1952 Free Officers Revolution, Cairo abolished the monarchy in June 1953 and established the Republic of Egypt.',
      kidSummary: 'In 1953, Egypt ended the rule of kings and declared itself an independent republic led by Egyptians for the first time in centuries!',
      funFact: 'Before 1953, Egypt’s royal family descended from Muhammad Ali, who had originally arrived from Ottoman Albania in 1801!',
      story: [
        'Frustrated by corruption, glaring rural poverty, British troops still stationed along the Suez Canal, and defeat in the 1948 war, a secret circle of young Egyptian military officers led by Gamal Abdel Nasser and Muhammad Naguib seized power in Cairo on July 23, 1952. King Farouk abdicated three days later.',
        'On June 18, 1953, the Revolutionary Command Council formally abolished the monarchy and proclaimed the Republic of Egypt, launching sweeping land reforms, universal schooling, and industrial projects. Soon after, Britain agreed to evacuate the Suez Canal Zone, ushering in an influential era of Arab nationalism.'
      ],
      whyItMattered: [
        'Ended foreign-backed monarchy and ushered in native Egyptian republican governance.',
        'Inspired anti-colonial and republican movements across the Middle East and Africa.'
      ],
      evidence: 'June 18, 1953 Republican Proclamation and Cairo Revolutionary Command Council archival decrees.',
      articles: [
        { label: 'Egyptian Revolution of 1952', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Egyptian_Revolution_of_1952' }
      ],
      books: [
        { title: 'Egypt: A Short History', author: 'Robert L. Tignor', year: '2010', note: 'Clear, balanced account linking pharaonic heritage with Cairo’s 1952–1953 revolution.' }
      ]
    },
    {
      id: 'dom-egypt-5',
      title: 'Aswan High Dam Tames the Annual Nile Flood',
      year: 1970,
      yearLabel: '1970 CE',
      era: 'modern',
      aspect: 'science',
      domain: 'science',
      category: 'Civil Engineering',
      location: 'Aswan, Egypt',
      country: 'Egypt',
      coords: [32.8998, 24.0889],
      domestic: true,
      summary: 'Completed across the Nile at Aswan in 1970, the monumental rock-fill dam ended destructive floods, stored drought reserves, and electrified Egypt.',
      kidSummary: 'Finished in 1970, the giant Aswan High Dam stopped dangerous Nile floods, saved water in a 500-kilometer lake, and brought electric lights to thousands of villages!',
      funFact: 'To keep ancient temples like Abu Simbel from disappearing under the new reservoir, engineers sawed them into giant stone blocks and rebuilt them higher up the cliff!',
      story: [
        'For thousands of years, Egypt’s survival depended on the erratic mercy of the Nile’s summer flood—too high meant ruined towns, too low meant famine. Designed in the 1950s and built between 1960 and 1970 with Soviet engineering assistance after Western financing fell through, the Aswan High Dam created Lake Nasser, one of the world’s largest human-made reservoirs.',
        'By regulating river flow year-round, the dam protected farms from the severe African droughts of the 1970s and 1980s, doubled multi-season cropping, and supplied a huge share of Egypt’s electricity—though engineers also had to adopt synthetic fertilizers as Nile silt settled behind the dam.'
      ],
      whyItMattered: [
        'Shielded Egypt from catastrophic Nile floods and multi-year regional droughts.',
        'Provided hydroelectric power that transformed rural electrification and industry.'
      ],
      evidence: 'Aswan High Dam structural engineering blueprints, hydrological flow records, and UNESCO Nubian salvage archives.',
      articles: [
        { label: 'Aswan Dam', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Aswan_Dam' }
      ],
      books: [
        { title: 'Waterbury’s Hydropolitics of the Nile Valley', author: 'John Waterbury', year: '1979', note: 'Classic study of the engineering, ecology, and politics of the Aswan High Dam.' }
      ]
    }
  ]
};

// ============================================================================
// 6. TURKEY
// ============================================================================
window.CHRONO_DEEP_CHRONICLES['turkey'] = {
  tagline: 'The bridge between Europe and Asia—from Anatolian philosophers and Ottoman domes to Atatürk’s modern republic.',
  zoom: 2.6,
  quickFacts: {
    roots: 'Göbekli Tepe (c. 9500 BCE), Hittite Empire, Ionian cities & Byzantine Anatolia',
    statehood: '1299 (Ottoman Founding) · October 29, 1923 (Republic of Turkey)',
    turningPoint: '1923 War of Independence & Atatürk’s sweeping secular, legal, and alphabet reforms',
    legacy: 'Ionian natural science, Ottoman architecture & silk trade, and modern Eurasian diplomacy'
  },
  eras: [
    {
      period: '2000 BCE – 1071 CE',
      title: 'Hittites, Ionia & Byzantine Anatolia',
      narrative: 'Anatolia’s fertile plateaus and Aegean coasts hosted some of antiquity’s earliest iron-working kingdoms, including the Hittites who signed one of history’s first peace treaties with Egypt. Along the Aegean coast, Ionian Greeks in Miletus and Ephesus launched Western natural philosophy and built wonders like the Temple of Artemis, while the neighbouring Lydians minted the first standardized coins. Later, Emperor Constantine made Byzantium (Constantinople) the eastern Roman capital, sustaining a millennium of Greek-speaking Christian civilization.',
      keyMoment: 'Around 585 BCE in Miletus, Thales explained earthquakes and eclipses through natural causes rather than mythology.'
    },
    {
      period: '1071 – 1453 CE',
      title: 'Seljuk Anatolia & Rise of the Ottomans',
      narrative: 'Following the Seljuk Turkish victory at Manzikert in 1071, Turkic migrations reshaped Anatolia’s towns and countryside, blending Persian court culture, Islamic scholarship, and Byzantine craftsmanship. In Konya, poet Jalal ad-Din Rumi composed verses of universal love while stone caravanserais linked Silk Road merchants across central Anatolia. Around 1299, Osman I founded a frontier principality in northwestern Anatolia that steadily grew into the Ottoman Empire.',
      keyMoment: 'In the 1260s, poet Rumi completed much of the Masnavi in Konya, inspiring centuries of Anatolian literature and music.'
    },
    {
      period: '1453 – 1683 CE',
      title: 'Ottoman Imperial Golden Age',
      narrative: 'When Sultan Mehmed II conquered Constantinople in 1453, the Ottomans forged a multi-ethnic, multi-religious empire stretching from Budapest to Baghdad and Cairo. Under Suleiman the Magnificent, chief architect Mimar Sinan crowned Istanbul’s skyline with soaring domes, Bursa flourished as a silk-trade hub, and Topkapi Palace governed through meritocratic bureaucracy. Religious communities (millets) managed their own family laws while sheltering Sephardic Jews expelled from Spain in 1492.',
      keyMoment: 'In May 1453, Mehmed II entered Constantinople, transforming the ancient imperial city into the Ottoman capital.'
    },
    {
      period: '1683 – 1923 CE',
      title: 'Reform, Retreat & Collapse of Empire',
      narrative: 'Facing rising European industrial powers and nationalist movements across the Balkans, 19th-century Ottoman reformers launched the Tanzimat era to modernize schools, courts, railways, and constitutional governance. Yet devastating defeats, the Balkan Wars, and catastrophic losses—including the Armenian genocide—during World War I shattered the six-century empire. When Allied powers moved to partition Anatolia itself, Mustafa Kemal organized resistance from Ankara.',
      keyMoment: 'Between 1919 and 1922, Mustafa Kemal led the Turkish National Movement to repel foreign partition of Anatolia.'
    },
    {
      period: '1923 CE – Present',
      title: 'The Republic of Turkey',
      narrative: 'Proclaimed on October 29, 1923 with Ankara as its new capital, a year after the sultanate had ended, the Republic of Turkey abolished the caliphate in 1924 while launching dizzyingly rapid reforms: a Latin-based Turkish alphabet, secular civil courts, and women’s full voting rights by 1934. Turkey introduced multi-party elections in 1946, joined NATO in 1952, and transformed into an industrial manufacturing and tourism powerhouse. Today, Turkey navigates dynamic debates between secular republican traditions, religious conservatism, and Kurdish and regional diplomacy.',
      keyMoment: 'On October 29, 1923, the Grand National Assembly in Ankara proclaimed the Republic of Turkey with Atatürk as President.'
    }
  ],
  pillars: {
    formation: 'After World War I shattered the Ottoman Empire, the 1920 Treaty of Sèvres sought to carve up Anatolia among rival powers. Mobilizing parliamentary forces in Ankara, Mustafa Kemal Atatürk won the Turkish War of Independence and secured internationally recognized borders in the 1923 Treaty of Lausanne. On October 29, 1923, Turkey was proclaimed a secular constitutional republic, followed by sweeping legal, educational, and alphabet reforms.',
    science: 'Anatolian soil nourished the dawn of rational natural inquiry when Thales and Anaximander of Miletus sought physical laws behind nature around 585 BCE. In the Islamic era, Cizre’s Al-Jazari built programmable water clocks and crankshafts in 1206, while Taqi al-Din erected an astronomical observatory in 1577 Istanbul equipped with mechanical clocks. Modern Turkey advances aerospace, biomedical sciences, and genomics, celebrated by Nobel chemistry laureate Aziz Sancar.',
    economics: 'Positioned across the Bosphorus strait and Anatolian passes, Turkey long prospered from overland caravan commerce—exemplified by Bursa’s historic Koza Han silk market and Seljuk caravanserais. Following 1923, state-led industrialization and post-1980 export reforms transformed Turkey into a G20 manufacturer of automobiles, textiles, electronics, and construction services. Strategic ports, agriculture, and global tourism linking Europe and Asia remain vital drivers.',
    culture: 'Turkish culture fuses Central Asian Turkic roots, Anatolian folk heritage, Sufi poetry, and Mediterranean tastes into a vibrant crossroads. Istanbul’s Hagia Sophia, Mimar Sinan’s Suleymaniye Mosque, Cappadocia’s rock churches, and classical Ottoman calligraphy testify to unmatched architectural mastery. Everyday rituals—from tulip motifs and hand-woven kilims to Turkish coffee, shadow puppetry, and Nobel laureate Orhan Pamuk’s novels—bridge East and West.'
  },
  figures: [
    { name: 'Thales of Miletus', role: '6th-century BCE Ionian thinker credited with pioneering rational natural science and geometry' },
    { name: 'Mimar Sinan', role: 'Chief Ottoman imperial architect (1489–1588) who designed over 300 masterpieces including the Suleymaniye' },
    { name: 'Mustafa Kemal Atatürk', role: 'Founder and first President of the Republic of Turkey who led 1920s modernization' },
    { name: 'Halide Edib Adıvar', role: 'Renowned novelist, educator, and nationalist orator who championed Turkish women’s public voice' }
  ],
  domesticEvents: [
    {
      id: 'dom-tur-1',
      title: 'Thales of Miletus & the Birth of Natural Science',
      year: -585,
      yearLabel: 'c. 585 BCE',
      era: 'antiquity',
      aspect: 'science',
      domain: 'science',
      category: 'Natural Philosophy',
      location: 'Miletus, Turkey',
      country: 'Turkey',
      coords: [27.2783, 37.5303],
      domestic: true,
      summary: 'In the Aegean port of Miletus, Thales broke from mythological explanations to propose that nature follows discoverable physical laws.',
      kidSummary: 'Around 585 BCE in coastal Turkey, thinker Thales shocked people by saying storms, earthquakes, and eclipses happen because of natural rules—not angry gods!',
      funFact: 'Legend says Thales proved science pays off by predicting a huge olive harvest, renting every olive press early, and making a small fortune!',
      story: [
        'Situated where Anatolian caravan routes met Aegean maritime trade, the bustling city of Miletus in western Turkey became a meeting ground for Babylonian astronomy, Egyptian geometry, and Greek curiosity. Around 585 BCE, citizen-engineer Thales used mathematical ratios to measure pyramid heights and ship distances from shore.',
        'Even more boldly, Thales and his Milesian students Anaximander and Anaximenes proposed that the universe is governed by consistent natural principles rather than caprice. Their revolution in questioning planted the seed of empirical science and philosophy across the Mediterranean.'
      ],
      whyItMattered: [
        'Marked the pivotal shift from mythological storytelling to rational, testable inquiry about the physical world.',
        'Established Miletus and western Anatolia as the cradle of early Greek geometry and astronomy.'
      ],
      evidence: 'Classical fragments preserved by Aristotle, Herodotus, and Diogenes Laertius alongside excavated ruins of Miletus.',
      articles: [
        { label: 'Thales of Miletus', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Thales_of_Miletus' }
      ],
      books: [
        { title: 'The Beginnings of Western Science', author: 'David C. Lindberg', year: '2007', note: 'Clear historical narrative beginning with Thales and the Milesian thinkers.' }
      ]
    },
    {
      id: 'dom-tur-2',
      title: 'Rumi’s Poetry & the Cultural Flowering of Konya',
      year: 1273,
      yearLabel: '1273 CE',
      era: 'postclassical',
      aspect: 'history',
      domain: 'culture',
      category: 'Literature & Sufism',
      location: 'Konya, Turkey',
      country: 'Turkey',
      coords: [32.4932, 37.8746],
      domestic: true,
      summary: 'Working in the Seljuk capital of Konya until 1273, poet Jalal ad-Din Rumi composed verses of tolerance, music, and spiritual longing read globally today.',
      kidSummary: 'In the 1200s in Konya, poet Rumi wrote thousands of joyful, musical poems about kindness and wonder that people around the whole world still quote today!',
      funFact: 'The famous Whirling Dervishes of Konya trace their spinning meditative dance—accompanied by reed flutes—directly to Rumi’s circle!',
      story: [
        'Fleeing Mongol invasions in Central Asia as a boy, Jalal ad-Din Rumi settled in Konya, capital of the Seljuk Sultanate of Rum in central Anatolia. There, inspired by a transformative spiritual friendship with wandering mystic Shams of Tabriz, Rumi poured forth tens of thousands of lyrical Persian verses and the six-volume Masnavi.',
        'Konya’s stone madrasas, caravanserais, and welcoming streets sheltered Christians, Jews, and Muslims who gathered in Rumi’s funeral procession upon his death in 1273. Over seven centuries later, his poetry bridges cultures across Turkey, Iran, South Asia, and the wider world.'
      ],
      whyItMattered: [
        'Produced one of world literature’s greatest bodies of mystical poetry and humanist philosophy.',
        'Cemented Konya’s enduring reputation as a spiritual and artistic heartland of Anatolia.'
      ],
      evidence: 'Early 13th–14th century Konya manuscripts of the Masnavi and the Mevlana Mausoleum.',
      articles: [
        { label: 'Rumi', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Rumi' }
      ],
      books: [
        { title: 'Rumi: Past and Present, East and West', author: 'Franklin D. Lewis', year: '2000', note: 'Authoritative, engaging biography placing Rumi in his Anatolian Seljuk world.' }
      ]
    },
    {
      id: 'dom-tur-3',
      title: 'Mehmed II Makes Constantinople the Ottoman Capital',
      year: 1453,
      yearLabel: '1453 CE',
      era: 'renaissance',
      aspect: 'history',
      domain: 'history',
      category: 'Imperial Transformation',
      location: 'Istanbul, Turkey',
      country: 'Turkey',
      coords: [28.9784, 41.0082],
      domestic: true,
      summary: 'In May 1453, Sultan Mehmed II captured Constantinople, turning the Bosphorus metropolis into the cosmopolitan capital of the Ottoman Empire.',
      kidSummary: 'In 1453, 21-year-old Ottoman Sultan Mehmed II hauled ships overland across greased logs at night to bypass harbor chains and capture the walled city of Constantinople!',
      funFact: 'To break Constantinople’s thick medieval stone walls, Mehmed’s engineers cast giant bronze cannons nearly 8 meters (27 feet) long!',
      story: [
        'Commanding both sides of the Bosphorus by the mid-1400s, the Ottoman Empire surrounded the diminished Byzantine capital of Constantinople. On May 29, 1453, after a 53-day siege featuring massive bronze artillery and warships dragged overland behind Galata into the Golden Horn, 21-year-old Sultan Mehmed II entered the city.',
        'Rather than abandoning the battered metropolis, Mehmed II immediately launched a vast repopulation and rebuilding program—converting Hagia Sophia into an imperial mosque, building the Covered Grand Bazaar and Topkapi Palace, and inviting artisans, Muslims, Greek Orthodox Christians, Armenians, and Jews to revive the city as Kostantiniyye (modern Istanbul).'
      ],
      whyItMattered: [
        'Marked the end of the thousand-year Byzantine Empire and launched the Ottoman classical golden age.',
        'Shifted European maritime exploration toward Atlantic routes to bypass Ottoman-controlled overland trade.'
      ],
      evidence: 'Ottoman imperial chroniclers, Venetian eyewitness diaries, Topkapi Palace foundations, and Rumeli Hisarı fortress.',
      articles: [
        { label: 'Fall of Constantinople', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Fall_of_Constantinople' }
      ],
      books: [
        { title: '1453: The Holy War for Constantinople and the Clash of Islam and the West', author: 'Roger Crowley', year: '2005', note: 'Gripping, balanced narrative of the siege and transformation of the city.' }
      ]
    },
    {
      id: 'dom-tur-4',
      title: 'Bursa’s Koza Han & the Ottoman Silk Trade',
      year: 1491,
      yearLabel: '1491 CE',
      era: 'renaissance',
      aspect: 'history',
      domain: 'economics',
      category: 'Guilds & Commerce',
      location: 'Bursa, Turkey',
      country: 'Turkey',
      coords: [29.0601, 40.1885],
      domestic: true,
      summary: 'Built in 1491, Bursa’s Koza Han (Silk Cocoon Caravanserai) anchored the western terminus of the Persian-Ottoman silk road.',
      kidSummary: 'In 1491, silk merchants built a grand stone courtyard market in Bursa where caravans unloaded shining silk thread traded from Iran all the way to Italy!',
      funFact: 'Bursa’s Koza Han still sells fine Turkish silk scarves in the exact same arched stone stalls more than 530 years after it opened!',
      story: [
        'As the first major Ottoman capital before Istanbul, Bursa in northwestern Anatolia grew wealthy weaving brocades and velvets prized across Europe and the Middle East. In 1491, Sultan Bayezid II financed the two-story stone Koza Han ("Cocoon Inn") right beside the Grand Mosque to house foreign caravans, silk scales, and merchant vaults.',
        'Iranian raw silk arriving along Anatolian mountain roads was weighed, taxed, and sold in Bursa’s courtyard to Florentine, Venetian, and Ottoman weavers. Profits from the market simultaneously endowed mosques, soup kitchens, and schools—demonstrating the Ottoman link between commerce and civic welfare.'
      ],
      whyItMattered: [
        'Served as one of the early modern world’s premier silk brokerage hubs linking Persia and Renaissance Italy.',
        'Showcased the Ottoman vakıf (charitable endowment) model funding public buildings from market rents.'
      ],
      evidence: 'Standing 1491 Koza Han structure and Ottoman Bursa court registers (kadı sicilleri) documenting silk pricing.',
      articles: [
        { label: 'Koza Han', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Koza_Han' }
      ],
      books: [
        { title: 'An Economic and Social History of the Ottoman Empire', author: 'Halil İnalcık & Donald Quataert', year: '1994', note: 'Definitive scholarship on Bursa’s silk trade and Ottoman guilds.' }
      ]
    },
    {
      id: 'dom-tur-5',
      title: 'Atatürk Proclaims the Republic of Turkey in Ankara',
      year: 1923,
      yearLabel: '1923 CE',
      era: 'modern',
      aspect: 'history',
      domain: 'history',
      category: 'Nation Building',
      location: 'Ankara, Turkey',
      country: 'Turkey',
      coords: [32.8597, 39.9334],
      domestic: true,
      summary: 'From the central Anatolian capital of Ankara, Mustafa Kemal Atatürk proclaimed the Republic of Turkey on October 29, 1923 and launched rapid modernization.',
      kidSummary: 'In 1923, Mustafa Kemal Atatürk founded the modern Republic of Turkey in Ankara, bringing in a brand-new Latin alphabet, public schools, and votes for women!',
      funFact: 'Atatürk personally traveled across Turkey with a chalkboard on an easel in 1928 to teach citizens the new phonetic Turkish alphabet!',
      story: [
        'After leading Anatolian resistance forces to victory in the Turkish War of Independence and securing full sovereignty under the Treaty of Lausanne, Mustafa Kemal chose inland Ankara—rather than imperial Istanbul—as the symbolic seat of a new nation-state. On October 29, 1923, the Grand National Assembly declared the Republic of Turkey and elected Kemal (later named Atatürk, "Father of the Turks") as its first President.',
        'Over the next fifteen years, sweeping reforms replaced religious law courts with a modern civil code, adopted the metric system and surnames, opened education across rural villages, replaced the Arabic script with a phonetic Latin alphabet in 1928, and granted women full parliamentary voting rights in 1934.'
      ],
      whyItMattered: [
        'Transformed the Anatolian core of a fallen multi-ethnic empire into a sovereign secular republic.',
        'Executed one of the 20th century’s most rapid literacy, legal, and cultural modernization drives.'
      ],
      evidence: 'October 29, 1923 Constitutional Amendment, First Grand National Assembly building, and 1928 Alphabet Law records.',
      articles: [
        { label: 'Proclamation of the Republic of Turkey', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Proclamation_of_the_Republic_of_Turkey' }
      ],
      books: [
        { title: 'Atatürk: The Biography of the Founder of Modern Turkey', author: 'Andrew Mango', year: '1999', note: 'Balanced, richly detailed portrait of Ankara’s founding era.' }
      ]
    }
  ]
};

// ============================================================================
// 7. UNITED STATES
// ============================================================================
window.CHRONO_DEEP_CHRONICLES['united-states'] = {
  tagline: 'A constitutional experiment across an Indigenous continent—forged by revolution, civil struggle, rail, jazz, and silicon.',
  zoom: 1.9,
  quickFacts: {
    roots: 'Millennia of diverse Indigenous nations; 1607–1732 Thirteen Colonies',
    statehood: 'July 4, 1776 (Declaration) · 1787–1788 (Constitution) · 1865 (13th Amendment)',
    turningPoint: '1861–1865 Civil War abolishing slavery & 1950s–1960s Civil Rights Movement',
    legacy: 'Written federal constitutionalism, industrial assembly lines, jazz, Moon landings & computing'
  },
  eras: [
    {
      period: 'Before 1607 – 1775 CE',
      title: 'Indigenous Nations & Colonial Crossroads',
      narrative: 'For more than 15,000 years before European ships arrived, hundreds of distinct Indigenous nations—from Haudenosaunee confederacies and Cahokia mound builders to Pueblo desert towns and Pacific Northwest fishing cultures—shaped the North American landscape. Beginning with Spanish St. Augustine (1565) and English Jamestown (1607) and Plymouth (1620), colonial settlements expanded through Indigenous displacement and the forced labor of enslaved Africans. By the 1760s, thirteen British Atlantic colonies had developed thriving ports, town meetings, and growing friction with London over taxes and self-rule.',
      keyMoment: 'For centuries around 1050–1250 CE, Cahokia near the Mississippi thrived as the largest city north of Mexico before Columbus.'
    },
    {
      period: '1775 – 1860 CE',
      title: 'Revolution, Constitution & Continental Expansion',
      narrative: 'Declaring independence in 1776 and ratifying the U.S. Constitution in 1787–1788, Americans created an enduring federal republic built on checks and balances and the Bill of Rights—even while excluding women, Native Americans, and enslaved Black people. The 1803 Louisiana Purchase, canals, steamboats, and the Mexican–American War of 1846 to 1848 pushed borders to the Pacific while forcibly removing eastern tribes on the Trail of Tears. Industrial mills boomed in the North just as cotton plantations entrenched slavery across the South, tearing the nation toward crisis.',
      keyMoment: 'In 1787 in Philadelphia, delegates drafted the U.S. Constitution, establishing the oldest codified federal charter still in force.'
    },
    {
      period: '1861 – 1914 CE',
      title: 'Civil War, Reconstruction & Industrial Rise',
      narrative: 'The American Civil War (1861–1865) claimed over 620,000 lives, preserved the Union, and abolished chattel slavery via the 13th Amendment, followed by Reconstruction’s promise of equal citizenship before Jim Crow segregation rolled back Southern Black voting rights. Meanwhile, transcontinental railroads, Carnegie steel mills, Edison’s electric grids, and Wright brothers’ flight propelled the United States into the world’s largest industrial economy. Millions of immigrants poured through Ellis Island and Angel Island into booming cities.',
      keyMoment: 'On May 10, 1869, the Golden Spike at Promontory Summit, Utah linked East and West coasts by rail for the first time.'
    },
    {
      period: '1914 – 1969 CE',
      title: 'World Wars, New Deal & Civil Rights',
      narrative: 'After entering World War I and enjoying the Roaring Twenties—when New Orleans jazz and Harlem arts reshaped global culture—the 1929 crash plunged the country into the Great Depression, met by Franklin Roosevelt’s New Deal safety net. Emerging from World War II as a nuclear superpower, the U.S. built suburban highways, championed the Marshall Plan, and faced the Soviet Union in the Cold War. At home, grassroots organizers led by Rosa Parks and Martin Luther King Jr. dismantled Jim Crow via the 1964 Civil Rights and 1965 Voting Rights Acts, right as NASA landed Apollo 11 on the Moon.',
      keyMoment: 'In 1955–1956, the Montgomery Bus Boycott ignited the modern mass Civil Rights Movement to end legal segregation.'
    },
    {
      period: '1970 CE – Present',
      title: 'Digital Revolution & Plural Democracy',
      narrative: 'Deindustrialization reshaped Rust Belt cities even as California’s Silicon Valley pioneered personal computers, the internet, and smartphones that transformed global communication. Social movements expanded rights for women, LGBTQ+ Americans, and immigrants from Asia and Latin America, turning the U.S. into an increasingly diverse society. Navigating deep political polarization, post-9/11 conflicts, and AI-era economic shifts, the nation continues testing its founding promise of "E pluribus unum."'
      ,keyMoment: 'From semiconductor breakthroughs in Palo Alto to global internet protocols, American engineers helped launch the digital age.'
    }
  ],
  pillars: {
    formation: 'Thirteen British colonies broke away in the 1776 Declaration of Independence and replaced a loose wartime confederation with the 1787 U.S. Constitution, inventing modern federalism and judicial review. Continental borders expanded through the 1803 Louisiana Purchase, the 1848 Treaty of Guadalupe Hidalgo, and the 1867 Alaska purchase, while the 1861–1865 Civil War settled that the Union was indivisible. Subsequent constitutional amendments abolished slavery, guaranteed birthright citizenship, and extended voting rights to Black Americans, women, and young adults.',
    science: 'American science grew from Benjamin Franklin’s electrical experiments and George Washington Carver’s agricultural chemistry into unmatched 20th-century research hubs. Milestones span the Wright brothers’ 1903 powered flight, Bell Labs’ 1947 transistor, Jonas Salk’s polio vaccine, NASA’s 1969 Apollo 11 Moon landing, and Silicon Valley’s integrated circuits. Federal funding through universities and national labs also birthed ARPANET—the ancestor of the modern internet—and gene-editing breakthroughs.',
    economics: 'Early American prosperity combined New England shipping and Midwestern family farms with Southern cotton grown on enslaved labor. In the 19th century, the Erie Canal, transcontinental railroads, and Henry Ford’s moving assembly line turned vast natural resources into a unified continental market. Since 1945, the U.S. dollar, deep capital markets, higher education, and Silicon Valley software platforms have powered the world’s largest economy.',
    culture: 'American culture is a dynamic remix of Indigenous, European, African, Latin American, and Asian traditions—most vividly heard in African American spirituals, blues, jazz, rock and roll, and hip-hop. Iconic literature from Frederick Douglass, Emily Dickinson, and Toni Morrison sits beside Hollywood cinema, Broadway theater, and Abstract Expressionist art. Public libraries, national parks from Yellowstone to Yosemite, and vibrant regional cuisines reflect that plural heritage.'
  },
  figures: [
    { name: 'Frederick Douglass', role: 'Self-emancipated abolitionist orator and author who helped reshape American freedom' },
    { name: 'Abraham Lincoln', role: '16th U.S. President who preserved the Union and issued the Emancipation Proclamation' },
    { name: 'Martin Luther King Jr.', role: 'Civil Rights leader whose nonviolent campaigns ended legal racial segregation' },
    { name: 'Katherine Johnson', role: 'NASA mathematician whose orbital trajectory calculations proved vital to Apollo Moon missions' }
  ],
  domesticEvents: [
    {
      id: 'dom-us-1',
      title: 'Drafting of the U.S. Constitution in Philadelphia',
      year: 1787,
      yearLabel: '1787 CE',
      era: 'enlightenment',
      aspect: 'history',
      domain: 'history',
      category: 'Constitutional Law',
      location: 'Philadelphia, United States',
      country: 'United States',
      coords: [-75.1652, 39.9526],
      domestic: true,
      summary: 'Fifty-five delegates met secretly in Philadelphia during the hot summer of 1787 to design a federal republic of balanced powers.',
      kidSummary: 'In 1787, leaders met in Philadelphia with the windows shut tight in summer heat and wrote the U.S. Constitution—a rulebook splitting government power into three branches so no one could act like a king!',
      funFact: 'Benjamin Franklin was 81 years old at the 1787 Convention and had to be carried into Independence Hall in a sedan chair—yet he kept everyone calm with humor when arguments got heated!',
      story: [
        'By 1787, the young United States’ first charter—the Articles of Confederation—left Congress too weak to pay war debts or settle state trade disputes. Gathering inside Philadelphia’s Independence Hall with George Washington presiding, delegates spent four months debating how to balance large and small states, federal authority and local rights, and executive power.',
        'The resulting Constitution created a two-house Congress, an elected presidency, and an independent judiciary, ratified after fierce public debate in the Federalist Papers and followed swiftly by the 1791 Bill of Rights. Yet tragic compromises over slavery left a deep moral contradiction that would require a Civil War to resolve.'
      ],
      whyItMattered: [
        'Created the world’s oldest surviving written national constitution and a global model for federal democracy.',
        'Established a living amendment process allowing future generations to expand equality and rights.'
      ],
      evidence: 'Signed 1787 parchment Constitution at the U.S. National Archives and James Madison’s Convention notes.',
      articles: [
        { label: 'Constitutional Convention (United States)', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Constitutional_Convention_(United_States)' }
      ],
      books: [
        { title: 'Miracle at Philadelphia', author: 'Catherine Drinker Bowen', year: '1966', note: 'Classic, vivid narrative of the dramatic 1787 summer debates.' }
      ]
    },
    {
      id: 'dom-us-2',
      title: 'Golden Spike Completes the First Transcontinental Railroad',
      year: 1869,
      yearLabel: '1869 CE',
      era: 'enlightenment',
      aspect: 'history',
      domain: 'economics',
      category: 'Transportation & Trade',
      location: 'Promontory Summit, United States',
      country: 'United States',
      coords: [-112.5472, 41.6186],
      domestic: true,
      summary: 'Joined at Promontory Summit, Utah in May 1869, the rail line cut coast-to-coast travel from six dangerous months to a single week.',
      kidSummary: 'In 1869, two railroad crews racing from opposite ends of America met in Utah and hammered in a real golden spike—shrinking a six-month wagon trip into a 7-day train ride!',
      funFact: 'Nearly 90% of the Central Pacific crews who blasted tunnels straight through the snowy Sierra Nevada mountains were hardworking Chinese immigrant laborers!',
      story: [
        'Before 1869, crossing North America meant months by covered wagon or dangerous ocean voyages around South America. Beginning during the Civil War, the Union Pacific built westward across the Great Plains using Irish and Civil War veteran crews while the Central Pacific pushed eastward over the rugged Sierra Nevada relying primarily on skilled Chinese immigrants.',
        'On May 10, 1869, locomotives Jupiter and No. 119 touched cowcatchers at Promontory Summit, Utah as telegraph operators flashed "DONE" simultaneously to both coasts. The line knit together a single continental market, sparked standardized railroad time zones, and accelerated westward settlement—while devastating Great Plains bison herds and Indigenous homelands.'
      ],
      whyItMattered: [
        'Unified the Atlantic and Pacific economies, transforming American agriculture, manufacturing, and shipping.',
        'Inspired standardized time zones and modern corporate finance across the United States.'
      ],
      evidence: '1869 Promontory Summit photographs by Andrew J. Russell, Central Pacific payroll records, and the Golden Spike.',
      articles: [
        { label: 'First transcontinental railroad', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/First_transcontinental_railroad' }
      ],
      books: [
        { title: 'Nothing Like It in the World', author: 'Stephen E. Ambrose', year: '2000', note: 'Sweeping narrative of the crews, engineers, and politics behind the 1869 rail link.' }
      ]
    },
    {
      id: 'dom-us-3',
      title: 'Birth of Jazz & Recording Breakthrough in New Orleans',
      year: 1917,
      yearLabel: '1917 CE',
      era: 'modern',
      aspect: 'history',
      domain: 'culture',
      category: 'Music & Culture',
      location: 'New Orleans, United States',
      country: 'United States',
      coords: [-90.0715, 29.9511],
      domestic: true,
      summary: 'Blending African rhythms, blues, ragtime, and brass marching bands, New Orleans birthed jazz and transformed 20th-century global music.',
      kidSummary: 'In early-1900s New Orleans, musicians mixed African beats, blues, and brass horns into jazz—a joyful, made-up-on-the-spot music that swept the entire planet!',
      funFact: 'Teenage cornet player Louis Armstrong learned to play music in a New Orleans youth home before carrying jazz up the Mississippi River to the world!',
      story: [
        'At Congo Square and along the vibrant streets of New Orleans’ Tremé neighborhood, enslaved and free African Americans preserved polyrhythmic drumming and call-and-response traditions for generations. By the 1900s, pioneers like Buddy Bolden, Jelly Roll Morton, King Oliver, and young Louis Armstrong fused blues bent notes, ragtime syncopation, and collective horn improvisation into a thrilling new art form: jazz.',
        'When the first jazz phonograph records were cut in 1917 and Black musicians migrated north along the Mississippi to Chicago and New York, jazz reshaped dance halls, classical composers, and popular song across Europe, Latin America, and Asia—becoming America’s defining original cultural gift.'
      ],
      whyItMattered: [
        'Created a uniquely American musical language rooted in African American creativity and improvisation.',
        'Laid rhythmic and harmonic foundations for swing, R&B, rock and roll, and modern pop worldwide.'
      ],
      evidence: 'Early 1917–1923 jazz recordings, historic Congo Square ordinances, and oral histories at Tulane’s Hogan Jazz Archive.',
      articles: [
        { label: 'Jazz', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Jazz' }
      ],
      books: [
        { title: 'The History of Jazz', author: 'Ted Gioia', year: '1997', note: 'Superb, readable chronicle starting in New Orleans’ streets and dance halls.' }
      ]
    },
    {
      id: 'dom-us-4',
      title: 'Montgomery Bus Boycott & the Civil Rights Breakthrough',
      year: 1955,
      yearLabel: '1955 CE',
      era: 'modern',
      aspect: 'history',
      domain: 'history',
      category: 'Civil Rights',
      location: 'Montgomery, United States',
      country: 'United States',
      coords: [-86.3077, 32.3792],
      domestic: true,
      summary: 'Sparked by Rosa Parks’s arrest in December 1955, Montgomery’s 381-day bus boycott catalyzed the modern mass Civil Rights Movement.',
      kidSummary: 'When Rosa Parks refused to give up her bus seat in 1955, tens of thousands of Black citizens in Montgomery walked or shared carpools for over a year until unfair bus laws ended!',
      funFact: 'Teenager Claudette Colvin actually refused to give up her seat in Montgomery nine months before Rosa Parks—showing how deep the community’s courage ran!',
      story: [
        'On December 1, 1955, seamstress and longtime NAACP activist Rosa Parks refused to surrender her seat on a segregated city bus in Montgomery, Alabama. Overnight, the Women’s Political Council printed 50,000 flyers calling for a one-day bus boycott, and local Black ministers elected 26-year-old Dr. Martin Luther King Jr. to lead the sustained campaign.',
        'For 381 days, Black residents walked miles to work or rode an extraordinary volunteer carpool system despite bombings and mass arrests. In November 1956, the U.S. Supreme Court affirmed that bus segregation violated the Constitution—catapulting nonviolent mass organizing toward the landmark Civil Rights Act (1964) and Voting Rights Act (1965).'
      ],
      whyItMattered: [
        'Proved nonviolent mass economic boycotts could dismantle entrenched Jim Crow segregation.',
        'Launched Dr. Martin Luther King Jr. and a generation of grassroots leaders onto the national stage.'
      ],
      evidence: '1955 Montgomery police arrest report, Browder v. Gayle Supreme Court ruling, and Women’s Political Council leaflets.',
      articles: [
        { label: 'Montgomery bus boycott', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Montgomery_bus_boycott' }
      ],
      books: [
        { title: 'Parting the Waters: America in the King Years', author: 'Taylor Branch', year: '1988', note: 'Pulitzer Prize–winning chronicle opening with Montgomery’s turning point.' }
      ]
    },
    {
      id: 'dom-us-5',
      title: 'Silicon Integrated Circuit Ignites the Digital Age',
      year: 1959,
      yearLabel: '1959 CE',
      era: 'modern',
      aspect: 'science',
      domain: 'science',
      category: 'Microelectronics',
      location: 'Palo Alto (Silicon Valley), United States',
      country: 'United States',
      coords: [-122.1430, 37.4419],
      domestic: true,
      summary: 'In 1959, Fairchild Semiconductor engineers in Palo Alto developed the planar silicon integrated circuit—making modern microchips possible.',
      kidSummary: 'In 1959, engineers in sunny California figured out how to print thousands of tiny electric switches onto one fingernail-sized silicon chip—starting Silicon Valley and the computer age!',
      funFact: 'The "Traitorous Eight" engineers who started Silicon Valley’s Fairchild Semiconductor were all in their 20s and early 30s when they changed electronics forever!',
      story: [
        'Before the late 1950s, computers filled entire air-conditioned rooms with fragile vacuum tubes or hand-wired transistors. In 1957, eight young researchers left Shockley Semiconductor in Mountain View to form Fairchild Semiconductor nearby in Palo Alto—soon nicknamed the "Traitorous Eight."',
        'Working alongside Texas Instruments’ Jack Kilby’s parallel 1958 breakthrough, Fairchild’s Jean Hoerni and Robert Noyce unveiled the planar process and monolithic silicon integrated circuit in 1959. By printing transistors and copper pathways directly onto silicon wafers like photographs, chips shrank exponentially—powering Apollo spacecraft, personal computers, and smartphones.'
      ],
      whyItMattered: [
        'Made mass-produced microchips possible, fueling Moore’s Law and the global information revolution.',
        'Transformed Palo Alto’s orchards into Silicon Valley, the world’s premier technology ecosystem.'
      ],
      evidence: 'Robert Noyce’s 1959 silicon integrated circuit patent filing and surviving early Fairchild planar wafers.',
      articles: [
        { label: 'Fairchild Semiconductor', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Fairchild_Semiconductor' }
      ],
      books: [
        { title: 'The Chip: How Two Americans Invented the Microchip', author: 'T. R. Reid', year: '1984', note: 'Crisp, gripping story of Robert Noyce, Jack Kilby, and the birth of microelectronics.' }
      ]
    }
  ]
};

// ============================================================================
// 8. CANADA
// ============================================================================
window.CHRONO_DEEP_CHRONICLES['canada'] = {
  tagline: 'A vast northern federation linking First Nations, Inuit, French, and British roots from Atlantic to Pacific.',
  zoom: 1.9,
  quickFacts: {
    roots: 'First Nations, Inuit & Métis peoples for millennia; New France (1608)',
    statehood: 'July 1, 1867 (Confederation) · 1982 (Patriation & Charter of Rights)',
    turningPoint: '1867 peaceful Confederation & 1885 Canadian Pacific Railway',
    legacy: 'Discovery of insulin, Canadarm robotics, UN peacekeeping, and bilingual federalism'
  },
  eras: [
    {
      period: 'Before 1608 – 1763 CE',
      title: 'Indigenous Nations & New France',
      narrative: 'For over 14,000 years, First Nations across forests, plains, and Pacific fjords—and Inuit across the Arctic—built intricate governance, salmon fisheries, birchbark canoe trade routes, and oral histories. Beginning with Samuel de Champlain’s founding of Quebec City in 1608, French colonists and coureurs de bois forged deep fur-trade alliances with Huron-Wendat and Algonquin nations along the St. Lawrence River. Britain’s victory in the Seven Years’ War transferred New France to the British Crown in 1763, while the Royal Proclamation recognized Indigenous land title.',
      keyMoment: 'In 1608, Samuel de Champlain established Quebec City, anchoring permanent French settlement and language in North America.'
    },
    {
      period: '1763 – 1867 CE',
      title: 'Loyalists, Fur Trade & Road to Confederation',
      narrative: 'The 1774 Quebec Act guaranteed French civil law and Catholic worship, ensuring Quebec remained distinct when thousands of American Loyalists settled in Ontario and the Maritimes after 1783. Across the western prairies and Rockies, the Hudson’s Bay Company and North West Company linked Indigenous trappers to European markets, giving rise to the Métis Nation in Red River. Following 1837 democratic rebellions and 1864 talks in Charlottetown, leaders united British North American colonies to safeguard trade and security.',
      keyMoment: 'In September 1864, colonial delegates met in Charlottetown, Prince Edward Island to draft the plan for a Canadian union.'
    },
    {
      period: '1867 – 1918 CE',
      title: 'Confederation & Transcontinental Nation',
      narrative: 'On July 1, 1867, Ontario, Quebec, New Brunswick, and Nova Scotia united peacefully as the Dominion of Canada under Prime Minister John A. Macdonald. Over the next two decades, Manitoba (1870, sparked by Louis Riel’s Red River Métis movement), British Columbia (1871), and Prince Edward Island (1873) joined, bound together in 1885 by the Canadian Pacific Railway. Yet westward expansion also imposed painful treaties and the devastating Indian Residential School system on Indigenous children, alongside fierce sacrifice by Canadian troops at Vimy Ridge in WWI.',
      keyMoment: 'On November 7, 1885, the Last Spike at Craigellachie completed Canada’s transcontinental railway to the Pacific.'
    },
    {
      period: '1918 – 1982 CE',
      title: 'Medical Breakthroughs, Peacekeeping & Quiet Revolution',
      narrative: 'Canada’s postwar decades saw rapid urban growth, universal public healthcare pioneered in Saskatchewan, and landmark medical science—including Banting and Best’s 1921 discovery of insulin in Toronto. On the world stage, Lester B. Pearson won the 1957 Nobel Peace Prize for inventing modern United Nations peacekeeping during the Suez Crisis. Inside Quebec, the 1960s Quiet Revolution modernized education and sparked French-language pride, leading to the 1969 Official Languages Act.',
      keyMoment: 'In 1921–1922 at the University of Toronto, Frederick Banting and Charles Best isolated insulin, saving millions of diabetic lives.'
    },
    {
      period: '1982 CE – Present',
      title: 'Charter Democracy & Reconciliation',
      narrative: 'In 1982, Prime Minister Pierre Trudeau patriated Canada’s Constitution from Britain, enshrining the Canadian Charter of Rights and Freedoms and affirming existing Indigenous treaty rights. Canada created the self-governing Arctic territory of Nunavut in 1999, built Canadarm space robotics for the Space Shuttle and International Space Station, and embraced global immigration. Following the 2015 Truth and Reconciliation Commission report on residential schools, Canadians continue reckoning honestly with Indigenous justice alongside environmental and trade challenges.',
      keyMoment: 'On April 17, 1982, Canada gained full constitutional sovereignty with the signing of the Charter of Rights and Freedoms.'
    }
  ],
  pillars: {
    formation: 'Unlike its southern neighbor, Canada forged nationhood through peaceful constitutional negotiation rather than revolutionary war. At the 1864 Charlottetown and Quebec conferences, French- and English-speaking leaders drafted a federal union enacted on July 1, 1867—steadily expanding westward to the Pacific and welcoming Newfoundland in 1949. Full constitutional independence arrived in 1982 when Canada patriated its Constitution and added the Charter of Rights and Freedoms.',
    science: 'Canadian science has saved countless lives and pushed engineering into harsh Arctic and orbital frontiers. In 1921, Frederick Banting and Charles Best discovered insulin in Toronto; Wilder Penfield mapped human brain function in Montreal; and Ernest McCulloch and James Till discovered blood-forming stem cells in 1961. In space, Spar Aerospace’s robotic Canadarm became indispensable to NASA space shuttles and the International Space Station.',
    economics: 'Canada’s early economy rested on Indigenous-European fur trading, Atlantic cod fisheries, and St. Lawrence timber exports before shifting to prairie wheat and transcontinental rail after 1885. Abundant hydroelectric power, potash, nickel, oil sands, and timber fueled 20th-century industry closely integrated with U.S. markets. Today, Canada combines rich energy, mining, and agricultural exports with finance, clean tech, and aerospace.',
    culture: 'Canadian identity thrives as a mosaic weaving First Nations, Inuit, and Métis storytelling—like Haida carving and Inuit throat singing—with Québécois chanson, Maritime folk music, and vibrant immigrant communities. Literary giants including Margaret Atwood, Alice Munro, and Leonard Cohen explored northern landscapes and human complexity. Ice hockey, bilingual public broadcasting, and vast national parks bind communities across six time zones.'
  },
  figures: [
    { name: 'Samuel de Champlain', role: 'Navigator and cartographer who founded Quebec City in 1608 and charted eastern Canada' },
    { name: 'Louis Riel', role: 'Métis leader and founder of Manitoba who championed prairie Indigenous and French-speaking rights' },
    { name: 'Frederick Banting', role: 'Toronto physician and Nobel laureate who co-discovered insulin in 1921' },
    { name: 'Tommy Douglas', role: 'Saskatchewan Premier who pioneered North America’s first universal public healthcare system' }
  ],
  domesticEvents: [
    {
      id: 'dom-ca-1',
      title: 'Champlain Founds Quebec City on the St. Lawrence',
      year: 1608,
      yearLabel: '1608 CE',
      era: 'renaissance',
      aspect: 'history',
      domain: 'culture',
      category: 'Colonial & Cultural Roots',
      location: 'Quebec City, Canada',
      country: 'Canada',
      coords: [-71.2080, 46.8139],
      domestic: true,
      summary: 'In July 1608, Samuel de Champlain built a wooden habitation beneath Cape Diamond, establishing permanent French-Canadian culture in North America.',
      kidSummary: 'In 1608, explorer Samuel de Champlain built a wooden trading post beside the roaring St. Lawrence River—starting Quebec City, where French culture still thrives 400 years later!',
      funFact: 'The name "Quebec" comes from an Algonquin word—kébec—meaning "where the river narrows!"',
      story: [
        'Sailing up the broad St. Lawrence River where steep cliffs pinch the current at Stadacona, explorer Samuel de Champlain founded the Habitation de Québec on July 3, 1608. Designed as both fort and fur-trading warehouse, the small settlement endured brutal winter scurvy thanks to alliances with nearby Montagnais (Innu), Algonquin, and Huron-Wendat peoples.',
        'Over the next 150 years, Quebec City served as the fortified capital of New France, nurturing distinctive Franco-Indigenous diplomacy, French civil law, and vibrant Québécois traditions that remain a cornerstone of Canadian bilingual identity today.'
      ],
      whyItMattered: [
        'Became the cradle of French-speaking North America. Its old town is the only one north of Mexico that still has its city walls.',
        'Forged early Algonquin-Huron-French fur-trade alliances shaping eastern North America.'
      ],
      evidence: 'Champlain’s 1613 illustrated Voyages journal and excavated Habitation foundations in Old Quebec.',
      articles: [
        { label: 'Quebec City', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Quebec_City' }
      ],
      books: [
        { title: 'Champlain’s Dream', author: 'David Hackett Fischer', year: '2008', note: 'Sweeping, humane biography of Quebec’s founder and early Indigenous alliances.' }
      ]
    },
    {
      id: 'dom-ca-2',
      title: 'Charlottetown Conference Sparks Canadian Confederation',
      year: 1864,
      yearLabel: '1864 CE',
      era: 'enlightenment',
      aspect: 'history',
      domain: 'history',
      category: 'National Founding',
      location: 'Charlottetown, Canada',
      country: 'Canada',
      coords: [-63.1311, 46.2382],
      domestic: true,
      summary: 'Meeting in Prince Edward Island in September 1864, colonial statesmen turned a small Maritime union meeting into the blueprint for Canada.',
      kidSummary: 'In 1864, politicians sailed to Charlottetown for a small regional meeting—and ended up dreaming up the whole country of Canada over harbor banquets and debates!',
      funFact: 'Because a traveling circus was in Charlottetown that exact week, almost all the town’s locals went to the circus while only one official greeted the delegates at the pier!',
      story: [
        'Initially organized by Nova Scotia, New Brunswick, and Prince Edward Island to consider a modest Maritime union, the September 1864 meeting at Charlottetown’s Province House took a dramatic turn when delegates from the Province of Canada (Ontario and Quebec)—including John A. Macdonald and George-Étienne Cartier—steamed into harbor aboard the SS Queen Victoria.',
        'Amid fears of American Civil War spillover and declining British trade preferences, Macdonald and Cartier persuaded Maritime leaders to envision a single transcontinental federation. Formalized at the Quebec Conference weeks later, those negotiations yielded the 1867 British North America Act.'
      ],
      whyItMattered: [
        'Transformed fragmented British colonies into a self-governing federal nation through peaceful negotiation.',
        'Designed a federal model protecting Quebec’s French language and civil law within a wider union.'
      ],
      evidence: 'Province House historic chamber in Charlottetown, 1864 George Brown letters, and the Seventy-Two Resolutions.',
      articles: [
        { label: 'Charlottetown Conference', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Charlottetown_Conference' }
      ],
      books: [
        { title: '1867: How the Fathers Made a Deal', author: 'Christopher Moore', year: '1997', note: 'Lively, illuminating story of the politics and personalities behind Confederation.' }
      ]
    },
    {
      id: 'dom-ca-3',
      title: 'The Last Spike Completes the Canadian Pacific Railway',
      year: 1885,
      yearLabel: '1885 CE',
      era: 'enlightenment',
      aspect: 'history',
      domain: 'economics',
      category: 'Infrastructure & Trade',
      location: 'Craigellachie (Revelstoke), Canada',
      country: 'Canada',
      coords: [-118.7244, 50.9735],
      domestic: true,
      summary: 'Hammered into the track in the mountains at Craigellachie in 1885, the Last Spike bound Canada’s prairies and Pacific coast into one economic corridor.',
      kidSummary: 'In 1885, railway crews blasting through towering snow-capped mountains drove the final iron spike in British Columbia—linking Canada from ocean to ocean!',
      funFact: 'Unlike the U.S. Golden Spike, Canada’s Last Spike was a plain, sturdy iron railway spike—and the first attempt bent before Donald Smith hammered a second one home!',
      story: [
        'When British Columbia joined Confederation in 1871, Prime Minister John A. Macdonald promised a transcontinental railway within ten years—a seemingly impossible engineering feat across northern Ontario’s granite Shield, boundless prairies, and avalanche-prone Rocky Mountains. Under American-born general manager William Cornelius Van Horne, over 15,000 Chinese immigrant workers blasted perilous canyons through British Columbia while prairie crews laid miles of track daily.',
        'On November 7, 1885, at remote Craigellachie in Eagle Pass, financier Donald Smith drove the final iron spike. The railway opened western wheat farming, boosted Vancouver’s Pacific trade, and fulfilled the physical promise of Confederation—though at tragic cost to Chinese laborers and displaced prairie nations.'
      ],
      whyItMattered: [
        'Prevented northern North America’s economic fragmentation by tying British Columbia and the Prairies to eastern Canada.',
        'Launched western Canada’s wheat export boom and Vancouver’s rise as a Pacific port.'
      ],
      evidence: 'Famous 1885 Alexander Ross photograph at Craigellachie, Canadian Pacific Railway construction ledgers, and parliamentary acts.',
      articles: [
        { label: 'Last Spike (Canadian Pacific Railway)', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Last_Spike_(Canadian_Pacific_Railway)' }
      ],
      books: [
        { title: 'The Last Spike: The Great Railway, 1881–1885', author: 'Pierre Berton', year: '1971', note: 'Beloved, dramatic Canadian classic on building the transcontinental line.' }
      ]
    },
    {
      id: 'dom-ca-4',
      title: 'Banting & Best Discover Insulin in Toronto',
      year: 1921,
      yearLabel: '1921 CE',
      era: 'modern',
      aspect: 'science',
      domain: 'science',
      category: 'Medical Breakthrough',
      location: 'Toronto, Canada',
      country: 'Canada',
      coords: [-79.3832, 43.6532],
      domestic: true,
      summary: 'Working in a modest University of Toronto lab in 1921, Frederick Banting and Charles Best isolated insulin, turning Type 1 diabetes from fatal to treatable.',
      kidSummary: 'In 1921, a young Canadian doctor and a medical student worked through a hot Toronto summer and discovered insulin—a medicine that has since saved millions of people with diabetes.',
      funFact: 'Banting, Best, and James Collip sold their insulin patent to the University of Toronto for just $1 each so everyone on Earth could afford the medicine!',
      story: [
        'Before 1922, a diagnosis of Type 1 diabetes was a death sentence, leaving young patients wasting away on starvation diets. Haunted by a medical journal article, Ontario surgeon Frederick Banting persuaded University of Toronto professor J. J. R. Macleod to lend him a spare laboratory and medical student assistant Charles Best during the summer of 1921.',
        'Working tirelessly—and joined by biochemist James Collip to purify the pancreatic extract—the team first successfully treated 14-year-old Leonard Thompson at Toronto General Hospital in January 1922. News raced worldwide, earning Banting and Macleod the 1923 Nobel Prize in Medicine, which they famously shared with Best and Collip.'
      ],
      whyItMattered: [
        'Transformed one of humanity’s deadliest chronic illnesses into a manageable condition, saving tens of millions of lives.',
        'Set an inspiring global precedent for affordable, publicly minded biomedical patents.'
      ],
      evidence: 'Banting and Best’s 1921 University of Toronto laboratory notebooks and 1922 Toronto General Hospital clinical charts.',
      articles: [
        { label: 'Discovery of insulin', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Discovery_of_insulin' }
      ],
      books: [
        { title: 'The Discovery of Insulin', author: 'Michael Bliss', year: '1982', note: 'Compelling, authoritative story of the dramatic 1921–1922 Toronto breakthrough.' }
      ]
    },
    {
      id: 'dom-ca-5',
      title: 'Patriation of the Constitution & Charter of Rights',
      year: 1982,
      yearLabel: '1982 CE',
      era: 'modern',
      aspect: 'history',
      domain: 'history',
      category: 'Constitutional Sovereignty',
      location: 'Ottawa, Canada',
      country: 'Canada',
      coords: [-75.6972, 45.4215],
      domestic: true,
      summary: 'In April 1982 in Ottawa, Canada brought its Constitution home from Britain and enacted the Canadian Charter of Rights and Freedoms.',
      kidSummary: 'Even though Canada became a country in 1867, Britain technically held the keys to its Constitution until 1982—when Ottawa finally brought the law book home and added guaranteed citizen rights!',
      funFact: 'Raindrops splattered right onto the parchment during the outdoor signing ceremony on Parliament Hill in Ottawa—leaving visible watermarks on Canada’s founding document!',
      story: [
        'For 115 years after Confederation, amending Canada’s foundational British North America Act still legally required an act of the British Parliament in London. Following Quebec’s 1980 sovereignty referendum, Prime Minister Pierre Elliott Trudeau launched intense negotiations with provincial premiers to "patriate" the Constitution with a domestic amending formula and an entrenched bill of rights.',
        'On April 17, 1982, on Parliament Hill in Ottawa, Queen Elizabeth II and Trudeau signed the Constitution Act, 1982—establishing the Canadian Charter of Rights and Freedoms and recognizing existing Aboriginal and treaty rights under Section 35 (though Quebec’s government withheld formal signature).'
      ],
      whyItMattered: [
        'Completed Canada’s full legal and constitutional independence from the United Kingdom.',
        'Empowered Canadian courts to protect fundamental freedoms, minority language education, and Indigenous treaty rights.'
      ],
      evidence: 'Rain-spotted original 1982 Constitution Act parchment preserved at Library and Archives Canada in Ottawa.',
      articles: [
        { label: 'Constitution Act, 1982', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Constitution_Act,_1982' }
      ],
      books: [
        { title: '1982: The Year the World Ended? / The Patriots (The Night of the Long Knives)', author: 'Robert Sheppard & Michael Valpy (The National Deal)', year: '1982', note: 'Inside journalistic account of how the Charter was forged.' }
      ]
    }
  ]
};

// ============================================================================
// 9. MEXICO
// ============================================================================
window.CHRONO_DEEP_CHRONICLES['mexico'] = {
  tagline: 'From Maya observatories and Aztec floating gardens to independence, muralism, and a vibrant mestizo republic.',
  zoom: 2.6,
  quickFacts: {
    roots: 'Olmec (c. 1200 BCE), Teotihuacan, Zapotec, Maya & Aztec Tenochtitlan (1325)',
    statehood: '1810–1821 (Independence) · 1857 (Liberal Reform) · 1917 (Social Constitution)',
    turningPoint: '1910–1917 Mexican Revolution forging land reform, public schooling & mural art',
    legacy: 'Domestication of maize & chocolate, Maya astronomy, silver peso & social constitutionalism'
  },
  eras: [
    {
      period: '1200 BCE – 1519 CE',
      title: 'Mesoamerican Civilizations',
      narrative: 'Across Mesoamerica, farmers domesticated maize, beans, squash, avocados, tomatoes, and cacao—feeding dense urban civilizations from Olmec stone-carvers and Zapotec Monte Albán to towering Teotihuacan. In Yucatán and Chiapas, Maya astronomer-mathematicians mastered the concept of zero and built stone observatories tracking Venus and solar eclipses. By 1325 CE, the Mexica (Aztecs) founded their shimmering island capital Tenochtitlan on Lake Texcoco, sustaining hundreds of thousands through fertile chinampa lake gardens.',
      keyMoment: 'Around 900–1000 CE, Maya builders at Chichén Itzá aligned El Caracol’s stone windows precisely with Venus’s horizon cycles.'
    },
    {
      period: '1519 – 1810 CE',
      title: 'Conquest & New Spain',
      narrative: 'In 1519, Hernán Cortés allied with rival Indigenous nations—and was aided by devastating European smallpox epidemics—to topple the Aztec Empire by 1521. Over three centuries as the Viceroyalty of New Spain, Mexico became the wealthiest jewel of Spain’s global empire: Zacatecas and Guanajuato silver mines minted the Spanish silver dollar traded from Europe to Manila and China. Blending Indigenous, Spanish, and African lineages, New Spain developed baroque churches, Sor Juana Inés de la Cruz’s poetry, and a distinct mestizo identity.',
      keyMoment: 'After silver was struck in Zacatecas in 1546, Mexican mines financed global trade across Europe, Asia, and the Americas.'
    },
    {
      period: '1810 – 1876 CE',
      title: 'Independence & Liberal Reform',
      narrative: 'In the pre-dawn hours of September 16, 1810, parish priest Miguel Hidalgo rang his church bell in Dolores, launching an eleven-year struggle that secured Mexican independence in 1821. Early decades brought political turbulence, the loss of half of Mexico’s territory in the 1846–1848 war with the United States, and a French intervention. Under Zapotec-born President Benito Juárez in the late 1850s and 1860s, Mexico enacted the Reform Laws separating church and state and defended republican sovereignty.',
      keyMoment: 'On September 16, 1810, Father Miguel Hidalgo’s "Grito de Dolores" sparked the war to end 300 years of Spanish rule.'
    },
    {
      period: '1876 – 1940 CE',
      title: 'Porfiriato, Revolution & 1917 Constitution',
      narrative: 'General Porfirio Díaz ruled for over three decades (1876–1911), building railways and attracting foreign investment while stripping peasant villages of communal lands. In 1910, Francisco Madero’s call for democracy exploded into the sweeping Mexican Revolution, as Emiliano Zapata and Pancho Villa championed "Land and Liberty." The resulting 1917 Constitution pioneered social rights worldwide—guaranteeing eight-hour workdays, land reform, and free secular schooling—while Diego Rivera and Frida Kahlo launched a global artistic renaissance.',
      keyMoment: 'Ratified in February 1917, Mexico’s Constitution became the world’s first modern charter enshrining labor and land rights.'
    },
    {
      period: '1940 CE – Present',
      title: 'Industrialization & Democratic Pluralism',
      narrative: 'Mid-century Mexico experienced the "Mexican Miracle" of rapid urban industrialization, expanding universities, and landmark 1940s–1950s science—from Guillermo González Camarena’s color TV patents to steroid hormone chemistry. Decades of single-party rule under the PRI gave way to competitive multi-party democracy in 2000 alongside deep integration with North American manufacturing under NAFTA/USMCA. Today, vibrant cities from Mexico City to Monterrey balance thriving automotive and aerospace exports with struggles for anti-corruption reform and public safety.',
      keyMoment: 'In 2000, peaceful national elections ended 71 years of continuous one-party rule, deepening Mexico’s multi-party democracy.'
    }
  ],
  pillars: {
    formation: 'Built upon mighty Mesoamerican empires and three centuries of colonial New Spain, modern Mexico began with Father Miguel Hidalgo’s 1810 uprising and achieved formal independence in 1821. After mid-19th-century territorial losses and Benito Juárez’s liberal reforms secured a secular republic, the 1910–1920 Mexican Revolution forged a unified national identity and the landmark 1917 Constitution. Multi-party democratic transitions in 2000 and onward continue evolving that federal framework.',
    science: 'Mesoamerican civilizations independently invented the mathematical zero, 365-day solar calendars, and chinampa hydroponic lake agriculture. Modern Mexican science surged in the 20th century: engineer Guillermo González Camarena patented a pioneering color television system in 1940, Syntex chemists in Mexico City unlocked mass synthesis of hormones from wild yams, and atmospheric chemist Mario Molina shared the 1995 Nobel Prize for uncovering ozone depletion.',
    economics: 'Pre-Hispanic markets like Tlatelolco amazed arriving Spaniards with goods spanning obsidian blades to cacao beans used as currency. Under Spain, Zacatecas and Guanajuato silver mines made the Mexican peso the world’s first truly global reserve coin. Today, Mexico ranks among the world’s top manufacturing exporters—building cars, electronics, and medical devices alongside energy, tourism, and high-value crops.',
    culture: 'Mexican culture radiates across continents through its fusion of Indigenous and Hispanic artistry—from Teotihuacan pyramids and Talavera ceramics to vibrant Día de los Muertos altars. In the 20th century, muralists Diego Rivera, José Clemente Orozco, and painter Frida Kahlo transformed public art worldwide, followed by Nobel laureate poet Octavio Paz and acclaimed filmmakers Guillermo del Toro and Alfonso Cuarón. Traditional mariachi, regional textiles, and UNESCO-recognized Mexican gastronomy remain living treasures.'
  },
  figures: [
    { name: 'Sor Juana Inés de la Cruz', role: '17th-century Hieronymite nun, baroque poet, and champion of women’s right to education' },
    { name: 'Benito Juárez', role: 'Zapotec-born President who defended Mexico’s secular republic against European intervention' },
    { name: 'Emiliano Zapata', role: 'Southern revolutionary leader who fought for peasant communal land under "Land and Liberty"' },
    { name: 'Frida Kahlo', role: 'Iconic 20th-century painter blending Mexican folk motifs with unflinching self-portraiture' }
  ],
  domesticEvents: [
    {
      id: 'dom-mx-1',
      title: 'El Caracol Observatory & Maya Astronomy at Chichén Itzá',
      year: 900,
      yearLabel: 'c. 900 CE',
      era: 'postclassical',
      aspect: 'science',
      domain: 'science',
      category: 'Ancient Astronomy',
      location: 'Chichén Itzá, Mexico',
      country: 'Mexico',
      coords: [-88.5678, 20.6843],
      domestic: true,
      summary: 'Maya astronomer-priests built the round El Caracol tower in Yucatán with narrow windows aligned precisely to Venus and equinox sunsets.',
      kidSummary: 'Around 900 CE, Maya skywatchers built a snail-shaped stone tower in the jungle whose tiny peephole windows lined up perfectly with the planet Venus and seasonal sunsets!',
      funFact: 'The Maya calculated the exact 584-day cycle of planet Venus to within a few hours over an entire century, without a single telescope!',
      story: [
        'Rising above the limestone plains of Yucatán, the round stone tower of El Caracol ("The Snail," named for its spiral interior staircase) stands out sharply from surrounding rectangular Maya temples. Constructed around 900–1000 CE at Chichén Itzá, its upper observation chamber features narrow sightline shafts angled directly toward key horizon points.',
        'Archaeostronomers discovered that more than twenty alignments track sunset at the equinoxes and the farthest northern and southern extremes of Venus—a planet Maya priests monitored closely to schedule rituals, planting, and statecraft. Combined with base-20 zero mathematics, Maya science ranked among the finest of the postclassical world.'
      ],
      whyItMattered: [
        'Demonstrated extraordinary naked-eye astronomical precision paired with monumental architecture.',
        'Integrated Mesoamerican mathematics and skykeeping into agricultural and civic calendars.'
      ],
      evidence: 'Surviving El Caracol architectural sightlines at Chichén Itzá and astronomical Venus tables in the Dresden Codex.',
      articles: [
        { label: 'El Caracol, Chichen Itza', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/El_Caracol,_Chichen_Itza' }
      ],
      books: [
        { title: 'Skywatchers of Ancient Mexico', author: 'Anthony F. Aveni', year: '2001', note: 'Classic, fascinating guide to El Caracol and Maya astronomical precision.' }
      ]
    },
    {
      id: 'dom-mx-2',
      title: 'Founding of Tenochtitlan & Its Lake Gardens',
      year: 1325,
      yearLabel: '1325 CE',
      era: 'renaissance',
      aspect: 'history',
      domain: 'culture',
      category: 'Urbanism & Ecology',
      location: 'Mexico City (Tenochtitlan), Mexico',
      country: 'Mexico',
      coords: [-99.1332, 19.4326],
      domestic: true,
      summary: 'In 1325, the Mexica founded their island capital Tenochtitlan on Lake Texcoco, engineering lush chinampa gardens that fed over 200,000 people.',
      kidSummary: 'Legend says the Mexica saw an eagle on a cactus on an island in a lake. There they built a city of canals, stone pyramids and green gardens with water all around!',
      funFact: 'That legendary eagle with a serpent on a cactus—seen where Tenochtitlan was founded—still sits right in the middle of Mexico’s national flag today!',
      story: [
        'According to Mexica tradition, wandering settlers arrived in the Valley of Mexico in 1325 and built their home on a swampy marsh island in Lake Texcoco. Through tireless engineering, they anchored woven reed mats with willow trees to raise rectangular "chinampas"—ultra-fertile lake gardens yielding up to seven harvests of maize, squash, amaranth, and flowers a year.',
        'Linked to the shore by long stone causeways with removable wooden bridges and supplied with fresh mountain water via twin aqueducts from Chapultepec, Tenochtitlan grew into a gleaming metropolis of 200,000+ residents—larger than most European capitals when Spaniards arrived in 1519.'
      ],
      whyItMattered: [
        'Created one of pre-modern history’s most sustainable urban agricultural and hydraulic systems.',
        'Established the enduring urban footprint and national emblem of modern Mexico City.'
      ],
      evidence: 'Excavated Templo Mayor ruins beneath Mexico City, surviving Xochimilco chinampas, and the Codex Mendoza.',
      articles: [
        { label: 'Tenochtitlan', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Tenochtitlan' }
      ],
      books: [
        { title: 'Fifth Sun: A New History of the Aztecs', author: 'Camilla Townsend', year: '2019', note: 'Brilliant history told directly from Nahuatl-language Indigenous chronicles.' }
      ]
    },
    {
      id: 'dom-mx-3',
      title: 'Zacatecas Silver Mines & the Global Piece of Eight',
      year: 1546,
      yearLabel: '1546 CE',
      era: 'renaissance',
      aspect: 'history',
      domain: 'economics',
      category: 'Mining & Global Currency',
      location: 'Zacatecas, Mexico',
      country: 'Mexico',
      coords: [-102.5832, 22.7709],
      domestic: true,
      summary: 'The 1546 silver strike at Zacatecas made Mexico rich in silver, second only to Potosí in today’s Bolivia. Its coins were used from Europe to China.',
      kidSummary: 'In 1546, prospectors found rich silver ore in Zacatecas—and the silver coins made in Mexico became the most trusted money used all the way in China and Europe!',
      funFact: 'The "$" symbol we use for dollars today actually grew out of Spanish-Mexican "Ps" abbreviations stamped on silver peso coins!',
      story: [
        'In September 1546, Spanish prospectors guided by local Zacatecos Indigenous people uncovered immense silver veins beneath Cerro de la Bufa in northern Mexico. Within decades, using the patio mercury-amalgamation refining process perfected in Mexico, Zacatecas and Guanajuato poured unimaginable torrents of pure silver into the royal mint.',
        'Stamped as uniform eight-real silver coins ("pieces of eight"), Mexican silver crossed both the Atlantic to Seville and the Pacific aboard Manila Galleons to Ming China. For over two centuries, Mexican silver functioned as the world’s first truly global currency—at terrible human cost to Indigenous and African mine workers.'
      ],
      whyItMattered: [
        'Financed early modern transpacific and transatlantic trade, linking the Americas, Europe, and East Asia.',
        'Reshaped northern Mexico with fortified silver roads (Camino Real de Tierra Adentro) and baroque cities.'
      ],
      evidence: 'Standing colonial mines and aqueducts in Zacatecas alongside Spanish Royal Mint ledgers and Manila Galleon manifests.',
      articles: [
        { label: 'Zacatecas', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Zacatecas' }
      ],
      books: [
        { title: 'Born with a Silver Spoon: The Origin of World Trade in 1571', author: 'Dennis O. Flynn & Arturo Giráldez (article/studies)', year: '1995', note: 'Landmark economic history showing how American silver launched global trade.' }
      ]
    },
    {
      id: 'dom-mx-4',
      title: 'Father Hidalgo’s Cry of Dolores Ignites Independence',
      year: 1810,
      yearLabel: '1810 CE',
      era: 'enlightenment',
      aspect: 'history',
      domain: 'history',
      category: 'Independence Movement',
      location: 'Dolores Hidalgo, Mexico',
      country: 'Mexico',
      coords: [-100.9345, 21.1561],
      domestic: true,
      summary: 'At dawn on September 16, 1810, priest Miguel Hidalgo rang his parish bell in Dolores, mobilizing Indigenous and mestizo townspeople for Mexican independence.',
      kidSummary: 'Before sunrise on September 16, 1810, village priest Miguel Hidalgo rang his church bell and called townspeople to stand up for freedom—starting Mexico’s Independence Day tradition!',
      funFact: 'Every year on the night of September 15, Mexico’s President steps onto the National Palace balcony to ring the exact same bell Hidalgo rang in 1810!',
      story: [
        'After Napoleon’s invasion of Spain threw New Spain into political turmoil, secret independence clubs formed across central Mexico’s Bajío region. When royal authorities uncovered their conspiracy in September 1810, radical parish priest Miguel Hidalgo y Costilla refused to flee. At dawn on September 16, he summoned townspeople to his church in Dolores and issued the fiery "Grito de Dolores" calling for self-rule and an end to oppressive colonial tribute.',
        'Within weeks, tens of thousands of Indigenous villagers, miners, and farmers marched behind banners of the Virgin of Guadalupe, proclaiming the abolition of slavery and tribute taxes. Though Hidalgo was captured and executed in 1811, José María Morelos and Vicente Guerrero carried the struggle onward until Mexico achieved independence in 1821.'
      ],
      whyItMattered: [
        'Sparked a mass social movement for Mexican independence linking political freedom with social equality.',
        'Gave Mexico its most cherished annual civic celebration, El Grito de Independencia.'
      ],
      evidence: 'The original 1810 San José bell of Dolores preserved in Mexico City alongside Hidalgo’s Guadalajara abolition decrees.',
      articles: [
        { label: 'Cry of Dolores', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Cry_of_Dolores' }
      ],
      books: [
        { title: 'Fire and Blood: A History of Mexico', author: 'T. R. Fehrenbach', year: '1995', note: 'Vivid narrative capturing the drama of Hidalgo, Morelos, and independence.' }
      ]
    },
    {
      id: 'dom-mx-5',
      title: 'Benito Juárez & the Liberal Reform Era from Oaxaca',
      year: 1857,
      yearLabel: '1857 CE',
      era: 'enlightenment',
      aspect: 'history',
      domain: 'history',
      category: 'Constitutional Reform',
      location: 'Oaxaca, Mexico',
      country: 'Mexico',
      coords: [-96.7266, 17.0732],
      domestic: true,
      summary: 'Born in a Zapotec mountain village outside Oaxaca, Benito Juárez championed the 1857 Constitution and separated church and state to build a modern republic.',
      kidSummary: 'Born in a tiny Zapotec mountain village without speaking Spanish until age 12, Benito Juárez became a lawyer and President who defended Mexico’s freedom and schools for all!',
      funFact: 'Juárez’s famous motto—"Among individuals, as among nations, respect for the rights of others is peace"—is carved on monuments all across the Americas!',
      story: [
        'Orphaned at age three in the Zapotec village of San Pablo Guelatao in Oaxaca, Benito Juárez walked forty miles to Oaxaca City at twelve to learn Spanish and earn an education. Rising from state governor to Supreme Court Chief Justice and President of Mexico, Juárez anchored the mid-19th-century Liberal Reform (La Reforma) enshrined in the 1857 Constitution.',
        'His Reform Laws established civil marriage, public schools, freedom of the press, and equal citizenship before the law—eliminating special clerical and military courts. Even when French troops invaded in the 1860s to crown Maximilian as emperor, Juárez led republican resistance from a moving carriage until restoring Mexico’s sovereignty in 1867.'
      ],
      whyItMattered: [
        'Established Mexico’s enduring secular state, civil registry, and public education principles.',
        'Inspired generations across Latin America as the hemisphere’s first Indigenous national president of a modern republic.'
      ],
      evidence: '1857 Federal Constitution, 1859 Reform Laws, and Oaxaca’s Casa de Juárez archival collections.',
      articles: [
        { label: 'Benito Juárez', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Benito_Ju%C3%A1rez' }
      ],
      books: [
        { title: 'Juarez and His Mexico', author: 'Ralph Roeder', year: '1947', note: 'Classic, deeply moving portrait of Juárez’s rise from Oaxaca and defense of the republic.' }
      ]
    }
  ]
};

// ============================================================================
// 10. CUBA
// ============================================================================
window.CHRONO_DEEP_CHRONICLES['cuba'] = {
  tagline: 'Island crossroads of Afro-Cuban rhythm, medical breakthroughs, revolutionary upheaval, and Caribbean resilience.',
  zoom: 3.6,
  quickFacts: {
    roots: 'Taíno & Guanahatabey Indigenous peoples; Spanish Havana founded (1519)',
    statehood: '1898–1902 (Independence from Spain) · 1959 (Cuban Revolution)',
    turningPoint: '1959 Revolution and the 1962 Cuban Missile Crisis at the heart of the Cold War',
    legacy: 'Carlos Finlay’s yellow-fever discovery, danzón & son music, and global medical diplomacy'
  },
  eras: [
    {
      period: 'Before 1511 – 1762 CE',
      title: 'Taíno Island & Spanish Treasure Port',
      narrative: 'Before European arrival, Taíno, Ciboney, and Guanahatabey peoples cultivated cassava, tobacco, and cotton across Cuba’s fertile valleys and coves. After Diego Velázquez began Spanish colonization in 1511, Indigenous populations collapsed from forced labor and disease while Havana’s sheltered deepwater bay became the grand assembly port where Spanish treasure fleets gathered before crossing the Atlantic. Stone fortresses like El Morro guarded gold, silver, and enslaved Africans brought to build plantations and docks.',
      keyMoment: 'From the 1560s onward, Havana served as the indispensable Caribbean staging port for Spain’s annual Indies treasure fleets.'
    },
    {
      period: '1762 – 1868 CE',
      title: 'Sugar Boom, Slavery & Afro-Cuban Synthesis',
      narrative: 'Following Haiti’s 1791 slave revolution, Cuba surged into the world’s leading sugar producer, importing hundreds of thousands of enslaved West and Central Africans to clear valleys around Trinidad and Matanzas alongside free people of color and Chinese contract laborers. Despite brutal plantation conditions, Cuba built Latin America’s first railroad in 1837 and nurtured an extraordinary cultural synthesis. Out of Matanzas’s cabildos and parlors grew danzón, rumba, and Afro-Cuban rhythms that reshaped world music.',
      keyMoment: 'In 1837, Cuba opened Latin America’s very first railway line—a decade before Spain itself had one—to haul sugar to Havana.'
    },
    {
      period: '1868 – 1902 CE',
      title: 'Wars of Independence & José Martí',
      narrative: 'On October 10, 1868, eastern planter Carlos Manuel de Céspedes freed his enslaved workers at Bayamo and declared Cuba’s Ten Years’ War for independence. Though slavery was finally abolished in 1886, Spain clung to its last Caribbean jewel until poet-organizer José Martí united exiles and guerrilla generals Antonio Maceo and Máximo Gómez in the 1895 War of Independence. Following the 1898 U.S. intervention in the Spanish–American War, Cuba became a formal republic in 1902—albeit constrained by the U.S. Platt Amendment.',
      keyMoment: 'In 1881 in Havana, Cuban physician Carlos Finlay argued that Aedes aegypti mosquitoes carry deadly yellow fever. He was proved right in 1900.'
    },
    {
      period: '1902 – 1959 CE',
      title: 'The Republic & the 1959 Revolution',
      narrative: 'Early republican Cuba mixed vibrant urban arts, surging Havana tourism, and the progressive 1940 Constitution with volatile politics, U.S. economic dominance, and Fulgencio Batista’s 1952 military coup. After a failed 1953 assault on Santiago’s Moncada Barracks, Fidel Castro, Ernesto "Che" Guevara, and Camilo Cienfuegos waged a two-year guerrilla campaign from the Sierra Maestra mountains alongside urban resistance. On January 1, 1959, Batista fled and Castro proclaimed the Revolution’s triumph in Santiago de Cuba.',
      keyMoment: 'On January 1, 1959, the Cuban Revolution triumphed, ending Batista’s dictatorship and transforming Caribbean politics.'
    },
    {
      period: '1959 CE – Present',
      title: 'Socialism, Missile Crisis & Modern Cuba',
      narrative: 'Nationalizing foreign holdings and allying with the Soviet Union amid a sweeping U.S. trade embargo, revolutionary Cuba launched a 1961 literacy campaign, universal healthcare, and biotechnology institutes—while imposing single-party political controls that drove over a million Cubans into exile. In October 1962, Soviet nuclear missiles placed on the island triggered the 13-day Cuban Missile Crisis, bringing humanity to the brink of nuclear war. Following the 1991 Soviet collapse’s harsh "Special Period," Cuba expanded tourism, self-employment, and global medical missions while facing severe ongoing economic shortages.',
      keyMoment: 'In October 1962, the Cuban Missile Crisis became the closest Cold War confrontation to full-scale nuclear war.'
    }
  ],
  pillars: {
    formation: 'For nearly four centuries, Cuba remained a strategic colony of Spain while other Latin American nations won independence in the 1820s. Three decades of grueling Cuban liberation wars beginning in Bayamo (1868) and inspired by José Martí culminated in the 1898 Spanish–American War and the 1902 birth of the Republic of Cuba. In 1959, Fidel Castro’s revolutionary movement overturned the U.S.-aligned Batista regime, forging the modern socialist state.',
    science: 'Cuba’s proudest scientific milestone occurred in 1881, when Havana physician Dr. Carlos J. Finlay argued that Aedes aegypti mosquitoes carry yellow fever. Tests in Havana proved him right in 1900—unlocking tropical public health and allowing safe construction of the Panama Canal. From the 1980s Cuba invested heavily in state research institutes, which developed a meningitis B vaccine, a lung cancer treatment and, in 2021, COVID-19 vaccines of its own despite a strict trade embargo.',
    economics: 'Colonial Cuba shifted from tobacco and cattle ranching—producing world-famous Vuelta Abajo cigars—into a powerhouse of sugar cane around Trinidad and Matanzas during the 19th century. After the 1959 Revolution shifted trade toward the Soviet bloc and faced a decades-long U.S. embargo, the 1991 USSR collapse triggered severe austerity. Today, Cuba relies on tourism, nickel, biotech exports, sugar, tobacco, and family remittances.',
    culture: 'Afro-Cuban heritage pulses through world music—from 19th-century Matanzas danzón and rumba to son, mambo, salsa, and the Buena Vista Social Club. Literature and poetry from José Martí, Nicolás Guillén, and Alejo Carpentier sit alongside Havana’s colorful colonial plazas, vintage American cars, and world-renowned classical ballet led by Alicia Alonso. Everyday Cuban life blends fierce musical joy with solidarity and resilience.'
  },
  figures: [
    { name: 'José Martí', role: 'Poet, journalist, and "Apostle of Cuban Independence" whose 1895 struggle defined Cuban nationhood' },
    { name: 'Carlos J. Finlay', role: 'Havana physician and epidemiologist who discovered mosquito transmission of yellow fever in 1881' },
    { name: 'Celia Sánchez', role: 'Sierra Maestra organizer and key architect of the Cuban Revolution’s civil and cultural institutions' },
    { name: 'Celia Cruz', role: 'Havana-born "Queen of Salsa" whose electrifying voice carried Cuban rhythms worldwide' }
  ],
  domesticEvents: [
    {
      id: 'dom-cuba-1',
      title: 'Trinidad & the Valley of the Sugar Mills Boom',
      year: 1795,
      yearLabel: 'c. 1795 CE',
      era: 'enlightenment',
      aspect: 'history',
      domain: 'economics',
      category: 'Plantation Economy',
      location: 'Trinidad, Cuba',
      country: 'Cuba',
      coords: [-79.9842, 21.8022],
      domestic: true,
      summary: 'After Haiti’s revolution halted rival exports, Trinidad’s nearby Valley of the Sugar Mills helped to make Cuba one of the great sugar producers, built on enslaved African labor.',
      kidSummary: 'Around 1795, colorful cobblestone Trinidad became rich from nearby sugar valleys—yet that wealth depended on the grueling forced labor of enslaved Africans.',
      funFact: 'Standing 45 meters (147 feet) tall, the Manaca Iznaga bell tower outside Trinidad let overseers spot across miles of cane fields and signal work hours!',
      story: [
        'Founded in 1514 along Cuba’s south-central coast, quiet Trinidad exploded into wealth in the 1790s as the Haitian Revolution collapsed Saint-Domingue’s sugar plantations and global prices soared. Planters cleared fertile valleys east of town—Valle de los Ingenios—erecting over fifty steam- and ox-powered sugar mills, stone manor houses, and cobblestone plazas.',
        'To harvest cane under brutal tropical heat, planters imported tens of thousands of enslaved West and Central Africans, fundamentally transforming Cuba’s demographics, spiritual traditions (Santería), and music. By the mid-1800s, soil exhaustion and rail growth shifted industry elsewhere, leaving Trinidad’s pastel colonial architecture frozen in time.'
      ],
      whyItMattered: [
        'Helped to turn Cuba into the world’s leading sugar island in the 1800s.',
        'Deeply shaped Cuba’s Afro-Cuban demographics, cultural traditions, and anti-slavery struggle.'
      ],
      evidence: 'Preserved 18th–19th century sugar estate ruins, Manaca Iznaga watchtower, and Trinidad colonial customs ledgers.',
      articles: [
        { label: 'Valle de los Ingenios', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Valle_de_los_Ingenios' }
      ],
      books: [
        { title: 'Cuba: An American History', author: 'Ada Ferrer', year: '2021', note: 'Pulitzer Prize–winning history illuminating Trinidad’s sugar boom, slavery, and revolution.' }
      ]
    },
    {
      id: 'dom-cuba-2',
      title: 'Cry of Yara Launches Cuba’s First Independence War',
      year: 1868,
      yearLabel: '1868 CE',
      era: 'enlightenment',
      aspect: 'history',
      domain: 'history',
      category: 'Liberation Struggle',
      location: 'Bayamo, Cuba',
      country: 'Cuba',
      coords: [-76.6433, 20.3792],
      domestic: true,
      summary: 'Near Bayamo in October 1868, Carlos Manuel de Céspedes freed his enslaved workers and sparked the Ten Years’ War against Spanish rule.',
      kidSummary: 'In 1868, Cuban patriot Carlos Manuel de Céspedes freed the enslaved people on his eastern estate and led them to capture Bayamo—where Cubans sang their national anthem for the very first time!',
      funFact: 'Cuban lawyer Perucho Figueredo wrote the lyrics of Cuba’s national anthem ("La Bayamesa") right on horseback in Bayamo’s town square in 1868!',
      story: [
        'Tired of crushing Spanish taxes, censorship, and the refusal to abolish slavery, eastern Cuban planters and abolitionists met secretly near Manzanillo and Bayamo. On October 10, 1868, sugar planter Carlos Manuel de Céspedes rang the bell at his La Demajagua mill, freed his enslaved workers, invited them to join as equal citizens, and issued the Grito de Yara declaring Cuban independence.',
        'Rebel forces swiftly captured nearby Bayamo, establishing a short-lived provisional capital where Perucho Figueredo’s stirring anthem rang out. Though the Ten Years’ War ended in stalemate in 1878, it forged multiracial Cuban nationalism and accelerated Spain’s final abolition of slavery in 1886.'
      ],
      whyItMattered: [
        'United freedom from colonial rule with the abolition of slavery in Cuban national consciousness.',
        'Gave Cuba its national anthem and honored Bayamo as the "Cradle of Cuban Nationality."'
      ],
      evidence: 'October 10, 1868 La Demajagua Manifesto and original Bayamo municipal records.',
      articles: [
        { label: 'Ten Years’ War', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Ten_Years%27_War' }
      ],
      books: [
        { title: 'Insurgent Cuba: Race, Nation, and Revolution, 1868–1898', author: 'Ada Ferrer', year: '1999', note: 'Award-winning study of Bayamo, multiracial liberation armies, and nationalism.' }
      ]
    },
    {
      id: 'dom-cuba-3',
      title: 'Carlos Finlay Identifies the Mosquito Vector of Yellow Fever',
      year: 1881,
      yearLabel: '1881 CE',
      era: 'enlightenment',
      aspect: 'science',
      domain: 'science',
      category: 'Epidemiology',
      location: 'Havana, Cuba',
      country: 'Cuba',
      coords: [-82.3666, 23.1136],
      domestic: true,
      summary: 'In August 1881, Havana physician Carlos J. Finlay presented a bold idea: that Aedes aegypti mosquitoes carry yellow fever. He was right.',
      kidSummary: 'For centuries, doctors blamed yellow fever on bad night air—until Havana doctor Carlos Finlay said in 1881 that a tiny striped mosquito was the real culprit!',
      funFact: 'For almost 20 years other scientists mocked Finlay’s idea as "crazy"—until U.S. Army doctor Walter Reed tested it in Havana in 1900 and proved Finlay was 100% right!',
      story: [
        'Known as "Yellow Jack," yellow fever terrorized port cities across the Caribbean and the Americas for centuries, killing thousands of residents, sailors, and canal workers with no known cause. Practicing medicine in Havana, Cuban physician Carlos Juan Finlay carefully noticed that outbreaks always spiked where the silver-striped Aedes aegypti mosquito bred in standing water.',
        'On August 14, 1881, before Havana’s Royal Academy of Medical, Physical, and Natural Sciences, Finlay presented his theory that the female mosquito acted as the biological carrier between patients—even conducting small human inoculation tests. Once verified by Walter Reed’s 1900 commission, mosquito control wiped out yellow fever in Havana and enabled the Panama Canal’s completion.'
      ],
      whyItMattered: [
        'Founded modern vector-borne disease epidemiology and saved hundreds of thousands of lives across the tropics.',
        'Directly enabled the eradication of yellow fever in Cuba and the construction of the Panama Canal.'
      ],
      evidence: 'Finlay’s 1881 "El mosquito hipotéticamente considerado" paper in Anales de la Academia de Ciencias de La Habana.',
      articles: [
        { label: 'Carlos Finlay', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Carlos_Finlay' }
      ],
      books: [
        { title: 'Yellow Jack: How Yellow Fever Ravaged America and Walter Reed Discovered Its Deadly Secrets', author: 'John R. Pierce & Jim Writer', year: '2005', note: 'Engaging medical detective story giving Carlos Finlay his rightful due.' }
      ]
    },
    {
      id: 'dom-cuba-4',
      title: '1959 Cuban Revolution Triumphs in Santiago de Cuba',
      year: 1959,
      yearLabel: '1959 CE',
      era: 'modern',
      aspect: 'history',
      domain: 'history',
      category: 'Revolution & Cold War',
      location: 'Santiago de Cuba, Cuba',
      country: 'Cuba',
      coords: [-75.8219, 20.0247],
      domestic: true,
      summary: 'From Santiago de Cuba’s balcony on January 1, 1959, Fidel Castro proclaimed the victory of the Cuban Revolution after Batista fled.',
      kidSummary: 'Starting from rugged mountains in eastern Cuba, young rebels marched into Santiago de Cuba on New Year’s Day 1959 to overthrow a dictator and start a revolution that shocked the world.',
      funFact: 'Santiago de Cuba is also famous for its July Carnival—known as "the city of rebels and drums"—where rebels originally timed their 1953 uprising during festival parades!',
      story: [
        'Located at the eastern foot of the Sierra Maestra mountains, Santiago de Cuba served as the cradle of Fidel Castro’s 26th of July Movement—from the failed 1953 Moncada Barracks attack and Frank País’s urban underground to two years of mountain guerrilla warfare. As rebel columns under Che Guevara and Camilo Cienfuegos swept central Cuba in late December 1958, dictator Fulgencio Batista fled Havana in the early hours of January 1, 1959.',
        'That night, Castro addressed roaring crowds from Santiago’s City Hall balcony at Céspedes Park before leading his victory caravan westward to Havana. Within three years, sweeping agrarian reforms, nationalizations, and a Soviet alliance reshaped Cuba into a socialist state at the epicenter of the Cold War.'
      ],
      whyItMattered: [
        'Established the first socialist state in the Western Hemisphere and reshaped U.S.–Latin American relations for decades.',
        'Transformed Cuba’s education, healthcare, and global standing while triggering mass exile and a lasting embargo.'
      ],
      evidence: 'January 1, 1959 Santiago de Cuba radio broadcasts, Sierra Maestra dispatches, and Moncada historical archives.',
      articles: [
        { label: 'Cuban Revolution', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Cuban_Revolution' }
      ],
      books: [
        { title: 'The Cuba Reader: History, Culture, Politics', author: 'Aviva Chomsky, Barry Carr & Pamela Maria Smorkaloff', year: '2003', note: 'Rich collection of primary Cuban voices from independence through 1959 and beyond.' }
      ]
    },
    {
      id: 'dom-cuba-5',
      title: 'The 1961 National Literacy Campaign Sweeps the Countryside',
      year: 1961,
      yearLabel: '1961 CE',
      era: 'modern',
      aspect: 'history',
      domain: 'culture',
      category: 'Education & Society',
      location: 'Camagüey, Cuba',
      country: 'Cuba',
      coords: [-77.9169, 21.3808],
      domestic: true,
      summary: 'In 1961, about 250,000 volunteers—some 100,000 of them teenagers—fanned out across rural provinces like Camagüey, teaching 707,000 Cubans to read and write in one year.',
      kidSummary: 'In 1961, more than 100,000 Cuban teenagers—many as young as 13—packed kerosene lanterns and chalkboards to live with farm families and teach everyone on the island to read!',
      funFact: 'More than half of the young Conrado Benítez Literacy Brigadiers who traveled into remote mountains and cane fields were teenage girls!',
      story: [
        'In 1959, nearly a quarter of Cuba’s population—and far higher proportions across agricultural provinces like Camagüey and Oriente—could neither read nor write. Declaring 1961 the "Year of Education," the revolutionary government closed schools for eight months so over 100,000 student brigadistas and 130,000 adult teachers could move directly into peasant huts.',
        'Carrying Chinese-made kerosene lanterns, olive-green uniforms, and twin booklets titled Venceremos and Alfabeticemos, teenage instructors taught neighbors by night after helping harvest crops by day. By December 1961, Cuba’s official illiteracy rate plunged from roughly 24% to under 4%, transforming rural cultural life even as curricula carried strong political messaging.'
      ],
      whyItMattered: [
        'Achieved one of the fastest nationwide literacy transformations in 20th-century history.',
        'Empowered hundreds of thousands of rural women and youth into public education and civic life.'
      ],
      evidence: '1961 Literacy Museum archives in Havana, UNESCO education evaluations, and surviving Conrado Benítez primers.',
      articles: [
        { label: 'Cuban Literacy Campaign', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Cuban_Literacy_Campaign' }
      ],
      books: [
        { title: 'My Life in the Cuban Literacy Campaign (Maestra accounts & studies)', author: 'Catherine Murphy (Literacy Campaign Oral History Project)', year: '2012', note: 'Moving oral histories from teenage women teachers who transformed rural Cuba.' }
      ]
    }
  ]
};
