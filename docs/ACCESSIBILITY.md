# Accessibility audit

Target: WCAG 2.1 AA. Checked in Chromium on the production build.

## How it was checked
- **Automated scan** (axe-core 4.14): 236 scans in English and Tamil, on desktop and phone sizes. They cover the title, map, case study, and each chapter's story, game, fact card, quiz and result. 0 violations.
- **Keyboard only:** all 7 chapters played start to finish without a mouse, with focus checked at each step.
- **Contrast:** text measured against its background, including faded text that the scan skips.
- **Layout:** no sideways scrolling at 390 px (title and map) or 320 px (case study).

## Found and fixed
| Issue | WCAG | Fix |
|---|---|---|
| Focus was lost on every page turn and screen change | 2.4.3 | Focus moves to the new button or heading |
| Arrow keys stopped working when a button had focus | 2.1.1 | Arrow keys always turn the page |
| Every screen had the same page title | 2.4.2 | Titles name the screen or chapter |
| Labels on locked chapters had 2:1 contrast | 1.4.3 | Dark text on a lighter card |
| Quiz answers were marked by color alone | 1.4.1 | A tick or cross is shown too |
| Background art moved for more than 5 seconds | 2.2.2 | It now stops within 5 seconds |
| No main landmark; heading levels skipped on the map | 1.3.1 | Added `<main>`, corrected headings |
| Title art was described in English in every language | 3.1.2 | Description translated |

## Known limits
- Storm Crossing, The Great Throw, Banana-Trunk Wall and Trading Stall are timed or need timing. None locks the player out, and three of them get easier or wait after a miss. Storm Crossing restarts at the same difficulty.
- Number keys and C work as shortcuts during games and can't be turned off (2.1.4). Each has an on-screen button.
- Not yet tested with a real screen reader (VoiceOver, NVDA, TalkBack) or in Safari and Firefox.
