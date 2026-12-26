// Extra pieces for chapters 2-7. Same rules as kit.js: plain functions that
// return SVG markup, drawn on the 800x500 scene grid.
import { C, rng, sailPath } from './kit.js';

const r1 = (n) => Math.round(n * 10) / 10;
const at = (x, y, s, body, flip = false) => `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})">${body}</g>`;

/** A big weathered rock, ~120 wide at s=1, base at (x, y). `marks` adds an inscription. */
export function boulder(x, y, s = 1, { fill = C.ink, marks = false, cls = '' } = {}) {
  const rand = rng(5);
  let writing = '';
  if (marks) {
    for (let row = 0; row < 4; row++) {
      for (let i = 0; i < 9; i++) {
        const px = -36 + i * 9 + rand() * 2;
        const py = -66 + row * 13;
        writing += `M${r1(px)},${r1(py)} q${r1(rand() * 6 - 1)},${r1(rand() * 5 - 6)} ${r1(3 + rand() * 2)},${r1(rand() * 4)} m-3,1 v${r1(2 + rand() * 4)} `;
      }
    }
  }
  return `<g class="${cls}" transform="translate(${x},${y}) scale(${s})"><path d="M-60,0 Q-68,-38 -48,-66 Q-30,-94 8,-92 Q46,-88 56,-56 Q68,-24 58,0 Z" fill="${fill}"/><path d="M-48,-60 Q-30,-86 4,-86 M40,-76 Q54,-56 55,-34" fill="none" stroke="${C.goldL}" stroke-width="2.5" opacity=".45" stroke-linecap="round"/>${marks ? `<path d="${writing}" fill="none" stroke="${C.goldL}" stroke-width="1.7" stroke-linecap="round" opacity=".9"/>` : ''}</g>`;
}

/** Woven bamboo fish trap, ~90 wide. */
export const fishTrap = (x, y, s = 1) =>
  at(x, y, s, `<path d="M-45,0 Q-40,-26 0,-28 Q38,-26 48,-14 Q38,0 0,4 Q-30,6 -45,0 Z" fill="${C.gold}" stroke="${C.ink}" stroke-width="3"/><path d="M-32,-20 Q-26,-8 -32,3 M-14,-26 Q-8,-10 -14,5 M6,-28 Q12,-10 6,4 M24,-24 Q30,-10 24,1 M-44,-8 L46,-10" fill="none" stroke="${C.ink}" stroke-width="2"/>`);

/** The river spirit: fiery eyes, wild hair and a long beard. ~150 tall. */
export const spirit = (x, y, s = 1) =>
  at(x, y, s, `<path d="M-46,0 Q-60,-70 -34,-108 Q-46,-128 -30,-146 Q-22,-134 -14,-138 Q-8,-156 4,-158 Q6,-142 16,-140 Q28,-152 38,-144 Q32,-128 36,-110 Q62,-70 48,0 Z" fill="${C.tealD}" stroke="${C.tealL}" stroke-width="2.5"/>
    <path d="M-22,-84 Q-26,-40 -8,-8 Q0,-22 6,-6 Q24,-40 24,-84 Q0,-70 -22,-84 Z" fill="${C.cream}" opacity=".85"/>
    <circle cx="-14" cy="-104" r="8" fill="${C.goldL}"/><circle cx="16" cy="-104" r="8" fill="${C.goldL}"/><circle cx="-13" cy="-104" r="4" fill="${C.red}"/><circle cx="17" cy="-104" r="4" fill="${C.red}"/>
    <path d="M-10,-82 Q1,-74 12,-82" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>
    <path d="M-44,-50 Q-78,-62 -80,-92 M46,-50 Q80,-60 82,-90" fill="none" stroke="${C.tealD}" stroke-width="12" stroke-linecap="round"/>`);

/** Todak (swordfish), ~120 long, nose pointing left at (x, y). `rot` turns it around the nose. */
export const todak = (x, y, s = 1, rot = 0, fill = C.teal, cls = '') =>
  `<g class="${cls}" transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M0,0 L42,-4 L42,3 Z" fill="${C.ink}"/><path d="M36,0 Q54,-20 86,-9 L104,-5 L120,-20 L115,0 L121,17 L104,5 Q70,17 36,0 Z" fill="${fill}" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/><path d="M58,-14 Q66,-34 84,-28 L78,-11 Z" fill="${C.ink}"/><path d="M46,4 Q72,13 102,3" fill="none" stroke="${C.cream}" stroke-width="3" opacity=".8"/><circle cx="50" cy="-4" r="3.4" fill="${C.cream}" stroke="${C.ink}" stroke-width="1.4"/></g>`;

/** Upright banana trunk with a cut top. Base at (x, y). */
export const trunk = (x, y, h = 110, w = 26, cls = '') =>
  `<g class="${cls}" transform="translate(${x},${y})"><path d="M${-w / 2},0 L${-w / 2 + 2},${-h} L${w / 2 - 2},${-h} L${w / 2},0 Z" fill="#7d9a4e" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="0" cy="${-h}" rx="${w / 2 - 2}" ry="5" fill="${C.goldL}" stroke="${C.ink}" stroke-width="2.5"/><path d="M${-w / 6},${-h + 8} L${-w / 5},-4 M${w / 6},${-h + 8} L${w / 5},-6" stroke="${C.ink}" stroke-width="1.6" opacity=".5"/></g>`;

/** Chinese junk with battened sails. Waterline at (x, y), ~230 wide. */
export const junk = (x, y, s = 1, { flip = false, sail = C.gold, hull = C.ink } = {}) =>
  at(x, y, s, `<path d="M-112,-46 L-96,-46 L-88,-14 L72,-14 L100,-40 L112,-40 Q104,14 60,18 L-66,18 Q-104,12 -112,-46 Z" fill="${hull}"/><path d="M-46,-12 L-46,-112 M20,-12 L20,-164" stroke="${hull}" stroke-width="4"/>${sailPath([-78, -24], [-74, -100], [-36, -116], [-22, -26], sail, 4)}${sailPath([-10, -24], [-12, -140], [42, -166], [66, -30], sail, 6)}<circle cx="86" cy="-14" r="4" fill="${C.cream}"/>`, flip);

/** European square-rigged ship. Waterline at (x, y), ~250 wide. */
export const tallship = (x, y, s = 1, { flip = false, sail = C.cream, hull = C.ink } = {}) => {
  const mast = (mx, h, w) =>
    `<path d="M${mx},-12 L${mx},${-h}" stroke="${hull}" stroke-width="4"/>` +
    [0.32, 0.6, 0.84].map((f, i) => {
      const y1 = -h * f;
      const y0 = -h * (f - 0.24);
      const hw = w * (1 - i * 0.24);
      return `<path d="M${mx - hw * 0.9},${r1(y1)} L${mx + hw * 0.9},${r1(y1)} Q${mx + hw * 1.15},${r1((y0 + y1) / 2)} ${mx + hw},${r1(y0)} L${mx - hw},${r1(y0)} Q${mx - hw * 0.85},${r1((y0 + y1) / 2)} ${mx - hw * 0.9},${r1(y1)} Z" fill="${sail}" stroke="${hull}" stroke-width="2.5"/>`;
    }).join('');
  return at(x, y, s, `<path d="M-120,-30 L-96,-30 L-92,-16 L90,-16 L118,-34 Q108,16 66,18 L-76,18 Q-112,12 -120,-30 Z" fill="${hull}"/><path d="M-100,-6 L96,-8" stroke="${C.cream}" stroke-width="3" stroke-dasharray="7 9"/><path d="M112,-32 L156,-58" stroke="${hull}" stroke-width="4"/>${mast(-62, 128, 28)}${mast(0, 158, 34)}${mast(62, 128, 28)}`, flip);
};

/** Small covered boat of the Orang Laut. */
export const sampan = (x, y, s = 1, flip = false, fill = C.ink) =>
  at(x, y, s, `<path d="M-52,-14 Q0,6 54,-16 Q40,10 0,11 Q-38,10 -52,-14 Z" fill="${fill}"/><path d="M-24,-5 Q-22,-30 0,-31 Q22,-30 24,-5 Z" fill="${fill}"/><path d="M36,-40 L30,10" stroke="${fill}" stroke-width="3"/>`, flip);

/** Block of flats with lit windows. Base at (x, y). */
export function block(x, y, w, h, { fill = C.cream, line = C.ink, seed = 1, lit = C.gold, band = C.red } = {}) {
  const rand = rng(seed);
  let win = '';
  for (let wy = y - h + 14; wy < y - 12; wy += 16) {
    for (let wx = x + 8; wx < x + w - 10; wx += 15) {
      win += `<rect x="${wx}" y="${wy}" width="8" height="8" fill="${rand() > 0.55 ? lit : line}" opacity=".85"/>`;
    }
  }
  return `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${fill}" stroke="${line}" stroke-width="3"/><rect x="${x}" y="${y - h}" width="${w}" height="8" fill="${band}" stroke="${line}" stroke-width="2"/>${win}`;
}

/** Factory with a saw-tooth roof and chimneys, ~170 wide. */
export const factory = (x, y, s = 1, fill = C.ink) =>
  at(x, y, s, `<path d="M-80,0 L-80,-46 L-50,-70 L-50,-46 L-20,-70 L-20,-46 L10,-70 L10,-46 L40,-70 L40,0 Z" fill="${fill}"/><path d="M50,0 L54,-104 L66,-104 L70,0 Z M74,0 L77,-84 L87,-84 L90,0 Z" fill="${fill}"/><path d="M-70,-30 h16 v12 h-16 Z M-42,-30 h16 v12 h-16 Z M-14,-30 h16 v12 h-16 Z M14,-30 h16 v12 h-16 Z" fill="${C.goldL}"/><circle cx="66" cy="-122" r="12" fill="${C.cream}" opacity=".5"/><circle cx="82" cy="-140" r="17" fill="${C.cream}" opacity=".35"/><circle cx="92" cy="-104" r="10" fill="${C.cream}" opacity=".45"/>`);

/** Old valve radio, ~90 wide. */
export const radio = (x, y, s = 1) =>
  at(x, y, s, `<rect x="-46" y="-58" width="92" height="58" rx="10" fill="${C.redD}" stroke="${C.ink}" stroke-width="3"/><circle cx="-18" cy="-32" r="18" fill="${C.goldL}" stroke="${C.ink}" stroke-width="3"/><path d="M-30,-36 h24 M-32,-30 h28 M-29,-24 h22" stroke="${C.ink}" stroke-width="2"/><rect x="8" y="-48" width="30" height="16" rx="3" fill="${C.cream}" stroke="${C.ink}" stroke-width="2.5"/><path d="M20,-48 L24,-32" stroke="${C.red}" stroke-width="2.5"/><circle cx="14" cy="-18" r="5" fill="${C.gold}" stroke="${C.ink}" stroke-width="2"/><circle cx="32" cy="-18" r="5" fill="${C.gold}" stroke="${C.ink}" stroke-width="2"/>`);

/** Elevated MRT train on its viaduct, ~260 wide. */
export const train = (x, y, s = 1) =>
  at(x, y, s, `<path d="M-300,0 h700 v14 h-700 Z" fill="${C.ink}"/><path d="M-200,14 h26 v120 h-26 Z M0,14 h26 v120 h-26 Z M200,14 h26 v120 h-26 Z" fill="${C.ink}"/><path d="M-130,-2 L-130,-46 Q-130,-54 -120,-54 L104,-54 Q126,-54 134,-22 L136,-2 Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="3"/><path d="M-130,-16 H136" stroke="${C.red}" stroke-width="7"/><path d="M-118,-44 h24 v18 h-24 Z M-84,-44 h24 v18 h-24 Z M-36,-44 h24 v18 h-24 Z M-2,-44 h24 v18 h-24 Z M46,-44 h24 v18 h-24 Z M96,-44 h10 l12,18 h-22 Z" fill="${C.tealD}"/><path d="M-50,-52 V-4 M34,-52 V-4" stroke="${C.ink}" stroke-width="2"/>`);

/** The Merlion on its wave base, spouting water to the left. ~170 tall. */
export function merlion(x, y, s = 1, { fill = C.cream, line = C.ink, water = C.white } = {}) {
  let scales = '';
  for (let row = 0; row < 5; row++) {
    for (let i = 0; i < 4 - Math.floor(row / 3); i++) scales += `M${-14 + i * 12 + row * 1.5},${-74 + row * 12} q6,8 12,0 `;
  }
  return at(x, y, s, `<path d="M-34,-128 Q-86,-126 -112,-30 L-112,10 L-96,10 Q-84,-92 -34,-112 Z" fill="${water}" opacity=".8"/>
    <path d="M-46,0 Q-40,-20 -20,-16 Q-6,-28 10,-16 Q30,-26 46,-10 L52,0 Z" fill="${fill}" stroke="${line}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-24,-84 Q-28,-40 -10,-16 L28,-16 Q46,-30 58,-52 Q70,-50 80,-62 Q66,-64 64,-76 Q52,-74 50,-60 Q40,-46 32,-48 Q42,-74 34,-100 Z" fill="${fill}" stroke="${line}" stroke-width="3" stroke-linejoin="round"/>
    <path d="${scales}" fill="none" stroke="${line}" stroke-width="2" opacity=".65"/>
    <path d="M4,-164 Q34,-166 42,-140 Q52,-122 42,-102 Q36,-84 14,-84 Q4,-72 -14,-80 Q-30,-84 -28,-100 Q-44,-106 -38,-120 Q-34,-128 -28,-130 Q-26,-158 4,-164 Z" fill="${fill}" stroke="${line}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M10,-150 Q30,-142 30,-120 M6,-136 Q22,-126 18,-106 M22,-152 Q42,-136 36,-108" fill="none" stroke="${line}" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="-14" cy="-132" r="3.4" fill="${line}"/><path d="M-36,-114 L-20,-112" stroke="${line}" stroke-width="3" stroke-linecap="round"/><path d="M4,-162 q8,-12 16,0" fill="${fill}" stroke="${line}" stroke-width="3"/>`);
}

/** Supertree: flared trunk and a wire canopy. Base at (x, y). */
export function supertree(x, y, h, fill = C.redD, glow = C.gold) {
  const top = y - h;
  const w = h * 0.3;
  let wires = '';
  for (let i = -5; i <= 5; i++) wires += `M${x + i * 1.4},${r1(top + h * 0.34)} Q${r1(x + i * w * 0.07)},${r1(top + h * 0.12)} ${r1(x + i * w * 0.2)},${r1(top + Math.abs(i) * 1.6)} `;
  return `<path d="M${r1(x - h * 0.07)},${y} Q${r1(x - h * 0.03)},${r1(y - h * 0.4)} ${r1(x - h * 0.035)},${r1(top + h * 0.3)} L${r1(x + h * 0.035)},${r1(top + h * 0.3)} Q${r1(x + h * 0.03)},${r1(y - h * 0.4)} ${r1(x + h * 0.07)},${y} Z" fill="${fill}"/><path d="${wires}" stroke="${fill}" stroke-width="3" fill="none"/><ellipse cx="${x}" cy="${r1(top + 3)}" rx="${r1(w)}" ry="${r1(h * 0.05)}" fill="none" stroke="${glow}" stroke-width="3"/>`;
}

/** Marina Bay Sands: three towers under one long deck, ~230 wide. */
export const sands = (x, y, s = 1, fill = C.ink) =>
  at(x, y, s, `<path d="M-84,0 L-74,-130 L-50,-130 L-40,0 Z M-22,0 L-12,-130 L12,-130 L22,0 Z M40,0 L50,-130 L74,-130 L84,0 Z" fill="${fill}"/><path d="M-104,-132 Q-80,-148 0,-148 Q90,-148 124,-138 Q100,-128 0,-128 Q-70,-128 -104,-132 Z" fill="${fill}"/>`);

/** Singapore's flag on a pole. Pole base at (x, y). */
export function flag(x, y, s = 1) {
  const star = (cx, cy) => {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rr = i % 2 ? 1.9 : 4.6;
      d += `${i ? 'L' : 'M'}${r1(cx + Math.cos(a) * rr)},${r1(cy + Math.sin(a) * rr)} `;
    }
    return `${d}Z `;
  };
  const five = [0, 1, 2, 3, 4].map((i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    return star(46 + Math.cos(a) * 10.5, -156 + Math.sin(a) * 10.5);
  }).join('');
  return at(x, y, s, `<path d="M0,0 L0,-186" stroke="${C.ink}" stroke-width="5"/><circle cx="0" cy="-189" r="5" fill="${C.gold}"/><path d="M2,-180 H122 V-140 H2 Z" fill="${C.red}"/><path d="M2,-140 H122 V-100 H2 Z" fill="${C.white}"/><path d="M36,-177 A 17 17 0 1 0 36,-143 A 20 20 0 0 1 36,-177 Z" fill="${C.white}"/><path d="${five}" fill="${C.white}"/><path d="M2,-180 H122 V-100 H2 Z" fill="none" stroke="${C.ink}" stroke-width="3"/>`);
}

/** Hawker stall with an awning and a lit counter, ~130 wide. */
export const stall = (x, y, s = 1, awning = C.red) => {
  const stripes = [0, 1, 2, 3, 4, 5].map((i) => `<path d="M${-66 + i * 22},-92 h22 v16 q-11,10 -22,0 Z" fill="${i % 2 ? C.cream : awning}" stroke="${C.ink}" stroke-width="2.5"/>`).join('');
  return at(x, y, s, `<rect x="-60" y="-82" width="120" height="82" fill="${C.goldL}" stroke="${C.ink}" stroke-width="3"/><rect x="-64" y="-36" width="128" height="36" fill="${C.tealD}" stroke="${C.ink}" stroke-width="3"/>${stripes}<path d="M-44,-36 q0,-14 14,-14 q14,0 14,14 Z M18,-36 v-16 h22 v16 Z" fill="${C.ink}"/><path d="M-36,-56 q-5,-7 0,-13 M-26,-56 q-5,-7 0,-13" fill="none" stroke="${C.cream}" stroke-width="2.5" stroke-linecap="round"/>`);
};

/** Propeller plane seen from the side, ~70 wide. */
export const plane = (x, y, s = 1, fill = C.ink) =>
  at(x, y, s, `<path d="M-34,0 Q-20,-9 10,-7 L26,-18 L32,-17 L27,-3 Q26,4 10,5 L-20,6 Q-32,6 -34,0 Z" fill="${fill}"/><path d="M-14,2 L10,14 L16,12 L4,0 Z" fill="${fill}"/><path d="M-36,-11 L-36,11" stroke="${fill}" stroke-width="2.5"/>`);

/** Black-and-white colonial bungalow, ~160 wide. */
export const bungalow = (x, y, s = 1) =>
  at(x, y, s, `<rect x="-66" y="-46" width="132" height="46" fill="${C.cream}" stroke="${C.ink}" stroke-width="3"/><path d="M-84,-44 L-48,-84 L48,-84 L84,-44 Z" fill="${C.redD}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/><path d="M-50,0 V-44 M-26,0 V-44 M26,0 V-44 M50,0 V-44" stroke="${C.ink}" stroke-width="4"/><rect x="-13" y="-34" width="26" height="34" fill="${C.ink}"/>`);

const icon = (body) => `<svg viewBox="0 0 64 64" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const ln = `stroke="${C.ink}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;

/** Trade goods for the Chapter 4 stall. */
export const GOODS = {
  pepper: icon(`<path d="M14,54 Q8,30 22,22 L42,22 Q56,30 50,54 Z" fill="${C.goldL}" ${ln}/><path d="M22,22 Q32,12 42,22 Z" fill="${C.ink}" ${ln}/><g fill="${C.ink}"><circle cx="24" cy="38" r="4"/><circle cx="35" cy="34" r="4"/><circle cx="41" cy="44" r="4"/><circle cx="29" cy="47" r="4"/></g>`),
  gambier: icon(`<path d="M32,56 V28" ${ln} fill="none"/><path d="M32,40 Q10,40 8,20 Q28,18 32,40 Z M32,32 Q54,32 56,10 Q36,10 32,32 Z" fill="#5d8a3c" ${ln}/><path d="M18,28 L30,38 M46,20 L34,30" ${ln} fill="none"/>`),
  tea: icon(`<path d="M10,16 h44 v38 h-44 Z" fill="${C.redD}" ${ln}/><path d="M10,16 l6,-8 h32 l6,8 Z" fill="${C.red}" ${ln}/><path d="M22,26 h20 v18 h-20 Z" fill="${C.cream}" ${ln}/><path d="M26,40 Q26,30 38,29 Q38,40 26,40 Z" fill="#5d8a3c"/>`),
  silk: icon(`<path d="M12,20 h32 v32 h-32 Z" fill="${C.red}" ${ln}/><ellipse cx="12" cy="36" rx="5" ry="16" fill="${C.goldL}" ${ln}/><path d="M44,20 q12,6 6,18 q-4,10 6,16 h-12 Z" fill="${C.gold}" ${ln}/><path d="M22,28 l5,5 l5,-5 l5,5 M22,42 l5,5 l5,-5 l5,5" fill="none" stroke="${C.goldL}" stroke-width="2.5"/>`),
  porcelain: icon(`<path d="M24,8 h16 v8 q14,8 10,24 q-4,14 -10,16 h-16 q-6,-2 -10,-16 q-4,-16 10,-24 Z" fill="${C.white}" ${ln}/><path d="M17,34 q7,-8 15,0 t15,0 M22,46 q5,-5 10,0 t10,0 M26,16 h12" fill="none" stroke="#2f5f9a" stroke-width="3"/>`),
  cotton: icon(`<path d="M8,38 h48 v14 h-48 Z" fill="${C.tealL}" ${ln}/><path d="M12,26 h40 v12 h-40 Z" fill="${C.cream}" ${ln}/><path d="M16,14 h32 v12 h-32 Z" fill="${C.gold}" ${ln}/><path d="M18,45 h28 M20,32 h24" stroke="${C.ink}" stroke-width="2" stroke-dasharray="4 4"/>`),
};

const bowl = (fill) => `<path d="M8,34 h48 q-2,20 -16,22 h-16 q-14,-2 -16,-22 Z" fill="${fill}" ${ln}/>`;

/** Hawker dishes for the Chapter 7 matching game. */
export const DISHES = {
  rice: icon(`<ellipse cx="32" cy="44" rx="27" ry="11" fill="${C.white}" ${ln}/><path d="M12,42 q0,-18 15,-18 q15,0 15,18 Z" fill="${C.cream}" ${ln}/><path d="M36,42 l3,-11 h13 l3,11 Z" fill="${C.goldL}" ${ln}/><path d="M42,31 v10 M48,31 v10" stroke="${C.ink}" stroke-width="2"/><circle cx="33" cy="48" r="3" fill="${C.red}"/>`),
  satay: icon([0, 1, 2].map((i) => `<path d="M${8 + i * 12},58 L${26 + i * 12},8" stroke="${C.gold}" stroke-width="3"/><path d="M${13 + i * 12},45 l5,-14 M${19 + i * 12},28 l5,-13" stroke="${C.ink}" stroke-width="13" stroke-linecap="round"/><path d="M${13 + i * 12},45 l5,-14 M${19 + i * 12},28 l5,-13" stroke="#a4552a" stroke-width="8" stroke-linecap="round"/>`).join('')),
  laksa: icon(`${bowl(C.red)}<ellipse cx="32" cy="34" rx="24" ry="8" fill="#e58a3a" ${ln}/><path d="M16,34 q6,-6 11,0 t11,0 t10,0" fill="none" stroke="${C.cream}" stroke-width="3"/><path d="M40,30 q8,-14 14,-4" fill="none" stroke="${C.red}" stroke-width="5" stroke-linecap="round"/><path d="M20,28 L10,6 M26,27 L18,5" ${ln}/>`),
  prata: icon(`<ellipse cx="26" cy="42" rx="22" ry="13" fill="${C.goldL}" ${ln}/><path d="M10,40 q14,-16 32,-4 M14,48 q12,-14 28,-6" fill="none" stroke="#a4552a" stroke-width="2.6"/><ellipse cx="48" cy="22" rx="13" ry="7" fill="#c9702a" ${ln}/><path d="M35,22 q1,13 13,13 q12,0 13,-13" fill="none" ${ln}/>`),
  toast: icon(`<path d="M8,46 l30,-10 l18,8 l-30,12 Z" fill="${C.gold}" ${ln}/><path d="M8,39 l30,-10 l18,8 v7 l-30,12 l-18,-10 Z" fill="#7f9a4a" ${ln}/><path d="M8,32 l30,-10 l18,8 v7 l-30,12 l-18,-10 Z" fill="${C.gold}" ${ln}/><path d="M24,29 l10,-3 l7,3 l-10,4 Z" fill="${C.white}" ${ln}/>`),
  ice: icon(`${bowl(C.tealL)}<path d="M10,34 Q18,8 32,8 Q46,8 54,34 Z" fill="${C.white}" ${ln}/><path d="M20,17 Q28,6 40,11 Q46,18 42,26 Q36,18 30,26 Q24,20 20,17 Z" fill="${C.red}"/><path d="M42,26 q8,-2 10,8 h-14 Z" fill="${C.gold}"/><g fill="${C.redD}"><circle cx="18" cy="31" r="3"/><circle cx="25" cy="32" r="3"/><circle cx="32" cy="31" r="3"/></g>`),
};

/** The four needs in Chapter 6. */
export const NEEDS = {
  homes: icon(`<path d="M14,56 V12 h24 v44 Z M38,56 V26 h14 v30 Z" fill="${C.cream}" ${ln}/><path d="M20,20 h4 M28,20 h4 M20,30 h4 M28,30 h4 M20,40 h4 M28,40 h4 M43,34 h4 M43,44 h4" stroke="${C.red}" stroke-width="5"/>`),
  jobs: icon(`<path d="M8,56 V32 l14,-10 v10 l14,-10 v10 l8,-6 V56 Z" fill="${C.gold}" ${ln}/><path d="M46,56 l2,-44 h6 l3,44 Z" fill="${C.redD}" ${ln}/><path d="M15,42 h6 M27,42 h6" stroke="${C.ink}" stroke-width="6"/>`),
  defence: icon(`<path d="M32,8 L54,16 V32 Q52,50 32,58 Q12,50 10,32 V16 Z" fill="${C.teal}" ${ln}/><path d="M22,32 l8,8 l14,-16" fill="none" stroke="${C.cream}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`),
  water: icon(`<path d="M32,6 Q52,32 52,42 A20,18 0 0 1 12,42 Q12,32 32,6 Z" fill="${C.tealL}" ${ln}/><path d="M22,42 q2,10 11,10" fill="none" stroke="${C.white}" stroke-width="4" stroke-linecap="round"/>`),
};
