import gsap from 'gsap';
import { titleArt } from '../art/ch1.js';
import { LANGS, lang, setLang, t } from '../core/i18n.js';
import { state, reducedMotion } from '../core/state.js';
import { muteButton, wireMute } from '../ui/icons.js';
import { render } from '../ui/dom.js';

export function titleScreen(app, reload) {
  const started = Object.keys(state.completed).length > 0;
  render(
    app,
    `<div class="screen title-screen">
      <div class="topbar">
        <div class="langs title" role="group" aria-label="${t('title.lang')}">${LANGS.map((l) => `<button class="lang" data-lang="${l.code}" lang="${l.html || l.code}" aria-pressed="${l.code === lang()}">${l.label}</button>`).join('')}</div>
        ${muteButton()}
      </div>
      <div class="panel-wrap">
        <div class="panel">
          <div class="art">${titleArt()}</div>
          <div class="title-overlay">
            <div>
              <h1 class="logo">SINGAPURA</h1>
              <div class="logo-sub">${t('title.sub')}</div>
            </div>
            <div class="title-actions">
              <a class="btn btn-red" href="${started ? '#/chapters' : '#/chapter/1'}">${started ? t('title.continue') : t('title.begin')}</a>
              <a class="btn" href="#/chapters">${t('title.chapters')}</a>
            </div>
          </div>
        </div>
      </div>
      <p class="credits">${t('title.credits')} <a href="./case-study.html" hreflang="en">${t('title.making')}</a>${t('title.review') ? `<br>${t('title.review')}` : ''}</p>
    </div>`,
  );
  app.querySelector('.art svg').setAttribute('aria-label', t('title.scene'));
  wireMute(app);
  app.querySelectorAll('[data-lang]').forEach((b) =>
    b.addEventListener('click', async () => {
      await setLang(b.dataset.lang);
      reload();
      document.querySelector(`[data-lang="${lang()}"]`)?.focus({ preventScroll: true });
    }),
  );

  if (reducedMotion()) return () => {};

  const svg = app.querySelector('.art svg');
  const tl = gsap.timeline();
  tl.from('.logo', { y: -30, opacity: 0, duration: 0.8, ease: 'power3.out' })
    .from('.logo-sub', { y: -10, opacity: 0, duration: 0.5 }, '-=0.4')
    .from('.title-actions .btn', { y: 20, opacity: 0, duration: 0.4, stagger: 0.12 }, '-=0.2');
  // Drifting art stops within 5 seconds (WCAG 2.2.2).
  const drift = gsap.timeline({ defaults: { ease: 'sine.out', duration: 5 } });
  drift
    .fromTo(svg.querySelectorAll('.l-back'), { x: -6 }, { x: 6 }, 0)
    .fromTo(svg.querySelectorAll('.l-mid'), { x: -12 }, { x: 12 }, 0)
    .fromTo(svg.querySelectorAll('.l-front'), { x: -4 }, { x: 4 }, 0);

  return () => {
    tl.kill();
    drift.kill();
  };
}
