import { C, scene, layer, sky, sun, rays, land, canopy, cloud, birds, palm, grass, figure, hut, stars, wave } from './kit.js';
import { plane, factory, bungalow, block } from './props.js';

const soldier = (o) => figure({ head: 'helmet', dress: 'plain', ...o });
const smoke = (x, y, s, o = 0.5) => `<g fill="${C.ink}" opacity="${o}"><circle cx="${x}" cy="${y}" r="${18 * s}"/><circle cx="${x + 16 * s}" cy="${y - 28 * s}" r="${24 * s}"/><circle cx="${x + 2 * s}" cy="${y - 62 * s}" r="${30 * s}"/><circle cx="${x + 30 * s}" cy="${y - 98 * s}" r="${38 * s}"/></g>`;

export function warComes() {
  return scene(
    'Warplanes fly over the city under a dark red sky. Smoke rises from the harbour.',
    layer('l-sky', sky([[0, '#1a1412'], [0.55, C.redD], [1, C.gold]])) +
      layer('l-back', plane(180, 110, 1.1) + plane(290, 80, 0.9) + plane(400, 120, 1) + plane(520, 86, 0.8) + smoke(620, 330, 1.3, 0.55) + smoke(150, 340, 0.9, 0.45)) +
      layer('l-mid', wave(338, 2, 160, C.redD) + [[60, 90], [130, 60], [200, 110], [290, 74], [360, 96], [440, 64], [510, 120], [600, 70], [680, 100]].map(([x, h]) => `<rect x="${x}" y="${392 - h}" width="60" height="${h + 20}" fill="${C.ink2}"/><path d="M${x - 5},${392 - h} l35,-22 l35,22 Z" fill="${C.ink2}"/>`).join('')) +
      layer('l-front',
        `<rect x="-200" y="404" width="1200" height="170" fill="${C.ink}"/>` +
        figure({ x: 380, y: 470, s: 1.8, pose: 'point', head: 'hair', dress: 'skirt', fill: C.redD, flip: true }) +
        figure({ x: 440, y: 474, s: 1.05, pose: 'stand', head: 'none', dress: 'plain', fill: C.gold, flip: true }) +
        figure({ x: 540, y: 470, s: 1.7, pose: 'open', head: 'songkok', dress: 'malay', fill: C.tealL, flip: true })),
  );
}

export function regiment() {
  return scene(
    'Soldiers of the Malay Regiment stand guard in a line on a green ridge at dawn.',
    layer('l-sky', sky([[0, C.tealD], [0.6, C.gold], [1, C.goldL]])) +
      layer('l-back', sun(600, 270, 56, C.cream, C.goldL) + land([[-120, 350], [140, 300], [380, 320], [620, 290], [920, 340]], C.tealD) + birds([[260, 120, 1], [288, 106, 0.8]], C.ink)) +
      layer('l-mid', canopy(388, 26, 24, '#143f2f', 6) + palm(720, 390, 170, -24, C.ink, 5)) +
      layer('l-front',
        land([[-120, 440], [160, 410], [420, 404], [660, 418], [920, 450]], C.ink) +
        [130, 236, 342, 448, 554].map((x, i) => soldier({ x, y: 416 - (i % 3) * 3, s: 1.75, pose: i % 2 ? 'stand' : 'rifle' })).join('') +
        grass(-60, 860, 440, 34, C.ink, 5, 7)),
  );
}

export function opiumHill() {
  return scene(
    'Bukit Chandu: a house on a wooded hill, with a factory at its foot. A young officer looks out.',
    layer('l-sky', sky([[0, C.skyTop], [0.6, C.skyMid], [1, C.goldL]])) +
      layer('l-back', cloud(180, 80, 1.1, C.cream, 0.7) + cloud(690, 110, 0.9, C.cream, 0.6) + land([[-120, 400], [160, 350], [330, 250], [480, 214], [630, 250], [780, 340], [920, 390]], C.tealD) + bungalow(480, 224, 0.9) + palm(400, 240, 80, -8, C.ink, 3) + palm(566, 240, 90, 10, C.ink, 9)) +
      layer('l-mid', canopy(384, 24, 22, '#143f2f', 19) + factory(650, 420, 1)) +
      layer('l-front',
        land([[-120, 440], [240, 424], [500, 440], [920, 436]], C.ink) +
        soldier({ x: 210, y: 440, s: 2.3, pose: 'point' }) + soldier({ x: 110, y: 444, s: 1.8, pose: 'rifle' })),
  );
}

export function fourAbreast() {
  let men = '';
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 4; i++) men += figure({ x: 470 + row * 100 + i * 21, y: 404 - i * 15, s: 1.3, pose: 'stand', head: 'turban', dress: 'plain', flip: true, fill: ['#5b2a20', '#4a241c', '#3b1e18', '#2f1a15'][3 - i] });
  }
  return scene(
    'From behind the grass, two soldiers watch men in turbans march up a road in rows of four.',
    layer('l-sky', sky([[0, C.skyTop], [0.6, C.goldL], [1, C.cream]])) +
      layer('l-back', sun(180, 120, 36, C.white, C.goldL) + canopy(320, 40, 26, C.tealD, 21)) +
      layer('l-mid', land([[-120, 350], [300, 344], [920, 336]], '#E5CFA4') + men) +
      layer('l-front',
        land([[-120, 400], [140, 398], [300, 420], [420, 460], [920, 480]], C.ink) +
        soldier({ x: 200, y: 446, s: 1.9, pose: 'point' }) + soldier({ x: 100, y: 446, s: 1.8, pose: 'stand' }) +
        grass(-60, 400, 440, 66, C.ink, 8, 6) + grass(400, 860, 482, 26, C.ink, 9, 8)),
  );
}

export function lastStand() {
  return scene(
    'A few soldiers hold the hilltop together at sunset as smoke drifts across the sky.',
    layer('l-sky', sky([[0, '#1a1412'], [0.5, C.redD], [1, C.gold]])) +
      layer('l-back', sun(400, 330, 100, C.goldL, C.gold, 2.6) + smoke(120, 330, 1.4, 0.4) + smoke(660, 320, 1.6, 0.4)) +
      layer('l-mid', `<g stroke="${C.ink}" stroke-width="7" stroke-linecap="round"><path d="M180,400 L172,270 M180,330 L206,300 M640,400 L652,260 M650,320 L620,290"/></g>`) +
      layer('l-front',
        land([[-120, 500], [120, 430], [300, 386], [420, 378], [560, 392], [720, 440], [920, 500]], C.ink) +
        soldier({ x: 330, y: 390, s: 1.35, pose: 'stand', flip: true }) + soldier({ x: 390, y: 384, s: 1.55, pose: 'raise' }) + soldier({ x: 452, y: 388, s: 1.4, pose: 'rifle' }) + soldier({ x: 506, y: 394, s: 1.3, pose: 'stand' }) +
        `<path d="M264,404 q22,-20 46,0 q22,-20 46,0 q22,-20 46,0 q22,-20 46,0 q22,-20 46,0 q22,-20 46,0 v26 h-276 Z" fill="${C.ink2}" stroke="${C.ink}" stroke-width="3"/>`),
  );
}

export function occupation() {
  return scene(
    'A dark, quiet street. A family walks close together past shuttered shophouses under a thin moon.',
    layer('l-sky', sky([[0, '#0b1212'], [0.7, '#1d2b2a'], [1, '#3a4844']]) + stars(30, 12)) +
      layer('l-back', `<path d="M620,70 a34,34 0 1,0 22,58 a28,28 0 1,1 -22,-58 Z" fill="${C.cream}"/>` + [0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${-10 + i * 118},420 V${220 - (i % 2) * 24} h112 V420 Z" fill="${i % 2 ? '#22312f' : '#1a2625'}" stroke="${C.ink}" stroke-width="3"/><path d="M${10 + i * 118},${254 - (i % 2) * 20} h26 v44 h-26 Z M${54 + i * 118},${254 - (i % 2) * 20} h26 v44 h-26 Z M${14 + i * 118},340 h70 v80 h-70 Z" fill="${C.ink}"/>`).join('')) +
      layer('l-front',
        `<rect x="-200" y="418" width="1200" height="150" fill="${C.ink}"/>` +
        figure({ x: 330, y: 462, s: 1.8, pose: 'open', head: 'cone', dress: 'plain', fill: '#5a6a66' }) +
        figure({ x: 392, y: 464, s: 1.05, pose: 'stand', head: 'none', dress: 'plain', fill: C.gold }) +
        figure({ x: 446, y: 462, s: 1.7, pose: 'stand', head: 'bun', dress: 'skirt', fill: '#5a6a66', flip: true })),
  );
}

export function remember() {
  const flower = (x, y) => `<path d="M${x},${y} v-20" stroke="${C.teal}" stroke-width="3"/><circle cx="${x}" cy="${y - 24}" r="7" fill="${C.red}"/><circle cx="${x}" cy="${y - 24}" r="2.6" fill="${C.goldL}"/>`;
  return scene(
    'Today, a grandfather and two children lay flowers outside the bungalow on Bukit Chandu.',
    layer('l-sky', sky([[0, C.skyTop], [0.6, C.skyMid], [1, C.cream]])) +
      layer('l-back', sun(660, 100, 34, C.white, C.goldL) + cloud(200, 90, 1.1, C.cream, 0.8) + block(20, 340, 70, 150, { seed: 4 }) + block(710, 340, 80, 130, { seed: 6, band: C.teal }) + canopy(340, 34, 24, C.tealD, 10)) +
      layer('l-mid', bungalow(430, 404, 1.9) + palm(660, 410, 200, 20, C.ink, 5)) +
      layer('l-front',
        `<rect x="-200" y="404" width="1200" height="170" fill="#2f6b45"/><rect x="-200" y="452" width="1200" height="120" fill="${C.ink}"/>` +
        figure({ x: 190, y: 470, s: 1.9, pose: 'open', head: 'songkok', dress: 'malay', fill: C.ink }) +
        figure({ x: 270, y: 470, s: 1.2, pose: 'open', head: 'hair', dress: 'skirt', fill: C.redD }) +
        figure({ x: 110, y: 470, s: 1.3, pose: 'stand', head: 'none', dress: 'plain', fill: C.teal }) +
        [330, 352, 376, 400].map((x, i) => flower(x, 458 + (i % 2) * 5)).join('')),
  );
}
