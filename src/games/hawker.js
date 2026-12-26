// Mini-game: Hawker Match. Pair each dish's picture with its name. No timer.
import { C, scene, sky } from '../art/kit.js';
import { DISHES, stall } from '../art/props.js';
import { t } from '../core/i18n.js';
import { sfx } from '../core/sfx.js';
import { render } from '../ui/dom.js';
import { openGame } from './shell.js';

const KEYS = Object.keys(DISHES);

const art = () =>
  scene(
    t('g7.scene'),
    sky([[0, '#0b1a1c'], [1, C.tealD]]) +
      stall(150, 420, 2) + stall(400, 420, 2, C.teal) + stall(650, 420, 2, C.gold) +
      `<rect x="-200" y="418" width="1200" height="160" fill="${C.ink}"/>`,
  );

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function hawkerGame(stage, { onWin, reduced = false }) {
  const cards = shuffle(KEYS.flatMap((dish) => [{ dish, pic: true }, { dish, pic: false }]));
  let up = [];
  let found = 0;
  let busy = false;

  const g = openGame(stage, {
    cls: 'g-hawker',
    key: 'g7',
    art: art(),
    reduced,
    hud: `<div class="tiles">${cards.map((_, i) => `<button class="tile" data-tile="${i}"></button>`).join('')}</div>`,
    controls: '<span class="chip" data-found></span><p class="dish" data-dish></p>',
    onStart: () => g.$('[data-tile]').focus({ preventScroll: true }),
  });
  const tiles = g.$$('[data-tile]');

  function face(i, open) {
    const { dish, pic } = cards[i];
    const name = t(`g7.${dish}`);
    tiles[i].classList.toggle('open', open);
    if (open) render(tiles[i], pic ? DISHES[dish] : `<span>${name}</span>`);
    else tiles[i].textContent = '?';
    tiles[i].setAttribute('aria-label', open ? t(pic ? 'g7.pic' : 'g7.name', { dish: name }) : t('g7.card', { n: i + 1 }));
  }

  function hud() {
    g.$('[data-found]').textContent = t('g7.found', { n: found, total: KEYS.length });
  }

  function note(text) {
    g.$('[data-dish]').textContent = text;
  }

  function flip(i) {
    if (busy || up.includes(i) || tiles[i].classList.contains('done')) return;
    face(i, true);
    sfx.pop();
    up.push(i);
    g.say(tiles[i].getAttribute('aria-label'));
    if (up.length < 2) return;
    const [a, b] = up;
    if (cards[a].dish === cards[b].dish) {
      up = [];
      found++;
      [a, b].forEach((k) => tiles[k].classList.add('done'));
      sfx.right();
      hud();
      const about = t(`g7.${cards[a].dish}.d`);
      note(about);
      g.say(about);
      if (found === KEYS.length) {
        g.later(2.2, () => {
          sfx.chime();
          g.card(t('g7.win.title'), [t('g7.win')], t('g.go'), onWin);
        });
      }
      return;
    }
    busy = true;
    note(t('g7.no'));
    g.later(reduced ? 2 : 1.2, () => {
      face(a, false);
      face(b, false);
      up = [];
      busy = false;
      g.say(t('g7.no'));
    });
  }

  tiles.forEach((b, i) => {
    face(i, false);
    b.addEventListener('click', () => flip(i));
  });
  hud();
  return g.stop;
}
