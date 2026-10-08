// Player progress, kept in localStorage. Storage can be blocked (private mode,
// previews), so every access is guarded and the game still runs without it.

const KEY = 'singapura:v1';

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

export const state = { completed: {}, muted: false, ...load() };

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
