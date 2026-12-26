// Mini-game: The Messenger. Four choices on the ridge, no combat and no wrong
// answers: each choice changes what the player sees, never whether they win.
import gsap from 'gsap';
import { regiment, fourAbreast, lastStand, opiumHill, remember } from '../art/ch5.js';
import { t } from '../core/i18n.js';
import { sfx } from '../core/sfx.js';
import { render } from '../ui/dom.js';
import { openGame } from './shell.js';

const STEPS = [regiment, fourAbreast, lastStand, opiumHill];

export function messengerGame(stage, { onWin, reduced = false }) {
  const g = openGame(stage, {
    cls: 'g-msg',
    key: 'g5',
    art: regiment(),
    reduced,
    controls: '<div class="story" data-story></div>',
    onStart: () => step(0),
  });
  const story = g.$('[data-story]');

  function draw(art) {
    render(g.$('.art'), art());
    // The words below the picture tell the story, so don't describe it twice.
    g.$('.art svg').setAttribute('aria-hidden', 'true');
    if (!reduced) g.keep(gsap.from(g.$('.art'), { opacity: 0, duration: 0.5 }));
  }

  function tell(text, buttons) {
    render(story, `<p>${text}</p><div class="choices">${buttons.map(([label], i) => `<button class="btn" data-c="${i}">${label}</button>`).join('')}</div>`);
    story.querySelectorAll('button').forEach((b, i) => b.addEventListener('click', buttons[i][1]));
    g.say(text);
    story.querySelector('button').focus({ preventScroll: true });
  }

  function step(i) {
    if (i >= STEPS.length) {
      draw(remember);
      story.replaceChildren();
      sfx.chime();
      g.card(t('g5.win.title'), [t('g5.win')], t('g.go'), onWin);
      return;
    }
    const k = `g5.n${i + 1}`;
    if (i) draw(STEPS[i]);
    sfx.page();
    const pick = (c) => () => {
      sfx.pop();
      tell(t(`${k}.r${c}`), [[t('g.go'), () => step(i + 1)]]);
    };
    tell(t(k), [[t(`${k}.a`), pick('a')], [t(`${k}.b`), pick('b')]]);
  }

  return g.stop;
}
