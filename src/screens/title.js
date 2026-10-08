import gsap from 'gsap';
import { titleArt } from '../art/ch1.js';
import { state, reducedMotion } from '../core/state.js';
import { muteButton, wireMute } from '../ui/icons.js';
import { render } from '../ui/dom.js';

export function titleScreen(app) {
  const started = Object.keys(state.completed).length > 0;
  render(
    app,
    `<div class="screen title-screen">
      <div class="topbar"><div class="title"></div>${muteButton()}</div>
      <div class="panel-wrap">
        <div class="panel">
          <div class="art">${titleArt()}</div>
          <div class="title-overlay">
            <div>
              <h1 class="logo">SINGAPURA</h1>
              <div class="logo-sub">Legends of the Lion City</div>
            </div>
            <div class="title-actions">
              <a class="btn btn-red" href="${started ? '#/chapters' : '#/chapter/1'}">${started ? 'Continue the journey' : 'Begin the journey'}</a>
              <a class="btn" href="#/chapters">Chapters</a>
            </div>
          </div>
        </div>
      </div>
      <p class="credits">A comic history of Singapore, from the first king to the modern city. Every scene is marked <b>Legend</b> or <b>History</b>.</p>
    </div>`,
  );
  wireMute(app);

  if (reducedMotion()) return () => {};

  const svg = app.querySelector('.art svg');
  const tl = gsap.timeline();
  tl.from('.logo', { y: -30, opacity: 0, duration: 0.8, ease: 'power3.out' })
    .from('.logo-sub', { y: -10, opacity: 0, duration: 0.5 }, '-=0.4')
    .from('.title-actions .btn', { y: 20, opacity: 0, duration: 0.4, stagger: 0.12 }, '-=0.2');
  const drift = gsap.timeline({ repeat: -1, yoyo: true, defaults: { ease: 'sine.inOut', duration: 7 } });
  drift
    .fromTo(svg.querySelectorAll('.l-back'), { x: -6 }, { x: 6 }, 0)
    .fromTo(svg.querySelectorAll('.l-mid'), { x: -12 }, { x: 12 }, 0)
    .fromTo(svg.querySelectorAll('.l-front'), { x: -4 }, { x: 4 }, 0);

  return () => {
    tl.kill();
    drift.kill();
  };
}
