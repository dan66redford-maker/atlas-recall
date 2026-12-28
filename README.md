# Atlas Recall

Map recall game: countries, US states and their capitals, with a fun fact for each place.

Play it at https://dan66redford-maker.github.io/atlas-recall/

- Works offline once opened. On a phone, use "Add to Home Screen" to install it as an app.
- Progress is saved on your own device. It leaves the device only if you join the leaderboard or post a daily result: which countries you have mastered, a flag, a made-up name and a random number. No account, nothing typed.
- Looks: an opening globe, a colour per continent (only ivory, blues, violets and pinks, so a continent never looks like a green / amber / red answer), a resource emblem on each country (what it is best known for digging up, growing or making; checked Dec 2026 against each country's top goods export), and a ship scene after each round that shows the score.
- The films: the opening (your ship and the world rising over the sea) and the ending of each round (safe in harbour, aground, or met by a kraken, a whale or a shark) are short films drawn in Blender, with the boat of the continent you played. Each is a file in `films/`, fetched when it is first needed and then kept for offline use. Without a film (no signal the first time), the game shows a plain ending instead.
- Progress opens on your fleet: one ship per continent, as built as that continent is mastered.
- Terrain: mountains and sea depth are measured, from ETOPO1 (NOAA, public domain), 10 arc-minute grid via `fatiando-data/earth-topography-10arcmin` (CC-BY). Big lakes from the NASA land / water mask in `three-globe`.
- Map data: Natural Earth (public domain), via the world-atlas and us-atlas packages. Fonts: Bricolage Grotesque, IBM Plex Sans and IBM Plex Mono (SIL Open Font License).

To update: replace `index.html`, then bump `VERSION` in `sw.js` so installed copies pick up the change. If a file in `films/` is replaced, bump `FILMS` in `sw.js` too. The page is built from the sources in the Home-base repo (`notes/atlas-recall-front/build.sh`). Flags: `flag-icons` (MIT, `flags-LICENSE.txt`).

## Rules check (Dec 25, terrain, films and fleet)

| Rule | Used? | What it found |
|---|---|---|
| Vacuum and context | Yes | Each film makes sense alone; together the opening, the endings and Home share one ship, one sea and one globe. |
| Scale | Yes | Smallest piece: one creature with one boat is one file. Largest: 27 films, of which a round fetches one. |
| Test like the user | Yes | Phone-size rounds to every ending; installed-app behaviour on a local server: first visit, offline, and updating over the old version with saved progress. |
| Motion waits | Yes | The opening starts when the page is in view; the fleet moves only while fully on screen; nothing moves when the phone asks for less motion. |
| Picture never says more than the data | Yes | The ending shown is the score band; a ship's size is its number of places, its build is the share mastered. |
| Safe edits | Yes | Built on a side branch; git keeps the old version; undo is one revert. |

## Rules check (Dec 9, continent colour fix)

| Rule | Used? | What it found |
|---|---|---|
| Vacuum and context | Yes | Alone, each tint is a fine colour; in a round, 4 of 6 looked like a score. Fixed by keeping tints out of the answer colours. |
| Test like the user | Yes | Phone-size rounds (S. America, N. America, Asia, Africa) with first-try, retry and missed answers; real site on a local server with old progress. No errors. |
| Pictures over words | Yes | Colour only, no new text on screen. |
| Picture never says more than the data | Yes | Green / amber / red now only ever mean your score. |
| Safe edits | Yes | Git keeps the old version; undo is one revert. |
