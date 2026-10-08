import {
  C, scene, layer, sky, sun, rays, land, canopy, wave, foam, cloud, birds, palm, grass,
  rain, lightning, figure, ship, crown, beast, istana, hut, skyline,
} from './kit.js';

export function titleArt() {
  return scene(
    'A lion stands on a rock in front of a setting sun, above the sea. A ship sails past.',
    layer('l-sky', sky([[0, C.tealD], [0.45, C.red], [0.8, C.gold], [1, C.goldL]])) +
      layer('l-back',
        rays(400, 250, 18, 700, C.goldL, 0.1) +
        sun(400, 250, 95, C.goldL, C.gold, 2.6) +
        skyline(600, 334, C.tealD, 0.35) +
        birds([[250, 150, 1], [280, 135, 0.8], [520, 120, 0.9], [545, 135, 0.7]], C.ink),
      ) +
      layer('l-mid',
        wave(332, 3, 160, C.tealD) +
        land([[-120, 334], [20, 300], [120, 290], [200, 320], [240, 334]], C.ink) +
        palm(70, 300, 110, 14, C.ink, 4) +
        palm(130, 296, 90, -10, C.ink, 8) +
        ship({ x: 650, y: 360, s: 0.55, sail: C.redD, hull: C.ink }),
      ) +
      layer('l-front',
        wave(372, 6, 130, C.teal, { extra: 'opacity=".9"' }) +
        foam(372, 6, 130, C.goldL, 0.35) +
        wave(410, 8, 170, C.tealD, { phase: 40 }) +
        `<path d="M276,420 Q290,352 360,344 Q446,336 492,362 Q526,384 530,420 Z" fill="${C.ink}"/>` +
        beast({ x: 405, y: 352, s: 0.82, silhouette: C.ink, eyes: false }) +
        land([[-120, 470], [200, 450], [400, 440], [600, 452], [920, 445]], C.ink),
      ),
  );
}

export function bintan() {
  return scene(
    'Dusk on Bintan island. Prince Sang Nila Utama, wearing a gold crown, walks along a ridge with his hunters.',
    layer('l-sky', sky([[0, C.tealD], [0.5, C.red], [0.82, C.gold], [1, C.goldL]])) +
      layer('l-back',
        sun(560, 292, 58, C.goldL, C.gold) +
        birds([[300, 110, 1], [328, 96, 0.8], [352, 118, 0.7]], C.ink) +
        land([[-120, 330], [60, 292], [220, 318], [380, 284], [560, 312], [720, 276], [920, 300]], C.redD, 'opacity=".6"'),
      ) +
      layer('l-mid',
        canopy(372, 42, 22, C.tealD, 5) +
        palm(130, 380, 150, -22, C.tealD, 2) +
        palm(690, 372, 170, 26, C.tealD, 4),
      ) +
      layer('l-front',
        land([[-120, 440], [100, 420], [300, 412], [500, 418], [700, 430], [920, 420]], C.ink) +
        figure({ x: 290, y: 418, s: 1.15, pose: 'spear', crown: true, cape: true }) +
        figure({ x: 372, y: 416, s: 1.02, pose: 'spear' }) +
        figure({ x: 436, y: 418, s: 0.96, pose: 'spear' }) +
        palm(30, 440, 230, 34, C.ink, 9) +
        grass(-60, 900, 442, 28, C.ink, 3, 7),
      ),
  );
}

export function rockView() {
  const sparkle = (x, y, s) =>
    `<path d="M${x},${y - 8 * s} L${x + 2 * s},${y - 2 * s} L${x + 8 * s},${y} L${x + 2 * s},${y + 2 * s} L${x},${y + 8 * s} L${x - 2 * s},${y + 2 * s} L${x - 8 * s},${y} L${x - 2 * s},${y - 2 * s} Z" fill="${C.white}"/>`;
  return scene(
    'From a great rock on a hilltop, the prince points across the sea at a distant island with a shining white beach.',
    layer('l-sky', sky([[0, C.skyTop], [0.55, C.skyMid], [0.86, C.goldL], [1, C.cream]])) +
      layer('l-back',
        sun(650, 140, 38, C.white, C.goldL) +
        cloud(300, 90, 1.1, C.cream, 0.75) +
        cloud(720, 70, 0.8, C.cream, 0.6) +
        `<path d="M500,304 Q540,280 590,268 Q640,258 690,272 Q730,284 770,304 Z" fill="${C.tealD}"/>` +
        palm(600, 272, 30, 4, C.tealD, 3) +
        palm(660, 266, 34, -5, C.tealD, 6) +
        `<ellipse cx="636" cy="303" rx="150" ry="14" fill="${C.goldL}" opacity=".45"/>` +
        `<ellipse cx="636" cy="302" rx="120" ry="5" fill="${C.white}"/>` +
        sparkle(560, 290, 1) + sparkle(700, 286, 0.8) + sparkle(640, 280, 1.3),
      ) +
      layer('l-mid',
        wave(305, 2, 150, C.teal) +
        wave(340, 4, 170, C.tealD, { phase: 30, extra: 'opacity=".55"' }) +
        birds([[460, 200, 0.9], [490, 186, 0.7]], C.tealD),
      ) +
      layer('l-front',
        land([[-120, 330], [40, 318], [170, 340], [300, 404], [420, 470], [540, 530]], C.ink) +
        `<path d="M86,350 Q96,292 158,282 Q232,276 264,320 Q274,342 264,352 Z" fill="${C.ink}"/>` +
        figure({ x: 182, y: 286, s: 1.25, pose: 'point', crown: true, cape: true }) +
        figure({ x: 98, y: 338, s: 1.05, pose: 'stand' }) +
        palm(10, 330, 200, 30, C.ink, 5) +
        grass(-60, 150, 340, 20, C.ink, 9, 8),
      ),
  );
}

export function setSail() {
  return scene(
    'A fleet of ships with red sails crosses a calm sea under a bright sky.',
    layer('l-sky', sky([[0, C.skyTop], [0.6, C.skyMid], [1, C.cream]])) +
      layer('l-back',
        sun(170, 90, 34, C.white, C.goldL) +
        cloud(420, 110, 1.2, C.cream, 0.8) +
        cloud(680, 80, 0.9, C.cream, 0.7) +
        `<path d="M-60,300 Q0,270 80,276 Q140,284 170,300 Z" fill="${C.tealD}" opacity=".8"/>` +
        `<path d="M640,300 Q680,284 720,286 Q760,290 790,300 Z" fill="${C.tealD}" opacity=".7"/>` +
        birds([[520, 170, 1], [548, 156, 0.8]], C.tealD),
      ) +
      layer('l-mid',
        wave(300, 2, 160, C.teal) +
        ship({ x: 190, y: 322, s: 0.5, sail: C.cream }) +
        ship({ x: 660, y: 318, s: 0.4, sail: C.red }),
      ) +
      layer('l-front',
        ship({ x: 420, y: 372, s: 1, sail: C.red }) +
        wave(372, 6, 110, C.teal) +
        foam(372, 6, 110, C.cream, 0.6) +
        wave(420, 9, 150, C.tealD, { phase: 50 }) +
        foam(420, 9, 150, C.cream, 0.4, 50),
      ),
  );
}

export function storm() {
  return scene(
    'A terrible storm. Lightning strikes, rain pours, and huge waves toss the prince\'s ship.',
    layer('l-sky', sky([[0, '#0b1212'], [0.55, '#1d2b2a'], [1, '#3a4844']])) +
      layer('l-back',
        cloud(160, 70, 2.2, '#2c3b39', 0.9) +
        cloud(560, 50, 2.6, '#26302f', 0.95) +
        cloud(380, 120, 1.8, '#33423f', 0.8) +
        lightning([[640, 40], [610, 140], [646, 150], [596, 290]]) +
        wave(300, 18, 190, '#163432'),
      ) +
      layer('l-mid',
        ship({ x: 400, y: 352, s: 1.05, sail: C.redD, tilt: -14 }) +
        rain(C.cream, 0.28),
      ) +
      layer('l-front',
        wave(360, 26, 220, C.tealD, { phase: 60 }) +
        foam(360, 26, 220, C.cream, 0.55, 60) +
        wave(430, 34, 260, '#0a2423', { phase: 120 }) +
        foam(430, 34, 260, C.cream, 0.45, 120),
      ),
  );
}

export function calm() {
  const sparkles = [[250, 400], [350, 430], [300, 470], [270, 450], [340, 395]]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="${C.white}" opacity=".8"/>`)
    .join('');
  return scene(
    'A golden dawn over a calm sea. Under the water, the prince\'s crown sinks, glowing, as ripples spread on the surface.',
    layer('l-sky', sky([[0, C.gold], [0.5, C.goldL], [1, C.cream]])) +
      layer('l-back',
        rays(420, 300, 22, 700, C.white, 0.22) +
        sun(420, 300, 52, C.white, C.goldL) +
        birds([[200, 140, 1], [228, 126, 0.8], [600, 160, 0.9]], C.redD),
      ) +
      layer('l-mid',
        wave(300, 2, 180, C.teal) +
        ship({ x: 640, y: 312, s: 0.55, sail: C.red }) +
        `<g fill="none" stroke="${C.cream}" stroke-width="3" opacity=".85"><ellipse cx="300" cy="372" rx="50" ry="7"/><ellipse cx="300" cy="372" rx="95" ry="13" opacity=".6"/><ellipse cx="300" cy="372" rx="145" ry="19" opacity=".35"/></g>`,
      ) +
      layer('l-front',
        crown(300, 438, 1.1) +
        `<rect x="-200" y="378" width="1200" height="200" fill="${C.teal}" opacity=".42"/>` +
        sparkles,
      ),
  );
}

export function beastScene() {
  return scene(
    'At a river mouth, a strange beast with a red body, black head and white breast stands in tall grass. The prince\'s party watches from the shore.',
    layer('l-sky', sky([[0, C.skyTop], [0.6, C.goldL], [1, C.cream]])) +
      layer('l-back',
        sun(620, 160, 40, C.white, C.goldL) +
        canopy(300, 60, 26, C.tealD, 11) +
        palm(80, 300, 160, -18, C.tealD, 3) +
        palm(760, 296, 180, 20, C.tealD, 12),
      ) +
      layer('l-mid',
        land([[-120, 380], [100, 372], [300, 384], [520, 376], [920, 388]], '#E5CFA4') +
        grass(330, 760, 392, 70, C.teal, 21, 6) +
        figure({ x: 110, y: 388, s: 0.92, pose: 'point', crown: true, cape: true }) +
        figure({ x: 60, y: 390, s: 0.86, pose: 'stand' }) +
        figure({ x: 18, y: 392, s: 0.84, pose: 'spear' }),
      ) +
      layer('l-front',
        beast({ x: 530, y: 440, s: 1.15 }) +
        grass(380, 820, 452, 56, C.tealD, 33, 5) +
        land([[-120, 470], [200, 460], [500, 468], [920, 458]], C.ink) +
        grass(-60, 360, 470, 30, C.ink, 5, 7),
      ),
  );
}

export function naming(pose) {
  return scene(
    pose === 'raise'
      ? 'The prince raises his hand and proclaims the island Singapura, with the sun blazing behind him.'
      : 'Before a blazing sunset, the minister Demang Lebar Daun speaks to the prince.',
    layer('l-sky', sky([[0, C.red], [0.6, C.gold], [1, C.goldL]])) +
      layer('l-back',
        rays(400, 270, 20, 700, C.goldL, 0.2) +
        sun(400, 270, 120, C.cream, C.goldL, 2.2) +
        `<path d="M330,330 Q360,300 400,298 Q440,298 470,330 Z" fill="${C.ink}" opacity=".9"/>` +
        beast({ x: 404, y: 302, s: 0.28, silhouette: C.ink, eyes: false }),
      ) +
      layer('l-mid', canopy(420, 40, 28, C.redD, 17, 'opacity=".9"')) +
      layer('l-front',
        figure({ x: 200, y: 530, s: 3.6, pose, crown: true, cape: true }) +
        figure({ x: 640, y: 530, s: 3.3, flip: true, pose: 'open', beard: true }),
      ),
  );
}

export function port() {
  const huts = [400, 452, 506, 560, 700, 752]
    .map((x, i) => hut(x, 352 - (i % 2) * 4, 0.9, C.ink, i % 3 === 0))
    .join('');
  return scene(
    'The port of Singapura: a palace on Bukit Larangan hill, stilt houses along the shore, and trading ships in the harbour.',
    layer('l-sky', sky([[0, C.skyTop], [0.6, C.skyMid], [1, C.cream]])) +
      layer('l-back',
        sun(660, 90, 32, C.white, C.goldL) +
        cloud(480, 120, 1, C.cream, 0.75) +
        cloud(760, 160, 0.7, C.cream, 0.6) +
        land([[-120, 330], [60, 262], [190, 214], [290, 222], [400, 300], [520, 346], [920, 352]], C.tealD) +
        istana(200, 216, 0.82, C.ink) +
        palm(90, 270, 90, -8, C.ink, 14) +
        palm(320, 250, 80, 10, C.ink, 15) +
        birds([[420, 160, 1], [446, 146, 0.8], [470, 170, 0.7]], C.tealD),
      ) +
      layer('l-mid',
        huts +
        wave(356, 2, 170, C.teal) +
        ship({ x: 620, y: 384, s: 0.55, sail: C.cream }) +
        ship({ x: 760, y: 376, s: 0.4, sail: C.red, flip: true }),
      ) +
      layer('l-front',
        ship({ x: 300, y: 430, s: 0.85, sail: C.red }) +
        wave(430, 6, 130, C.teal) +
        foam(430, 6, 130, C.cream, 0.5) +
        wave(466, 8, 170, C.tealD, { phase: 40 }),
      ),
  );
}
