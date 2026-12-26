import { C, scene, layer, sky, sun, rays, canopy, cloud, birds, stars, figure, beast, wave, foam, skyline, land } from './kit.js';
import { merlion, sands, train, block, stall, supertree, sampan } from './props.js';

const day = () => sky([[0, C.skyTop], [0.6, C.skyMid], [1, C.cream]]);
const modern = (x, y, s, head, dress, fill, pose = 'stand', flip = false) => figure({ x, y, s, head, dress, fill, pose, flip });

export function bay() {
  return scene(
    'The Merlion spouts water into Marina Bay, with tall towers behind it.',
    layer('l-sky', sky([[0, C.teal], [0.5, C.gold], [1, C.cream]])) +
      layer('l-back', sun(250, 190, 54, C.white, C.goldL) + skyline(300, 330, C.tealD, 0.8) + skyline(-40, 330, C.tealD, 0.55) + sands(180, 330, 0.95, C.ink)) +
      layer('l-mid', wave(330, 2, 150, C.teal) + sampan(330, 372, 0.9) + `<path d="M60,360 h110 M240,400 h90 M90,430 h120" stroke="${C.goldL}" stroke-width="4" stroke-linecap="round" opacity=".5"/>`) +
      layer('l-front', `<path d="M470,430 H1000 V560 H440 Z" fill="${C.ink}"/>` + merlion(600, 432, 2) + modern(730, 446, 1.05, 'none', 'plain', C.red, 'raise', true) + modern(766, 446, 0.75, 'hair', 'skirt', C.gold, 'raise', true)),
  );
}

export function trainRide() {
  return scene(
    'An MRT train glides past blocks of flats on a raised track. People wait below.',
    layer('l-sky', day()) +
      layer('l-back', cloud(200, 70, 1.1, C.cream, 0.8) + cloud(640, 100, 0.9, C.cream, 0.7) + block(50, 380, 110, 260, { seed: 31 }) + block(190, 380, 90, 200, { seed: 32, band: C.gold }) + block(530, 380, 120, 280, { seed: 33, band: C.teal }) + block(680, 380, 90, 190, { seed: 34 })) +
      layer('l-mid', canopy(370, 22, 22, C.tealD, 4) + train(390, 330, 1.45)) +
      layer('l-front', `<rect x="-200" y="446" width="1200" height="120" fill="${C.ink}"/>` + modern(130, 474, 1.35, 'hair', 'skirt', C.red, 'raise') + modern(200, 474, 1.4, 'songkok', 'plain', C.goldL, 'stand') + modern(520, 474, 1.4, 'turban', 'plain', C.gold, 'open', true) + modern(590, 474, 0.9, 'none', 'plain', C.tealL, 'raise', true)),
  );
}

export function neighbours() {
  const lantern = (x, y, f) => `<path d="M${x},0 V${y - 24}" stroke="${C.ink}" stroke-width="2.5"/><ellipse cx="${x}" cy="${y}" rx="22" ry="26" fill="${f}" stroke="${C.ink}" stroke-width="3"/><path d="M${x},${y + 26} v16" stroke="${C.gold}" stroke-width="4"/>`;
  return scene(
    'Neighbours of different cultures share food at a long table under their block of flats.',
    layer('l-sky', sky([[0, '#e8d3ab'], [1, C.goldL]])) +
      layer('l-back', `<path d="M60,0 h54 V440 H60 Z M690,0 h54 V440 h-54 Z M374,0 h54 V440 h-54 Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="4"/>` + lantern(180, 90, C.red) + lantern(290, 70, C.gold) + lantern(500, 74, C.teal) + lantern(610, 92, C.red)) +
      layer('l-mid', [[150, 'songkok', 'malay', C.tealD, 0], [250, 'hair', 'skirt', C.redD, 0], [350, 'none', 'plain', C.ink, 0], [460, 'turban', 'plain', C.red, 1], [560, 'bun', 'skirt', C.teal, 1], [660, 'none', 'plain', C.redD, 1]].map(([x, h, d, f, fl]) => modern(x, 446, 1.95, h, d, f, 'open', Boolean(fl))).join('')) +
      layer('l-front',
        `<path d="M90,356 H710 V376 H90 Z" fill="${C.redD}" stroke="${C.ink}" stroke-width="4"/><path d="M110,376 h580 v84 h-580 Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="4"/>` +
        [170, 270, 370, 470, 570, 640].map((x, i) => `<path d="M${x - 24},340 h48 q-4,18 -24,18 q-20,0 -24,-18 Z" fill="${[C.teal, C.gold, C.red][i % 3]}" stroke="${C.ink}" stroke-width="3"/><path d="M${x - 16},340 q16,-20 32,0 Z" fill="${C.white}" stroke="${C.ink}" stroke-width="2.5"/>`).join('') +
        `<rect x="-200" y="458" width="1200" height="110" fill="${C.ink}"/>`),
  );
}

export function hawkers() {
  return scene(
    'A busy hawker centre at night with three bright stalls. People carry trays and eat together.',
    layer('l-sky', sky([[0, '#0b1a1c'], [1, C.tealD]])) +
      layer('l-back', `<path d="M-40,70 L400,14 L840,70 V96 H-40 Z" fill="${C.redD}" stroke="${C.ink}" stroke-width="4"/>` + [90, 250, 410, 570, 720].map((x) => `<path d="M${x},86 v34" stroke="${C.ink}" stroke-width="3"/><circle cx="${x}" cy="130" r="11" fill="${C.goldL}"/><circle cx="${x}" cy="130" r="40" fill="${C.gold}" opacity=".18"/>`).join('')) +
      layer('l-mid', `<rect x="-200" y="372" width="1200" height="100" fill="${C.teal}"/>` + stall(150, 382, 1.7) + stall(400, 382, 1.7, C.teal) + stall(650, 382, 1.7, C.gold)) +
      layer('l-front',
        `<rect x="-200" y="440" width="1200" height="130" fill="${C.ink}"/>` +
        modern(90, 474, 1.7, 'hair', 'skirt', C.red, 'open') + modern(270, 474, 1.75, 'none', 'plain', C.cream, 'open', true) + modern(530, 474, 1.7, 'songkok', 'plain', C.goldL, 'open') + modern(720, 474, 1.7, 'bun', 'skirt', C.tealL, 'open', true) +
        `<ellipse cx="400" cy="424" rx="74" ry="12" fill="${C.gold}" stroke="${C.ink}" stroke-width="3"/><path d="M396,434 h8 v44 h-8 Z" fill="${C.gold}"/><path d="M366,410 h30 q-3,12 -15,12 q-12,0 -15,-12 Z M410,408 h30 q-3,12 -15,12 q-12,0 -15,-12 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="2.5"/>`),
  );
}

export function gardenCity() {
  return scene(
    'Giant Supertrees glow at dusk above a garden. People look up from the path.',
    layer('l-sky', sky([[0, C.ink], [0.5, '#4a2145'], [1, C.red]]) + stars(40, 5)) +
      layer('l-back', sands(660, 380, 1.3, C.ink) + supertree(90, 420, 250, '#5d2a5a') + supertree(480, 420, 230, '#5d2a5a')) +
      layer('l-mid', supertree(230, 440, 370, '#8a3a6b', C.goldL) + supertree(390, 440, 300, '#8a3a6b', C.goldL) + `<path d="M200,250 Q300,276 410,262" fill="none" stroke="${C.gold}" stroke-width="7"/>`) +
      layer('l-front', canopy(442, 24, 22, '#143f2f', 9) + `<rect x="-200" y="466" width="1200" height="110" fill="${C.ink}"/>` + modern(560, 482, 1.2, 'none', 'plain', C.cream, 'raise', true) + modern(606, 482, 1.15, 'hair', 'skirt', C.gold, 'point', true) + modern(642, 482, 0.75, 'none', 'plain', C.tealL, 'raise', true)),
  );
}

export function finale() {
  return scene(
    'A lion stands on a rock at sunrise, looking over the lights of modern Singapore.',
    layer('l-sky', sky([[0, C.tealD], [0.45, C.red], [0.8, C.gold], [1, C.goldL]])) +
      layer('l-back', rays(400, 300, 24, 760, C.goldL, 0.16) + sun(400, 300, 110, C.cream, C.gold, 2.6) + skyline(-20, 380, C.tealD, 0.9) + skyline(590, 380, C.tealD, 0.9) + sands(620, 380, 0.8, C.ink) + birds([[230, 140, 1], [260, 124, 0.8], [560, 130, 0.9]], C.ink)) +
      layer('l-mid', wave(380, 3, 150, C.teal) + foam(380, 3, 150, C.goldL, 0.4) + merlion(170, 402, 0.6) + wave(410, 5, 170, C.tealD, { phase: 30 })) +
      layer('l-front', `<path d="M250,520 Q262,404 344,390 Q450,376 520,400 Q566,424 580,520 Z" fill="${C.ink}"/>` + beast({ x: 414, y: 398, s: 1.15 }) + land([[-120, 486], [300, 478], [920, 486]], C.ink)),
  );
}
