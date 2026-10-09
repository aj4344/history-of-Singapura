# Singapura: Legends of the Lion City

A comic-style story game about the history and culture of Singapore, from the legend of Sang Nila Utama to the modern Lion City.

- **Motion comic story mode:** illustrated panels, speech bubbles, sound effects
- **A mini-game in every chapter:** Chapter 1 is *Storm Crossing*
- **Legend or History?** Every scene is tagged, and each chapter ends with a fact card citing sources (NLB Infopedia, Roots.sg) and a 3-question quiz
- **Light and free:** all art is hand-coded SVG in a shadow-puppet (wayang kulit) style, and sound is synthesized. The full build is about 140 KB.
- Works on phone and desktop, with keyboard controls and reduced-motion support

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:5173. Build for hosting with `npm run build` (output in `dist/`).

Run the tests (scene rendering, story content, quiz, saved progress) with `npm test`.

**Controls:** tap the panel, or press → / Space to continue and ← to go back. In Storm Crossing, press 1–5 to throw cargo and C to offer the crown.

## Chapters

| # | Chapter | Era | Mini-game | Status |
|---|---|---|---|---|
| 1 | The Lion City | c. 1300 | Storm Crossing | ✅ Playable |
| 2 | The Strongman | 1300s | Rock-throw power meter | Planned |
| 3 | Attack of the Swordfish | 1300s | Banana-trunk wall | Planned |
| 4 | The Free Port | 1819 | Spice stall | Planned |
| 5 | The Battle of Bukit Chandu | 1942 | Story choices | Planned |
| 6 | A Nation Is Born | 1965 | Nation builder | Planned |
| 7 | The Lion City Today | Today | Hawker food match | Planned |

## Project layout

```
src/
  art/        SVG drawing kit + scenes per chapter
  content/    story script, facts and quiz per chapter
  games/      mini-games
  screens/    title, chapter map, comic reader
  core/       progress saving, synthesized sound
docs/         PLAN.md (roadmap), SOURCES.md (citations)
```

## Tech

Vite, vanilla JavaScript, GSAP. No image or audio files.
