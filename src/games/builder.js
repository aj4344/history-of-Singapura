// Mini-game: Nation Builder. Three rounds of sharing out teams between homes,
// jobs, defence and water. Each round's setback is announced in advance.
import { C, scene, sky, sun, canopy, figure } from '../art/kit.js';
import { NEEDS, block, factory } from '../art/props.js';
import { t } from '../core/i18n.js';
import { sfx } from '../core/sfx.js';
import { render } from '../ui/dom.js';
import { openGame } from './shell.js';

const KEYS = Object.keys(NEEDS);
const EVENTS = [{ homes: 1 }, { defence: 1, jobs: 1 }, { water: 1 }];
const GOAL = 3;
const MAX = 5;

// The city grows with the levels.
const art = (lv) =>
  scene(
    t('g6.scene'),
    sky([[0, C.skyTop], [0.6, C.skyMid], [1, C.cream]]) +
      sun(400, 100, 34, C.white, C.goldL) +
      canopy(372, 22, 24, C.tealD, 8) +
      Array.from({ length: lv.homes }, (_, i) => block(20 + i * 62, 410, 54, 110 + ((i * 53) % 90), { seed: 40 + i, band: [C.red, C.gold, C.teal][i % 3] })).join('') +
      Array.from({ length: lv.jobs }, (_, i) => factory(420 + i * 86, 410, 0.55, i % 2 ? C.ink : C.ink2)).join('') +
      `<rect x="-200" y="408" width="1200" height="170" fill="${C.ink}"/>` +
      (lv.water ? `<path d="M40,470 q${lv.water * 22},-26 ${lv.water * 44},0 q-${lv.water * 22},24 -${lv.water * 44},0 Z" fill="${C.tealL}" stroke="${C.cream}" stroke-width="3"/>` : '') +
      Array.from({ length: lv.defence }, (_, i) => figure({ x: 300 + i * 46, y: 474, s: 1.05, head: 'helmet', dress: 'plain', fill: '#7f9a4a', pose: 'stand' })).join(''),
  );

export function builderGame(stage, { onWin, reduced = false }) {
  let extra = 0;
  let g = null;

  function start() {
    g?.stop();
    run();
  }

  function run() {
    const lv = { homes: 1, jobs: 1, defence: 1, water: 1 };
    let round = 0;
    let teams = 0;
    let added = {};

    g = openGame(stage, {
      cls: 'g-build',
      key: 'g6',
      art: art(lv),
      reduced,
      hud: `<div class="chips"><span class="chip" data-round></span><span class="chip" data-teams></span></div>
        <p class="goal" data-event></p>
        <button class="btn btn-red end-round" data-end></button>`,
      controls: `<div class="needs">${KEYS.map((k) => `<div class="need" data-need="${k}">
          ${NEEDS[k]}<b>${t(`g6.${k}`)}</b><span class="pips" role="img"></span>
          <span class="steps"><button class="step" data-take="${k}" aria-label="${t('g6.take', { need: t(`g6.${k}`) })}">−</button><button class="step" data-add="${k}" aria-label="${t('g6.add', { need: t(`g6.${k}`) })}">+</button></span>
        </div>`).join('')}</div>`,
      onStart: () => begin(0),
    });

    function draw() {
      render(g.$('.art'), art(lv));
      for (const k of KEYS) {
        const pips = g.$(`[data-need="${k}"] .pips`);
        render(pips, Array.from({ length: MAX }, (_, i) => `<i class="${i < lv[k] ? 'on' : ''} ${i === GOAL - 1 ? 'goal-pip' : ''}"></i>`).join(''));
        pips.setAttribute('aria-label', t('g6.level', { need: t(`g6.${k}`), n: lv[k] }));
        g.$(`[data-need="${k}"]`).classList.toggle('ok', lv[k] >= GOAL);
        // aria-disabled keeps keyboard focus on the button when it runs out.
        g.$(`[data-add="${k}"]`).setAttribute('aria-disabled', String(!teams || lv[k] >= MAX));
        g.$(`[data-take="${k}"]`).setAttribute('aria-disabled', String(!added[k]));
      }
      g.$('[data-teams]').textContent = t('g6.teams', { n: teams });
      g.$('[data-end]').disabled = teams > 0 && KEYS.some((k) => lv[k] < MAX);
    }

    function begin(n) {
      round = n;
      teams = 5 + extra;
      added = {};
      g.$('[data-round]').textContent = `${t('g6.round', { n: n + 1 })} · ${t('g6.goal')}`;
      g.$('[data-event]').textContent = t(`g6.e${n + 1}`);
      g.$('[data-end]').textContent = t('g6.end', { n: n + 1 });
      g.say(`${t('g6.round', { n: n + 1 })}. ${t(`g6.e${n + 1}`)}`);
      draw();
      g.$('[data-add]').focus({ preventScroll: true });
    }

    function change(k, by) {
      if (by > 0 ? !teams || lv[k] >= MAX : !added[k]) return;
      lv[k] += by;
      teams -= by;
      added[k] = (added[k] || 0) + by;
      sfx.pop();
      draw();
      g.say(`${t('g6.level', { need: t(`g6.${k}`), n: lv[k] })}. ${t('g6.teams', { n: teams })}`);
    }

    function end() {
      for (const [k, n] of Object.entries(EVENTS[round])) lv[k] = Math.max(0, lv[k] - n);
      sfx.wave();
      if (round < 2) {
        begin(round + 1);
        return;
      }
      teams = 0;
      added = {};
      draw();
      const low = KEYS.filter((k) => lv[k] < GOAL);
      if (!low.length) {
        sfx.chime();
        g.card(t('g6.win.title'), [t('g6.win')], t('g.go'), onWin);
      } else {
        g.card(t('g6.lose.title'), [t('g6.lose', { needs: low.map((k) => t(`g6.${k}`)).join(', ') })], t('g.retry'), () => {
          extra++;
          start();
        });
      }
    }

    g.$$('[data-add]').forEach((b) => b.addEventListener('click', () => change(b.dataset.add, 1)));
    g.$$('[data-take]').forEach((b) => b.addEventListener('click', () => change(b.dataset.take, -1)));
    g.$('[data-end]').addEventListener('click', end);
    draw();
  }

  start();
  return () => g.stop();
}
