import { C, scene, layer, sky, sun, rays, land, canopy, cloud, birds, palm, figure, hut, wave, foam } from './kit.js';
import { radio, block, factory, flag, tallship } from './props.js';

const day = () => sky([[0, C.skyTop], [0.6, C.skyMid], [1, C.cream]]);
const modern = (x, y, s, head, dress, fill, pose = 'stand', flip = false) => figure({ x, y, s, head, dress, fill, pose, flip });

export function together() {
  return scene(
    'A causeway joins two shores. People walk across it carrying bags and bicycles.',
    layer('l-sky', sky([[0, C.teal], [0.6, C.goldL], [1, C.cream]])) +
      layer('l-back', sun(400, 170, 50, C.white, C.goldL) + `<path d="M-120,320 Q20,240 170,320 Z M620,320 Q760,230 920,320 Z" fill="${C.tealD}"/>` + palm(60, 290, 80, 8, C.tealD, 3) + palm(740, 286, 90, -8, C.tealD, 5) + wave(320, 2, 160, C.teal)) +
      layer('l-mid', wave(356, 4, 140, C.tealD, { phase: 30 }) + foam(356, 4, 140, C.cream, 0.4, 30)) +
      layer('l-front',
        `<path d="M-200,402 H1000 V560 H-200 Z" fill="${C.ink}"/><path d="M-200,402 H1000" stroke="${C.gold}" stroke-width="5" stroke-dasharray="34 22"/>` +
        [[90, 'cone', 'plain', C.redD], [200, 'bun', 'skirt', C.gold], [310, 'songkok', 'malay', C.tealL], [480, 'turban', 'plain', C.cream], [590, 'hair', 'skirt', C.red], [700, 'none', 'plain', C.teal]].map(([x, h, d, f], i) => modern(x, 458, 1.55, h, d, f, i % 2 ? 'open' : 'stand', i > 2)).join('')),
  );
}

export function radioNews() {
  return scene(
    'A family gathers around a radio in their kitchen on the morning of 9 August 1965.',
    layer('l-sky', sky([[0, '#e8d3ab'], [1, C.goldL]])) +
      layer('l-back', `<path d="M90,70 h170 v150 H90 Z" fill="${C.skyMid}" stroke="${C.ink}" stroke-width="6"/><path d="M175,70 v150 M90,145 h170" stroke="${C.ink}" stroke-width="5"/>` + `<path d="M560,60 h130 v150 h-130 Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="4"/><path d="M560,60 h130 v34 h-130 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/><text x="625" y="178" text-anchor="middle" font-family="Bangers, Impact, sans-serif" font-size="70" fill="${C.ink}">9</text>`) +
      layer('l-mid', `<path d="M290,336 H510 V352 H290 Z M306,352 h14 v110 h-14 Z M480,352 h14 v110 h-14 Z" fill="${C.redD}" stroke="${C.ink}" stroke-width="3"/>` + radio(400, 336, 1.3) + `<path d="M476,270 q16,16 0,36 M494,256 q26,30 0,62 M324,270 q-16,16 0,36 M306,256 q-26,30 0,62" fill="none" stroke="${C.red}" stroke-width="5" stroke-linecap="round"/>`) +
      layer('l-front',
        `<rect x="-200" y="450" width="1200" height="120" fill="${C.ink}"/>` +
        modern(190, 470, 2.2, 'hair', 'skirt', C.redD, 'open') + modern(262, 474, 1.25, 'none', 'plain', C.teal, 'open') +
        modern(600, 470, 2.3, 'none', 'plain', C.tealD, 'open', true) + modern(690, 470, 1.9, 'bun', 'skirt', C.ink, 'stand', true)),
  );
}

export function anguish() {
  return scene(
    'A man in a white shirt sits at a desk before microphones and television cameras. He holds a handkerchief to his eye.',
    layer('l-sky', sky([[0, C.ink], [1, C.tealD]])) +
      layer('l-back', `<path d="M400,-20 L220,440 H580 Z" fill="${C.goldL}" opacity=".16"/>`) +
      layer('l-mid',
        `<path d="M330,370 Q330,262 400,256 Q470,262 470,370 Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="3"/><path d="M388,262 l12,22 l12,-22" fill="none" stroke="${C.ink}" stroke-width="3"/><path d="M390,264 V236 h20 v28 Z" fill="${C.ink2}"/><g transform="rotate(10 402 230)"><path d="M374,206 Q374,176 402,176 Q430,178 429,208 Q428,240 403,242 Q376,240 374,206 Z" fill="${C.goldL}" stroke="${C.ink}" stroke-width="3"/><path d="M371,206 Q366,168 402,166 Q440,168 432,206 Q428,190 410,190 Q390,194 380,190 Q374,196 371,206 Z" fill="${C.ink}"/><path d="M383,212 h13 M409,212 h13 M396,230 q7,-5 13,0" stroke="${C.ink}" stroke-width="3" fill="none" stroke-linecap="round"/></g><path d="M462,330 Q478,270 436,226 L426,238 Q452,276 438,330 Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="3"/><path d="M416,212 l24,4 l-2,24 l-24,-6 Z" fill="${C.white}" stroke="${C.ink}" stroke-width="2.5"/>` +
        `<path d="M230,370 H570 V460 H230 Z" fill="${C.redD}" stroke="${C.ink}" stroke-width="4"/>` +
        [310, 352, 448, 490].map((x, i) => `<path d="M${x},370 L${400 + (x - 400) * 0.6},${318 + (i % 2) * 8}" stroke="${C.ink}" stroke-width="4"/><circle cx="${400 + (x - 400) * 0.6}" cy="${314 + (i % 2) * 8}" r="8" fill="${C.gold}" stroke="${C.ink}" stroke-width="3"/>`).join('')) +
      layer('l-front',
        `<rect x="-200" y="450" width="1200" height="120" fill="${C.ink}"/>` +
        modern(120, 478, 2.3, 'none', 'plain', '#0c0908', 'open') + modern(690, 478, 2.3, 'hair', 'plain', '#0c0908', 'open', true) +
        `<path d="M168,296 h72 v44 h-72 Z M240,306 l22,-10 v44 l-22,-10 Z M562,296 h72 v44 h-72 Z M562,306 l-22,-10 v44 l22,-10 Z" fill="#0c0908" stroke="${C.goldL}" stroke-width="2"/>`),
  );
}

export function smallIsland() {
  return scene(
    'A crowded village of wooden huts by a muddy river. People queue with buckets at one tap.',
    layer('l-sky', sky([[0, C.tealL], [0.6, C.goldL], [1, C.cream]])) +
      layer('l-back', cloud(160, 80, 1.2, C.cream, 0.6) + land([[-120, 310], [300, 290], [920, 312]], C.tealD) + [30, 104, 178, 252, 326, 410, 490, 570, 650, 730].map((x, i) => hut(x, 340 + (i % 3) * 6, 1.4, i % 2 ? '#4b2a1c' : C.ink2, i % 4 === 0)).join('')) +
      layer('l-mid', `<rect x="-200" y="346" width="1200" height="110" fill="#b98f55"/>` + [60, 150, 240].map((x, i) => hut(x, 400, 1.9, i % 2 ? '#4b2a1c' : C.ink, i === 1)).join('')) +
      layer('l-front',
        `<rect x="-200" y="440" width="1200" height="130" fill="${C.ink}"/><path d="M690,442 V360 q0,-12 -14,-12 h-14 v14" fill="none" stroke="${C.tealL}" stroke-width="9"/><path d="M662,368 v40" stroke="${C.skyMid}" stroke-width="4" stroke-dasharray="7 5"/>` +
        [330, 410, 490, 570].map((x, i) => modern(x, 456, 1.5, ['cone', 'bun', 'songkok', 'hair'][i], i % 2 ? 'skirt' : 'plain', [C.redD, C.gold, C.tealL, C.cream][i], 'open')).join('') +
        [362, 442, 522, 604, 660].map((x) => `<path d="M${x - 11},436 h22 l-4,22 h-14 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="2.5"/>`).join('')),
  );
}

export function homes() {
  return scene(
    'New blocks of flats rise into the sky. A family carries their things to a new home.',
    layer('l-sky', day()) +
      layer('l-back', sun(120, 90, 34, C.white, C.goldL) + cloud(420, 70, 1.1, C.cream, 0.8) + block(40, 400, 110, 190, { seed: 11, band: C.gold }) + block(690, 400, 120, 230, { seed: 12, band: C.teal })) +
      layer('l-mid', block(180, 416, 150, 300, { seed: 13 }) + block(360, 416, 130, 240, { seed: 14, band: C.teal }) + `<path d="M560,416 V120 M560,140 H700 M560,140 H510 M560,120 L690,140 M560,120 L516,140" stroke="${C.gold}" stroke-width="6" fill="none"/><path d="M670,140 V220" stroke="${C.ink}" stroke-width="3"/><rect x="646" y="220" width="48" height="22" fill="${C.cream}" stroke="${C.ink}" stroke-width="3"/>` + block(530, 416, 80, 130, { seed: 15, band: C.gold })) +
      layer('l-front',
        `<rect x="-200" y="414" width="1200" height="160" fill="${C.ink}"/>` +
        modern(300, 466, 1.7, 'none', 'plain', C.cream, 'raise') + `<rect x="314" y="262" width="50" height="34" fill="#8a5a2b" stroke="${C.ink}" stroke-width="3"/>` +
        modern(400, 466, 1.65, 'bun', 'skirt', C.red, 'open') + modern(470, 468, 1, 'none', 'plain', C.gold, 'raise') + modern(520, 468, 0.9, 'hair', 'skirt', C.tealL, 'raise')),
  );
}

export function jobsAndWorld() {
  return scene(
    'Factories in Jurong at sunrise. Workers arrive, and a cargo ship waits at the wharf.',
    layer('l-sky', sky([[0, C.red], [0.55, C.gold], [1, C.cream]])) +
      layer('l-back', rays(600, 290, 22, 700, C.goldL, 0.18) + sun(600, 290, 60, C.cream, C.goldL) + wave(330, 2, 160, C.teal) + `<path d="M540,320 h200 l24,-26 v44 q-10,14 -34,14 h-160 q-26,0 -30,-32 Z" fill="${C.ink}"/><path d="M570,320 v-24 h34 v24 Z M608,320 v-34 h34 v34 Z M646,320 v-24 h34 v24 Z" fill="${C.redD}" stroke="${C.ink}" stroke-width="3"/>`) +
      layer('l-mid', factory(160, 412, 1.6, C.ink2) + factory(380, 412, 1.2, C.ink)) +
      layer('l-front',
        `<rect x="-200" y="408" width="1200" height="160" fill="${C.ink}"/>` +
        [240, 330, 420, 510, 600].map((x, i) => modern(x, 466, 1.6, ['helmet', 'hair', 'helmet', 'bun', 'turban'][i], 'plain', [C.gold, C.cream, C.tealL, C.red, C.goldL][i], i % 2 ? 'open' : 'stand', true)).join('')),
  );
}

export function flagRaised() {
  return scene(
    'People of every community look up as the flag of Singapore is raised.',
    layer('l-sky', sky([[0, C.teal], [0.55, C.goldL], [1, C.cream]])) +
      layer('l-back', rays(400, 250, 26, 760, C.white, 0.24) + birds([[180, 110, 1], [210, 96, 0.8], [640, 130, 0.9]], C.tealD) + block(20, 400, 90, 170, { seed: 21 }) + block(700, 400, 100, 200, { seed: 22, band: C.teal })) +
      layer('l-mid', flag(380, 420, 1.75) + canopy(410, 18, 20, C.tealD, 5)) +
      layer('l-front',
        `<rect x="-200" y="424" width="1200" height="140" fill="${C.ink}"/>` +
        [[90, 'hair', 'skirt', C.red], [180, 'songkok', 'malay', C.tealL], [270, 'none', 'plain', C.cream], [500, 'turban', 'plain', C.gold], [590, 'bun', 'skirt', C.goldL], [680, 'none', 'plain', C.redD]].map(([x, h, d, f], i) => modern(x, 470, 1.7, h, d, f, 'raise', i > 2)).join('')),
  );
}
