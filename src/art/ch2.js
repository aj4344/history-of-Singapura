import { C, scene, layer, sky, sun, rays, land, canopy, wave, foam, cloud, birds, palm, grass, stars, figure, ship, istana, hut } from './kit.js';
import { boulder, fishTrap, spirit, tallship, block } from './props.js';

const night = () => sky([[0, '#0b1a1c'], [0.6, C.tealD], [1, C.teal]]);
const day = () => sky([[0, C.skyTop], [0.6, C.skyMid], [1, C.cream]]);

export function river() {
  return scene(
    'A moonlit river. Badang kneels on the bank beside his bamboo fish trap.',
    layer('l-sky', night() + stars(60, 4)) +
      layer('l-back', sun(600, 110, 38, C.cream, C.goldL, 2.4) + canopy(290, 50, 28, '#0a2726', 8)) +
      layer('l-mid',
        wave(318, 3, 150, C.teal) +
        `<path d="M560,330 h90 M540,350 h120 M575,372 h64" stroke="${C.goldL}" stroke-width="4" stroke-linecap="round" opacity=".55"/>` +
        palm(720, 330, 200, -34, C.ink, 5)) +
      layer('l-front',
        land([[-120, 372], [80, 366], [240, 384], [360, 430], [470, 520]], C.ink) +
        figure({ x: 190, y: 378, s: 1.55, pose: 'open', head: 'hair', dress: 'plain' }) +
        fishTrap(330, 398, 1.15) +
        `<path d="M300,440 q12,-8 24,0 M340,452 q10,-7 20,0" stroke="${C.cream}" stroke-width="3" fill="none" opacity=".5"/>` +
        grass(-60, 250, 384, 26, C.ink, 4, 7)),
  );
}

export function spiritScene() {
  return scene(
    'A river spirit with fiery eyes and a long beard rises from the water. Badang holds it by the beard.',
    layer('l-sky', night() + stars(50, 9)) +
      layer('l-back', rays(520, 280, 18, 640, C.tealL, 0.14) + canopy(300, 46, 26, '#0a2726', 12)) +
      layer('l-mid',
        wave(330, 4, 150, C.teal) +
        spirit(520, 392, 1.7) +
        `<g fill="none" stroke="${C.cream}" stroke-width="3" opacity=".6"><ellipse cx="520" cy="396" rx="110" ry="12"/><ellipse cx="520" cy="398" rx="165" ry="19" opacity=".5"/></g>`) +
      layer('l-front',
        land([[-120, 400], [120, 392], [280, 410], [390, 450], [480, 530]], C.ink) +
        figure({ x: 270, y: 412, s: 2, pose: 'point', head: 'hair', dress: 'plain' }) +
        `<path d="M344,256 Q430,262 512,318" stroke="${C.cream}" stroke-width="5" fill="none" opacity=".9"/>` +
        grass(-60, 230, 408, 28, C.ink, 14, 7)),
  );
}

export function court() {
  return scene(
    'At the palace on the hill, Badang bows before the king of Singapura, who wears a gold crown.',
    layer('l-sky', sky([[0, C.red], [0.55, C.gold], [1, C.goldL]])) +
      layer('l-back', sun(400, 220, 90, C.cream, C.goldL, 2.4) + istana(400, 344, 1.75, C.redD)) +
      layer('l-mid', canopy(390, 30, 26, C.tealD, 6)) +
      layer('l-front',
        land([[-120, 440], [300, 432], [920, 440]], C.ink) +
        `<path d="M520,440 h190 v-22 h-190 Z" fill="${C.redD}" stroke="${C.gold}" stroke-width="3"/>` +
        figure({ x: 620, y: 420, s: 2, pose: 'open', crown: true, cape: true, flip: true }) +
        figure({ x: 744, y: 440, s: 1.6, pose: 'spear', flip: true }) +
        figure({ x: 220, y: 440, s: 2.1, pose: 'open', head: 'tengkolok' })),
  );
}

export function challenger() {
  return scene(
    'A tall champion in a turban steps ashore from a great ship. The people of Singapura watch.',
    layer('l-sky', day()) +
      layer('l-back', sun(140, 90, 32, C.white, C.goldL) + cloud(360, 100, 1.1, C.cream, 0.8) + birds([[600, 90, 1], [630, 78, 0.8]], C.tealD) + wave(300, 2, 160, C.teal)) +
      layer('l-mid', ship({ x: 560, y: 340, s: 1.25, sail: C.gold }) + ship({ x: 220, y: 312, s: 0.4, sail: C.gold }) + wave(344, 5, 130, C.teal) + foam(344, 5, 130, C.cream, 0.5)) +
      layer('l-front',
        land([[-120, 400], [200, 408], [440, 416], [640, 440], [920, 470]], '#E5CFA4') +
        figure({ x: 470, y: 440, s: 2.3, pose: 'raise', head: 'turban', beard: true, flip: true }) +
        figure({ x: 210, y: 430, s: 1.7, pose: 'stand' }) +
        figure({ x: 130, y: 434, s: 1.45, pose: 'spear' }) +
        figure({ x: 60, y: 440, s: 1.3, pose: 'open', head: 'bun', dress: 'skirt' }) +
        land([[-120, 474], [400, 466], [920, 480]], C.ink)),
  );
}

export function theRock() {
  return scene(
    'A giant rock lies in front of the king\'s hall. The champion strains to lift it. Badang waits his turn.',
    layer('l-sky', sky([[0, C.skyTop], [0.6, C.goldL], [1, C.cream]])) +
      layer('l-back', istana(140, 330, 1.3, C.tealD) + canopy(340, 40, 26, C.tealD, 15) + rays(420, 380, 20, 600, C.white, 0.16)) +
      layer('l-mid',
        [40, 100, 160, 690, 748].map((x, i) => figure({ x, y: 404, s: 1.05 + (i % 2) * 0.1, pose: i % 2 ? 'raise' : 'stand', head: ['tengkolok', 'bun', 'songkok'][i % 3], dress: i % 3 === 1 ? 'skirt' : 'malay', flip: x > 400, fill: C.redD })).join('')) +
      layer('l-front',
        land([[-120, 432], [400, 424], [920, 434]], C.ink) +
        boulder(420, 430, 1.7, { fill: C.ink2 }) +
        figure({ x: 288, y: 432, s: 2, pose: 'open', head: 'turban', beard: true }) +
        figure({ x: 640, y: 434, s: 2.1, pose: 'stand', flip: true })),
  );
}

export function flyingRock() {
  return scene(
    'The great rock flies through the sky over the river. Far below, tiny people cheer.',
    layer('l-sky', sky([[0, C.red], [0.5, C.gold], [1, C.cream]])) +
      layer('l-back', rays(560, 190, 26, 760, C.cream, 0.26) + birds([[180, 120, 1], [212, 104, 0.9], [150, 150, 0.8]], C.ink)) +
      layer('l-mid',
        `<path d="M120,350 Q300,110 520,170" fill="none" stroke="${C.cream}" stroke-width="16" stroke-linecap="round" opacity=".35"/><path d="M150,372 Q330,160 530,206" fill="none" stroke="${C.cream}" stroke-width="8" stroke-linecap="round" opacity=".35"/>` +
        `<g transform="rotate(24 560 190)">${boulder(560, 250, 1.35)}</g>` +
        land([[-120, 380], [60, 330], [160, 340], [300, 400], [420, 430]], C.tealD) +
        istana(70, 334, 0.6, C.ink)) +
      layer('l-front',
        wave(424, 5, 130, C.teal) + foam(424, 5, 130, C.cream, 0.5) +
        land([[-120, 420], [120, 408], [260, 440], [380, 520]], C.ink) +
        figure({ x: 130, y: 412, s: 1.1, pose: 'raise' }) +
        figure({ x: 190, y: 424, s: 0.8, pose: 'raise', flip: true }) +
        figure({ x: 60, y: 414, s: 0.8, pose: 'raise', head: 'bun', dress: 'skirt' })),
  );
}

export function riverMouth() {
  return scene(
    'A great boulder covered in strange writing stands at the mouth of the Singapore River. Two men study it.',
    layer('l-sky', day()) +
      layer('l-back', cloud(180, 90, 1, C.cream, 0.8) + cloud(620, 70, 1.2, C.cream, 0.7) + wave(292, 2, 160, C.teal) + tallship(650, 304, 0.55) + `<path d="M-100,296 Q20,262 160,296 Z" fill="${C.tealD}" opacity=".8"/>`) +
      layer('l-mid', wave(330, 4, 140, C.teal, { phase: 40 }) + foam(330, 4, 140, C.cream, 0.4, 40)) +
      layer('l-front',
        land([[-120, 420], [160, 400], [420, 396], [600, 420], [760, 480], [920, 540]], C.ink) +
        boulder(400, 404, 2.5, { fill: C.ink2, marks: true }) +
        figure({ x: 200, y: 410, s: 1.6, pose: 'point', head: 'tophat', dress: 'coat' }) +
        figure({ x: 596, y: 424, s: 1.5, pose: 'open', flip: true }) +
        grass(-60, 160, 420, 24, C.ink, 6, 7)),
  );
}

export function museum() {
  return scene(
    'A broken piece of the stone stands lit up in a museum. A family looks at the unread writing.',
    layer('l-sky', sky([[0, C.ink], [1, C.tealD]])) +
      layer('l-back', `<path d="M400,-20 L230,420 H570 Z" fill="${C.goldL}" opacity=".2"/><path d="M60,60 h130 v90 H60 Z M610,60 h130 v90 H610 Z" fill="${C.ink2}" stroke="${C.gold}" stroke-width="4"/>` + ship({ x: 125, y: 128, s: 0.32, sail: C.red }) + hut(675, 136, 1, C.gold)) +
      layer('l-mid',
        `<path d="M300,420 V332 H500 V420 Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="4"/><path d="M318,346 h164" stroke="${C.gold}" stroke-width="4"/>` +
        `<path d="M322,332 L336,214 L392,190 L462,208 L480,332 Z" fill="${C.ink2}" stroke="${C.goldL}" stroke-width="3" stroke-linejoin="round"/>` +
        `<path d="M348,236 q5,-5 9,0 t9,2 M382,224 q5,-6 9,0 t9,1 M418,228 q5,-5 9,0 t8,2 M346,258 q5,-5 9,0 t9,2 M380,250 q5,-6 9,0 t9,1 M416,252 q5,-5 9,0 t9,2 M344,282 q5,-5 9,0 t9,2 M378,276 q5,-6 9,0 t9,1 M416,278 q5,-5 9,0 t10,2 M344,306 q5,-5 9,0 t9,2 M380,302 q5,-6 9,0 t9,1 M418,304 q5,-5 9,0 t10,2" fill="none" stroke="${C.goldL}" stroke-width="3" stroke-linecap="round"/>`) +
      layer('l-front',
        `<rect x="-200" y="420" width="1200" height="140" fill="${C.ink}"/>` +
        figure({ x: 200, y: 452, s: 1.9, pose: 'point', head: 'hair', dress: 'skirt', fill: C.redD }) +
        figure({ x: 262, y: 456, s: 1.15, pose: 'raise', head: 'none', dress: 'plain', fill: C.gold }) +
        figure({ x: 590, y: 454, s: 2, pose: 'stand', head: 'none', dress: 'plain', flip: true, fill: C.teal })),
  );
}
