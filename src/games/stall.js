// Mini-game: The Trading Stall. Give each trader the goods on their list.
// A trader who tires of waiting joins the back of the queue, so nobody loses.
import { C, scene, sky, sun, wave, figure } from '../art/kit.js';
import { GOODS, junk, tallship } from '../art/props.js';
import { t } from '../core/i18n.js';
import { sfx } from '../core/sfx.js';
import { render, svgNodes } from '../ui/dom.js';
import { openGame } from './shell.js';

const NAMES = Object.keys(GOODS);
const TRADERS = [
  { id: 1, head: 'songkok', dress: 'malay', fill: C.tealD, wants: ['pepper'] },
  { id: 2, head: 'cone', dress: 'plain', fill: C.redD, wants: ['tea', 'silk'] },
  { id: 3, head: 'turban', dress: 'coat', fill: C.gold, wants: ['cotton', 'pepper'] },
  { id: 4, head: 'turban', dress: 'skirt', fill: C.cream, wants: ['porcelain', 'silk'] },
  { id: 5, head: 'tophat', dress: 'coat', fill: C.ink2, wants: ['gambier', 'tea', 'porcelain'] },
];

const art = () =>
  scene(
    t('g4.scene'),
    sky([[0, C.skyTop], [0.6, C.goldL], [1, C.cream]]) +
      sun(640, 110, 36, C.white, C.goldL) +
      wave(290, 2, 160, C.teal) +
      tallship(690, 306, 0.6, { flip: true }) + junk(480, 306, 0.6) +
      `<rect x="-200" y="380" width="1200" height="200" fill="#c99a62"/>` +
      '<g data-trader></g>' +
      `<path d="M-40,70 H330 L300,120 H-40 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/><path d="M290,120 V420" stroke="${C.ink}" stroke-width="9"/>` +
      figure({ x: 130, y: 430, s: 2.2, pose: 'open', head: 'hair', dress: 'skirt', fill: C.redD }) +
      `<path d="M-40,360 H360 V384 H-40 Z" fill="${C.gold}" stroke="${C.ink}" stroke-width="4"/><path d="M-40,384 H340 V520 H-40 Z" fill="${C.tealD}" stroke="${C.ink}" stroke-width="4"/>`,
  );

export function stallGame(stage, { onWin, reduced = false }) {
  const queue = [...TRADERS];
  let served = 0;
  let left = [];
  let patience = 0;
  let max = 1;
  let live = false;

  const g = openGame(stage, {
    cls: 'g-stall',
    key: 'g4',
    art: art(),
    reduced,
    hud: `<div class="chips"><span class="chip" data-served></span></div>
      <div class="order" data-order hidden><span class="who" data-who></span><span data-text></span><span class="order-goods" data-list aria-hidden="true"></span>
      <span class="patience" aria-hidden="true"><span></span></span></div>`,
    controls: `<div class="goods">${NAMES.map((n, i) => `<button class="good" data-good="${n}"><span class="key" aria-hidden="true">${i + 1}</span>${GOODS[n]}<span>${t(`g4.${n}`)}</span></button>`).join('')}</div>`,
    onStart: () => {
      g.$('[data-good]').focus({ preventScroll: true });
      call();
    },
  });
  const order = g.$('[data-order]');

  function hud() {
    g.$('[data-served]').textContent = t('g4.served', { n: served, total: TRADERS.length });
  }

  function speak(text) {
    g.$('[data-text]').textContent = text;
    g.say(`${g.$('[data-who]').textContent}: ${text}`);
  }

  function showList() {
    render(g.$('[data-list]'), queue[0].wants.map((w) => `<span class="${left.includes(w) ? '' : 'given'}">${GOODS[w]}</span>`).join(''));
  }

  function call() {
    const c = queue[0];
    left = [...c.wants];
    max = patience = (9 + c.wants.length * 4) * (reduced ? 2 : 1);
    g.$('[data-trader]').replaceChildren(...svgNodes(figure({ x: 520, y: 450, s: 2.6, pose: 'open', flip: true, head: c.head, dress: c.dress, fill: c.fill, beard: c.id === 4 })));
    order.hidden = false;
    g.$('[data-who]').textContent = t(`g4.t${c.id}`);
    speak(t('g4.wants', { items: c.wants.map((w) => t(`g4.${w}`)).join(', ') }));
    showList();
    sfx.pop();
    live = true;
  }

  function give(name) {
    if (!live) return;
    if (!left.includes(name)) {
      sfx.wrong();
      speak(t('g4.no'));
      return;
    }
    left = left.filter((w) => w !== name);
    showList();
    if (left.length) {
      sfx.pop();
      return;
    }
    live = false;
    served++;
    queue.shift();
    hud();
    sfx.right();
    speak(t('g4.thanks'));
    g.later(1, () => (queue.length ? call() : ask()));
  }

  // The question that matters: what does the port charge?
  function ask() {
    g.setOpen(true);
    const o = document.createElement('div');
    o.className = 'overlay';
    render(o, `<div class="card"><h2>${t('g4.t5')}</h2><p>${t('g4.ask')}</p><div class="choices">${['a1', 'a2', 'a3'].map((a) => `<button class="btn" data-a="${a}">${t(`g4.${a}`)}</button>`).join('')}</div><p class="feedback" aria-live="polite"></p></div>`);
    g.panel.appendChild(o);
    o.querySelectorAll('button').forEach((b) =>
      b.addEventListener('click', () => {
        if (b.dataset.a !== 'a3') {
          sfx.wrong();
          b.disabled = true;
          o.querySelector('.feedback').textContent = t('g4.awrong');
          o.querySelector('button:not([disabled])').focus();
          return;
        }
        o.remove();
        sfx.chime();
        g.card(t('g4.win.title'), [t('g4.win')], t('g.go'), onWin);
      }),
    );
    g.say(t('g4.ask'));
    o.querySelector('button').focus({ preventScroll: true });
  }

  g.$$('[data-good]').forEach((b) => b.addEventListener('click', () => give(b.dataset.good)));
  g.keys((e) => {
    const n = Number(e.key);
    if (n >= 1 && n <= NAMES.length) give(NAMES[n - 1]);
  });
  g.tick((dt) => {
    if (!live) return;
    patience -= dt;
    g.$('.patience span').style.width = `${Math.max(0, (patience / max) * 100)}%`;
    if (patience > 0) return;
    live = false;
    speak(t('g4.late'));
    queue.push(queue.shift());
    g.later(1.4, call);
  });
  hud();
  return g.stop;
}
