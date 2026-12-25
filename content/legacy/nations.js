/**
 * Chronos Atlas — Curated National Formation Profiles
 * Focused strictly on the user's selected nations across Oceania, Asia,
 * the Middle East & Egypt, Europe, and North America & Cuba.
 */
window.CHRONO_NATIONS = [
  // ================ OCEANIA ================
  {
    id: 'new-zealand',
    country: 'New Zealand',
    aliases: ['aotearoa', 'nz'],
    coords: [174.7762, -41.2865],
    capital: 'Wellington',
    formedLabel: '1840 (Treaty of Waitangi) · 1907 (Dominion)',
    summary: 'Settled by Māori navigators around 1280 CE; the 1840 Treaty of Waitangi shaped modern bicultural New Zealand.',
    overview: [
      'Aotearoa New Zealand was the last major habitable landmass settled by humans. Skilled Polynesian voyagers crossed the Pacific in ocean-going waka around 1250–1300 CE, forming rich Māori iwi societies.',
      'In 1840, Māori chiefs and the British Crown signed Te Tiriti o Waitangi (the Treaty of Waitangi). New Zealand became the first self-governing nation to grant all women the vote in 1893, attained Dominion status in 1907, and gained full legislative independence in 1947.'
    ],
    milestones: [
      { year: 'c. 1280 CE', title: 'Māori Settlement', note: 'East Polynesian voyagers settle Aotearoa.' },
      { year: '1642', title: 'Abel Tasman Arrival', note: 'First documented European sighting.' },
      { year: '1840', title: 'Treaty of Waitangi', note: 'Founding document signed between Māori chiefs and the British Crown.' },
      { year: '1893', title: 'Women’s Suffrage First', note: 'First self-governing country to grant women the right to vote.' },
      { year: '1907 / 1947', title: 'Dominion & Sovereignty', note: 'Transitions peacefully to full constitutional independence.' }
    ],
    evidence: 'Original Treaty of Waitangi sheets at Archives New Zealand and the 1893 Suffrage Petition.',
    articles: [{ label: 'History of New Zealand', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_New_Zealand' }],
    books: [{ title: 'The Penguin History of New Zealand', author: 'Michael King', year: '2003', note: 'Warm, definitive single-volume story of Aotearoa.' }]
  },
  {
    id: 'australia',
    country: 'Australia',
    aliases: ['commonwealth of australia'],
    coords: [149.1300, -35.2809],
    capital: 'Canberra',
    formedLabel: '1901 (Federation)',
    summary: 'Home to 65,000+ years of Indigenous culture; six colonies united peacefully by referendum in 1901.',
    overview: [
      'Aboriginal and Torres Strait Islander peoples have lived across Australia for at least 65,000 years—preserving the oldest continuous living cultures on Earth.',
      'After British settlement began at Sydney Cove in 1788, six separate colonies developed self-government and democratic reforms. On January 1, 1901, they united peacefully by referendum to form the Commonwealth of Australia.'
    ],
    milestones: [
      { year: 'c. 65,000 BP', title: 'First Peoples', note: 'Continuous Indigenous cultures flourish across the continent.' },
      { year: '1788', title: 'First Fleet Arrives', note: 'British colony established at Sydney Cove.' },
      { year: '1851', title: 'Gold Rush Era', note: 'Drives rapid growth and secret-ballot democratic reforms.' },
      { year: '1901', title: 'Federation', note: 'Six colonies unite into the Commonwealth of Australia.' },
      { year: '1992', title: 'Mabo Ruling', note: 'Recognizes Indigenous native land title under Australian law.' }
    ],
    evidence: 'Madjedbebe archaeological sites, the signed 1900 Constitution Act, and parliamentary records.',
    articles: [{ label: 'History of Australia', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_Australia' }],
    books: [{ title: 'Girt: The Unauthorised History of Australia', author: 'David Hunt', year: '2013', note: 'Witty, engaging account of Australia’s colonial origins.' }]
  },

  // ================ ASIA ================
  {
    id: 'japan',
    country: 'Japan',
    aliases: ['nippon', 'nihon'],
    coords: [139.6917, 35.6895],
    capital: 'Tokyo',
    formedLabel: 'c. 660 BCE (Traditional) · 1868 (Meiji) · 1947 (Constitution)',
    summary: 'An island nation blending ancient imperial heritage, samurai eras, the rapid Meiji modernization, and postwar democracy.',
    overview: [
      'Japan grew from early Jōmon and Yayoi cultures into the centralized imperial state of Nara and Heian, followed by centuries of samurai governance under the shogunates.',
      'After two centuries of isolation, the 1868 Meiji Restoration transformed Japan into an industrial power within a single generation. Following World War II, its 1947 pacifist constitution guided an extraordinary economic and technological rebirth.'
    ],
    milestones: [
      { year: '794–1185', title: 'Heian Golden Age', note: 'Flourishing classical art, poetry, and The Tale of Genji.' },
      { year: '1603', title: 'Tokugawa Shogunate', note: 'Establishes over 250 years of domestic peace and Edo culture.' },
      { year: '1868', title: 'Meiji Restoration', note: 'Rapidly modernizes into an industrial constitutional state.' },
      { year: '1945–1947', title: 'Postwar Constitution', note: 'Establishes modern parliamentary democracy.' }
    ],
    evidence: 'Imperial court chronicles (Nihon Shoki), Tokugawa decrees, and the 1889/1947 constitutions.',
    articles: [{ label: 'History of Japan', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_Japan' }],
    books: [{ title: 'The Making of Modern Japan', author: 'Marius Jansen', year: '2000', note: 'Classic, readable narrative of Japan’s modern rise.' }]
  },
  {
    id: 'korea',
    country: 'South Korea',
    aliases: ['korea', 'republic of korea', 'joseon'],
    coords: [126.9780, 37.5665],
    capital: 'Seoul',
    formedLabel: '1392 (Joseon) · 1948 (Republic of Korea)',
    summary: 'Unified for over a millennium through Silla, Goryeo, and Joseon, inventing Hangul before dividing in 1945 and booming as a democracy.',
    overview: [
      'Korea’s rich unified heritage spans the Three Kingdoms, Goryeo (which gave Korea its English name and pioneered movable metal type), and the 500-year Joseon Dynasty—where King Sejong created the remarkably logical Hangul alphabet in 1443.',
      'After Japanese colonial rule (1910–1945) ended with World War II, the peninsula was divided during the Cold War. Despite the devastating Korean War (1950–1953), South Korea achieved the "Miracle on the Han River" and became a thriving global democracy.'
    ],
    milestones: [
      { year: '918–1392', title: 'Goryeo Dynasty', note: 'Unifies Korea and invents movable metal printing type.' },
      { year: '1443', title: 'Creation of Hangul', note: 'King Sejong introduces a simple, scientific alphabet.' },
      { year: '1910–1945', title: 'Colonial Rule & Liberation', note: 'Ends with Allied victory in WWII; peninsula splits at the 38th parallel.' },
      { year: '1950–1953', title: 'Korean War', note: 'Ends in armistice, leaving North and South divided.' },
      { year: '1987', title: 'June Democratic Struggle', note: 'Secures direct presidential elections and modern democracy.' }
    ],
    evidence: 'Hunminjeongeum (1446 Hangul manual), Annals of the Joseon Dynasty, and the 1948 Constitution.',
    articles: [{ label: 'History of Korea', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_Korea' }],
    books: [{ title: 'Korea’s Place in the Sun', author: 'Bruce Cumings', year: '2005', note: 'Compelling, authoritative history of modern Korea.' }]
  },
  {
    id: 'malaysia',
    country: 'Malaysia',
    aliases: ['malaya'],
    coords: [101.6869, 3.1390],
    capital: 'Kuala Lumpur',
    formedLabel: '1957 (Merdeka) · 1963 (Federation)',
    summary: 'Crossroads of the historic Strait of Malacca; gained independence in 1957 and federated with Borneo states in 1963.',
    overview: [
      'Positioned along the vital Strait of Malacca linking India and China, Malay maritime kingdoms—especially the wealthy Malacca Sultanate (1400)—became global spice and trade hubs.',
      'Following Portuguese, Dutch, and British rule, the Federation of Malaya won peaceful independence (Merdeka) in 1957 under Tunku Abdul Rahman. In 1963 it united with Sabah, Sarawak, and (briefly until 1965) Singapore to form Malaysia.'
    ],
    milestones: [
      { year: '1400', title: 'Malacca Sultanate', note: 'Global maritime trade crossroads connecting East and West.' },
      { year: '1957', title: 'Merdeka (Independence)', note: 'Federation of Malaya declares independence on August 31.' },
      { year: '1963', title: 'Formation of Malaysia', note: 'Unites Malaya, Sabah, Sarawak, and Singapore (until 1965).' }
    ],
    evidence: '1957 Proclamation of Independence and Malacca Sultanate chronicles (Sejarah Melayu).',
    articles: [{ label: 'History of Malaysia', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_Malaysia' }],
    books: [{ title: 'A History of Malaysia', author: 'Barbara & Leonard Andaya', year: '2016', note: 'Clear, balanced single-volume national history.' }]
  },
  {
    id: 'singapore',
    country: 'Singapore',
    aliases: ['republic of singapore'],
    coords: [103.8198, 1.3521],
    capital: 'Singapore',
    formedLabel: '1965 (Independence)',
    summary: 'Transformed in a single generation from a tiny 1965 island port into one of the world’s most prosperous city-states.',
    overview: [
      'Known historically as Temasek and Singapura, the island became a major British free-trade port in 1819 under Stamford Raffles. After enduring Japanese occupation in WWII, Singapore briefly merged with Malaysia in 1963.',
      'On August 9, 1965, Singapore unexpectedly became an independent republic with almost no natural resources. Guided by Lee Kuan Yew, it invested heavily in education, public housing, rule of law, and global trade—rising into a leading global hub.'
    ],
    milestones: [
      { year: '1819', title: 'British Free Port', note: 'Raffles establishes Singapore as an open maritime trading post.' },
      { year: '1963', title: 'Merger with Malaysia', note: 'Joins Malaysia briefly after self-governance.' },
      { year: '1965', title: 'Sovereign Independence', note: 'Becomes an independent city-state republic on August 9.' }
    ],
    evidence: '1965 Independence of Singapore Agreement and National Archives oral history records.',
    articles: [{ label: 'History of Singapore', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_Singapore' }],
    books: [{ title: 'From Third World to First', author: 'Lee Kuan Yew', year: '2000', note: 'Firsthand memoir detailing how modern Singapore was built.' }]
  },
  {
    id: 'taiwan',
    country: 'Taiwan',
    aliases: ['republic of china', 'roc', 'formosa'],
    coords: [121.5654, 25.0330],
    capital: 'Taipei',
    formedLabel: '1949 (ROC Relocation) · 1987–1996 (Democratization)',
    summary: 'Home to Austronesian Indigenous peoples; transformed into a vibrant democracy and global semiconductor powerhouse.',
    overview: [
      'Taiwan’s Austronesian Indigenous peoples have inhabited the island for millennia and are the ancestral origin of wider Pacific voyaging cultures. Dutch and Spanish traders arrived in the 17th century before Zheng Chenggong and later the Qing Dynasty ruled the island.',
      'After fifty years of Japanese administration (1895–1945), the Republic of China government relocated to Taipei in 1949 following the Chinese Civil War. Lifting martial law in 1987 sparked a peaceful democratic transition, direct presidential elections in 1996, and world-leading technology industries.'
    ],
    milestones: [
      { year: '1624', title: 'Dutch Formosa', note: 'Marks Taiwan’s entry into global maritime trade networks.' },
      { year: '1895–1945', title: 'Japanese Period', note: 'Builds railways, ports, and modern infrastructure.' },
      { year: '1949', title: 'ROC Government Moves to Taipei', note: 'Establishes Taiwan’s distinct modern political trajectory.' },
      { year: '1987–1996', title: 'Democratic Transition', note: 'Ends martial law; holds first direct presidential election.' }
    ],
    evidence: '17th-century Dutch East India maps, National Palace Museum archives, and 1996 election records.',
    articles: [{ label: 'History of Taiwan', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_Taiwan' }],
    books: [{ title: 'Taiwan: A New History', author: 'Murray A. Rubinstein', year: '2007', note: 'Comprehensive, balanced overview of Taiwan’s layered past.' }]
  },
  {
    id: 'china',
    country: 'China',
    aliases: ['prc', "people's republic of china"],
    coords: [116.4074, 39.9042],
    capital: 'Beijing',
    formedLabel: '221 BCE (First Empire) · 1912 (Republic) · 1949 (PRC)',
    summary: 'Over 2,200 years of continuous statecraft—from Qin unification and Han/Song/Ming golden ages to modern China.',
    overview: [
      'China possesses one of the world’s oldest continuous written political traditions. Qin Shi Huang first unified the empire in 221 BCE, followed by dynasties that pioneered paper, printing, compasses, and the Silk Road.',
      'After the Qing Dynasty fell in 1912, decades of upheaval and WWII led to the founding of the People’s Republic of China in 1949, followed by economic reforms beginning in 1978.'
    ],
    milestones: [
      { year: '221 BCE', title: 'Qin Unification', note: 'Standardizes writing, roads, coinage, and measures.' },
      { year: '1368–1644', title: 'Ming Dynasty', note: 'Rebuilds the Great Wall and Forbidden City.' },
      { year: '1912', title: 'End of Imperial Rule', note: 'Xinhai Revolution establishes the Republic of China.' },
      { year: '1949', title: 'People’s Republic Founded', note: 'Proclaimed in Beijing following the civil war.' }
    ],
    evidence: 'Han bamboo slips, imperial archives, and the 1912 abdication edict.',
    articles: [{ label: 'History of China', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_China' }],
    books: [{ title: 'China: A History', author: 'John Keay', year: '2009', note: 'Rich single-volume journey across Chinese history.' }]
  },
  {
    id: 'india',
    country: 'India',
    aliases: ['republic of india', 'bharat'],
    coords: [77.2090, 28.6139],
    capital: 'New Delhi',
    formedLabel: '1947 (Independence) · 1950 (Republic)',
    summary: 'From the Indus Valley, Maurya, and Mughal eras to a peaceful independence movement and the world’s largest democracy.',
    overview: [
      'Spanning 5,000+ years of civilization—from Indus Valley cities to Ashoka, the Gupta scientific golden age, and the Mughal Empire—India was later unified under British colonial administration.',
      'A vast non-violent independence movement achieved freedom in August 1947 amid Partition. Over 560 princely states integrated into one nation, adopting a landmark democratic constitution in 1950.'
    ],
    milestones: [
      { year: 'c. 260 BCE', title: 'Mauryan Empire', note: 'Ashoka unites much of South Asia under stone edicts.' },
      { year: '1526', title: 'Mughal Empire', note: 'Reshapes South Asian governance, arts, and architecture.' },
      { year: '1947', title: 'Independence', note: 'Ends British rule; princely states join modern India.' },
      { year: '1950', title: 'Republic Day', note: 'Enacts Constitution with universal adult voting rights.' }
    ],
    evidence: 'Ashokan pillars, Mughal chronicles, and the original 1950 Constitution of India.',
    articles: [{ label: 'History of India', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_India' }],
    books: [{ title: 'India After Gandhi', author: 'Ramachandra Guha', year: '2007', note: 'Masterful account of modern democratic India.' }]
  },
  {
    id: 'russia',
    country: 'Russia',
    aliases: ['russian federation', 'soviet union', 'ussr'],
    coords: [37.6173, 55.7558],
    capital: 'Moscow',
    formedLabel: '1547 (Tsardom) · 1922 (USSR) · 1991 (Federation)',
    summary: 'From Kyivan Rus’ and the Tsardom of Muscovy to the vast Russian Empire, the Soviet Union, and the 1991 Russian Federation.',
    overview: [
      'Rooted in medieval East Slavic principalities, Moscow emerged as the core of a rapidly expanding Tsardom in the 16th century. Under Peter the Great and Catherine the Great, the Russian Empire stretched across Eurasia to the Pacific.',
      'The 1917 Revolution ended the Romanov dynasty and created the Soviet Union (1922–1991)—a central force in defeating Nazi Germany in WWII and leading the Space Race—before dissolving peacefully into 15 independent nations including today’s Russian Federation.'
    ],
    milestones: [
      { year: '1721', title: 'Russian Empire', note: 'Peter the Great modernizes the state and founds St. Petersburg.' },
      { year: '1917', title: 'Russian Revolution', note: 'Topples the Tsarist autocracy.' },
      { year: '1941–1945', title: 'World War II', note: 'Decisive Eastern Front turns the tide against Nazi Germany.' },
      { year: '1991', title: 'Dissolution of USSR', note: 'Creates the Russian Federation and 14 neighboring republics.' }
    ],
    evidence: 'Imperial edicts, 1917 archival dispatches, and the 1991 Belovezha Accords.',
    articles: [{ label: 'History of Russia', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_Russia' }],
    books: [{ title: 'A History of Russia', author: 'Walter G. Moss', year: '2002', note: 'Clear, accessible overview from early Rus’ to modern times.' }]
  },

  // ================ MIDDLE EAST & EGYPT ================
  {
    id: 'uae',
    country: 'United Arab Emirates',
    aliases: ['uae', 'emirates', 'dubai', 'abu dhabi'],
    coords: [54.3773, 24.4539],
    capital: 'Abu Dhabi',
    formedLabel: '1971 (Union of Seven Emirates)',
    summary: 'Historically rooted in pearling and maritime trade; six emirates united in 1971 and a seventh joined in 1972 to build a global crossroads.',
    overview: [
      'For millennia, the Gulf coast hosted thriving pearling towns, copper trade, and maritime links to Mesopotamia and India. Following 19th-century treaties with Britain, the region was known as the Trucial States.',
      'When Britain withdrew in 1971, Sheikh Zayed bin Sultan Al Nahyan and fellow rulers peacefully united Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Fujairah, and (in early 1972) Ras Al Khaimah into the United Arab Emirates.'
    ],
    milestones: [
      { year: '1820–1892', title: 'Trucial States', note: 'Maritime peace treaties signed with Britain.' },
      { year: '1958', title: 'Oil Discovered', note: 'Transforms the Gulf economy within a single decade.' },
      { year: '1971', title: 'Union Day (Dec 2)', note: 'Founding of the United Arab Emirates under Sheikh Zayed.' }
    ],
    evidence: '1971 Provisional Constitution and Union House historical archives in Dubai.',
    articles: [{ label: 'History of the UAE', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_the_United_Arab_Emirates' }],
    books: [{ title: 'From Trucial States to United Arab Emirates', author: 'Frauke Heard-Bey', year: '1982', note: 'Definitive historical study of the federation’s birth.' }]
  },
  {
    id: 'iran',
    country: 'Iran',
    aliases: ['persia', 'islamic republic of iran'],
    coords: [51.3890, 35.6892],
    capital: 'Tehran',
    formedLabel: '550 BCE (Achaemenid Persia) · 1979 (Islamic Republic)',
    summary: 'One of humanity’s oldest continuous civilizations—from Cyrus the Great and the Safavids to modern Iran.',
    overview: [
      'Known historically to the West as Persia, Iran sits at the heart of ancient civilization—home to the Achaemenid, Parthian, Sasanian, and Safavid empires, which shaped architecture, poetry, medicine, and astronomy across Eurasia.',
      'The 1906 Constitutional Revolution introduced Iran’s first parliament. Following the 20th-century Pahlavi era, the 1979 revolution replaced the monarchy with the Islamic Republic of Iran.'
    ],
    milestones: [
      { year: '539 BCE', title: 'Cyrus & Babylon', note: 'Builds the first vast tolerant empire of antiquity.' },
      { year: '1501', title: 'Safavid Dynasty', note: 'Reunifies Iran and inaugurates an architectural golden age.' },
      { year: '1906', title: 'Constitutional Revolution', note: 'Establishes Iran’s first parliament (Majlis).' },
      { year: '1979', title: 'Islamic Republic Formed', note: 'Ends 2,500 years of Persian monarchy.' }
    ],
    evidence: 'Cyrus Cylinder, Persepolis ruins, Behistun inscription, and 1906 constitutional manuscripts.',
    articles: [{ label: 'History of Iran', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_Iran' }],
    books: [{ title: 'Iran: A Modern History', author: 'Abbas Amanat', year: '2017', note: 'Sweeping, deeply insightful history from 1500 to today.' }]
  },
  {
    id: 'iraq',
    country: 'Iraq',
    aliases: ['mesopotamia', 'republic of iraq'],
    coords: [44.3661, 33.3152],
    capital: 'Baghdad',
    formedLabel: '1921 (Kingdom) · 1932 (Independence) · 1958 (Republic)',
    summary: 'The "Cradle of Civilization" (Mesopotamia) and heart of the Abbasid Golden Age, formed as a modern state in 1921–1932.',
    overview: [
      'Between the Tigris and Euphrates rivers arose humanity’s earliest cities, writing (cuneiform), and written law codes (Hammurabi). Centuries later, Abbasid Baghdad became the world’s premier hub of science, algebra, and translation.',
      'Following the collapse of the Ottoman Empire after WWI, modern Iraq was formed from three Ottoman provinces (Mosul, Baghdad, Basra), gaining formal independence from the British Mandate in 1932 and becoming a republic in 1958.'
    ],
    milestones: [
      { year: 'c. 3200 BCE', title: 'Sumer & Writing', note: 'World’s earliest cities and cuneiform scripts emerge.' },
      { year: '830 CE', title: 'Baghdad’s House of Wisdom', note: 'Global engine of science, medicine, and algebra.' },
      { year: '1932', title: 'Independent Iraq', note: 'Becomes the first mandate state to join the League of Nations.' },
      { year: '1958', title: 'Republic of Iraq', note: 'Ends the Hashemite monarchy.' }
    ],
    evidence: 'Cuneiform tablets, Abbasid manuscripts, and the 1932 League of Nations admission records.',
    articles: [{ label: 'History of Iraq', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_Iraq' }],
    books: [{ title: 'A History of Iraq', author: 'Charles Tripp', year: '2007', note: 'Clear, authoritative account of modern Iraq.' }]
  },
  {
    id: 'palestine',
    country: 'Palestine',
    aliases: ['state of palestine', 'levant'],
    coords: [35.2137, 31.7683],
    capital: 'Jerusalem (East Jerusalem claimed)',
    formedLabel: '1948–1988 (Modern Declaration)',
    summary: 'A historic crossroads of the Levant sacred to Judaism, Christianity, and Islam—shaped by empires and modern statehood efforts.',
    overview: [
      'Situated between Egypt, Syria, and the Mediterranean, the land of Palestine has been continuously inhabited for millennia and treasured by generations of diverse communities. Ruled across history by Canaanite, Israelite, Roman, Byzantine, Arab Caliphate, Crusader, Mamluk, and Ottoman administrations, it was a vital corridor of faith and trade.',
      'After the Ottoman Empire fell in World War I, Britain administered Mandate Palestine until 1948. The 1948 war led to the creation of Israel and the Nakba displacement of hundreds of thousands of Palestinians. In 1988, the Palestinian Declaration of Independence was proclaimed in Algiers, followed by the 1990s Oslo Accords establishing the Palestinian Authority.'
    ],
    milestones: [
      { year: '637–1517', title: 'Arab & Islamic Eras', note: 'Jerusalem becomes a thriving cultural and religious center.' },
      { year: '1517–1917', title: 'Ottoman Era', note: 'Four centuries of stability and Ottoman provincial governance.' },
      { year: '1920–1948', title: 'British Mandate', note: 'Period of mounting competing national aspirations.' },
      { year: '1948', title: 'Partition & Nakba', note: 'War displaces over 700,000 Palestinians and reshapes the Levant.' },
      { year: '1988 / 1993', title: 'Declaration & Oslo Accords', note: 'Proclaims statehood and creates the Palestinian Authority.' }
    ],
    evidence: 'Ottoman land and census registries, British Mandate archives, UN Resolution 181, and the 1988 Declaration.',
    articles: [{ label: 'History of Palestine', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_Palestine' }],
    books: [{ title: 'A History of Modern Palestine', author: 'Ilan Pappé', year: '2006', note: 'Readable narrative centering the social history of the land.' }]
  },
  {
    id: 'egypt',
    country: 'Egypt',
    aliases: ['arab republic of egypt'],
    coords: [31.2357, 30.0444],
    capital: 'Cairo',
    formedLabel: 'c. 3100 BCE (First Unification) · 1922 / 1953 (Modern Republic)',
    summary: 'Humanity’s earliest enduring unified nation-state along the Nile, linking antiquity, Alexandria, Islamic Cairo, and modern Egypt.',
    overview: [
      'Unified along the fertile Nile around 3100 BCE, ancient Egypt sustained monumental architecture, astronomy, and writing for over three millennia. Later, Greek Alexandria pioneered geometry and geography, and Islamic Cairo became a beacon of optics and scholarship.',
      'Under Muhammad Ali in the 19th century, Egypt modernized and opened the Suez Canal (1869). It gained formal independence from Britain in 1922 and became a republic in 1953.'
    ],
    milestones: [
      { year: 'c. 3100 BCE', title: 'Unification of Egypt', note: 'Narmer unites Upper and Lower Egypt.' },
      { year: 'c. 300 BCE', title: 'Library of Alexandria', note: 'Ancient world’s premier scientific and scholarly center.' },
      { year: '1869', title: 'Suez Canal Opens', note: 'Dramatically shortens maritime voyages between Europe and Asia.' },
      { year: '1922 / 1953', title: 'Independence & Republic', note: 'Establishes modern sovereign Egyptian governance.' }
    ],
    evidence: 'Rosetta Stone, papyri, Cairo Citadel archives, and the 1922 declaration.',
    articles: [{ label: 'History of Egypt', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_Egypt' }],
    books: [{ title: 'Egypt: A Short History', author: 'Robert L. Tignor', year: '2010', note: 'Crisp span from pharaohs straight through modern Cairo.' }]
  },
  {
    id: 'turkey',
    country: 'Turkey',
    aliases: ['türkiye', 'anatolia'],
    coords: [32.8597, 39.9334],
    capital: 'Ankara',
    formedLabel: '1923 (Republic of Turkey)',
    summary: 'Emerging from the six-century Ottoman Empire, Atatürk founded a modern secular republic in 1923.',
    overview: [
      'Bridging Europe and Asia, Anatolia hosted Hittite, Greek, Roman, Byzantine, and six centuries of Ottoman civilization.',
      'After World War I ended the empire, the Turkish War of Independence established the Republic of Turkey on October 29, 1923, introducing sweeping legal, educational, and alphabet reforms.'
    ],
    milestones: [
      { year: '1299', title: 'Ottoman Founding', note: 'Grows into a transcontinental superpower.' },
      { year: '1453', title: 'Istanbul Capital', note: 'Marks the start of the Ottoman classical era.' },
      { year: '1923', title: 'Republic Founded', note: 'Mustafa Kemal Atatürk launches modern Turkey.' }
    ],
    evidence: '1923 Treaty of Lausanne and Ottoman state archives.',
    articles: [{ label: 'History of Turkey', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_Turkey' }],
    books: [{ title: 'Atatürk', author: 'Andrew Mango', year: '1999', note: 'Definitive biography of modern Turkey’s founder.' }]
  },

  // ================ EUROPE ================
  {
    id: 'united-kingdom',
    country: 'United Kingdom',
    aliases: ['uk', 'britain', 'england', 'scotland', 'wales'],
    coords: [-0.1276, 51.5072],
    capital: 'London',
    formedLabel: '1707 (Great Britain) · 1801 (UK)',
    summary: 'Forged via Magna Carta, Parliament, and unions linking England, Wales, Scotland, and Northern Ireland.',
    overview: [
      'Britain’s political identity grew by steadily putting written limits on royal power—starting with Magna Carta (1215) and the 1689 Bill of Rights.',
      'The 1707 Acts of Union joined England and Scotland into Great Britain, and 1801 brought Ireland into the United Kingdom. As birthplace of the Industrial Revolution, Britain reshaped modern science, law, and global trade.'
    ],
    milestones: [
      { year: '1215', title: 'Magna Carta', note: 'Establishes the rule of law over kings.' },
      { year: '1707', title: 'Acts of Union', note: 'Unites England and Scotland into Great Britain.' },
      { year: '1769', title: 'Industrial Revolution', note: 'Steam power transforms global society.' }
    ],
    evidence: 'Surviving 1215 Magna Carta manuscripts and 1707 Treaty of Union.',
    articles: [{ label: 'History of the United Kingdom', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_the_United_Kingdom' }],
    books: [{ title: 'A History of Britain', author: 'Simon Schama', year: '2000', note: 'Sweeping, vivid story from ancient islands to modern day.' }]
  },
  {
    id: 'france',
    country: 'France',
    aliases: ['french republic'],
    coords: [2.3522, 48.8566],
    capital: 'Paris',
    formedLabel: '843 (West Francia) · 1789 (Revolution & Republic)',
    summary: 'Centralized from medieval kingdoms into a cultural powerhouse, transformed by the 1789 Revolution into a modern republic.',
    overview: [
      'Emerging from the division of Charlemagne’s empire in 843, French kings steadily united diverse provinces around Paris into Europe’s most populous kingdom.',
      'The 1789 French Revolution dismantled feudal privilege and proclaimed universal human rights. After Napoleon and several constitutional shifts, France cemented enduring democracy under its Fifth Republic (1958) and helped found the European Union.'
    ],
    milestones: [
      { year: '1789', title: 'French Revolution', note: 'Declaration of the Rights of Man ends feudal rule.' },
      { year: '1804', title: 'Napoleonic Code', note: 'Standardizes civil law across Europe.' },
      { year: '1957', title: 'Treaty of Rome', note: 'Co-founds what becomes the European Union.' }
    ],
    evidence: '1789 Declaration, Napoleonic civil code, and French National Archives.',
    articles: [{ label: 'History of France', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_France' }],
    books: [{ title: 'Citizens', author: 'Simon Schama', year: '1989', note: 'Unforgettable chronicle of the French Revolution.' }]
  },
  {
    id: 'germany',
    country: 'Germany',
    aliases: ['deutschland'],
    coords: [13.4050, 52.5200],
    capital: 'Berlin',
    formedLabel: '1871 (Unification) · 1990 (Reunification)',
    summary: 'Hundreds of states unified in 1871, reshaped by two World Wars, and peacefully reunited in 1990.',
    overview: [
      'For nearly a millennium, German-speaking Europe was a patchwork of kingdoms and free cities. Economic customs unions and Bismarck’s diplomacy united Germany in 1871.',
      'Following WWI, WWII, and forty years of Cold War division, peaceful citizen protests opened the Berlin Wall in 1989 and reunited Germany in 1990.'
    ],
    milestones: [
      { year: '1450', title: 'Gutenberg Press', note: 'Sparks Europe’s printing revolution in Mainz.' },
      { year: '1871', title: 'Unification', note: 'Forms the unified German Empire.' },
      { year: '1989–1990', title: 'Fall of Berlin Wall & Unity', note: 'Peacefully reunifies East and West Germany.' }
    ],
    evidence: '1871 Imperial Constitution and 1990 Unification Treaty.',
    articles: [{ label: 'History of Germany', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_Germany' }],
    books: [{ title: 'Germany: Memories of a Nation', author: 'Neil MacGregor', year: '2014', note: 'Brilliant tour through Germany’s layered identity.' }]
  },
  {
    id: 'italy',
    country: 'Italy',
    aliases: ['italia'],
    coords: [12.4964, 41.9028],
    capital: 'Rome',
    formedLabel: '1861 (Risorgimento Unification)',
    summary: 'After centuries of Renaissance city-states and kingdoms, Italy unified in 1861 and became a republic in 1946.',
    overview: [
      'Heart of the ancient Roman Empire and later the Renaissance, the Italian peninsula remained divided into rival republics and kingdoms for over 1,300 years.',
      'Led by Cavour and Garibaldi, the Risorgimento unified Italy in 1861. Rome was taken in 1870 and became the capital in 1871. After WWII, voters chose a parliamentary republic in 1946.'
    ],
    milestones: [
      { year: '509 BCE', title: 'Roman Republic', note: 'Forges foundational law and engineering.' },
      { year: '1420', title: 'Renaissance Florence', note: 'Ignites Europe’s artistic and scientific rebirth.' },
      { year: '1861 / 1946', title: 'Unification & Republic', note: 'Unites the peninsula as a modern nation.' }
    ],
    evidence: '1861 proclamation in Turin and 1948 Republican Constitution.',
    articles: [{ label: 'History of Italy', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_Italy' }],
    books: [{ title: 'The Force of Destiny', author: 'Christopher Duggan', year: '2007', note: 'Engaging history of modern Italy’s creation.' }]
  },
  {
    id: 'spain',
    country: 'Spain',
    aliases: ['españa'],
    coords: [-3.7038, 40.4168],
    capital: 'Madrid',
    formedLabel: '1492 (Unification) · 1978 (Modern Democracy)',
    summary: 'Shaped by Roman, Islamic Al-Andalus, and Christian kingdoms; unified in 1492 and transitioned peacefully to democracy in 1978.',
    overview: [
      'Iberia’s culture blends Roman heritage, seven centuries of intellectually vibrant Islamic Al-Andalus, and northern Christian kingdoms. The union of Castile and Aragon under Ferdinand and Isabella culminated in 1492.',
      'Spain’s maritime empire reshaped the Americas and Pacific. After a difficult 20th century, Spain achieved a remarkably peaceful transition to constitutional democracy in 1978.'
    ],
    milestones: [
      { year: '711–1492', title: 'Al-Andalus & Reconquista', note: 'Córdoba flourishes as Europe’s medieval center of learning.' },
      { year: '1492', title: 'Unification & Atlantic Voyage', note: 'Links Europe with the Americas for the first time.' },
      { year: '1978', title: 'Democratic Constitution', note: 'Establishes modern parliamentary Spain.' }
    ],
    evidence: '1492 royal charters and the 1978 Spanish Constitution.',
    articles: [{ label: 'History of Spain', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_Spain' }],
    books: [{ title: 'Spain: A Modern History', author: 'Raymond Carr', year: '2001', note: 'Clear, engaging modern Spanish history.' }]
  },
  {
    id: 'greece',
    country: 'Greece',
    aliases: ['hellas'],
    coords: [23.7275, 37.9838],
    capital: 'Athens',
    formedLabel: '1821–1830 (Modern Independence)',
    summary: 'Cradle of democracy, philosophy, and science; won modern independence from the Ottoman Empire in 1821–1830.',
    overview: [
      'Classical Greek city-states like Athens birthed democracy, theater, logic, and geometry, later carrying Greek learning through Alexander’s world and the Byzantine Empire.',
      'After nearly four centuries under Ottoman rule, the Greek War of Independence began in 1821 and established the modern sovereign Greek state by 1830.'
    ],
    milestones: [
      { year: '508 BCE', title: 'Athenian Democracy', note: 'First documented citizen-voting assembly.' },
      { year: '1821–1830', title: 'War of Independence', note: 'Establishes the modern Greek nation.' }
    ],
    evidence: 'Classical inscriptions and the 1830 London Protocol.',
    articles: [{ label: 'History of Greece', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_Greece' }],
    books: [{ title: 'The Greeks: A Global History', author: 'Roderick Beaton', year: '2021', note: 'Sweeping portrait from antiquity to modern Greece.' }]
  },
  {
    id: 'netherlands',
    country: 'Netherlands',
    aliases: ['holland', 'dutch republic'],
    coords: [4.9041, 52.3676],
    capital: 'Amsterdam',
    formedLabel: '1581 (Dutch Republic)',
    summary: 'Declared independence from Spain in 1581, sparking a golden age of science, trade, art, and water engineering.',
    overview: [
      'Defying the powerful Spanish Empire in the Eighty Years’ War, seven northern provinces declared independence in 1581 to form the Dutch Republic—an unusually tolerant hub of banking, printing, optics, and art (Rembrandt, Vermeer).',
      'Ingenious dikes and polders allowed the Dutch to literally reclaim much of their nation from the sea.'
    ],
    milestones: [
      { year: '1581', title: 'Act of Abjuration', note: 'Declares independence from Spanish monarchy.' },
      { year: '1602', title: 'VOC Founded', note: 'Creates the world’s first modern stock exchange and multinational.' }
    ],
    evidence: 'Original 1581 Plakkaat van Verlatinghe at the Dutch National Archives.',
    articles: [{ label: 'History of the Netherlands', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_the_Netherlands' }],
    books: [{ title: 'The Embarrassment of Riches', author: 'Simon Schama', year: '1987', note: 'Vivid exploration of the Dutch Golden Age.' }]
  },
  {
    id: 'poland',
    country: 'Poland',
    aliases: ['polska'],
    coords: [21.0122, 52.2297],
    capital: 'Warsaw',
    formedLabel: '966 CE · 1791 (Constitution) · 1918 / 1989',
    summary: 'Adopted Europe’s first modern constitution (1791), endured partitions and WWII, and sparked the end of Communism via Solidarity.',
    overview: [
      'The Polish–Lithuanian Commonwealth was once one of Europe’s largest states, known for religious tolerance. Though erased by neighboring empires for 123 years, Polish identity survived and independence returned in 1918.',
      'In the 1980s, the peaceful Solidarity labor movement led by Lech Wałęsa helped end Communist rule across Eastern Europe in 1989.'
    ],
    milestones: [
      { year: '1791', title: 'May 3 Constitution', note: 'Europe’s first codified modern national constitution.' },
      { year: '1918', title: 'Independence Regained', note: 'Restores Poland on the map after World War I.' },
      { year: '1980–1989', title: 'Solidarity Movement', note: 'Peacefully launches democratic transformation.' }
    ],
    evidence: '1791 Constitution manuscript and 1980 Gdańsk Agreements.',
    articles: [{ label: 'History of Poland', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_Poland' }],
    books: [{ title: 'God’s Playground', author: 'Norman Davies', year: '1981', note: 'Warm, acclaimed classic on Polish history.' }]
  },

  // ================ NORTH AMERICA & CUBA ================
  {
    id: 'united-states',
    country: 'United States',
    aliases: ['united states of america', 'usa', 'us', 'america'],
    coords: [-77.0369, 38.9072],
    capital: 'Washington, D.C.',
    formedLabel: '1776 (Declaration) · 1787 (Constitution)',
    summary: 'Thirteen colonies broke from Britain to forge a constitutional federal republic that shaped global industry, democracy, and science.',
    overview: [
      'Built on lands inhabited by diverse Indigenous nations for millennia, thirteen British colonies declared independence in 1776 and wrote a Constitution in 1787, in force from 1789.',
      'The Civil War (1861–1865) ended slavery and preserved the Union. In the 20th century, the U.S. played decisive roles in both World Wars, the Space Race, and the digital revolution.'
    ],
    milestones: [
      { year: '1776', title: 'Declaration of Independence', note: 'Proclaims self-governance and equal rights.' },
      { year: '1787', title: 'U.S. Constitution', note: 'Creates three balanced branches of federal government.' },
      { year: '1861–1865', title: 'Civil War', note: 'Preserves the Union and abolishes slavery.' },
      { year: '1964–1969', title: 'Civil Rights & Apollo 11', note: 'Expands equal rights and lands humans on the Moon.' }
    ],
    evidence: 'Original Declaration and Constitution at the U.S. National Archives.',
    articles: [{ label: 'History of the United States', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_the_United_States' }],
    books: [{ title: 'These Truths', author: 'Jill Lepore', year: '2018', note: 'Sweeping, balanced single-volume American history.' }]
  },
  {
    id: 'canada',
    country: 'Canada',
    aliases: ['dominion of canada'],
    coords: [-75.6972, 45.4215],
    capital: 'Ottawa',
    formedLabel: '1867 (Confederation)',
    summary: 'Indigenous First Nations, French, and British roots united peacefully in 1867 into a bilingual transcontinental federation.',
    overview: [
      'Home to First Nations, Inuit, and Métis peoples for millennia, Canada grew through French Quebec and British provinces before negotiating Confederation peacefully on July 1, 1867.',
      'Linked coast to coast by railway in 1885, Canada gained full constitutional sovereignty with the Charter of Rights and Freedoms in 1982.'
    ],
    milestones: [
      { year: '1867', title: 'Confederation', note: 'Unites founding provinces peacefully via negotiation.' },
      { year: '1885', title: 'Transcontinental Rail', note: 'Connects Atlantic and Pacific coasts.' },
      { year: '1982', title: 'Constitution Act', note: 'Completes full constitutional sovereignty.' }
    ],
    evidence: '1867 British North America Act and 1982 Constitution Act.',
    articles: [{ label: 'History of Canada', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_Canada' }],
    books: [{ title: 'The Story of Canada', author: 'Janet Lunn & Christopher Moore', year: '2016', note: 'Vivid illustrated national narrative.' }]
  },
  {
    id: 'mexico',
    country: 'Mexico',
    aliases: ['méxico'],
    coords: [-99.1332, 19.4326],
    capital: 'Mexico City',
    formedLabel: '1810–1821 (Independence) · 1917 (Constitution)',
    summary: 'Heir to Maya and Aztec civilizations; won independence from Spain in 1821 and shaped modern social democracy in 1917.',
    overview: [
      'Mexico’s deep roots run through Olmec, Maya, Zapotec, and Aztec civilizations—whose island capital Tenochtitlan amazed arriving Spaniards in 1519.',
      'After 300 years of Spanish rule, Father Miguel Hidalgo’s 1810 Cry of Dolores sparked the War of Independence, achieved in 1821. The Mexican Revolution produced the landmark 1917 Constitution guaranteeing labor and land rights.'
    ],
    milestones: [
      { year: '1325', title: 'Tenochtitlan Founded', note: 'Aztec capital built on Lake Texcoco (modern Mexico City).' },
      { year: '1810–1821', title: 'War of Independence', note: 'Ends three centuries of Spanish colonial rule.' },
      { year: '1910–1917', title: 'Mexican Revolution', note: 'Produces one of the world’s first modern social constitutions.' }
    ],
    evidence: 'Pre-Columbian codices, 1821 Act of Independence, and the 1917 Constitution.',
    articles: [{ label: 'History of Mexico', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_Mexico' }],
    books: [{ title: 'Fire and Blood', author: 'T. R. Fehrenbach', year: '1995', note: 'Sweeping, dramatic history of Mexico.' }]
  },
  {
    id: 'cuba',
    country: 'Cuba',
    aliases: ['republic of cuba'],
    coords: [-82.3666, 23.1136],
    capital: 'Havana',
    formedLabel: '1902 (Independence) · 1959 (Revolution)',
    summary: 'Key Caribbean crossroads that won independence in 1898–1902, underwent the 1959 Revolution, and stood at the center of the 1962 Missile Crisis.',
    overview: [
      'Inhabited by Taíno and Guanahatabey peoples before Spanish colonization in 1511, Havana became the vital assembly port for Spanish treasure fleets.',
      'Inspired by poet-patriot José Martí, Cuba fought for independence from Spain (1895–1898), becoming a formal republic in 1902. The 1959 Cuban Revolution led by Fidel Castro transformed the island into a socialist state and placed it directly at the focal point of the Cold War during the 1962 Cuban Missile Crisis.'
    ],
    milestones: [
      { year: '1895–1902', title: 'Independence from Spain', note: 'José Martí’s movement leads to the Republic of Cuba.' },
      { year: '1959', title: 'Cuban Revolution', note: 'Fidel Castro overthrows Batista, reshaping Caribbean politics.' },
      { year: '1962', title: 'Cuban Missile Crisis', note: '13-day U.S.–Soviet standoff brings the world close to nuclear war.' }
    ],
    evidence: '1898 Treaty of Paris, 1959 revolutionary dispatches, and declassified 1962 White House/Kremlin transcripts.',
    articles: [{ label: 'History of Cuba', source: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/History_of_Cuba' }],
    books: [{ title: 'Cuba: An American History', author: 'Ada Ferrer', year: '2021', note: 'Pulitzer Prize-winning, deeply human history of Cuba.' }]
  }
];
