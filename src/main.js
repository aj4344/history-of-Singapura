import './styles/main.css';
import gsap from 'gsap';
import { titleScreen } from './screens/title.js';
import { chaptersScreen } from './screens/chapters.js';
import { chapterScreen } from './screens/chapter.js';
import { chapterByNumber } from './content/chapters.js';
import { loadLang, localize, t } from './core/i18n.js';
import { unlockAudio } from './core/sfx.js';

// Keep animations on real time even when frames are sparse (slow phones,
// background tabs), so text never stays stuck mid-fade.
gsap.ticker.lagSmoothing(0);
// Development only: lets browser tests drive the animation clock.
if (import.meta.env.DEV) window.gsap = gsap;

const app = document.getElementById('app');
let cleanup = null;
let first = true;

function route() {
  cleanup?.();
  cleanup = null;
  const hash = location.hash || '#/';
  let name = '';
  const m = hash.match(/^#\/chapter\/(\d+)(?:\/(\d+))?$/);

  if (m) {
    const ch = chapterByNumber(Number(m[1]));
    if (!ch?.content) return location.replace('#/chapters');
    const local = localize(ch);
    name = local.title;
    cleanup = chapterScreen(app, local, Number(m[2] || 1) - 1);
  } else if (hash === '#/chapters') {
    name = t('title.chapters');
    cleanup = chaptersScreen(app);
  } else {
    cleanup = titleScreen(app, route);
  }
  document.title = name ? `${name} · Singapura` : 'Singapura: Legends of the Lion City';
  // Screens replace each other without a page load, so move focus by hand:
  // screen readers then announce the new screen and Tab starts at its top.
  if (!first) {
    const h1 = app.querySelector('h1');
    h1.tabIndex = -1;
    h1.focus({ preventScroll: true });
  }
  first = false;
  window.scrollTo(0, 0);
}

document.addEventListener('pointerdown', unlockAudio, { once: true });
loadLang().then(() => {
  window.addEventListener('hashchange', route);
  route();
});
