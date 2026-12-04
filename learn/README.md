<p align="center"><img src="../brand/patch/nedap-patch.svg" width="72" alt="The NEDAP mission patch"><br><sub>NASA and ESA Data Projects · © 2026 Malcolm Syme · <a href="mailto:mcsyme11@gmail.com">mcsyme11@gmail.com</a></sub></p>

# Learn

Short lessons that use the site's real data, a glossary, a tool to compare worlds and a timeline of missions. Live
since Dec 2, 2026. Looked after by the General/Files/Repo chat. Learn reads the data files the projects' jobs already
keep and never changes them; it adds no data job.

## Pages

| Page | What it is | Data read |
|---|---|---|
| `index.html` | The overview: the five lessons (ticked once their quiz is done, in this browser) and the three tools | none |
| `distances.html` | Lesson 1, How far is far?: km, lunar distances, au and light years; a converter | `asteroid-tracker/data/soon.json` |
| `sizes.html` | Lesson 2, How big is an asteroid?: absolute magnitude, albedo, D = 1329 ÷ √p × 10^(−H/5) km | `asteroid-tracker/data/soon.json`, `phys.json` |
| `light-curves.html` | Lesson 3, Reading a light curve: depth = (Rp ÷ Rs)²; a transit to change | `exoplanets/data/planets.json` (through `exoplanets/data.js`) |
| `solar-storms.html` | Lesson 4, Storms from the Sun: flare classes, Kp and the G scale, the aurora's reach, a cloud's travel time | `space-weather/data/latest.json` |
| `mars-weather.html` | Lesson 5, Weather on Mars: sols, Mars years, Ls, kelvin and pascals | `mars-data/data/summary.json` |
| `glossary.html` | Every word and unit the site uses, with an example and links; filtered as you type | none (the words are written in the page) |
| `compare.html` | Compare worlds: any two drawn to scale, their figures, how many of one fit inside the other; since Dec 4, 2026 also bars figure by figure, a NASA photograph of each, standing there (weight, a jump, sunlight, air, sky), a cut-away of the layers and the air by volume, moons and rings to scale, and getting there (light, an airliner, the missions that did it) | NSSDCA fact sheets (in `compare.js` and `worlds.js`); NASA Science facts; NASA/JPL Solar System Dynamics (moons); the NASA Image and Video Library; `asteroid-tracker/data/phys.json`; `exoplanets/data/planets.json`; `spacecraft/catalogue.json`, `past.json` |
| `timeline.html` | Missions and discoveries by year, filtered by kind and agency; since Dec 4, 2026 a player held under the tab bar (Play, a slider to any year, the year in view), a brass line that fills as the page is read, events that appear as they come into view (not with "Reduce motion") and links to each mission on the solar system map | `spacecraft/catalogue.json`, `past.json`; `exoplanets/data/summary.json` |

## Files

- `learn.css`: the inside of the Learn pages (formulas, worked examples, calculators, the quiz, the glossary, the
  comparison drawing, the timeline). Everything else comes from `shared/theme.css`.
- `learn.js`: the quiz (written in each page's HTML; `learn.js` marks the answers, counts the score and keeps the best
  score of each lesson in local storage, `nedap-learn`), and number formatting.
- One script per page: `distances.js`, `sizes.js`, `light-curves.js`, `solar-storms.js`, `mars-weather.js`,
  `glossary.js`, `compare.js`, `timeline.js`, `index.js`.
- `worlds.js` (Dec 4, 2026): Compare worlds' facts about each world of the solar system (layers, air, sky, moons and
  rings, photographs), each with its NASA source in the file's opening comment.

## Rules

1. **Every lesson has the same parts, in the same order:** the idea; the rules (a table: when, do this, for example);
   try it (a calculator); real data; a worked example; check yourself (four questions, each with the reason). Lessons
   follow one another with the links at the end.
2. **The rules are the projects' own:** the size formula is the Asteroid Tracker's (`asteroid-tracker/format.js`), the
   flare classes, Kp names and aurora rule are Space Weather's, the Mars conversions are Mars Data's. A change to one
   of them is made in both places.
3. **The glossary is the one place words are explained.** Other pages link a word to it with
   `<a class="term" href="…/learn/glossary.html#id">`; `shared/footer.js` reads the explanation from this page for
   the tip shown on hover. A word is added here before it is linked.
4. **A new lesson** gets its page, its tab in every Learn page's tab bar, its card on the overview, its line in
   `PAGES` in `shared/footer.js` (with `'lesson'` as the third value, so the footer counts it) and its preview card
   (`python3 dev/build_social.py`).
