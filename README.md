# Atlas Recall

Map recall game: countries, US states and their capitals, with a fun fact for each place.

Play it at https://dan66redford-maker.github.io/atlas-recall/

- Works offline once opened. On a phone, use "Add to Home Screen" to install it as an app.
- Progress is saved on your own device only.
- Looks: an opening globe, a colour per continent (only ivory, blues, violets and pinks, so a continent never looks like a green / amber / red answer), a resource emblem on each country (what it is best known for digging up, growing or making; checked Dec 2026 against each country's top goods export), and a ship scene after each round that shows the score.
- Map data: Natural Earth (public domain), via the world-atlas and us-atlas packages. Fonts: Bricolage Grotesque, IBM Plex Sans and IBM Plex Mono (SIL Open Font License).

To update: replace `index.html`, then bump `VERSION` in `sw.js` so installed copies pick up the change.

## Rules check (Dec 9, continent colour fix)

| Rule | Used? | What it found |
|---|---|---|
| Vacuum and context | Yes | Alone, each tint is a fine colour; in a round, 4 of 6 looked like a score. Fixed by keeping tints out of the answer colours. |
| Test like the user | Yes | Phone-size rounds (S. America, N. America, Asia, Africa) with first-try, retry and missed answers; real site on a local server with old progress. No errors. |
| Pictures over words | Yes | Colour only, no new text on screen. |
| Picture never says more than the data | Yes | Green / amber / red now only ever mean your score. |
| Safe edits | Yes | Git keeps the old version; undo is one revert. |
