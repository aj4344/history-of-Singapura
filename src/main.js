import './styles/main.css';
import gsap from 'gsap';
import { titleScreen } from './screens/title.js';
import { chaptersScreen } from './screens/chapters.js';
import { chapterScreen } from './screens/chapter.js';
import { chapterByNumber } from './content/chapters.js';
import { unlockAudio } from './core/sfx.js';

// Keep animations on real time even when frames are sparse (slow phones,
// background tabs), so text never stays stuck mid-fade.
gsap.ticker.lagSmoothing(0);

const app = document.getElementById('app');
let cleanup = null;

function route() {
  cleanup?.();
  cleanup = null;
  const hash = location.hash || '#/';
  const m = hash.match(/^#\/chapter\/(\d+)(?:\/(\d+))?$/);

  if (m) {
    const ch = chapterByNumber(Number(m[1]));
    if (ch?.content) cleanup = chapterScreen(app, ch, Number(m[2] || 1) - 1);
    else location.replace('#/chapters');
  } else if (hash === '#/chapters') {
    cleanup = chaptersScreen(app);
  } else {
    cleanup = titleScreen(app);
  }
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
document.addEventListener('pointerdown', unlockAudio, { once: true });
route();
