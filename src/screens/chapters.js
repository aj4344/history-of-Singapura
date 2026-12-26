import gsap from 'gsap';
import { chapters } from '../content/chapters.js';
import { localize, t } from '../core/i18n.js';
import { state, reducedMotion } from '../core/state.js';
import { roundel } from '../art/kit.js';
import { icons, muteButton, wireMute } from '../ui/icons.js';
import { render } from '../ui/dom.js';

const isUnlocked = (c) => Boolean(c.content) && (c.n === 1 || Boolean(state.completed[c.n - 1]));

const clampStars = (n) => Math.max(0, Math.min(3, Math.round(Number(n) || 0)));

export const starsMarkup = (n, cls = 'stars') => {
  const s = clampStars(n);
  return `<span class="${cls}" role="img" aria-label="${t('stars', { n: s })}">${'★'.repeat(s)}${'☆'.repeat(3 - s)}</span>`;
};

function card(c) {
  const done = state.completed[c.n];
  const open = isUnlocked(c);
  let status;
  if (done) status = starsMarkup(done.stars);
  else if (open) status = `<span class="status">${t('map.play')}</span>`;
  else if (c.content) status = `<span class="status">${icons.lock} ${t('map.locked', { n: c.n - 1 })}</span>`;
  else status = `<span class="status">${icons.lock} ${t('map.soon')}</span>`;

  const inner = `${roundel(c.icon)}<span class="num">${t('chapter.n', { n: c.n })}</span><h3>${c.title}</h3><span class="era">${c.era}</span>${status}`;
  return open
    ? `<a class="chapter-card" href="#/chapter/${c.n}">${inner}</a>`
    : `<div class="chapter-card locked" aria-disabled="true">${inner}</div>`;
}

export function chaptersScreen(app) {
  render(
    app,
    `<div class="screen">
      <header class="topbar">
        <a class="btn icon-btn" href="#/" aria-label="${t('home')}">${icons.home}</a>
        <div class="title"><div class="eyebrow">${t('map.eyebrow')}</div><h1>${t('map.title')}</h1></div>
        ${muteButton()}
      </header>
      <div class="chapters-grid">${chapters.map(localize).map(card).join('')}</div>
    </div>`,
  );
  wireMute(app);
  if (!reducedMotion()) {
    gsap.from('.chapter-card', { y: 24, opacity: 0, duration: 0.45, stagger: 0.07, ease: 'power2.out' });
  }
  return () => gsap.killTweensOf('.chapter-card');
}
