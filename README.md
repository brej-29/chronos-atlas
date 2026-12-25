# Chronos Atlas

A world history atlas for pupils from 7 to 18 and their teachers. Dig through 4.5 billion years of history on a living globe, and see what the whole world was doing at the same moment.

**[Open the web app](https://chronos-atlas.brejesh-bala.workers.dev)** · **[Download for Windows, Mac or Linux](https://github.com/brej-29/chronos-atlas/releases/latest)**

![Chronos Atlas showing the world in 2560 BCE](docs/globe.jpg)

## What you can do

| Place | What it is for |
| --- | --- |
| Globe | Drag the soil sample on the left to dig through time. Borders, trade routes and events change with the year. Click any spot to see everyone who has ruled it. |
| Same time | A wall chart of seven world regions side by side, with each region's share of all people alive. |
| Journeys | 46 guided stories, such as how writing, medicine or money evolved, or how South India won its freedom. The globe flies from stop to stop, and a guided tour can read them aloud. |
| Watch it happen | 10 moving maps: the years run, borders shift and places light up, for the Silk Road, the Black Death, the Mongols, the fight for freedom in South India and more. |
| Countries | A timeline, rulers, charts and turning points for 197 countries, and a page to compare any two. |
| Learn | 46 lessons. Each has one big idea, its stories, a common mistake, something to do and questions about causes, change and evidence. Wrong answers come back under Practise. |
| Ask a question | Type a question and get a prepared answer with the stories behind it. It is a search and not a chatbot, so it says so when it has no answer, and you can keep the question for your teacher. |
| Games | Put events in order, find a mystery place from clues, or take a fresh ten-question quiz. |
| Classroom | Lesson plans, worksheets with answers and quiz links for three age groups. Choose any topic, or one of 39 school units from NCERT (India), the National Curriculum (England) and AP World History. No accounts. |
| Passport | Keeps the events, countries and journeys you have explored, only on your device. |

A reading age in the menu (7, 11 or 14) picks short or full stories and shows a calm note before stories about war or cruelty. A shared-computer switch forgets everything when the tab is closed. It also has read aloud, a quiet soundscape for each era, a glossary, full keyboard control and reduced motion support. Parts you have visited also open offline.

| Content | Count |
| --- | --- |
| Illustrated events | 780, from the birth of the Earth to today, with at least one in each of 197 countries |
| Links to check a story | 2,903, to encyclopedias, museums, UNESCO, papers, books and newspapers, each marked with its kind |
| Lessons and questions | 46 lessons, 201 questions |
| Short stories for ages 7 to 10 | 83 |
| Extracts from original texts | 39, each compared word for word with its edition |
| Prepared answers | 50 |
| Events with film | 48, streamed from Wikimedia Commons only when you press play |
| Country milestones | 1,674 |
| Border maps | 55 snapshots, 123,000 BCE to today |
| Domains | Power, science, arts, trade, people, planet |

## The look

Each era is painted in pigments people of that age had: ochre and charcoal for the Stone Age, Egyptian blue for the Bronze Age, Tyrian purple for the classical world, Prussian blue for the age of industry. The whole app is repainted as you dig.

![The Mona Lisa story in the age of exploration](docs/story.jpg)

## Run it

You need Node 22.18 or newer.

```sh
npm install
npm run dev      # http://localhost:5173
npm test
npm run build    # web app in dist/
```

The desktop app uses [Tauri](https://tauri.app) and needs Rust:

```sh
npm run desktop  # installer in src-tauri/target/release/bundle/
```

The web app is plain static files. `npx wrangler deploy` publishes `dist/` to Cloudflare, using `wrangler.jsonc`.

## How the content is made

Everything readable is in `content/`, in plain text files:

- `content/events/*.txt`: one event per line
- `content/stories/*.txt`: the full story of each event and how we know it
- `content/countries.txt`: one country per line with its milestones
- `content/world.mjs`: eras, journeys and routes
- `content/shows.mjs`: the moving maps
- `content/young.txt`: short stories for ages 7 to 10
- `content/lessons/*.txt`: ideas, common mistakes, activities and questions
- `content/voices.txt`: extracts from original texts, checked by `scripts/check-voices.mjs`
- `content/faq.txt`: the prepared answers
- `content/units.txt`: which topics fit which school unit (our matching, not official)
- `content/flags.txt`: suggested ages and the notes shown before hard stories
- `content/source-extra.txt` and `content/source-reject.txt`: links added and links turned down, with the reason

`node scripts/check-links.mjs` looks for links that have died.

`npm run data` merges these with the open datasets into the files the app loads. The other scripts in `scripts/` rebuild borders, relief, capitals and pictures from their sources.

To fix a fact, edit the text file and open a pull request with a source.

## Accuracy

The texts were written with the help of AI. A script compared the dates with Wikipedia, and two other AI systems then reviewed the atlas separately. The mistakes that could be confirmed were corrected. No historian or teacher has checked every page yet, so check important facts with a second source. The links under each story are further reading. They were not used line by line to write the text. Early dates are estimates, and historical borders are approximate.

## Sources and licences

| Part | Source | Licence |
| --- | --- | --- |
| Code | This repository | GPL-3.0-or-later |
| Historical borders | [historical-basemaps](https://github.com/aourednik/historical-basemaps) by André Ourednik, simplified, with corrected labels | GPL-3.0 |
| Relief, places, present-day borders | [Natural Earth](https://www.naturalearthdata.com) | Public domain |
| Satellite colour and night lights | NASA, via [three-globe](https://github.com/vasturiano/three-globe) | Public domain |
| Population, life expectancy, output | [Our World in Data](https://ourworldindata.org), from HYDE, the UN, the Human Mortality Database and the Maddison Project | CC BY 4.0 |
| Country facts | [world-countries](https://github.com/mledoze/countries) | ODbL |
| Flags | [flag-icons](https://github.com/lipis/flag-icons) | MIT |
| Pictures | [Wikimedia Commons](https://commons.wikimedia.org), author and licence shown beside each picture and listed in `content/images.json` | Per picture |
