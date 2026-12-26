import { t } from '../core/i18n.js';
import { state } from '../core/state.js';
import { toggleMute } from '../core/sfx.js';
import { render } from './dom.js';

const svg = (d, extra = '') =>
  `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;

export const icons = {
  back: svg('<path d="M15 5l-7 7 7 7"/>'),
  left: svg('<path d="M14 6l-6 6 6 6"/>'),
  right: svg('<path d="M10 6l6 6-6 6"/>'),
  home: svg('<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/>'),
  soundOn: svg('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/>'),
  soundOff: svg('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/>'),
  scroll: svg('<path d="M7 4h11a2 2 0 012 2v1h-4"/><path d="M16 7v11a2 2 0 01-2 2H6a2 2 0 01-2-2v-1h10"/><path d="M7 4a2 2 0 00-2 2v11"/><path d="M9 9h4M9 13h4"/>', 'width="18" height="18"'),
  lens: svg('<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>', 'width="18" height="18"'),
  lock: svg('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>', 'width="18" height="18"'),
};

export const muteButton = () =>
  `<button class="btn icon-btn" data-mute aria-pressed="${state.muted}" aria-label="${t('mute')}">${state.muted ? icons.soundOff : icons.soundOn}</button>`;

export function wireMute(root) {
  const btn = root.querySelector('[data-mute]');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const muted = toggleMute();
    render(btn, muted ? icons.soundOff : icons.soundOn);
    btn.setAttribute('aria-pressed', String(muted));
  });
}
