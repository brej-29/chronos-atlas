/**
 * Chronos Atlas — Mastery Reflection Quizzes
 * Conceptual "Why / How" check-ins for all 14 Guided Journeys and 28 Nations.
 */
window.CHRONO_QUIZZES = {
  journeys: {
    'rome-arc': {
      question: 'Why did the end of the Western Roman Empire in 476 not mean the end of Roman law and government?',
      options: [
        'Roman senators relocated the entire Mediterranean fleet and capital permanently to Alexandria.',
        'Its Eastern half in Constantinople preserved Roman legal codes, Greek learning, and imperial institutions for another millennium.',
        'Western kingdoms abolished written laws altogether and relied solely on Athenian direct assemblies.'
      ],
      correctIndex: 1,
      explanation: 'Even after 476 CE in Italy, the Eastern Roman (Byzantine) Empire centered at Constantinople carried Roman law, engineering, and classical scholarship forward for a thousand years.',
      badgeTitle: 'Mediterranean Steward'
    },
    'ottoman-ascent': {
      question: 'How did the Ottoman Empire sustain stability across three continents for centuries after 1453?',
      options: [
        'By banning maritime trade across the Black Sea and Mediterranean.',
        'By forcing every province to abandon local languages and traditions immediately.',
        'By combining military mobility and gunpowder innovation with pragmatic local administration, monumental civic architecture, and crossroads diplomacy.'
      ],
      correctIndex: 2,
      explanation: 'From Osman I’s frontier mobility to Mehmed II’s artillery and Suleiman’s legal and architectural golden age, Ottoman durability rested on pragmatism and imperial infrastructure.',
      badgeTitle: 'Bosphorus Chronicler'
    },
    'golden-inquiry': {
      question: 'Why were Chinese papermaking and Indian decimal numerals both essential to the Golden Age of Inquiry?',
      options: [
        'Paper made books affordable to copy and share, while place-value zero unlocked fast calculation, algebra, and algorithmic astronomy.',
        'They were kept secret inside royal vaults so foreign scholars could never translate them.',
        'They replaced the need for any physical observation or dark-room experiments.'
      ],
      correctIndex: 0,
      explanation: 'Affordable paper lowered the barrier to preserving translations, while Indian decimal math gave scholars in Baghdad and Cairo a compact engine for algebra and optics.',
      badgeTitle: 'Baghdad Polymath'
    },
    'renaissance-awakening': {
      question: 'How did Gutenberg’s printing press accelerate the astronomical breakthroughs of Copernicus, Galileo, and Newton?',
      options: [
        'It replaced telescopes by projecting star maps directly onto cathedral domes.',
        'It allowed star tables, diagrams, and competing hypotheses to be published, critiqued, and tested across Europe within weeks.',
        'It prevented scientists in different countries from reading each other’s mathematical proofs.'
      ],
      correctIndex: 1,
      explanation: 'Printing turned isolated discoveries into a cumulative European conversation, letting astronomers check each other’s observations and build unified laws of motion.',
      badgeTitle: 'Starlight Astronomer'
    },
    'silk-to-global': {
      question: 'Why did the 1453 Ottoman transformation of Constantinople push Western European kingdoms toward risky Atlantic voyages?',
      options: [
        'Caravan routes across Eurasia had never carried goods between China and Europe before 1453.',
        'European monarchs wanted to abandon ocean navigation in favor of overland camel trails.',
        'Rising tolls and Ottoman control over eastern Mediterranean bottlenecks gave Atlantic rivals strong incentives to seek direct ocean routes to Asian spices.'
      ],
      correctIndex: 2,
      explanation: 'With eastern Mediterranean trade hubs tightly controlled after 1453, kingdoms like Spain and Portugal invested heavily in oceanic exploration—connecting the hemispheres in 1492.',
      badgeTitle: 'Global Navigator'
    },
    'alexandria-to-web': {
      question: 'What shared thread connects Euclid’s geometry in Alexandria to Tim Berners-Lee’s World Wide Web at CERN?',
      options: [
        'Both restricted access to a closed guild of royal mathematicians.',
        'Both relied on open, shared rules and transparent building blocks so anyone could verify truths or link new knowledge.',
        'Both depended entirely on steam-powered calculating engines.'
      ],
      correctIndex: 1,
      explanation: 'Euclid showed how shared axioms let anyone verify geometric proofs, just as Berners-Lee’s open, royalty-free Web protocols let humanity weave a shared global knowledge commons.',
      badgeTitle: 'Open Commons Pioneer'
    },
    'wars-turning-points': {
      question: 'Why is codebreaking at Bletchley Park often considered just as decisive in WWII as battlefield landings?',
      options: [
        'Enigma Ultra decrypts helped Allied convoys dodge U-boat wolfpacks across the Atlantic, making the buildup for D-Day possible.',
        'It ended World War I in 1918 before aircraft or tanks were ever deployed.',
        'It replaced the need for naval ships during the Normandy landings.'
      ],
      correctIndex: 0,
      explanation: 'Breaking Enigma ciphers gave Allied commanders vital foresight in the Battle of the Atlantic and Normandy while simultaneously pioneering high-speed electronic computing.',
      badgeTitle: 'Signal Historian'
    },
    'forging-nations': {
      question: 'What striking contrast appears when comparing how modern nations like Australia, India, and the UAE formed?',
      options: [
        'All modern nations were formed strictly through identical continental civil wars.',
        'None of these countries relied on written constitutions or founding charters.',
        'Nations emerged through remarkably varied paths—from referendums and non-violent mass movements to peaceful emirate federations and bicultural treaties.'
      ],
      correctIndex: 2,
      explanation: 'Modern nationhood has no single blueprint: constitutional referendums, peaceful diplomatic unions, and mass non-violent movements have each forged enduring democracies and federations.',
      badgeTitle: 'Statecraft Observer'
    },
    'trade-arteries': {
      question: 'How did the 1602 Amsterdam Stock Exchange solve a problem that limited earlier long-distance merchants?',
      options: [
        'It eliminated all ocean storms along the Cape of Good Hope.',
        'By letting many investors buy tradable shares in permanent capital, it spread colossal maritime risks across society rather than ruining individual families.',
        'It banned silver and spices from entering European ports.'
      ],
      correctIndex: 1,
      explanation: 'Pooled equity and a liquid secondary market let ordinary savers fund multi-year oceanic voyages while limiting individual exposure to any single shipwreck.',
      badgeTitle: 'Silk & Equity Sage'
    },
    'masterpieces-culture': {
      question: 'Why did King Sejong’s creation of Hangul in 1443 represent a cultural revolution as well as a linguistic one?',
      options: [
        'Its phonetic shapes mirrored mouth and tongue positions, allowing everyday people—not just elite scholars—to become literate.',
        'It required memorizing more than ten thousand classical brushstrokes before writing a sentence.',
        'It was carved exclusively onto monumental marble domes.'
      ],
      correctIndex: 0,
      explanation: 'Hangul’s systematic, intuitive design deliberately broke the elite monopoly on literacy, empowering ordinary citizens to read, write, and record their own lives.',
      badgeTitle: 'Script & Stone Keeper'
    },
    'medicine-lifesavers': {
      question: 'How did Edward Jenner’s 1796 smallpox breakthrough change humanity’s approach to infectious disease?',
      options: [
        'It relied on X-ray crystallography to map human DNA.',
        'It cured bacterial infections solely through medieval quarantine manuals.',
        'It proved that deliberately introducing a mild, harmless relative (cowpox) could train the body’s defenses before deadly infection ever struck.'
      ],
      correctIndex: 2,
      explanation: 'Rather than waiting to treat illness after symptoms appeared, vaccination harnessed preventive immunity—eventually eradicating smallpox worldwide.',
      badgeTitle: 'Lifesaver Laureate'
    },
    'rule-of-law': {
      question: 'What core principle unites milestones as distant as Magna Carta (1215) and the UN Charter (1945)?',
      options: [
        'Military conquerors should face zero written restrictions on their authority.',
        'Written charters bind even the most powerful rulers and states to shared rules, due process, and human dignity.',
        'Only small city-states can maintain fair legal systems.'
      ],
      correctIndex: 1,
      explanation: 'Across millennia, charters of freedom evolved to replace arbitrary whim with public, written standards protecting citizens and sovereign rights.',
      badgeTitle: 'Charter Guardian'
    },
    'digital-computing': {
      question: 'Why was replacing vacuum tubes with the 1947 solid-state transistor essential for Apollo 11 and modern computing?',
      options: [
        'Transistors were tiny, cool, durable, and low-power—making it possible to pack reliable computers inside spacecraft rather than warehouse-sized rooms.',
        'Vacuum tubes could not process binary numbers in wartime codebreaking.',
        'Transistors immediately connected every home on Earth to the World Wide Web in 1947.'
      ],
      correctIndex: 0,
      explanation: 'Shrinking switches from fragile glass tubes to solid-state semiconductors enabled the compact integrated circuits that guided Apollo 11 to the Moon.',
      badgeTitle: 'Silicon Architect'
    },
    'southern-pacific': {
      question: 'How did geography and human capital shape modern transformations across the Pacific and maritime Asia?',
      options: [
        'Countries isolated themselves permanently from global shipping lanes and technical education.',
        'Every nation across the region relied on identical natural oil reserves.',
        'Leaders paired constitutional stability, rapid education, and strategic maritime trade links to leap forward within generations.'
      ],
      correctIndex: 2,
      explanation: 'From Meiji Japan’s universities to Singapore’s port logistics and New Zealand’s bicultural compact, institutions and openness turned regional challenges into lasting momentum.',
      badgeTitle: 'Pacific Pathfinder'
    }
  },
  nations: {
    'new-zealand': {
      question: 'Why does Te Tiriti o Waitangi (1840) remain central to New Zealand’s civic life today?',
      options: [
        'It ended Polynesian waka navigation across the Tasman Sea.',
        'Differences between its Māori and English texts created an enduring constitutional compact around partnership, Crown governance, and Māori tino rangatiratanga.',
        'It immediately granted Australia and New Zealand a single joint parliament.'
      ],
      correctIndex: 1,
      explanation: 'Signed between Māori rangatira and the British Crown, Te Tiriti anchors modern Aotearoa New Zealand’s ongoing bicultural legal and social partnership.',
      badgeTitle: 'Aotearoa Scholar'
    },
    'australia': {
      question: 'How was the Commonwealth of Australia created in 1901 differently from many other continental nations?',
      options: [
        'Six self-governing colonies negotiated a shared federal constitution and united peacefully through public referendums.',
        'It required a decade-long revolutionary war against neighboring Pacific islands.',
        'Indigenous nations and British colonies drafted the Mabo ruling together in 1788.'
      ],
      correctIndex: 0,
      explanation: 'Rather than fighting a war of unification, Australia’s six colonies overcame tariff and rail rivalries through democratic conventions and popular ballots.',
      badgeTitle: 'Southern Cross Civic'
    },
    'japan': {
      question: 'How did the 1868 Meiji Restoration transform Japan so rapidly after centuries of isolation?',
      options: [
        'It rejected all industrial technology and banned railways.',
        'It immediately adopted a postwar pacifist constitution in 1868.',
        'It abolished feudal domains, sent missions abroad to study science and law, and built national schools, railways, and industry within one generation.'
      ],
      correctIndex: 2,
      explanation: 'Meiji reformers deliberately blended selective global learning with national institutions, turning Japan into an industrialized constitutional power in mere decades.',
      badgeTitle: 'Meiji Modernizer'
    },
    'korea': {
      question: 'How did Korea sustain a distinct cultural and technological identity across centuries of regional pressure?',
      options: [
        'By abandoning written scripts entirely until 1987.',
        'By pioneering movable metal type under Goryeo, inventing the scientific Hangul alphabet under Joseon, and later achieving both rapid growth and citizen-led democracy.',
        'By relocating Seoul away from the Han River during the 15th century.'
      ],
      correctIndex: 1,
      explanation: 'From Goryeo printing and King Sejong’s Hangul to the 1987 democratic movement, Korea repeatedly turned cultural ingenuity and civic resilience into renewal.',
      badgeTitle: 'Han River Historian'
    },
    'malaysia': {
      question: 'Why has the Strait of Malacca shaped Malaysia’s history from 1400 to the modern federation?',
      options: [
        'It forms a frozen polar barrier blocking ocean commerce.',
        'It prevented Borneo states from ever joining the 1963 federation.',
        'As the natural sea corridor linking the Indian Ocean and South China Sea, it made Malay ports vibrant multi-cultural crossroads of spice, Islam, and global trade.'
      ],
      correctIndex: 2,
      explanation: 'Controlling one of the world’s busiest maritime narrows linked the Malacca Sultanate—and modern Malaysia—directly to merchants and cultures from India, China, Arabia, and Europe.',
      badgeTitle: 'Malacca Navigator'
    },
    'singapore': {
      question: 'How did resource-scarce Singapore achieve rapid prosperity after becoming independent in 1965?',
      options: [
        'By closing its harbor to international container ships.',
        'By investing heavily in public housing, bilingual education, clean rule of law, and strategic free-port logistics along Asia’s busiest sea lane.',
        'By relying primarily on vast domestic oil and coal mines.'
      ],
      correctIndex: 1,
      explanation: 'Lacking hinterland or raw commodities, Singapore turned trustworthy governance, human talent, and maritime connectivity into a generation-defining transformation.',
      badgeTitle: 'Lion City Strategist'
    },
    'taiwan': {
      question: 'Why is Taiwan significant in both ancient Pacific human migration and modern global technology?',
      options: [
        'It is the ancestral linguistic homeland of Austronesian Pacific voyagers and today anchors a vibrant democracy and the world’s leading semiconductor industry.',
        'It was uninhabited until 1987 when martial law ended.',
        'It served solely as a land bridge across the Atlantic Ocean.'
      ],
      correctIndex: 0,
      explanation: 'Taiwan bridges millennia of Austronesian heritage, layered maritime trade, peaceful 1990s democratization, and indispensable microelectronics manufacturing.',
      badgeTitle: 'Formosa Explorer'
    },
    'china': {
      question: 'Why did Qin Shi Huang’s 221 BCE standardization of script, weights, and roads outlast his short-lived dynasty?',
      options: [
        'He outlawed paper and Silk Road caravans permanently.',
        'He divided the empire into permanent independent city-states.',
        'Shared written characters and unified administrative standards allowed later dynasties like the Han, Tang, and Song to govern a vast empire across spoken dialects.'
      ],
      correctIndex: 2,
      explanation: 'Even when spoken languages varied by region, a unified written script and imperial bureaucracy created an enduring cultural and political backbone for over two millennia.',
      badgeTitle: 'Middle Kingdom Sage'
    },
    'india': {
      question: 'What made India’s transition to a constitutional republic in 1947–1950 unprecedented on the world stage?',
      options: [
        'Only wealthy landowners were permitted to vote under the 1950 Constitution.',
        'Over 560 princely states integrated into one nation that immediately granted universal adult suffrage to hundreds of millions of diverse citizens.',
        'It rejected parliamentary democracy in favor of recreating the Mughal Empire.'
      ],
      correctIndex: 1,
      explanation: 'Emerging from non-violent independence and Partition, India boldly launched the world’s largest democracy with universal voting rights from day one.',
      badgeTitle: 'Republic Architect'
    },
    'russia': {
      question: 'How did the 1991 dissolution of the Soviet Union reshape Eurasia compared with 1917?',
      options: [
        'It largely dissolved peacefully into 15 independent republics, ending the Cold War standoff without a continental war between superpowers.',
        'It restored the Romanov monarchy in St. Petersburg.',
        'It expanded the USSR across Western Europe for the first time.'
      ],
      correctIndex: 0,
      explanation: 'Whereas 1917 erupted in revolution and civil war, the 1991 Belovezha Accords dismantled the Soviet Union into the Russian Federation and 14 neighboring states.',
      badgeTitle: 'Eurasian Analyst'
    },
    'uae': {
      question: 'How did the Gulf emirates lay the foundation for the modern United Arab Emirates in 1971?',
      options: [
        'By rejecting maritime trade and closing Gulf ports after Britain withdrew.',
        'Through peaceful negotiation under Sheikh Zayed and fellow rulers, pooling oil wealth into shared infrastructure, ports, and a stable federal union.',
        'By fighting a prolonged regional war to annex neighboring states.'
      ],
      correctIndex: 1,
      explanation: 'Drawing on centuries of Gulf seafaring and pearling ties, the seven rulers chose federal unity over fragmentation—building one of the world’s leading crossroads.',
      badgeTitle: 'Union Day Envoy'
    },
    'iran': {
      question: 'What enduring cultural and civic threads link ancient Persia to modern Iran?',
      options: [
        'Complete isolation from Silk Road trade and Islamic scholarship.',
        'Abandoning urban civilization after the fall of Persepolis.',
        'A continuous tradition of Persian literature, science, architecture, and later constitutional activism—seen in the 1906 creation of Iran’s first parliament.'
      ],
      correctIndex: 2,
      explanation: 'From Achaemenid tolerance and Safavid architecture to Avicenna’s medicine and the 1906 Constitutional Revolution, Iran reflects deep civilizational continuity.',
      badgeTitle: 'Persepolis Scholar'
    },
    'iraq': {
      question: 'Why has Mesopotamia (modern Iraq) repeatedly served as a global turning point in human history?',
      options: [
        'Its fertile Tigris-Euphrates plain birthed early cities, cuneiform writing, and Hammurabi’s law—and later hosted Baghdad’s House of Wisdom.',
        'Its desert interior prevented any long-distance trade or urban centers from forming.',
        'It remained detached from Ottoman and British Mandate history until 1991.'
      ],
      correctIndex: 0,
      explanation: 'Across five thousand years, the river valleys of Iraq incubated humanity’s first written laws and later became the medieval world’s capital of algebra and translation.',
      badgeTitle: 'Tigris Chronicler'
    },
    'palestine': {
      question: 'Why has the land of Palestine held extraordinary historic significance across millennia?',
      options: [
        'Its remote geography kept it untouched by ancient empires until the 20th century.',
        'Positioned at the crossroads of Egypt, Syria, and the Mediterranean, it became sacred to Judaism, Christianity, and Islam while sitting along major imperial and trade routes.',
        'It served solely as a Roman naval shipyard with no enduring communities.'
      ],
      correctIndex: 1,
      explanation: 'Situated between continents and sacred to three major world faiths, Palestine’s deeply rooted communities endured centuries of imperial shifts before the upheavals of 1948 and modern statehood efforts.',
      badgeTitle: 'Levant Historian'
    },
    'egypt': {
      question: 'How has Egypt’s geography along the Nile and Suez repeatedly shaped global history?',
      options: [
        'The Sahara completely cut Egypt off from Mediterranean science and trade.',
        'Egypt remained divided into rival kingdoms until the 1953 republic.',
        'The Nile sustained one of Earth’s earliest unified states and Alexandria/Cairo’s scholarship, while the 1869 Suez Canal turned Egypt into a hinge of world shipping.'
      ],
      correctIndex: 2,
      explanation: 'Linking Africa, the Mediterranean, and the Red Sea, Egypt nourished ancient pharaonic unity, Hellenistic geometry, Fatimid optics, and modern global maritime commerce.',
      badgeTitle: 'Nile & Suez Keeper'
    },
    'turkey': {
      question: 'How did Mustafa Kemal Atatürk’s 1923 reforms reshape Turkey after the collapse of the Ottoman Empire?',
      options: [
        'By establishing a modern secular republic with sweeping legal, educational, and Latin-alphabet reforms anchored in Ankara.',
        'By restoring the medieval Byzantine imperial crown in Istanbul.',
        'By banning public schooling and modernizing only the Ottoman navy.'
      ],
      correctIndex: 0,
      explanation: 'Rising from the War of Independence after WWI, the 1923 Republic transformed Anatolian society through secular law, literacy reforms, and national sovereignty.',
      badgeTitle: 'Anatolia Reformer'
    },
    'united-kingdom': {
      question: 'How did Britain’s political system evolve from absolute monarchy toward parliamentary rule over centuries?',
      options: [
        'Through a single sudden revolution in 1769 led by James Watt.',
        'Through cumulative written limits on royal authority—from Magna Carta (1215) to the 1689 Bill of Rights—paired with the 1707 and 1801 Unions.',
        'By abolishing Parliament permanently during the Industrial Revolution.'
      ],
      correctIndex: 1,
      explanation: 'Rather than a single rupture, British constitutionalism grew step by step as charters and Parliament steadily checked royal power while industry transformed society.',
      badgeTitle: 'Runnymede Jurist'
    },
    'france': {
      question: 'Why did the 1789 French Revolution send shockwaves far beyond France’s own borders?',
      options: [
        'It preserved medieval feudal estates untouched until 1957.',
        'It isolated France from European diplomacy for two centuries.',
        'Its Declaration of the Rights of Man and Napoleonic legal reforms challenged hereditary feudal privilege across Europe and inspired republics worldwide.'
      ],
      correctIndex: 2,
      explanation: 'By proclaiming universal civic equality and codifying civil law, revolutionary France permanently altered European politics before later anchoring European unity.',
      badgeTitle: 'Tricolore Thinker'
    },
    'germany': {
      question: 'What defines Germany’s dramatic political arc between 1871 and 1990?',
      options: [
        'Late unification from dozens of states into an industrial giant, catastrophic devastation in two World Wars, Cold War division, and peaceful democratic reunification in 1990.',
        'Continuous territorial unity under a single unbroken monarchy since 1450.',
        'Remaining a patchwork of unlinked city-states until the fall of the Berlin Wall.'
      ],
      correctIndex: 0,
      explanation: 'From Gutenberg’s printing revolution to 1871 unification and the peaceful 1989–1990 citizen triumph over the Berlin Wall, Germany’s modern story embodies rebirth through democracy.',
      badgeTitle: 'Brandenburg Witness'
    },
    'italy': {
      question: 'Why did Italy remain politically fragmented for over a millennium despite birthing both Rome and the Renaissance?',
      options: [
        'Italian city-states had no trade or artistic connections until 1946.',
        'Rival maritime republics, papal territories, and foreign kingdoms balanced each other until Cavour and Garibaldi’s Risorgimento unified the peninsula in 1861.',
        'The Alps prevented any cities from growing north of Rome.'
      ],
      correctIndex: 1,
      explanation: 'Competition among vibrant city-states like Florence and Venice fueled Renaissance brilliance even as it delayed national unification until the 19th-century Risorgimento.',
      badgeTitle: 'Risorgimento Fellow'
    },
    'spain': {
      question: 'How did Spain’s dual medieval and oceanic heritage shape both Europe and the Americas?',
      options: [
        'Spain avoided maritime exploration until after its 1978 democratic transition.',
        'Córdoba banned translation of scientific texts during the Middle Ages.',
        'Centuries of Al-Andalus scholarship enriched European learning, while 1492 unification launched transatlantic voyages that reshaped global crops, language, and silver trade.'
      ],
      correctIndex: 2,
      explanation: 'Bridging Islamic Córdoba’s scholarship, Christian kingdoms, global empire after 1492, and a peaceful 1978 democratic transition, Spain occupies a pivotal hinge of world history.',
      badgeTitle: 'Iberian Voyager'
    },
    'greece': {
      question: 'How did classical Greek ideas survive across millennia to shape both modern democracy and modern Greece?',
      options: [
        'Athenian civic assemblies, logic, and geometry flowed through Hellenistic Alexandria and Byzantium, inspiring modern Europe before Greeks won modern independence in 1830.',
        'Greek philosophy disappeared completely until the 19th-century War of Independence.',
        'Ancient Athens banned public debate and written geometry.'
      ],
      correctIndex: 0,
      explanation: 'Transmitted through Alexandrian, Byzantine, and Arabic scholars, classical Greek inquiry helped spark the Renaissance and inspired Greece’s own modern rebirth.',
      badgeTitle: 'Athenian Citizen'
    },
    'netherlands': {
      question: 'How did a small, low-lying coastal nation become a 17th-century superpower in trade, finance, and science?',
      options: [
        'By outlawing ocean-going ships and closing Amsterdam’s courtyard exchange.',
        'By reclaiming land with dikes, welcoming scholars and printers, and inventing public equity finance (the VOC) to underwrite global shipping.',
        'By relying on alpine silver mines inside Holland.'
      ],
      correctIndex: 1,
      explanation: 'Civic cooperation against rising seas fostered practical engineering, intellectual tolerance, and financial innovation during the Dutch Golden Age.',
      badgeTitle: 'Golden Age Broker'
    },
    'poland': {
      question: 'How did Poland preserve its national identity despite disappearing from European maps for 123 years?',
      options: [
        'By relocating Warsaw across the Baltic Sea during the 18th century.',
        'Because neighboring empires never partitioned Polish territory.',
        'Through shared language, cultural memory, reform ideals like the 1791 Constitution, and later grassroots solidarity that helped end Communist rule in 1989.'
      ],
      correctIndex: 2,
      explanation: 'From Copernicus and Europe’s first codified 1791 constitution to Lech Wałęsa’s Solidarity movement, civic resilience repeatedly restored Polish sovereignty.',
      badgeTitle: 'Solidarity Archivist'
    },
    'united-states': {
      question: 'What made the 1787 U.S. Constitution an influential experiment in modern governance?',
      options: [
        'It codified a written federal republic dividing power across three balanced branches, while still leaving generations to struggle over expanding equal rights and ending slavery.',
        'It abolished all state governments in favor of a hereditary monarchy.',
        'It waited until the 1969 Moon landing to establish federal courts.'
      ],
      correctIndex: 0,
      explanation: 'Combining Enlightenment checks and balances with an amendable written charter, the U.S. experiment evolved through the Civil War and Civil Rights era into a global industrial and scientific force.',
      badgeTitle: 'Constitutional Framer'
    },
    'canada': {
      question: 'How did Canada’s 1867 Confederation achieve transcontinental nationhood differently from its southern neighbor?',
      options: [
        'It won independence through a violent revolutionary war in 1885.',
        'French, British, and provincial leaders negotiated Confederation peacefully by treaty and railway links, later completing full constitutional sovereignty in 1982.',
        'It prohibited bilingual governance across Quebec and Ontario.'
      ],
      correctIndex: 1,
      explanation: 'Rooted in First Nations, French, and British legacies, Canada forged a bilingual federation through compromise, transcontinental rail, and gradual constitutional evolution.',
      badgeTitle: 'Confederation Envoy'
    },
    'mexico': {
      question: 'How did Mexico’s 1910–1917 Revolution break new ground in modern constitutional history?',
      options: [
        'It restored three centuries of Spanish colonial rule over Tenochtitlan.',
        'It dismantled Mexico City and banned public education.',
        'Its 1917 Constitution became one of the world’s first charters to guarantee social, labor, and land rights alongside civil liberties.'
      ],
      correctIndex: 2,
      explanation: 'Heir to Maya and Aztec civilizations and 1821 independence from Spain, Mexico turned revolutionary upheaval into a landmark social constitution.',
      badgeTitle: 'Tenochtitlan Chronicler'
    },
    'cuba': {
      question: 'Why did Cuba occupy the center of world attention during October 1962?',
      options: [
        'Following the 1959 Revolution, Soviet nuclear missile deployments on the island triggered a 13-day standoff that brought superpowers to the brink before diplomacy prevailed.',
        'Havana was hosting the signing of the 1898 Treaty of Paris that month.',
        'Spanish treasure fleets first discovered the Americas in Havana in 1962.'
      ],
      correctIndex: 0,
      explanation: 'From a key Caribbean port and José Martí’s independence struggle to the 1959 Revolution, Cuba’s Cold War alignment made it the focal point of the 1962 Missile Crisis.',
      badgeTitle: 'Havana Diplomat'
    }
  }
};
