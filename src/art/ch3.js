import { C, scene, layer, sky, sun, rays, land, canopy, wave, foam, cloud, birds, palm, figure, hut, istana, ship } from './kit.js';
import { todak, trunk, sampan, block, train } from './props.js';

const morning = () => sky([[0, C.skyTop], [0.6, C.skyMid], [1, C.cream]]);

export function village() {
  return scene(
    'A peaceful fishing village. Stilt houses stand by a calm sea and children play on the sand.',
    layer('l-sky', morning()) +
      layer('l-back', sun(600, 110, 36, C.white, C.goldL) + cloud(220, 90, 1.1, C.cream, 0.8) + birds([[420, 130, 1], [448, 116, 0.8]], C.tealD) + wave(290, 2, 170, C.teal)) +
      layer('l-mid', sampan(560, 316, 0.9) + sampan(690, 330, 0.7, true) + wave(326, 4, 140, C.teal, { phase: 30 }) + foam(326, 4, 140, C.cream, 0.5, 30)) +
      layer('l-front',
        land([[-120, 380], [180, 376], [420, 400], [640, 440], [920, 500]], '#E5CFA4') +
        hut(90, 392, 2, C.ink, true) + hut(230, 398, 1.7, C.ink) +
        palm(20, 400, 210, 24, C.ink, 4) + palm(330, 404, 160, 26, C.ink, 7) +
        figure({ x: 420, y: 436, s: 0.95, pose: 'raise', head: 'none', dress: 'plain' }) +
        figure({ x: 482, y: 440, s: 0.9, pose: 'raise', head: 'hair', dress: 'skirt', flip: true }) +
        figure({ x: 330, y: 440, s: 1.35, pose: 'open', head: 'bun', dress: 'skirt' }) +
        land([[-120, 474], [300, 470], [920, 520]], C.ink)),
  );
}

export function attack() {
  return scene(
    'A swarm of swordfish leaps out of the waves towards the beach. People run away.',
    layer('l-sky', sky([[0, C.tealD], [0.5, C.red], [1, C.gold]])) +
      layer('l-back', rays(620, 300, 22, 700, C.goldL, 0.16) + wave(290, 8, 180, C.teal)) +
      layer('l-mid',
        wave(330, 16, 190, C.tealD, { phase: 50 }) + foam(330, 16, 190, C.cream, 0.6, 50) +
        todak(540, 116, 0.8, -28) + todak(660, 196, 0.9, -18) + todak(420, 196, 1.15, -14) + todak(560, 270, 1.3, -20) + todak(690, 90, 0.6, -30)) +
      layer('l-front',
        land([[-120, 404], [160, 408], [360, 430], [560, 480], [700, 540]], '#E5CFA4') +
        figure({ x: 250, y: 440, s: 1.5, pose: 'raise', flip: true }) +
        figure({ x: 160, y: 432, s: 1.35, pose: 'open', head: 'bun', dress: 'skirt', flip: true }) +
        figure({ x: 80, y: 434, s: 1, pose: 'raise', head: 'none', dress: 'plain', flip: true }) +
        todak(330, 330, 1.2, -34) +
        land([[-120, 474], [300, 482], [600, 540]], C.ink)),
  );
}

export function legWall() {
  const men = [250, 306, 362, 418, 474].map((x, i) => figure({ x, y: 434 + (i % 2) * 4, s: 1.6, pose: 'open' })).join('');
  return scene(
    'The king orders his men to stand in a row on the beach as a wall. Swordfish fly at them.',
    layer('l-sky', sky([[0, C.tealD], [0.55, C.redD], [1, C.gold]])) +
      layer('l-back', wave(300, 10, 180, C.teal) + todak(690, 150, 0.9, -10) + todak(640, 230, 0.8, -14)) +
      layer('l-mid', wave(346, 14, 190, C.tealD, { phase: 70 }) + foam(346, 14, 190, C.cream, 0.55, 70)) +
      layer('l-front',
        land([[-120, 420], [300, 424], [560, 440], [920, 510]], '#E5CFA4') +
        men +
        todak(530, 366, 1.1, -4) + todak(552, 412, 1.1, 2) +
        `<path d="M20,440 L120,440 L120,418 L20,418 Z" fill="${C.redD}" stroke="${C.gold}" stroke-width="3"/>` +
        figure({ x: 72, y: 420, s: 1.75, pose: 'point', crown: true, cape: true }) +
        land([[-120, 474], [400, 478], [920, 520]], C.ink)),
  );
}

export function boyIdea() {
  return scene(
    'A small boy points at a banana grove while the king and his men listen.',
    layer('l-sky', sky([[0, C.skyTop], [0.5, C.goldL], [1, C.cream]])) +
      layer('l-back', sun(420, 180, 60, C.white, C.goldL, 2.4) + canopy(340, 40, 26, C.tealD, 9)) +
      layer('l-mid',
        [610, 660, 716, 764].map((x, i) => trunk(x, 410, 150 + (i % 2) * 24, 30) +
          [-70, -35, 35, 70].map((a) => `<path d="M${x},${262 - (i % 2) * 24} q${a * 0.5},-50 ${a},-8 q${-a * 0.4},-14 ${-a},8 Z" fill="#5d7a38" stroke="${C.ink}" stroke-width="2"/>`).join('')).join('')) +
      layer('l-front',
        land([[-120, 430], [400, 422], [920, 420]], C.ink) +
        figure({ x: 380, y: 430, s: 1.35, pose: 'point', head: 'none', dress: 'plain' }) +
        figure({ x: 190, y: 436, s: 2.1, pose: 'open', crown: true, cape: true }) +
        figure({ x: 76, y: 440, s: 1.8, pose: 'spear' })),
  );
}

export function stuck() {
  return scene(
    'A wall of banana trunks along the beach. Swordfish hang by their noses from the trunks. The village cheers.',
    layer('l-sky', sky([[0, C.gold], [0.6, C.goldL], [1, C.cream]])) +
      layer('l-back', rays(400, 260, 24, 700, C.white, 0.22) + wave(300, 4, 170, C.teal)) +
      layer('l-mid', wave(340, 6, 150, C.tealD, { phase: 20 }) + foam(340, 6, 150, C.cream, 0.5, 20)) +
      layer('l-front',
        land([[-120, 410], [400, 420], [920, 450]], '#E5CFA4') +
        [400, 446, 492, 538, 584, 630].map((x, i) => trunk(x, 436 + i * 2, 150, 34)).join('') +
        todak(618, 334, 1, -4) + todak(570, 372, 0.95, 6) + todak(638, 392, 0.95, 2) + todak(524, 316, 0.9, -10) +
        figure({ x: 300, y: 446, s: 1.7, pose: 'raise' }) +
        figure({ x: 214, y: 450, s: 1.5, pose: 'raise', head: 'bun', dress: 'skirt' }) +
        figure({ x: 140, y: 448, s: 1.15, pose: 'raise', head: 'none', dress: 'plain' }) +
        figure({ x: 64, y: 452, s: 1.6, pose: 'raise', flip: true }) +
        land([[-120, 480], [400, 474], [920, 486]], C.ink)),
  );
}

export function whispers() {
  return scene(
    'At night in the palace, two advisers whisper to the worried king.',
    layer('l-sky', sky([[0, '#0b1212'], [0.6, C.tealD], [1, C.redD]])) +
      layer('l-back', sun(400, 130, 34, C.cream, C.goldL, 2) + `<path d="M40,0 H100 V500 H40 Z M700,0 H760 V500 H700 Z" fill="${C.ink}"/><path d="M100,0 Q400,120 700,0 Z" fill="${C.ink}"/>`) +
      layer('l-mid', `<path d="M160,330 h24 v110 h-24 Z M616,330 h24 v110 h-24 Z" fill="${C.ink}"/><path d="M172,330 q-14,-20 0,-42 q14,22 0,42 Z M628,330 q-14,-20 0,-42 q14,22 0,42 Z" fill="${C.gold}"/><circle cx="172" cy="312" r="46" fill="${C.gold}" opacity=".16"/><circle cx="628" cy="312" r="46" fill="${C.gold}" opacity=".16"/>`) +
      layer('l-front',
        `<rect x="-200" y="440" width="1200" height="120" fill="${C.ink}"/>` +
        figure({ x: 400, y: 470, s: 2.7, pose: 'stand', crown: true, cape: true, fill: '#2f1512' }) +
        figure({ x: 268, y: 470, s: 2.4, pose: 'open', beard: true }) +
        figure({ x: 548, y: 470, s: 2.4, pose: 'open', flip: true })),
  );
}

export function redHill() {
  return scene(
    'A lonely hill turns deep red under the setting sun. A single small tree stands on top.',
    layer('l-sky', sky([[0, C.ink], [0.5, C.redD], [1, C.gold]])) +
      layer('l-back', sun(400, 300, 80, C.goldL, C.gold, 2.6) + birds([[250, 150, 0.9], [276, 138, 0.7]], C.ink)) +
      layer('l-mid', land([[-120, 430], [80, 390], [240, 300], [400, 250], [560, 296], [720, 388], [920, 430]], C.red) + `<path d="M396,254 L398,206 L404,206 L406,254 Z" fill="${C.ink}"/><circle cx="401" cy="192" r="26" fill="${C.ink}"/><circle cx="382" cy="204" r="16" fill="${C.ink}"/><circle cx="420" cy="203" r="16" fill="${C.ink}"/>`) +
      layer('l-front', canopy(440, 24, 24, C.ink, 7) + hut(130, 424, 1, C.ink, true) + hut(660, 424, 1.1, C.ink)),
  );
}

export function redhillToday() {
  return scene(
    'Redhill today: tall blocks of flats and an MRT train passing by.',
    layer('l-sky', morning()) +
      layer('l-back', cloud(200, 80, 1.1, C.cream, 0.8) + cloud(600, 60, 1, C.cream, 0.7) + land([[-120, 330], [140, 286], [340, 300], [560, 280], [920, 330]], C.red, 'opacity=".75"')) +
      layer('l-mid', block(80, 400, 96, 250, { seed: 2 }) + block(196, 400, 110, 200, { seed: 5, band: C.teal }) + block(470, 400, 100, 270, { seed: 8 }) + block(590, 400, 120, 210, { seed: 3, band: C.gold })) +
      layer('l-front',
        canopy(392, 20, 20, C.tealD, 13) + train(400, 390, 1) +
        `<rect x="-200" y="476" width="1200" height="100" fill="${C.ink}"/>`),
  );
}
