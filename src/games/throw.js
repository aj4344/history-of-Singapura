// Mini-game: The Great Throw. A swinging power meter; stop it in the gold zone
// three times to lift and throw the rock. Every miss widens the zone, so it
// can always be finished.
import gsap from 'gsap';
import { C, scene, layer, sky, rays, land, canopy, istana, figure } from '../art/kit.js';
import { boulder } from '../art/props.js';
import { t } from '../core/i18n.js';
import { sfx } from '../core/sfx.js';
import { render, svgNodes } from '../ui/dom.js';
import { openGame } from './shell.js';

const POSES = ['open', 'open', 'raise', 'raise'];
const badang = (pose) => figure({ x: 330, y: 414, s: 2, pose, head: 'tengkolok' });

const art = () =>
  scene(
    t('g2.scene'),
    layer('l-sky', sky([[0, C.skyTop], [0.6, C.goldL], [1, C.cream]])) +
      rays(400, 330, 22, 700, C.white, 0.16) +
      canopy(340, 34, 26, C.tealD, 15) +
      istana(120, 340, 1.2, C.tealD) +
      [560, 616, 672, 728].map((x, i) => figure({ x, y: 400, s: 1.15, fill: C.redD, flip: true, pose: i % 2 ? 'raise' : 'stand', head: ['turban', 'bun', 'songkok', 'tengkolok'][i], dress: i === 1 ? 'skirt' : 'malay' })).join('') +
      land([[-120, 416], [400, 408], [920, 416]], C.ink) +
      `<g data-man>${badang('open')}</g><g data-rock>${boulder(424, 412, 1, { fill: C.ink2 })}</g>`,
  );

export function throwGame(stage, { onWin, reduced = false }) {
  let step = 0;
  let zone = 0.26;
  let centre = 0.5;
  let clock = 0;
  let mark = 0;
  let live = false;

  const g = openGame(stage, {
    cls: 'g-throw',
    key: 'g2',
    art: art(),
    reduced,
    hud: `<p class="goal" data-goal></p>
      <div class="power" aria-hidden="true"><span class="power-zone"></span><span class="power-mark"></span></div>`,
    controls: `<span class="hint hide-sm">${t('g2.hint')}</span><button class="btn btn-red" data-act>${t('g2.b1')}</button>`,
    onStart: () => setStep(0),
  });
  const act = g.$('[data-act]');
  const rock = g.$('[data-rock]');

  function placeZone() {
    centre = zone >= 1 ? 0.5 : zone / 2 + Math.random() * (1 - zone);
    const el = g.$('.power-zone');
    el.style.left = `${(centre - zone / 2) * 100}%`;
    el.style.width = `${zone * 100}%`;
  }

  function setStep(n) {
    step = n;
    live = true;
    act.disabled = false;
    act.textContent = t(`g2.b${n + 1}`);
    g.$('[data-goal]').textContent = t(`g2.s${n + 1}`);
    g.say(t(`g2.s${n + 1}`));
    placeZone();
    act.focus({ preventScroll: true });
  }

  function pose(n) {
    g.$('[data-man]').replaceChildren(...svgNodes(badang(POSES[n])));
  }

  function press() {
    if (!live) return;
    if (Math.abs(mark - centre) > zone / 2) {
      zone = Math.min(1, zone + 0.1);
      sfx.wrong();
      g.$('[data-goal]').textContent = t('g2.miss');
      g.say(t('g2.miss'));
      if (!reduced) g.keep(gsap.fromTo(rock, { x: -5 }, { x: 0, duration: 0.4, ease: 'elastic.out(2,0.3)' }));
      placeZone();
      return;
    }
    live = false;
    act.disabled = true;
    zone = Math.max(0.2, zone - 0.03);
    if (step < 2) {
      sfx.right();
      pose(step + 1);
      const to = step === 0 ? { x: -10, y: -90 } : { x: -44, y: -222 };
      g.keep(gsap.to(rock, { ...to, duration: reduced ? 0.01 : 0.6, ease: 'power2.out' }));
      g.later(reduced ? 0.1 : 0.7, () => setStep(step + 1));
    } else {
      sfx.wave();
      g.keep(gsap.to(rock, { x: 420, y: -440, rotation: 200, svgOrigin: '424 366', scale: 0.4, duration: reduced ? 0.01 : 1.2, ease: 'power1.out' }));
      g.later(reduced ? 0.1 : 1.1, sfx.thunder);
      g.later(reduced ? 0.2 : 1.4, () => {
        sfx.chime();
        g.say(t('g2.win'));
        g.card(t('g2.win.title'), [t('g2.win')], t('g.go'), onWin);
      });
    }
  }

  act.addEventListener('click', press);
  g.panel.addEventListener('pointerdown', (e) => {
    if (!e.target.closest('.overlay')) press();
  });
  g.keys((e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      press();
    }
  });
  g.tick((dt) => {
    if (!live) return;
    clock += dt * (reduced ? 1.3 : 2 + step * 0.45);
    mark = 0.5 + 0.5 * Math.sin(clock);
    g.$('.power-mark').style.left = `${mark * 100}%`;
  });
  return g.stop;
}
