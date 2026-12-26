# Singapura: Legends of the Lion City

A comic-style story game about the history and culture of Singapore, from the legend of Sang Nila Utama to the modern Lion City.

- **Motion comic story mode:** illustrated panels, speech bubbles, sound effects
- **A mini-game in every chapter:** seven in all, from throwing cargo in a storm to matching hawker dishes
- **Legend or History?** Every scene is tagged, and each chapter ends with a fact card citing sources (NLB Infopedia, Roots.sg and others) and a 3-question quiz
- **Four languages:** English, Malay, Chinese and Tamil. The translations are drafts and still need a fluent speaker's check.
- **Light and free:** all art is hand-coded SVG in a shadow-puppet (wayang kulit) style, and sound is synthesized. The first load is about 90 KB gzipped, plus web fonts. Each extra language adds 13-16 KB.
- Works on phone and desktop, with keyboard controls, screen-reader descriptions and reduced-motion support

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:5173. Build for hosting with `npm run build` (output in `dist/`).

Run the tests (scene rendering, story content, quiz, translations, saved progress) with `npm test`.

They don't load the screens or mini-games, so run `npm run build` too. CI runs both on every pull request.

**Controls:** tap the panel, or press → / Space to continue and ← to go back. Every game also works with Tab and Enter.

## Chapters

| # | Chapter | Era | Mini-game | Keys |
|---|---|---|---|---|
| 1 | The Lion City | c. 1300 | Storm Crossing | 1-5 throw cargo, C offers the crown |
| 2 | The Strongman | 1300s | The Great Throw | Space |
| 3 | Attack of the Swordfish | 1300s | Banana-Trunk Wall | 1-4 |
| 4 | The Free Port | 1819 | Trading Stall | 1-6 |
| 5 | The Battle of Bukit Chandu | 1942 | The Messenger | Tab, Enter |
| 6 | A Nation Is Born | 1965 | Nation Builder | Tab, Enter |
| 7 | The Lion City Today | Today | Hawker Match | Tab, Enter |

## Project layout

```
src/
  art/        SVG drawing kit, props, and scenes per chapter
  content/    story script, facts and quiz per chapter (English)
  i18n/       interface text (en) and full translations (ms, zh, ta)
  games/      mini-games and their shared frame (shell.js)
  screens/    title, chapter map, comic reader
  core/       progress saving, languages, synthesized sound
case-study.html   how the game was designed, at /case-study.html
docs/         PLAN.md (roadmap), SOURCES.md (citations), ACCESSIBILITY.md (audit)
```

To change a story line, edit `content/chN.js` and the same panel in each `i18n` file. The tests fail if they fall out of step.

## Tech

Vite, vanilla JavaScript, GSAP. No image or audio files.
