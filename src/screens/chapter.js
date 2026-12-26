import gsap from 'gsap';
import { singa, seal } from '../art/kit.js';
import { chapters } from '../content/chapters.js';
import { completeChapter, reducedMotion } from '../core/state.js';
import { sfx, unlockAudio } from '../core/sfx.js';
import { localize, t } from '../core/i18n.js';
import { stormGame } from '../games/storm.js';
import { throwGame } from '../games/throw.js';
import { wallGame } from '../games/wall.js';
import { stallGame } from '../games/stall.js';
import { messengerGame } from '../games/messenger.js';
import { builderGame } from '../games/builder.js';
import { hawkerGame } from '../games/hawker.js';
import { icons, muteButton, wireMute } from '../ui/icons.js';
import { render } from '../ui/dom.js';
import { starsMarkup } from './chapters.js';

const GAMES = {
  storm: stormGame,
  throw: throwGame,
  wall: wallGame,
  stall: stallGame,
  messenger: messengerGame,
  builder: builderGame,
  hawker: hawkerGame,
};

const tagMarkup = (tag) =>
  tag === 'history'
    ? `<span class="tag history">${icons.lens} ${t('tag.history')}</span>`
    : `<span class="tag legend">${icons.scroll} ${t('tag.legend')}</span>`;

function panelMarkup(p) {
  const bubbles = (p.bubbles || [])
    .map(
      (b) =>
        `<div class="bubble ${b.tail === 'right' ? 'tail-right' : ''}" style="left:${b.x}%;top:${b.y}%;--w:${b.w || 42}%"><span class="who">${b.who}</span>${b.text}</div>`,
    )
    .join('');
  const sfxText = p.sfx
    ? `<div class="sfx ${p.sfx.small ? 'small' : ''}" style="left:${p.sfx.x}%;top:${p.sfx.y}%">${p.sfx.text}</div>`
    : '';
  const caption = p.caption ? `<p class="caption ${p.captionPos || ''}">${singa()}<span>${p.caption}</span></p>` : '';
  return `<div class="panel-wrap"><div class="panel"><div class="art">${p.art()}</div>${tagMarkup(p.tag)}${bubbles}${sfxText}</div>${caption}</div>`;
}

const plain = (html) => html.replace(/<[^>]+>/g, '');

export function chapterScreen(app, ch, startAt = 0) {
  const { panels, facts, quiz } = ch.content;
  const reduced = reducedMotion();
  let idx = Math.min(Math.max(0, startAt), panels.length - 1);
  let mode = 'panel';
  let busy = false;
  let alive = true;
  let enterTl = null;
  let drift = null;
  let pageTurn = null;
  let stopGame = null;

  render(
    app,
    `<div class="screen chapter">
      <header class="topbar">
        <a class="btn icon-btn" href="#/chapters" aria-label="${t('back.chapters')}">${icons.back}</a>
        <div class="title"><div class="eyebrow">${t('chapter.n', { n: ch.n })} · ${ch.era}</div><h1>${ch.title}</h1></div>
        ${muteButton()}
      </header>
      <div class="stage"></div>
      <p class="sr-only" aria-live="polite" data-live></p>
    </div>`,
  );
  wireMute(app);
  const stage = app.querySelector('.stage');
  const live = app.querySelector('[data-live]');

  function stopAnims() {
    enterTl?.kill();
    drift?.kill();
    enterTl = drift = null;
    stopGame?.();
    stopGame = null;
  }

  function dots() {
    return `<div class="dots" aria-hidden="true">${panels
      .map((_, k) => `<span class="${k < idx ? 'done' : k === idx ? 'now' : ''}"></span>`)
      .join('')}</div>`;
  }

  function showStep(dir = 1) {
    if (!alive) return; // the player left this screen mid page-turn
    stopAnims();
    // Redrawing the stage drops focus, so hand it to the matching new button.
    const refocus = mode !== 'panel' || stage.contains(document.activeElement);
    const p = panels[idx];
    if (p.game) {
      mode = 'game';
      stopGame = GAMES[p.game](stage, {
        reduced,
        onWin: () => go(idx + 1),
      });
      return;
    }
    mode = 'panel';
    render(
      stage,
      `${panelMarkup(p)}
      ${dots()}
      <div class="controls">
        <button class="btn btn-ghost" data-prev ${idx === 0 ? 'disabled' : ''}>${icons.left} ${t('back')}</button>
        <span class="hint hide-sm">${t('hint.panel')}</span>
        <button class="btn btn-red" data-next>${p.next || t('next')} ${icons.right}</button>
      </div>`,
    );
    if (p.alt) stage.querySelector('.art svg').setAttribute('aria-label', p.alt);
    stage.querySelector('.panel').addEventListener('click', next);
    stage.querySelector('[data-next]').addEventListener('click', next);
    stage.querySelector('[data-prev]').addEventListener('click', prev);
    if (refocus) stage.querySelector(dir < 0 && idx > 0 ? '[data-prev]' : '[data-next]').focus({ preventScroll: true });

    const said = [p.caption, ...(p.bubbles || []).map((b) => `${b.who}: ${b.text}`), p.sfx?.text].filter(Boolean);
    live.textContent = t('panel.live', { n: idx + 1, total: panels.length, text: plain(said.join(' ')) });

    if (reduced) return;
    const svg = stage.querySelector('.art svg');
    const bubbleEls = stage.querySelectorAll('.bubble');
    // Sound effects marked `after` land once every bubble has been read.
    const sfxAt = p.sfx?.after ? 0.9 + bubbleEls.length * 0.8 : 0.35;
    const captionEl = stage.querySelector('.caption');
    const sfxEls = stage.querySelectorAll('.sfx');
    enterTl = gsap.timeline();
    enterTl
      .from(stage.querySelector('.panel-wrap'), { x: 40 * dir, opacity: 0, duration: 0.45, ease: 'power3.out' })
      .from(svg, { scale: 1.06, duration: 1.2, ease: 'power2.out', transformOrigin: '50% 50%' }, 0);
    if (captionEl) enterTl.from(captionEl, { y: -10, opacity: 0, duration: 0.35 }, 0.2);
    if (sfxEls.length) {
      enterTl.from(sfxEls, { scale: 2.6, opacity: 0, rotation: -25, duration: 0.45, ease: 'back.out(2)' }, sfxAt);
    }
    bubbleEls.forEach((b, k) => {
      enterTl.from(b, {
        scale: 0,
        opacity: 0,
        transformOrigin: b.classList.contains('tail-right') ? '100% 100%' : '0% 100%',
        duration: 0.4,
        ease: 'back.out(2.2)',
        onStart: sfx.pop,
      }, 0.6 + k * 0.8);
    });
    drift = gsap.timeline({ defaults: { duration: 5, ease: 'sine.out' } }); // stops within 5 seconds (WCAG 2.2.2)
    drift
      .fromTo(svg.querySelectorAll('.l-back'), { x: -5 }, { x: 5 }, 0)
      .fromTo(svg.querySelectorAll('.l-mid'), { x: -10 }, { x: 10 }, 0)
      .fromTo(svg.querySelectorAll('.l-front'), { x: -18 }, { x: 18 }, 0);
  }

  function go(to, dir = 1) {
    if (to >= panels.length) {
      stopAnims();
      showFacts();
      return;
    }
    idx = Math.max(0, to);
    const wrap = stage.querySelector('.panel-wrap');
    if (reduced || mode === 'game' || !wrap) {
      showStep(dir);
      return;
    }
    busy = true;
    pageTurn = gsap.to(wrap, {
      x: -30 * dir,
      opacity: 0,
      duration: 0.2,
      ease: 'power2.in',
      onComplete: () => {
        busy = false;
        showStep(dir);
      },
    });
  }

  function next() {
    unlockAudio();
    if (mode !== 'panel' || busy) return;
    // First tap finishes the entrance animation; the next one turns the page.
    if (enterTl && enterTl.progress() < 1) {
      enterTl.progress(1);
      return;
    }
    sfx.page();
    go(idx + 1, 1);
  }

  function prev() {
    if (mode !== 'panel' || busy || idx === 0) return;
    let to = idx - 1;
    if (panels[to].game) to -= 1;
    sfx.page();
    go(to, -1);
  }

  function onKey(e) {
    if (mode !== 'panel') return;
    if (!e.key.startsWith('Arrow') && e.target.closest?.('button, a')) return; // focused controls handle Space and Enter
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      next();
    } else if (e.key === 'ArrowLeft') {
      prev();
    }
  }
  document.addEventListener('keydown', onKey);

  // ---------- Legend or History? ----------
  function showFacts() {
    mode = 'facts';
    // Chapters with no legend compare the popular story with the record instead.
    const v = facts.record ? '2' : '';
    const li = (s) => `<li>${s}</li>`;
    render(
      stage,
      `<div class="card facts">
        <h2 class="card-title" tabindex="-1">${t(`facts.title${v}`)}</h2>
        <p class="lead">${t(`facts.lead${v}`)}</p>
        <div class="vs-grid">
          <section class="vs-col legend"><header>${icons.scroll} ${t(`facts.legend${v}`)}</header><ul>${facts.legend.map(li).join('')}</ul></section>
          <section class="vs-col history"><header>${icons.lens} ${t(`facts.history${v}`)}</header><ul>${facts.history.map(li).join('')}</ul></section>
        </div>
        <p class="sources"><b>${t('facts.sources')}</b> ${facts.sources
          .map(([label, url]) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`)
          .join(' · ')}</p>
      </div>
      <div class="controls">
        <button class="btn btn-ghost" data-back>${icons.left} ${t('facts.story')}</button>
        <button class="btn btn-red" data-quiz>${t('facts.quiz')} ${icons.right}</button>
      </div>`,
    );
    stage.querySelector('[data-back]').addEventListener('click', () => go(panels.length - 1, -1));
    stage.querySelector('[data-quiz]').addEventListener('click', () => showQuiz(0, 0));
    live.textContent = `${t(`facts.title${v}`)} ${t('facts.live')}`;
    if (!reduced) gsap.from('.vs-col', { y: 20, opacity: 0, duration: 0.45, stagger: 0.15 });
    stage.querySelector('.card-title').focus({ preventScroll: true });
    stage.querySelector('.card-title').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }

  // ---------- Quiz ----------
  function showQuiz(qi, score) {
    mode = 'quiz';
    const q = quiz[qi];
    render(
      stage,
      `<div class="card quiz">
        <p class="kicker">${t('quiz.n', { n: qi + 1, total: quiz.length })}</p>
        <h2 class="quiz-q">${q.q}</h2>
        <div class="quiz-options">${q.options
          .map((o, k) => `<button class="btn" data-opt="${k}">${'ABCD'[k]}. ${o}</button>`)
          .join('')}</div>
        <p class="feedback" aria-live="polite"></p>
        <div class="row"><button class="btn btn-red" data-continue hidden>${qi + 1 < quiz.length ? t('quiz.next') : t('quiz.result')} ${icons.right}</button></div>
      </div>`,
    );
    const opts = [...stage.querySelectorAll('[data-opt]')];
    const feedback = stage.querySelector('.feedback');
    const cont = stage.querySelector('[data-continue]');
    let gained = 0;
    opts.forEach((btn) =>
      btn.addEventListener('click', () => {
        const pick = Number(btn.dataset.opt);
        opts.forEach((b) => (b.disabled = true));
        opts[q.answer].classList.add('right');
        if (pick === q.answer) {
          gained = 1;
          sfx.right();
          feedback.textContent = `${t('quiz.right')} ${q.explain}`;
        } else {
          btn.classList.add('wrong');
          sfx.wrong();
          feedback.textContent = `${t('quiz.wrong')} ${q.explain}`;
        }
        cont.hidden = false;
        cont.focus();
      }),
    );
    cont.addEventListener('click', () =>
      qi + 1 < quiz.length ? showQuiz(qi + 1, score + gained) : showResult(score + gained),
    );
    if (!reduced) gsap.from(opts, { y: 12, opacity: 0, duration: 0.3, stagger: 0.06, clearProps: 'opacity,transform' });
    opts[0].focus();
  }

  // ---------- Result ----------
  function showResult(score) {
    mode = 'result';
    const stars = Math.max(1, score);
    completeChapter(ch.n, stars);
    const nextCh = chapters.find((c) => c.n === ch.n + 1);
    const teaser = nextCh ? t('done.next', { n: nextCh.n, title: localize(nextCh).title }) : t('done.all');
    render(
      stage,
      `<div class="card badge-wrap">
        ${seal()}
        <h2 class="card-title" tabindex="-1">${t('done.title')}</h2>
        ${starsMarkup(stars, 'big-stars')}
        <p>${t('done.text', { score, total: quiz.length })}</p>
        <p class="teaser">${teaser}</p>
        <div class="row">
          <button class="btn" data-replay>${t('done.again')}</button>
          ${nextCh ? `<a class="btn" href="#/chapters">${t('title.chapters')}</a><a class="btn btn-red" href="#/chapter/${nextCh.n}">${t('done.play', { n: nextCh.n })} ${icons.right}</a>` : `<a class="btn btn-red" href="#/chapters">${t('title.chapters')} ${icons.right}</a>`}
        </div>
      </div>`,
    );
    stage.querySelector('[data-replay]').addEventListener('click', () => {
      idx = 0;
      showStep(1);
    });
    sfx.chime();
    live.textContent = t('done.live', { n: stars });
    stage.querySelector('.card-title').focus({ preventScroll: true });
    if (!reduced) {
      gsap.from('.badge-wrap .seal', { scale: 0, rotation: -120, duration: 0.8, ease: 'back.out(1.6)' });
      gsap.from('.big-stars', { scale: 0, duration: 0.5, delay: 0.4, ease: 'back.out(3)' });
    }
  }

  showStep(1);

  return () => {
    alive = false;
    pageTurn?.kill();
    stopAnims();
    document.removeEventListener('keydown', onKey);
  };
}
