import { C, scene, layer, sky, sun, rays, land, canopy, wave, foam, cloud, birds, palm, grass, figure, ship, hut } from './kit.js';
import { sampan, junk, tallship } from './props.js';

const day = () => sky([[0, C.skyTop], [0.6, C.skyMid], [1, C.cream]]);
const warm = () => sky([[0, C.teal], [0.55, C.goldL], [1, C.cream]]);

export function quietRiver() {
  return scene(
    'The Singapore River in 1819. Stilt houses line the bank and families live on small covered boats.',
    layer('l-sky', warm()) +
      layer('l-back', sun(600, 130, 40, C.white, C.goldL) + land([[-120, 310], [120, 250], [280, 240], [460, 296], [920, 310]], C.tealD) + canopy(318, 30, 24, C.tealD, 5)) +
      layer('l-mid', hut(90, 336, 1.3, C.ink, true) + hut(180, 338, 1.1, C.ink) + hut(262, 336, 1.25, C.ink, true) + hut(640, 336, 1.1, C.ink) + hut(716, 338, 1.3, C.ink, true) + palm(40, 338, 150, 20, C.ink, 5) + palm(770, 336, 160, -18, C.ink, 8) + wave(342, 2, 150, C.teal)) +
      layer('l-front',
        sampan(260, 392, 1.5) + sampan(520, 382, 1.2, true) + sampan(640, 430, 1.7) +
        `<path d="M200,412 h120 M470,398 h100 M580,456 h130" stroke="${C.cream}" stroke-width="3" opacity=".4" stroke-linecap="round"/>` +
        figure({ x: 340, y: 396, s: 0.8, pose: 'spear', head: 'none', dress: 'plain' }) +
        land([[-120, 478], [200, 466], [500, 484], [920, 480]], C.ink) + grass(-60, 860, 480, 26, C.ink, 11, 8)),
  );
}

export function landing() {
  return scene(
    'Stamford Raffles and William Farquhar step ashore from a rowing boat. Their ships wait at sea.',
    layer('l-sky', day()) +
      layer('l-back', cloud(180, 90, 1.1, C.cream, 0.8) + cloud(480, 70, 0.9, C.cream, 0.7) + wave(290, 2, 160, C.teal) + tallship(620, 306, 0.75) + tallship(420, 300, 0.5)) +
      layer('l-mid', wave(326, 4, 140, C.teal, { phase: 40 }) + foam(326, 4, 140, C.cream, 0.5, 40) + `<path d="M520,372 Q620,400 730,368 Q716,404 620,406 Q540,404 520,372 Z" fill="${C.ink}"/>` + figure({ x: 660, y: 384, s: 1, pose: 'open', head: 'helmet', dress: 'plain', flip: true })) +
      layer('l-front',
        land([[-120, 404], [200, 400], [440, 416], [640, 454], [920, 500]], '#E5CFA4') +
        figure({ x: 420, y: 436, s: 2, pose: 'point', head: 'tophat', dress: 'coat', flip: true }) +
        figure({ x: 520, y: 446, s: 2, pose: 'stand', head: 'tophat', dress: 'coat', flip: true }) +
        figure({ x: 170, y: 430, s: 1.9, pose: 'open' }) + figure({ x: 90, y: 434, s: 1.7, pose: 'spear' }) +
        palm(20, 410, 230, 30, C.ink, 6) + land([[-120, 474], [400, 470], [920, 520]], C.ink)),
  );
}

export function sultan() {
  return scene(
    'Under a royal yellow umbrella, Tengku Hussein is recognised as Sultan. The Temenggong stands beside him.',
    layer('l-sky', sky([[0, C.red], [0.6, C.gold], [1, C.cream]])) +
      layer('l-back', rays(400, 220, 24, 700, C.goldL, 0.2) + canopy(350, 34, 26, C.redD, 12)) +
      layer('l-mid', `<path d="M400,150 V420" stroke="${C.ink}" stroke-width="6"/><path d="M270,190 Q290,100 400,92 Q510,100 530,190 Q500,176 465,190 Q432,176 400,190 Q368,176 335,190 Q300,176 270,190 Z" fill="${C.gold}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`) +
      layer('l-front',
        land([[-120, 440], [400, 430], [920, 440]], C.ink) + `<path d="M310,440 h180 v-20 h-180 Z" fill="${C.redD}" stroke="${C.gold}" stroke-width="3"/>` +
        figure({ x: 400, y: 422, s: 2.1, pose: 'open', cape: true }) +
        figure({ x: 250, y: 440, s: 1.95, pose: 'stand', beard: true }) +
        figure({ x: 566, y: 440, s: 1.95, pose: 'stand', head: 'tophat', dress: 'coat', flip: true }) +
        figure({ x: 650, y: 442, s: 1.9, pose: 'stand', head: 'tophat', dress: 'coat', flip: true }) +
        figure({ x: 150, y: 444, s: 1.6, pose: 'spear' })),
  );
}

export function treaty() {
  return scene(
    'The Sultan, the Temenggong and Raffles sign the treaty at a table while a crowd watches.',
    layer('l-sky', day()) +
      layer('l-back', cloud(640, 70, 1, C.cream, 0.7) + tallship(120, 306, 0.5) + wave(300, 2, 160, C.teal) + `<rect x="-200" y="384" width="1200" height="120" fill="#E5CFA4"/>` + [60, 120, 690, 750].map((x, i) => figure({ x, y: 392, s: 1.1, fill: C.tealD, pose: 'stand', head: ['cone', 'tengkolok', 'songkok', 'cone'][i], dress: i % 3 ? 'malay' : 'plain', flip: x > 400 })).join('')) +
      layer('l-mid', `<path d="M170,70 L630,70 L690,130 L110,130 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/><path d="M140,130 V430 M660,130 V430" stroke="${C.ink}" stroke-width="7"/>`) +
      layer('l-front',
        `<rect x="-200" y="430" width="1200" height="140" fill="${C.ink}"/>` +
        figure({ x: 230, y: 446, s: 2.1, pose: 'open', beard: true }) +
        figure({ x: 566, y: 446, s: 2.2, pose: 'open', head: 'tophat', dress: 'coat', flip: true }) +
        figure({ x: 390, y: 436, s: 2.1, pose: 'open', cape: true }) +
        `<path d="M290,344 H520 V360 H290 Z M304,360 h12 v86 h-12 Z M494,360 h12 v86 h-12 Z" fill="${C.redD}" stroke="${C.ink}" stroke-width="3"/><path d="M356,340 h96 l8,-14 h-96 Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="2.5"/><path d="M372,334 h52 M376,330 h40" stroke="${C.ink}" stroke-width="1.8"/><path d="M448,332 L474,296" stroke="${C.cream}" stroke-width="4" stroke-linecap="round"/>`),
  );
}

export function freePort() {
  return scene(
    'William Farquhar waves from the shore as ships of many kinds sail towards the river.',
    layer('l-sky', warm()) +
      layer('l-back', sun(420, 150, 44, C.white, C.goldL) + birds([[250, 110, 1], [280, 96, 0.8]], C.tealD) + wave(290, 2, 160, C.teal) + ship({ x: 300, y: 304, s: 0.45, sail: C.red, flip: true }) + tallship(700, 302, 0.45, { flip: true })) +
      layer('l-mid', junk(560, 352, 1, { flip: true }) + wave(352, 5, 140, C.teal, { phase: 20 }) + foam(352, 5, 140, C.cream, 0.5, 20)) +
      layer('l-front',
        ship({ x: 690, y: 430, s: 0.85, sail: C.redD, flip: true }) + wave(432, 7, 150, C.tealD) +
        land([[-120, 400], [140, 396], [280, 420], [400, 470], [480, 540]], C.ink) +
        figure({ x: 200, y: 404, s: 2, pose: 'raise', head: 'tophat', dress: 'coat' }) +
        `<path d="M96,402 V250" stroke="${C.ink}" stroke-width="5"/><path d="M98,252 h72 l-14,18 l14,18 h-72 Z" fill="${C.gold}" stroke="${C.ink}" stroke-width="3"/>`),
  );
}

export function boom() {
  return scene(
    'A crowded harbour with junks, Bugis boats and European ships. Traders carry goods along the river.',
    layer('l-sky', day()) +
      layer('l-back', cloud(150, 70, 1, C.cream, 0.8) + wave(270, 2, 160, C.teal) + tallship(110, 290, 0.6) + junk(330, 288, 0.55) + ship({ x: 520, y: 290, s: 0.55, sail: C.red }) + tallship(700, 288, 0.6, { flip: true })) +
      layer('l-mid', junk(230, 352, 0.85, { sail: C.red }) + ship({ x: 610, y: 356, s: 0.85, sail: C.cream, flip: true }) + wave(356, 4, 140, C.tealD, { phase: 30 }) + foam(356, 4, 140, C.cream, 0.45, 30)) +
      layer('l-front',
        `<rect x="-200" y="414" width="1200" height="160" fill="${C.ink}"/>` +
        [[70, 'cone', 'plain'], [180, 'turban', 'coat'], [300, 'tengkolok', 'malay'], [430, 'tophat', 'coat'], [560, 'songkok', 'malay'], [690, 'bun', 'skirt']].map(([x, head, dress], i) => figure({ x, y: 456, s: 1.6, head, dress, pose: i % 2 ? 'open' : 'raise', flip: i % 2 === 1, fill: [C.redD, C.teal, C.gold, C.cream, C.red, C.tealL][i] })).join('') +
        `<path d="M36,298 h50 v-26 h-50 Z M276,298 h44 v-24 h-44 Z M534,300 h44 v-26 h-44 Z" fill="#8a5a2b" stroke="${C.ink}" stroke-width="3"/>`),
  );
}

export function headcount() {
  return scene(
    'A growing town by the river. People from many places stand together, and a clerk counts them.',
    layer('l-sky', sky([[0, C.red], [0.5, C.gold], [1, C.cream]])) +
      layer('l-back', sun(400, 180, 70, C.cream, C.goldL, 2.4) + land([[-120, 320], [160, 262], [330, 280], [920, 330]], C.redD) + [120, 190, 470, 550, 640, 720].map((x, i) => hut(x, 356, 1.3 + (i % 2) * 0.2, C.ink, i % 2 === 0)).join('')) +
      layer('l-mid', `<rect x="-200" y="352" width="1200" height="100" fill="${C.redD}"/>` + [40, 96, 152, 208, 264, 320, 376].map((x, i) => figure({ x, y: 420, s: 1.25, fill: C.ink, head: ['cone', 'tengkolok', 'turban', 'bun', 'songkok', 'tophat', 'hair'][i], dress: ['plain', 'malay', 'coat', 'skirt', 'malay', 'coat', 'skirt'][i] })).join('')) +
      layer('l-front',
        `<rect x="-200" y="430" width="1200" height="140" fill="${C.ink}"/>` +
        figure({ x: 620, y: 470, s: 2.3, pose: 'open', head: 'tophat', dress: 'coat', flip: true }) +
        `<path d="M506,300 l52,-10 l10,56 l-52,10 Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="3"/><path d="M516,310 l34,-6 M518,320 l34,-6 M520,330 l34,-6 M522,340 l24,-4" stroke="${C.ink}" stroke-width="2.4"/>`),
  );
}
