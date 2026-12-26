// Languages. English lives in the content files and i18n/en.js. The other
// languages are loaded only when chosen, so they cost nothing by default.
import en from '../i18n/en.js';
import { state, save } from './state.js';

export const LANGS = [
  { code: 'en', label: 'English' },
  { code: 'ms', label: 'Melayu' },
  { code: 'zh', label: '中文', html: 'zh-Hans', font: 'Noto+Sans+SC:wght@400;700' },
  { code: 'ta', label: 'தமிழ்', font: 'Noto+Sans+Tamil:wght@400;700' },
];

const LOADERS = {
  ms: () => import('../i18n/ms.js'),
  zh: () => import('../i18n/zh.js'),
  ta: () => import('../i18n/ta.js'),
};

let pack = { ui: en, chapters: {} };

export const lang = () => state.lang;

/** Looks up an interface string and fills in {placeholders}. */
export function t(key, vars = {}) {
  const s = pack.ui[key] ?? en[key] ?? key;
  return s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
}

/** Loads the saved language. Falls back to English if the file cannot be fetched. */
export async function loadLang(code = state.lang) {
  let next = { ui: en, chapters: {} };
  if (LOADERS[code]) {
    try {
      next = (await LOADERS[code]()).default;
    } catch {
      code = 'en';
    }
  }
  pack = next;
  state.lang = code;
  const info = LANGS.find((l) => l.code === code);
  document.documentElement.lang = info.html || code;
  if (info.font && !document.querySelector(`link[data-font="${code}"]`)) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.dataset.font = code;
    link.href = `https://fonts.googleapis.com/css2?family=${info.font}&display=swap`;
    document.head.appendChild(link);
  }
}

export async function setLang(code) {
  await loadLang(code);
  save();
}

/** Lays a translated chapter over the English one. Pure, so tests can use it. */
export function mergeChapter(ch, tr) {
  if (!tr) return ch;
  const c = ch.content;
  return {
    ...ch,
    title: tr.title,
    era: tr.era ?? ch.era,
    content: c && {
      ...c,
      panels: c.panels.map((p, i) => {
        const x = tr.panels[i];
        if (p.game || !x) return p;
        return {
          ...p,
          alt: x.alt,
          caption: x.caption ?? p.caption,
          next: x.next ?? p.next,
          bubbles: p.bubbles?.map((b, k) => ({ ...b, who: x.bubbles[k][0], text: x.bubbles[k][1] })),
        };
      }),
      facts: { ...c.facts, legend: tr.facts.legend, history: tr.facts.history },
      quiz: c.quiz.map((q, i) => ({ ...q, ...tr.quiz[i] })),
    },
  };
}

export const localize = (ch) => mergeChapter(ch, pack.chapters[ch.n]);
