// Reusable SVG drawing helpers. Every scene is 800x500 and built from these
// pieces, so the whole game ships without a single image file.

export const C = {
  ink: '#1B1411',
  ink2: '#2A201B',
  cream: '#F6EBD9',
  white: '#FFFDF8',
  red: '#B8322A',
  redD: '#8E2520',
  gold: '#D9A441',
  goldL: '#F0CF86',
  teal: '#1F6F6B',
  tealD: '#0F3B3A',
  tealL: '#5FA39C',
  skyTop: '#2F8079',
  skyMid: '#8FC2B8',
};

let uid = 0;
export const uidOf = (p) => `${p}-${++uid}`;

const r1 = (n) => Math.round(n * 10) / 10;

export function rng(seed = 1) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function scene(label, body) {
  return `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

export const layer = (cls, body) => `<g class="${cls}">${body}</g>`;

// Smooth curve through points (Catmull-Rom converted to cubic Bezier).
export function curve(pts) {
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${r1(c1x)},${r1(c1y)} ${r1(c2x)},${r1(c2y)} ${p2[0]},${p2[1]}`;
  }
  return d;
}

// A filled landmass whose top edge follows the given points.
export function land(pts, fill, extra = '') {
  const first = pts[0][0];
  const last = pts[pts.length - 1][0];
  return `<path d="${curve(pts)} L${last},560 L${first},560 Z" fill="${fill}" ${extra}/>`;
}

// Forest seen from afar: rounded tree crowns over a solid base.
export function canopy(y, amp, step, fill, seed = 3, extra = '') {
  const rand = rng(seed);
  let crowns = '';
  for (let x = -120; x <= 920; x += step) {
    const r = step * (0.7 + rand() * 0.6);
    crowns += `<circle cx="${r1(x)}" cy="${r1(y - rand() * amp + r * 0.3)}" r="${r1(r)}"/>`;
  }
  return `<g fill="${fill}" ${extra}><rect x="-200" y="${y}" width="1200" height="${560 - y}"/>${crowns}</g>`;
}

export function sky(stops, { x2 = 0, y2 = 1 } = {}) {
  const id = uidOf('sky');
  const s = stops
    .map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`)
    .join('');
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${s}</linearGradient></defs><rect x="-200" y="-100" width="1200" height="700" fill="url(#${id})"/>`;
}

export function sun(cx, cy, r, color = C.goldL, glow = C.gold, glowSize = 3.2) {
  const id = uidOf('glow');
  return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${glow}" stop-opacity=".75"/><stop offset=".45" stop-color="${glow}" stop-opacity=".25"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient></defs><circle cx="${cx}" cy="${cy}" r="${r * glowSize}" fill="url(#${id})"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}"/>`;
}

export function rays(cx, cy, count, len, color, opacity = 0.18) {
  let d = '';
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const a2 = a + Math.PI / count / 2;
    d += `M${cx},${cy} L${r1(cx + Math.cos(a) * len)},${r1(cy + Math.sin(a) * len)} L${r1(cx + Math.cos(a2) * len)},${r1(cy + Math.sin(a2) * len)} Z `;
  }
  return `<path d="${d}" fill="${color}" opacity="${opacity}"/>`;
}

// Sine-like wave band from x=-200 to 1000.
export function wave(y, amp, len, fill, { phase = 0, extra = '' } = {}) {
  let d = `M${-200 - phase},${y} Q${-200 - phase + len / 4},${y - amp} ${-200 - phase + len / 2},${y}`;
  for (let x = -200 - phase + len / 2; x < 1000; x += len / 2) d += ` T${r1(x + len / 2)},${y}`;
  d += ' L1000,560 L-200,560 Z';
  return `<path d="${d}" fill="${fill}" ${extra}/>`;
}

// Foam highlights riding the crests of a wave() band with the same y, amp, len and phase.
export function foam(y, amp, len, color = C.cream, opacity = 0.7, phase = 0) {
  let d = '';
  const half = len / 7;
  for (let cx = -200 - phase + len / 4; cx < 1000; cx += len) {
    d += `M${r1(cx - half)},${r1(y - amp * 0.4 - 1.5)} Q${r1(cx)},${r1(y - amp * 0.62 - 1.5)} ${r1(cx + half)},${r1(y - amp * 0.4 - 1.5)} `;
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" opacity="${opacity}"/>`;
}

export function cloud(x, y, s, fill, opacity = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})" fill="${fill}" opacity="${opacity}"><ellipse cx="0" cy="0" rx="60" ry="18"/><circle cx="-26" cy="-10" r="20"/><circle cx="6" cy="-20" r="26"/><circle cx="36" cy="-8" r="18"/></g>`;
}

export function stars(n, seed, color = C.cream, maxY = 260) {
  const rand = rng(seed);
  let s = '';
  for (let i = 0; i < n; i++) {
    s += `<circle cx="${r1(rand() * 800)}" cy="${r1(rand() * maxY)}" r="${r1(0.6 + rand() * 1.4)}" fill="${color}" opacity="${r1(0.3 + rand() * 0.7)}"/>`;
  }
  return s;
}

export function birds(list, color = C.ink) {
  return list
    .map(
      ([x, y, s]) =>
        `<path d="M${x - 10 * s},${y} q${5 * s},${-6 * s} ${10 * s},0 q${5 * s},${-6 * s} ${10 * s},0" fill="none" stroke="${color}" stroke-width="${2 * s}" stroke-linecap="round"/>`,
    )
    .join('');
}

export function palm(x, y, h, lean, fill = C.ink, seed = 1) {
  const rand = rng(seed);
  const tx = x + lean;
  const ty = y - h;
  const w = Math.max(3, h / 26);
  let d = `<path d="M${r1(x - w)},${y} Q${r1(x + lean * 0.2 - w)},${r1(y - h * 0.55)} ${r1(tx - w * 0.5)},${ty} L${r1(tx + w * 0.5)},${ty} Q${r1(x + lean * 0.2 + w)},${r1(y - h * 0.55)} ${r1(x + w)},${y} Z"/>`;
  const angles = [-172, -145, -118, -88, -60, -32, -6];
  for (const deg of angles) {
    const a = (deg * Math.PI) / 180;
    const len = h * (0.42 + rand() * 0.14);
    const droop = len * (0.35 + Math.abs(Math.cos(a)) * 0.35);
    const ex = tx + Math.cos(a) * len;
    const ey = ty + Math.sin(a) * len * 0.6 + droop;
    const mx = tx + Math.cos(a) * len * 0.55;
    const my = ty + Math.sin(a) * len * 0.55 - len * 0.12;
    // Separate path per frond so overlapping fronds don't cut holes in each other.
    d += `<path d="M${r1(tx)},${r1(ty)} Q${r1(mx)},${r1(my - len * 0.1)} ${r1(ex)},${r1(ey)} Q${r1(mx)},${r1(my + len * 0.08)} ${r1(tx)},${r1(ty)} Z"/>`;
  }
  return `<g fill="${fill}">${d}</g>`;
}

export function grass(x0, x1, y, h, fill, seed = 7, density = 5) {
  const rand = rng(seed);
  let d = '';
  for (let x = x0; x < x1; x += density) {
    const bh = h * (0.45 + rand() * 0.55);
    const lean = (rand() - 0.5) * 18;
    d += `M${r1(x)},${y} Q${r1(x + lean * 0.3)},${r1(y - bh * 0.6)} ${r1(x + lean)},${r1(y - bh)} Q${r1(x + 2 + lean * 0.2)},${r1(y - bh * 0.5)} ${r1(x + 5)},${y} Z `;
  }
  return `<path d="${d}" fill="${fill}"/>`;
}

export function rain(color = C.cream, opacity = 0.25) {
  const id = uidOf('rain');
  return `<defs><pattern id="${id}" width="22" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><line x1="4" y1="0" x2="4" y2="14" stroke="${color}" stroke-width="1.6"/><line x1="15" y1="17" x2="15" y2="29" stroke="${color}" stroke-width="1.2"/></pattern></defs><rect x="-200" y="-100" width="1200" height="700" fill="url(#${id})" opacity="${opacity}"/>`;
}

export function lightning(pts, color = C.goldL) {
  const d = `M${pts.map((p) => p.join(',')).join(' L')}`;
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="10" stroke-linejoin="round" opacity=".25"/><path d="${d}" fill="none" stroke="${C.white}" stroke-width="3.5" stroke-linejoin="round"/>`;
}

// ---------- Characters ----------

// Each entry is a list of separate shapes. They are drawn as separate <path>s
// because overlapping sub-paths with opposite winding would cut holes.
const ARMS = {
  stand: ['M6,-78 Q12,-66 11,-54 L7,-54 Q8,-66 3,-76 Z'],
  point: ['M5,-80 L34,-81 L34,-76 L5,-73 Z', 'M31.5,-78.5 a3,3 0 1,0 6,0 a3,3 0 1,0 -6,0'],
  raise: ['M5,-79 L19,-101 L23,-99 L9,-74 Z', 'M17.5,-102 a3.5,3.5 0 1,0 7,0 a3.5,3.5 0 1,0 -7,0'],
  spear: ['M6,-78 Q15,-70 19,-62 L16,-59 Q10,-66 3,-74 Z'],
  rifle: ['M6,-78 Q15,-70 19,-62 L16,-59 Q10,-66 3,-74 Z'],
  open: ['M5,-79 L26,-66 L24,-62 L4,-72 Z', 'M23,-64 a3,3 0 1,0 6,0 a3,3 0 1,0 -6,0'],
};

const HEADS = {
  tengkolok: ['M-7.5,-89.5 L-7.5,-96 Q0,-101 7,-97 L12.5,-104.5 L9.5,-92.5 Q2,-91 -7.5,-89.5 Z'],
  bun: ['M-12.5,-92 a3.5,3.5 0 1,0 7,0 a3.5,3.5 0 1,0 -7,0'],
  songkok: ['M-7.5,-91 L-6.5,-102 L8,-101 L9,-91.5 Z'],
  tophat: ['M-11,-93 L13,-93 L13,-96 L8.5,-96 L8.5,-111 L-6.5,-111 L-6.5,-96 L-11,-96 Z'],
  turban: ['M-9,-90 Q-13,-104 1,-106 Q15,-104 11,-92 Q1,-97 -9,-90 Z'],
  helmet: ['M-13,-92 Q-8,-94 -7,-98 Q1,-107 9,-98 Q10,-94 15,-92 Z'],
  cone: ['M-16,-90 L1,-107 L18,-90 Z'],
  hair: ['M-8,-82 Q-13,-104 1,-104 Q11,-103 9.5,-94 Q0,-99 -3,-82 Z'],
  none: [],
};

// What each outfit adds over the legs.
const DRESS = {
  malay: [
    'M-9,-52 L-14,-26 Q0,-21 15,-26 L10,-52 Z', // sampin (waist cloth)
    'M-10,-52 L-17,-59 L-15.5,-60.5 L-8.5,-54 Z', // keris hilt
  ],
  coat: ['M-9,-54 L-15,-20 L-6,-23 L0,-46 L10,-52 Z'],
  skirt: ['M-9,-54 L-15,-14 Q0,-10 15,-14 L10,-54 Z'],
  plain: ['M-9,-52 L-9,-28 L10,-28 L10,-52 Z'],
};

/**
 * Shadow-puppet style human figure. Feet at (x, y), 100 units tall at s=1, facing right.
 */
export function figure({
  x,
  y,
  s = 1,
  flip = false,
  pose = 'stand',
  head = 'tengkolok',
  dress = 'malay',
  crown = false,
  cape = false,
  beard = false,
  fill = C.ink,
  crownFill = C.gold,
}) {
  const parts = [
    'M-6,-30 L-8,0 L-1,0 L0,-30 Z', // back leg
    'M2,-30 L4,0 L12,0 L8,-30 Z', // front leg
    'M-8,-80 Q-11.5,-79 -11,-73 L-9,-50 L11,-50 L12,-73 Q12.5,-79 9,-80 Q0.5,-83 -8,-80 Z', // torso
    'M-2,-85 L3,-85 L3,-79 L-2,-79 Z', // neck
    'M-6,-90 a7,7 0 1,0 14,0 a7,7 0 1,0 -14,0', // head
    'M7,-92 L10.5,-88 L7,-86.5 Z', // nose
    ...(DRESS[dress] || DRESS.malay),
    ...(ARMS[pose] || ARMS.stand),
  ];
  if (!crown) parts.push(...(HEADS[head] || []));
  if (cape) parts.push('M-8,-79 Q-26,-58 -24,-30 Q-19,-35 -14,-33 Q-15,-57 -5,-74 Z');
  if (beard) parts.push('M2,-85 Q6,-77 9.5,-84 Z');
  let extra = '';
  if (pose === 'spear') {
    extra += `<path d="M21,-124 L24,-114 L18,-114 Z M20.2,-114 L17.6,4 L19.6,4 L22.2,-114 Z" fill="${fill}"/>`;
  }
  if (pose === 'rifle') {
    extra += `<path d="M20,-94 L22,-94 L22,-44 L25,-6 L18,-4 L18.5,-44 Z" fill="${fill}"/>`;
  }
  if (crown) {
    extra += `<path class="crown-shape" d="M-6.5,-95 L-8,-106 L-3,-101 L1,-112 L5,-101 L10,-106 L8.5,-95 Z" fill="${crownFill}" stroke="${C.ink}" stroke-width=".8"/>`;
  }
  const sx = flip ? -s : s;
  const body = parts.map((d) => `<path d="${d}"/>`).join('');
  return `<g transform="translate(${x},${y}) scale(${sx},${s})"><g fill="${fill}">${body}</g>${extra}</g>`;
}

function lerp(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

export function sailPath(a, b, c, d, color, battens = 4) {
  let lines = '';
  for (let i = 1; i <= battens; i++) {
    const t = i / (battens + 1);
    const l = lerp(a, b, t);
    const r = lerp(d, c, t);
    lines += `M${r1(l[0])},${r1(l[1])} L${r1(r[0])},${r1(r[1])} `;
  }
  return `<path d="M${a} L${b} L${c} L${d} Z" fill="${color}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/><path d="${lines}" stroke="${C.ink}" stroke-width="1.6" opacity=".55"/>`;
}

/** Malay sailing ship with canted tanja sails. Waterline at (x, y), ~250 wide at s=1. */
export function ship({ x, y, s = 1, flip = false, sail = C.red, hull = C.ink, tilt = 0, inner = '', cls = '' }) {
  const sx = flip ? -s : s;
  const body =
    `<path d="M-118,-34 Q-104,-12 -80,-10 L80,-10 Q104,-12 122,-40 L126,-45 Q114,16 60,18 L-60,18 Q-110,14 -123,-39 Z" fill="${hull}"/>` +
    `<path d="M-44,-10 L-40,-24 L2,-24 L6,-10 Z" fill="${hull}"/>` +
    `<path d="M-50,-22 Q-19,-38 12,-22 Z" fill="${hull}"/>` +
    `<path d="M-70,-10 L-70,-114 M20,-10 L20,-160" stroke="${hull}" stroke-width="4"/>` +
    sailPath([-72, -18], [-100, -92], [-50, -112], [-34, -26], sail, 3) +
    sailPath([18, -20], [-28, -120], [44, -152], [70, -36], sail, 4) +
    `<path d="M20,-160 L48,-153 L20,-146 Z" fill="${C.gold}"/>` +
    `<path d="M118,-40 L140,-58 M-118,-34 L-136,-46" stroke="${hull}" stroke-width="3"/>`;
  return `<g class="${cls}" transform="translate(${x},${y}) rotate(${tilt}) scale(${sx},${s})">${body}${inner}</g>`;
}

/** Gold Malay crown (mahkota). Centered at (x, y), 80 wide at s=1. */
export function crown(x, y, s = 1, extra = '') {
  return `<g transform="translate(${x},${y}) scale(${s})" ${extra}><path d="M-30,14 L-34,-18 L-18,-4 L-10,-26 L0,-8 L10,-26 L18,-4 L34,-18 L30,14 Z" fill="${C.gold}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/><rect x="-31" y="10" width="62" height="12" rx="3" fill="${C.gold}" stroke="${C.ink}" stroke-width="3"/><circle cx="0" cy="16" r="4" fill="${C.red}"/><circle cx="-18" cy="16" r="3" fill="${C.teal}"/><circle cx="18" cy="16" r="3" fill="${C.teal}"/><circle cx="-34" cy="-20" r="3" fill="${C.goldL}"/><circle cx="-10" cy="-28" r="3" fill="${C.goldL}"/><circle cx="10" cy="-28" r="3" fill="${C.goldL}"/><circle cx="34" cy="-20" r="3" fill="${C.goldL}"/></g>`;
}

function maneShape(cx, cy, rOut, rIn, n) {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2;
    const rr = i % 2 ? rIn : rOut;
    d += `${i ? 'L' : 'M'}${r1(cx + Math.cos(a) * rr)},${r1(cy + Math.sin(a) * rr)} `;
  }
  return d + 'Z';
}

/**
 * The beast from the Malay Annals: red body, black head, white breast.
 * Ground at (x, y), facing left, ~210 wide at s=1. `silhouette` paints it all in one colour.
 */
export function beast({ x, y, s = 1, flip = false, silhouette = null, eyes = true }) {
  const body = silhouette || C.red;
  const head = silhouette || C.ink;
  const chest = silhouette || C.cream;
  const sx = flip ? -s : s;
  return `<g transform="translate(${x},${y}) scale(${sx},${s})">
    <path d="M86,-54 Q112,-62 110,-92 Q109,-104 118,-106" fill="none" stroke="${body}" stroke-width="7" stroke-linecap="round"/>
    <circle cx="118" cy="-106" r="7" fill="${head}"/>
    <path d="M-50,-72 Q-10,-84 40,-76 Q76,-72 86,-54 Q92,-38 86,-22 L92,0 L77,0 L71,-22 Q40,-30 0,-28 L-26,-27 L-24,0 L-39,0 L-44,-30 Q-58,-46 -50,-72 Z" fill="${body}"/>
    <path d="M60,-30 L56,0 L42,0 L46,-30 Z M-6,-28 L-10,0 L-22,0 L-18,-28 Z" fill="${body}" opacity="${silhouette ? 1 : 0.85}"/>
    <path d="M-54,-70 Q-66,-46 -50,-24 Q-38,-32 -36,-52 Q-40,-66 -54,-70 Z" fill="${chest}"/>
    <path d="${maneShape(-62, -88, 32, 24, 13)}" fill="${head}"/>
    <path d="M-72,-102 L-66,-122 L-56,-104 Z" fill="${head}"/>
    <ellipse cx="-74" cy="-84" rx="18" ry="16" fill="${head}"/>
    <path d="M-86,-90 Q-104,-86 -102,-74 Q-96,-66 -82,-70 Z" fill="${head}"/>
    ${eyes ? `<ellipse cx="-80" cy="-90" rx="4" ry="2.6" fill="${C.goldL}"/><circle cx="-81" cy="-90" r="1.4" fill="${C.ink}"/>` : ''}
  </g>`;
}

/** Malay palace (istana) on stilts, silhouette. Base at (x, y). */
export function istana(x, y, s = 1, fill = C.ink) {
  return `<g transform="translate(${x},${y}) scale(${s})" fill="${fill}">
    <path d="M-56,0 L-56,-16 M-28,0 L-28,-16 M0,0 L0,-16 M28,0 L28,-16 M56,0 L56,-16" stroke="${fill}" stroke-width="5"/>
    <rect x="-64" y="-44" width="128" height="30"/>
    <path d="M-80,-40 L-44,-92 L44,-92 L80,-40 Z"/>
    <path d="M-46,-88 L-20,-122 L20,-122 L46,-88 Z"/>
    <path d="M-50,-96 L-38,-82 M-38,-96 L-50,-82 M38,-96 L50,-82 M50,-96 L38,-82 M-24,-128 L-14,-116 M-14,-128 L-24,-116 M14,-128 L24,-116 M24,-128 L14,-116" stroke="${fill}" stroke-width="4" stroke-linecap="round"/>
    <rect x="-20" y="-36" width="12" height="16" fill="${C.goldL}" opacity=".85"/>
    <rect x="10" y="-36" width="12" height="16" fill="${C.goldL}" opacity=".85"/>
  </g>`;
}

/** Simple stilt house (rumah panggung). */
export function hut(x, y, s = 1, fill = C.ink, lit = false) {
  return `<g transform="translate(${x},${y}) scale(${s})" fill="${fill}">
    <path d="M-20,0 L-20,-12 M0,0 L0,-12 M20,0 L20,-12" stroke="${fill}" stroke-width="4"/>
    <rect x="-24" y="-30" width="48" height="20"/>
    <path d="M-32,-28 L-14,-54 L14,-54 L32,-28 Z"/>
    ${lit ? `<rect x="-6" y="-26" width="10" height="10" fill="${C.goldL}"/>` : ''}
  </g>`;
}

/** Generic modern skyline, used faintly on the title screen. */
export function skyline(x, y, fill, opacity = 0.35) {
  const blocks = [
    [0, 70, 22], [24, 110, 18], [44, 90, 26], [72, 150, 20], [94, 120, 24], [120, 180, 16],
    [138, 130, 22], [162, 96, 18], [182, 160, 24], [208, 118, 20], [230, 84, 26],
  ];
  const rects = blocks.map(([bx, h, w]) => `<rect x="${x + bx}" y="${y - h}" width="${w}" height="${h}"/>`).join('');
  return `<g fill="${fill}" opacity="${opacity}">${rects}<rect x="${x + 124}" y="${y - 200}" width="4" height="22"/></g>`;
}

// ---------- Small icons ----------

function singaFace() {
  let mane = '';
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    mane += `<circle cx="${r1(32 + Math.cos(a) * 22)}" cy="${r1(35 + Math.sin(a) * 22)}" r="8"/>`;
  }
  return `<g fill="${C.red}" stroke="${C.ink}" stroke-width="2">${mane}</g><circle cx="32" cy="35" r="22" fill="${C.red}"/><circle cx="17" cy="19" r="6" fill="${C.gold}" stroke="${C.ink}" stroke-width="2"/><circle cx="47" cy="19" r="6" fill="${C.gold}" stroke="${C.ink}" stroke-width="2"/><circle cx="32" cy="37" r="17" fill="${C.gold}" stroke="${C.ink}" stroke-width="2"/><ellipse cx="32" cy="44" rx="9" ry="6.5" fill="${C.cream}"/><path d="M28.5,40 L35.5,40 L32,44 Z" fill="${C.ink}"/><circle cx="25" cy="34" r="3" fill="${C.ink}"/><circle cx="39" cy="34" r="3" fill="${C.ink}"/><circle cx="26" cy="33" r="1" fill="#fff"/><circle cx="40" cy="33" r="1" fill="#fff"/><path d="M29,47 Q32,50 35,47" stroke="${C.ink}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
}

/** Singa, the lion-cub narrator. 64x64 icon. */
export function singa(cls = 'avatar') {
  return `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true">${singaFace()}</svg>`;
}

/** The Lion Seal badge awarded at the end of a chapter. */
export function seal() {
  let scallop = '';
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    scallop += `<circle cx="${r1(60 + Math.cos(a) * 48)}" cy="${r1(60 + Math.sin(a) * 48)}" r="9"/>`;
  }
  return `<svg class="seal" viewBox="0 0 120 142" aria-hidden="true">
    <path d="M40,88 L26,136 L42,127 L50,141 L60,96 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M80,88 L94,136 L78,127 L70,141 L60,96 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>
    <g fill="${C.gold}" stroke="${C.ink}" stroke-width="3">${scallop}</g>
    <circle cx="60" cy="60" r="48" fill="${C.gold}"/>
    <circle cx="60" cy="60" r="38" fill="${C.cream}" stroke="${C.ink}" stroke-width="3"/>
    <g transform="translate(28,26)">${singaFace()}</g>
  </svg>`;
}

const ROUNDEL_ICONS = {
  crown: crown(0, 4, 0.9),
  rock: `<path d="M-30,22 Q-38,-2 -18,-18 Q2,-30 22,-16 Q38,0 30,22 Z" fill="${C.ink}"/><path d="M-36,-26 l-10,-6 M-34,-14 l-12,0 M-32,-36 l-6,-10" stroke="${C.red}" stroke-width="4" stroke-linecap="round"/>`,
  fish: `<path d="M-30,0 Q-10,-20 18,-6 L30,-16 L28,0 L30,16 L18,6 Q-10,20 -30,0 Z M-30,-2 L-58,-1 L-30,2 Z" fill="${C.ink}"/><circle cx="-18" cy="-3" r="3" fill="${C.cream}"/>`,
  ship: ship({ x: 0, y: 18, s: 0.3, sail: C.red }),
  shield: `<path d="M0,-34 L28,-24 Q28,14 0,32 Q-28,14 -28,-24 Z" fill="${C.ink}"/><path d="M0,-20 L4,-6 L18,-6 L7,3 L11,17 L0,8 L-11,17 L-7,3 L-18,-6 L-4,-6 Z" fill="${C.gold}"/>`,
  flag: `<circle cx="-10" cy="0" r="22" fill="${C.red}"/><circle cx="-1" cy="-2" r="19" fill="${C.cream}"/>${[[4, -14], [14, -7], [10, 5], [-2, 5], [-6, -7]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="3.4" fill="${C.red}"/>`).join('')}`,
  bowl: `<path d="M-32,-2 L32,-2 Q30,26 0,28 Q-30,26 -32,-2 Z" fill="${C.ink}"/><path d="M-12,-10 q-6,-10 0,-18 M0,-10 q-6,-10 0,-18 M12,-10 q-6,-10 0,-18" stroke="${C.ink}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M10,-6 L40,-30 M16,-4 L44,-24" stroke="${C.red}" stroke-width="4" stroke-linecap="round"/>`,
};

export function roundel(icon) {
  return `<svg class="roundel" viewBox="-50 -50 100 100" aria-hidden="true"><circle r="47" fill="${C.red}" stroke="${C.ink}" stroke-width="3"/><circle r="40" fill="${C.cream}" stroke="${C.gold}" stroke-width="4"/>${ROUNDEL_ICONS[icon] || ''}</svg>`;
}

/** Cargo icons for the storm mini-game (drawn around 0,0, ~44 units). */
export const CARGO = {
  sack: `<path d="M-16,20 Q-22,0 -12,-12 L-6,-18 L6,-18 L12,-12 Q22,0 16,20 Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="3"/><path d="M-8,-18 L8,-18" stroke="${C.red}" stroke-width="4"/>`,
  jar: `<path d="M-10,-20 L10,-20 L8,-14 Q20,-6 18,8 Q14,22 0,22 Q-14,22 -18,8 Q-20,-6 -8,-14 Z" fill="${C.teal}" stroke="${C.ink}" stroke-width="3"/><path d="M-16,2 L16,2" stroke="${C.cream}" stroke-width="3"/>`,
  chest: `<rect x="-20" y="-12" width="40" height="32" rx="3" fill="${C.redD}" stroke="${C.ink}" stroke-width="3"/><path d="M-20,-2 L20,-2" stroke="${C.ink}" stroke-width="3"/><rect x="-4" y="-6" width="8" height="10" fill="${C.gold}" stroke="${C.ink}" stroke-width="2"/>`,
  gong: `<circle cx="0" cy="2" r="18" fill="${C.gold}" stroke="${C.ink}" stroke-width="3"/><circle cx="0" cy="2" r="6" fill="${C.goldL}" stroke="${C.ink}" stroke-width="2"/>`,
  spice: `<rect x="-18" y="-10" width="36" height="30" rx="4" fill="#8a5a2b" stroke="${C.ink}" stroke-width="3"/><path d="M-14,-10 Q0,-26 14,-10 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="3"/>`,
};
