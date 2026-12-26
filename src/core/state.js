// Player progress, kept in localStorage. Storage can be blocked (private mode,
// previews), so every access is guarded and the game still runs without it.

const KEY = 'singapura:v1';
const LANG_CODES = ['en', 'ms', 'zh', 'ta'];

// Saved data may be missing, old or hand-edited, so keep only well-formed values.
function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    const completed = {};
    if (raw && typeof raw.completed === 'object' && raw.completed !== null) {
      for (const [n, v] of Object.entries(raw.completed)) {
        const stars = Number(v?.stars);
        if (/^\d+$/.test(n) && stars >= 1 && stars <= 3) completed[n] = { stars: Math.round(stars) };
      }
    }
    return { completed, muted: raw?.muted === true, lang: LANG_CODES.includes(raw?.lang) ? raw.lang : 'en' };
  } catch {
    return { completed: {}, muted: false, lang: 'en' };
  }
}

export const state = load();

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Progress just won't persist.
  }
}

export function completeChapter(n, stars) {
  const prev = state.completed[n]?.stars || 0;
  state.completed[n] = { stars: Math.max(prev, stars) };
  save();
}

export const reducedMotion = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
