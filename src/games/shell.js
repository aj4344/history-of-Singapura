// Shared frame for the mini-games in chapters 2-7: panel, intro card, HUD,
// screen-reader messages, timers and clean-up.
import gsap from 'gsap';
import { t } from '../core/i18n.js';
import { render } from '../ui/dom.js';

/**
 * Draws the game and its intro card. `hud` goes over the art and `controls`
 * below it; both stay inert until the player presses start.
 */
export function openGame(stage, { cls, art, hud = '', controls = '', key, onStart, reduced = false }) {
  render(
    stage,
    `<div class="game ${cls}">
      <div class="panel">
        <div class="art">${art}</div>
        <div class="play" inert>${hud}</div>
      </div>
      <div class="controls" inert>${controls}</div>
      <p class="sr-only" aria-live="assertive" data-live></p>
    </div>`,
  );
  const $ = (s) => stage.querySelector(s);
  const panel = $('.panel');
  const tweens = [];
  const undo = [];
  let open = true;

  const api = {
    $,
    $$: (s) => [...stage.querySelectorAll(s)],
    panel,
    keep: (tw) => (tweens.push(tw), tw),
    later: (sec, fn) => api.keep(gsap.delayedCall(sec, fn)),
    say: (msg) => {
      $('[data-live]').textContent = msg;
    },
    tick(fn) {
      const wrapped = (_t, ms) => fn(Math.min(ms / 1000, 0.05));
      gsap.ticker.add(wrapped);
      undo.push(() => gsap.ticker.remove(wrapped));
    },
    /** Game keys are ignored while a card is open or a button has focus and handles the key itself. */
    keys(fn) {
      const onKey = (e) => {
        if (open || e.ctrlKey || e.metaKey || e.altKey) return;
        if ((e.key === ' ' || e.key === 'Enter') && e.target.closest?.('button, a')) return;
        fn(e);
      };
      document.addEventListener('keydown', onKey);
      undo.push(() => document.removeEventListener('keydown', onKey));
    },
    setOpen(on) {
      open = on;
      $('.play').inert = on;
      $('.controls').inert = on;
    },
    card(title, paras, label, action) {
      api.setOpen(true);
      const o = document.createElement('div');
      o.className = 'overlay';
      render(o, `<div class="card"><h2>${title}</h2>${paras.map((p) => `<p>${p}</p>`).join('')}<button class="btn btn-red">${label}</button></div>`);
      const b = o.querySelector('button');
      b.addEventListener('click', () => {
        o.remove();
        action();
      });
      panel.appendChild(o);
      if (!reduced) api.keep(gsap.from(o.querySelector('.card'), { scale: 0.85, opacity: 0, duration: 0.3, ease: 'back.out(2)' }));
      b.focus({ preventScroll: true });
    },
    stop() {
      undo.forEach((f) => f());
      tweens.forEach((tw) => tw.kill());
    },
  };

  api.card(t(`${key}.title`), [t(`${key}.intro`), t(`${key}.tip`)], t(`${key}.start`), () => {
    api.setOpen(false);
    onStart();
  });
  return api;
}
