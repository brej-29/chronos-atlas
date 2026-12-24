# Chronos Atlas

Dig through 4.5 billion years of history on a living globe, and see what the whole world was doing at the same moment.

**[Open the web app](https://chronos-atlas.brejesh-bala.workers.dev)** · **[Download for Windows](https://github.com/brej-29/chronos-atlas/releases/latest)**

![Chronos Atlas showing the world in 2560 BCE](docs/globe.jpg)

## What you can do

| Place | What it is for |
| --- | --- |
| Globe | Drag the soil sample on the left to dig through time. Borders, trade routes and events change with the year. Click any spot to see everyone who has ruled it. |
| Same time | A wall chart of seven world regions side by side, with each region's share of all people alive. |
| Journeys | 36 guided stories, such as how writing, medicine, money or music evolved. The globe flies from stop to stop. |
| Countries | A timeline, rulers, charts and turning points for 197 countries, and a page to compare any two. |
| Play | Put events in order, find a mystery place from clues, or take a fresh ten-question quiz. |
| Passport | Keeps the events, countries and journeys you have explored, only on your device. |

It also has simple words for younger readers, read aloud, a glossary, full keyboard control and reduced motion support. Parts you have visited also open offline.

| Content | Count |
| --- | --- |
| Illustrated events | 540, from the birth of the Earth to today |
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
- `content/countries.txt`: one country per line with its milestones
- `content/world.mjs`: eras, journeys and routes

`npm run data` merges these with the open datasets into the files the app loads. The other scripts in `scripts/` rebuild borders, relief, capitals and pictures from their sources.

To fix a fact, edit the text file and open a pull request with a source.

## Accuracy

The texts were written with the help of AI, and dates were compared with Wikipedia by a script and the mismatches read by hand. Mistakes are still possible, so check important facts with a second source. Early dates are estimates, and historical borders are approximate.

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
