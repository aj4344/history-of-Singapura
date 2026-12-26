// Mini-game: Banana-Trunk Wall. Swordfish leap ashore along four lanes. Put a
// trunk in the right lane before each one lands. Only two trunks fit at once.
import gsap from 'gsap';
import { C, scene, sky, figure, foam, hut } from '../art/kit.js';
import { todak, trunk } from '../art/props.js';
import { t } from '../core/i18n.js';
import { sfx } from '../core/sfx.js';
import { svgNodes } from '../ui/dom.js';
import { openGame } from './shell.js';

const LANES = [140, 236, 332, 428]; // y of each lane, in scene units
const WALL_X = 262;
const TOTAL = 12;

const art = () =>
  scene(
    t('g3.scene'),
    sky([[0, C.teal], [1, C.tealD]]) +
      [70, 166, 262, 358, 454].map((y, i) => foam(y, 14, 150 + i * 14, C.cream, 0.28, i * 47)).join('') +
      `<path d="M-200,-100 H214 Q236,40 206,140 Q184,240 214,340 Q236,430 206,600 H-200 Z" fill="#E5CFA4"/><path d="M214,-100 Q236,40 206,140 Q184,240 214,340 Q236,430 206,600" fill="none" stroke="${C.cream}" stroke-width="7" opacity=".7"/>` +
      LANES.slice(0, 3).map((y) => `<path d="M230,${y + 48} H800" stroke="${C.cream}" stroke-width="2" stroke-dasharray="4 14" opacity=".35"/>`).join('') +
      hut(44, 130, 1.3, C.ink, true) + hut(120, 480, 1.4, C.ink) + hut(40, 330, 1.2, C.ink) +
      figure({ x: 132, y: 208, s: 0.95, pose: 'raise' }) +
      figure({ x: 110, y: 320, s: 0.8, pose: 'point', head: 'none', dress: 'plain', fill: C.redD }) +
      figure({ x: 150, y: 392, s: 0.95, pose: 'open', head: 'bun', dress: 'skirt' }) +
      '<g data-field></g>',
  );

export function wallGame(stage, { onWin, reduced = false }) {
  let ease = 0; // grows after each loss: slower fish, more warning
  let g = null;

  function start() {
    g?.stop();
    run();
  }

  function run() {
    let caught = 0;
    let lives = 3;
    let sent = 0;
    let over = false;
    let last = -1;
    const trunks = new Map(); // lane -> node
    const slow = (reduced ? 1.35 : 1) * (1 + ease * 0.25);

    g = openGame(stage, {
      cls: 'g-wall',
      key: 'g3',
      art: art(),
      reduced,
      hud: `<div class="chips"><span class="chip" data-caught></span><span class="chip" data-lives></span></div>
        <div class="lanes">${LANES.map((_, i) => `<button class="lane" data-lane="${i}" aria-label="${t('g3.lane', { n: i + 1 })}"><span class="lane-n" aria-hidden="true">${i + 1}</span></button>`).join('')}</div>`,
      controls: `<span class="hint">${t('g3.hint')}</span>`,
      onStart: () => {
        g.$('[data-lane="0"]').focus({ preventScroll: true });
        g.later(0.6, send);
      },
    });
    const field = g.$('[data-field]');
    const add = (markup) => {
      const [n] = svgNodes(markup);
      field.appendChild(n);
      return n;
    };

    function hud() {
      g.$('[data-caught]').textContent = t('g3.caught', { n: caught, total: TOTAL });
      g.$('[data-lives]').textContent = t('g3.safe', { n: '♥'.repeat(lives) + '♡'.repeat(3 - lives) });
    }

    function drop(lane) {
      trunks.get(lane)?.remove();
      trunks.delete(lane);
    }

    function raise(lane) {
      if (over || trunks.has(lane)) return;
      if (trunks.size >= 2) drop(trunks.keys().next().value); // the oldest one falls
      const n = add(`<g>${trunk(WALL_X, LANES[lane] + 44, 88, 30)}</g>`);
      trunks.set(lane, n);
      sfx.pop();
      if (!reduced) g.keep(gsap.from(n, { y: 40, opacity: 0, duration: 0.15 }));
    }

    // Everything stays within x 150-650, the part phones show.
    function send() {
      if (over || sent >= TOTAL) return;
      sent++;
      let lane = Math.floor(Math.random() * 4);
      if (lane === last) lane = (lane + 1) % 4;
      last = lane;
      const y = LANES[lane];
      const pace = Math.max(0.62, 1 - sent * 0.03) * slow;
      g.say(t('g3.warn', { n: lane + 1 }));
      const splash = add(`<g><ellipse cx="530" cy="${y + 16}" rx="44" ry="10" fill="none" stroke="${C.cream}" stroke-width="4"/><path d="M506,${y + 6} l-8,-26 M530,${y + 2} v-34 M554,${y + 6} l8,-26" stroke="${C.cream}" stroke-width="5" stroke-linecap="round"/></g>`);
      g.later(0.55 * pace, () => {
        splash.remove();
        const fish = add(`<g>${todak(0, 0, 1.05, 0, C.tealL)}</g>`);
        gsap.set(fish, { x: 520, y });
        g.keep(gsap.to(fish, { x: WALL_X + 8, duration: 1.15 * pace, ease: 'none', onComplete: () => land(fish, lane) }));
        if (!reduced) g.keep(gsap.to(fish, { y: y - 26, duration: 0.575 * pace, yoyo: true, repeat: 1, ease: 'sine.out' }));
      });
      g.later(1.35 * pace, send);
    }

    function land(fish, lane) {
      if (over) return;
      const wall = trunks.get(lane);
      if (wall) {
        caught++;
        trunks.delete(lane);
        sfx.right();
        g.say(t('g3.hit'));
        g.keep(gsap.to([fish, wall], { opacity: 0, duration: 0.35, delay: 0.45, onComplete: () => { fish.remove(); wall.remove(); } }));
      } else {
        lives--;
        sfx.wrong();
        g.say(t('g3.through'));
        g.keep(gsap.to(fish, { x: 60, opacity: 0, duration: 0.4, onComplete: () => fish.remove() }));
      }
      hud();
      if (lives <= 0) finish(false);
      else if (caught + (3 - lives) >= TOTAL) finish(true);
    }

    function finish(won) {
      over = true;
      g.later(0.6, () => {
        if (won) {
          sfx.chime();
          g.card(t('g3.win.title'), [t('g3.win')], t('g.go'), onWin);
        } else {
          g.card(t('g3.lose.title'), [t('g3.lose')], t('g.retry'), () => {
            ease++;
            start();
          });
        }
      });
    }

    g.$$('[data-lane]').forEach((b) => b.addEventListener('click', () => raise(Number(b.dataset.lane))));
    g.keys((e) => {
      const n = Number(e.key);
      if (n >= 1 && n <= 4) raise(n - 1);
    });
    hud();
  }

  start();
  return () => g.stop();
}
