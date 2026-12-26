# Plan

## Goal
A short, beautiful web comic game about Singapore's history. Free to build, free to host, light enough for any phone.

## Art direction
- **Shadow-puppet comic.** Silhouettes inspired by wayang kulit, set against skies in a Peranakan palette.
- **Palette:** ink `#1B1411`, cream `#F6EBD9`, batik red `#B8322A`, gold `#D9A441`, teal `#1F6F6B` (plus tints).
- **All art is hand-coded SVG.** No image files for scenes. Each scene is a few KB.
- Paper grain and halftone are CSS overlays.
- Fonts (Google Fonts): Cinzel Decorative (titles), Bangers (sound effects), Comic Neue (dialogue).

## Tech
- Vite + vanilla JavaScript + GSAP (free).
- Mini-games use DOM/SVG with pointer events. Add Phaser only if a chapter needs physics.
- Hash routes: `#/`, `#/chapters`, `#/chapter/1`.
- Progress saved in `localStorage`.
- Budgets: JS under 100 KB gzipped, each chapter under 2 MB. (Now: 82 KB JS + 5 KB CSS gzipped for the game, all seven chapters.)

## Standards
- Every scene is tagged **Legend** or **History**.
- Every chapter ends with a "Legend or History?" card with cited sources, plus a 3-question quiz.
- Keyboard play (←/→, Space, number keys), focus styles, `prefers-reduced-motion`, readable contrast.
- Respectful tone for war chapters: no shooting mechanics.

## Milestones
| # | Milestone | Status |
|---|---|---|
| M0 | Concept, chapter list, repo | ✅ Done |
| M1 | Playable demo: title, chapter map, comic engine, Chapter 1 + storm mini-game, Legend/History card, quiz | ✅ Done |
| M2 | Synthesized sound ✅, deploy to Vercel ⬜, playtest with 5 people ⬜ | Part done |
| M3 | Ch 2 Badang (rock-throw meter), Ch 3 Swordfish (banana-trunk wall) | ✅ Done |
| M4 | Ch 4 1819 free port (spice stall), Ch 5 1942 Bukit Chandu (story choices) | ✅ Done |
| M5 | Ch 6 1965 (nation builder), Ch 7 Today (hawker food match) | ✅ Done |
| M6 | Malay / 中文 / தமிழ் text, accessibility audit, case-study page for resume | ✅ Built; translations need a fluent speaker's check |

The scripts for chapters 2-7 are in `src/content/`.

## Chapter 1 script (The Lion City, c. 1300)
1. Bintan at dusk: Prince Sang Nila Utama goes hunting. *(Legend)*
2. Chasing a deer up a hill, he sees a white-sand shore from a great rock: Temasek. *(Legend)*
3. He sets sail. *(Legend)*
4. Storm strikes. → **Mini-game: Storm Crossing** (throw cargo to stay afloat, then offer the crown). *(Legend)*
5. The crown touches the waves; the sea falls calm. *(Legend)*
6. A swift beast at the river mouth: red body, black head, white breast. *(Legend)*
7. Demang Lebar Daun: "a singa, a lion!" The island becomes Singapura. *(Legend)*
8. A port grows around Bukit Larangan (Fort Canning Hill). *(History)*
9. Legend or History card → quiz.
