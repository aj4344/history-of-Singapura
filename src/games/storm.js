// Mini-game: Storm Crossing.
// Waves flood the ship. Throw cargo overboard to stay afloat, then offer the
// crown to the sea to calm the storm (as told in the Malay Annals).
import gsap from 'gsap';
import { C, scene, sky, cloud, rain as rainArt, lightning, wave, foam, ship, figure, crown, CARGO } from '../art/kit.js';
import { sfx, rain } from '../core/sfx.js';
import { render, svgNodes } from '../ui/dom.js';

const CARGO_LIST = [
  { kind: 'sack', name: 'rice sack', x: -66, y: -30 },
  { kind: 'jar', name: 'porcelain jar', x: -20, y: -52 },
  { kind: 'chest', name: 'treasure chest', x: 30, y: -30 },
  { kind: 'spice', name: 'spice box', x: 62, y: -30 },
  { kind: 'gong', name: 'bronze gong', x: 20, y: -82 },
];

const SHIP_X = 400;
const SHIP_Y = 338;
const SHIP_S = 1.5;
const CROWN_POS = { x: 93.5, y: -67.5 }; // prince's crown, in ship coordinates

// Front-to-back wave bands: base y, amplitude, wavelength, speed, colour, foam.
const WAVES = [
  { key: 'back', y: 300, amp: 18, len: 190, speed: 30, fill: '#163432' },
  { key: 'front1', y: 372, amp: 24, len: 220, speed: 55, fill: C.tealD, foam: 0.55 },
  { key: 'front2', y: 438, amp: 30, len: 260, speed: 80, fill: '#0a2423', foam: 0.45 },
];

function stormScene() {
  const cargo = CARGO_LIST.map(
    (c, i) =>
      `<g class="cargo-item" data-i="${i}" role="button" tabindex="0" aria-label="Throw the ${c.name} overboard (key ${i + 1})" style="cursor:pointer"><g transform="translate(${c.x},${c.y}) scale(.8)"><rect x="-28" y="-28" width="56" height="56" fill="transparent"/>${CARGO[c.kind]}</g></g>`,
  ).join('');
  const people =
    figure({ x: -98, y: -16, s: 0.5, pose: 'open' }) +
    `<circle data-glow cx="${CROWN_POS.x}" cy="${CROWN_POS.y}" r="13" fill="${C.goldL}" opacity="0"/>` +
    `<g data-prince>${figure({ x: 94, y: -16, s: 0.5, pose: 'stand', crown: true, cape: true, flip: true })}</g>` +
    `<circle data-crown-hit role="button" aria-label="Offer the crown to the sea" cx="${CROWN_POS.x}" cy="${CROWN_POS.y}" r="20" fill="transparent" style="cursor:pointer;display:none"/>`;
  const shipMarkup = ship({ x: 0, y: 0, s: 1, sail: C.redD, inner: people + cargo + '<g data-fx></g>' });

  const waves = WAVES.map(
    (w) =>
      `<g data-wave="${w.key}">${wave(w.y, w.amp, w.len, w.fill)}${w.foam ? foam(w.y, w.amp, w.len, C.cream, w.foam) : ''}</g>`,
  );

  return scene(
    'Storm Crossing. The prince\'s ship is tossed by a storm. Throw cargo overboard to keep it afloat.',
    `<g data-calm-sky>${sky([[0, C.gold], [0.55, C.goldL], [1, C.cream]])}</g>` +
      `<g data-storm-sky>${sky([[0, '#0b1212'], [0.55, '#1d2b2a'], [1, '#3a4844']])}${cloud(150, 60, 2.2, '#2c3b39', 0.9)}${cloud(560, 50, 2.6, '#26302f', 0.95)}${cloud(380, 120, 1.8, '#33423f', 0.8)}</g>` +
      `<g data-bolt opacity="0">${lightning([[620, 30], [590, 130], [628, 142], [574, 290]])}</g>` +
      waves[0] +
      `<g data-ship transform="translate(${SHIP_X},${SHIP_Y}) scale(${SHIP_S})">${shipMarkup}</g>` +
      `<g data-rain>${rainArt(C.cream, 0.28)}</g>` +
      waves[1] +
      waves[2],
  );
}

export function stormGame(stage, { onWin, reduced = false }) {
  let assist = 0;
  let cleanupRun = null;

  function start() {
    cleanupRun?.();
    cleanupRun = run();
  }

  function run() {
    const tweens = [];
    const keep = (t) => (tweens.push(t), t);
    const g = { calm: 0, lurch: 0, lurchY: 0 };
    let phase = 'intro';
    let water = 0;
    let progress = 0;
    let t = 0;
    let nextWave = 2.4;
    let waveCount = 0;
    const rise = 2.2 * (1 - assist * 0.2);
    const waveHit = 9 * (1 - assist * 0.2);
    const thrown = new Set();

    render(
      stage,
      `<div class="game">
        <div class="panel">
          <div class="art">${stormScene()}</div>
          <div class="flash"></div>
          <div class="hud" aria-hidden="true">
            <span class="label">Bintan</span>
            <div class="track"><div class="fill"></div></div>
            <span class="label">Temasek</span>
          </div>
          <div class="meter" role="meter" aria-label="Water in the ship" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="water"></div></div>
          <div class="meter-label" aria-hidden="true">WATER</div>
          <div class="overlay" data-overlay>
            <div class="card">
              <h2>Storm Crossing</h2>
              <p>Waves are flooding the ship! Throw cargo overboard to keep it afloat.</p>
              <p><b>Tip:</b> each throw drains some water, so don't waste cargo while the ship is still dry.</p>
              <button class="btn btn-red" data-start>Set sail!</button>
            </div>
          </div>
        </div>
        <div class="controls">
          <button class="btn btn-gold" data-throw disabled>Throw cargo (5)</button>
          <span class="hint hide-sm">Tap the cargo, or press keys 1–5</span>
          <button class="btn btn-red" data-crown hidden>Offer the crown</button>
        </div>
        <p class="sr-only" aria-live="assertive" data-live></p>
      </div>`,
    );

    const $ = (s) => stage.querySelector(s);
    const svg = $('.art svg');
    // Story scenes are pictures (role="img"), which hides their children from
    // screen readers. The game scene holds buttons, so it must be a group.
    svg.setAttribute('role', 'group');
    const shipEl = svg.querySelector('[data-ship]');
    const fx = svg.querySelector('[data-fx]');
    const waveEls = WAVES.map((w) => ({ ...w, el: svg.querySelector(`[data-wave="${w.key}"]`) }));
    const waterEl = $('.meter .water');
    const meter = $('.meter');
    const fill = $('.track .fill');
    const throwBtn = $('[data-throw]');
    const crownBtn = $('[data-crown]');
    const crownHit = svg.querySelector('[data-crown-hit]');
    const live = $('[data-live]');
    const panel = $('.panel');

    const say = (msg) => {
      live.textContent = msg;
    };

    function overlay(title, body, label, action) {
      const o = document.createElement('div');
      o.className = 'overlay';
      o.dataset.overlay = '';
      render(o, `<div class="card"><h2></h2><p></p><button class="btn btn-red"></button></div>`);
      o.querySelector('h2').textContent = title;
      o.querySelector('p').textContent = body;
      const b = o.querySelector('button');
      b.textContent = label;
      b.addEventListener('click', action);
      panel.appendChild(o);
      if (!reduced) keep(gsap.from(o.querySelector('.card'), { scale: 0.8, opacity: 0, duration: 0.35, ease: 'back.out(2)' }));
      b.focus();
    }

    function splash(x, y, big = false) {
      const n = big ? 12 : 7;
      let drops = '';
      for (let i = 0; i < n; i++) drops += `<circle cx="${x}" cy="${y}" r="${big ? 4 : 3}" fill="${C.cream}"/>`;
      const ring = `<ellipse cx="${x}" cy="${y}" rx="8" ry="3" fill="none" stroke="${big ? C.goldL : C.cream}" stroke-width="3"/>`;
      const nodes = svgNodes(drops + ring);
      nodes.forEach((nd) => fx.appendChild(nd));
      const circles = nodes.filter((nd) => nd.tagName === 'circle');
      const ringEl = nodes.find((nd) => nd.tagName === 'ellipse');
      circles.forEach((c, i) => {
        const a = Math.PI + (i / (n - 1)) * Math.PI;
        keep(gsap.to(c, {
          x: Math.cos(a) * (big ? 40 : 26),
          y: Math.sin(a) * (big ? 50 : 32),
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          onComplete: () => c.remove(),
        }));
      });
      keep(gsap.to(ringEl, {
        attr: { rx: big ? 90 : 34, ry: big ? 18 : 8 },
        opacity: 0,
        duration: big ? 1.6 : 0.8,
        ease: 'power1.out',
        onComplete: () => ringEl.remove(),
      }));
    }

    function updateHUD() {
      waterEl.style.height = `${water}%`;
      meter.classList.toggle('danger', water > 70);
      meter.setAttribute('aria-valuenow', String(Math.round(water)));
      fill.style.width = `${progress * 100}%`;
    }

    function cargoLeft() {
      return CARGO_LIST.length - thrown.size;
    }

    function throwCargo(i) {
      if (!(phase === 'storm' || phase === 'crown') || thrown.has(i)) return;
      thrown.add(i);
      const item = svg.querySelector(`.cargo-item[data-i="${i}"]`);
      item.setAttribute('tabindex', '-1');
      item.style.pointerEvents = 'none';
      water = Math.max(0, water - 24);
      const left = cargoLeft();
      throwBtn.textContent = left ? `Throw cargo (${left})` : 'No cargo left';
      throwBtn.disabled = left === 0;
      say(`You threw the ${CARGO_LIST[i].name} overboard. ${left} left.`);
      const c = CARGO_LIST[i];
      const dx = c.x < 0 ? -70 : 60;
      keep(gsap.timeline()
        .to(item, { x: dx * 0.5, y: -50, rotation: 200, transformOrigin: '50% 50%', duration: 0.35, ease: 'power2.out' })
        .to(item, { x: dx, y: 70 - c.y, rotation: 420, scale: 0.6, duration: 0.45, ease: 'power2.in' })
        .add(() => {
          item.style.display = 'none';
          splash(c.x + dx, 40);
          sfx.splash();
        }));
    }

    function nextCargo() {
      const i = CARGO_LIST.findIndex((_, k) => !thrown.has(k));
      if (i >= 0) throwCargo(i);
    }

    // Flooding slows while the captain speaks, so there is time to read and act.
    const floodRate = () => (phase === 'crown' ? 0.5 : 1);

    function bigWave() {
      waveCount++;
      water += waveHit * floodRate();
      sfx.wave();
      keep(gsap.to(g, { lurch: -9, lurchY: 10, duration: 0.25, yoyo: true, repeat: 1, ease: 'sine.inOut' }));
      if (waveCount % 2 === 0) {
        const bolt = svg.querySelector('[data-bolt]');
        bolt.setAttribute('transform', `translate(${Math.round(Math.random() * 300 - 260)},0)`);
        keep(gsap.fromTo(bolt, { opacity: 1 }, { opacity: 0, duration: 0.5, delay: 0.05 }));
        if (!reduced) keep(gsap.fromTo($('.flash'), { opacity: 0.35 }, { opacity: 0, duration: 0.4 }));
        keep(gsap.delayedCall(0.25, sfx.thunder));
      }
    }

    function enterCrownPhase() {
      phase = 'crown';
      progress = 0.86;
      const bubble = document.createElement('div');
      bubble.className = 'bubble';
      bubble.dataset.captain = '';
      bubble.style.cssText = 'left:4%;top:16%;--w:46%';
      render(bubble, '<span class="who">Ship\'s Captain</span>');
      bubble.append('Your Highness! The storm will not stop. The sea wants something precious… your crown!');
      panel.appendChild(bubble);
      if (!reduced) keep(gsap.from(bubble, { scale: 0, transformOrigin: '0% 100%', duration: 0.4, ease: 'back.out(2)' }));
      sfx.pop();
      crownBtn.hidden = false;
      crownHit.style.display = '';
      crownHit.setAttribute('tabindex', '0');
      keep(gsap.to(svg.querySelector('[data-glow]'), { opacity: 0.85, duration: 0.6, repeat: -1, yoyo: true }));
      say('The captain says: the sea wants your crown. Press C or the Offer the crown button.');
      crownBtn.focus();
    }

    function offerCrown() {
      if (phase !== 'crown') return;
      phase = 'calming';
      crownBtn.hidden = true;
      throwBtn.disabled = true;
      crownHit.style.display = 'none';
      panel.querySelector('[data-captain]')?.remove();
      gsap.killTweensOf(svg.querySelector('[data-glow]'));
      svg.querySelector('[data-glow]').setAttribute('opacity', '0');
      svg.querySelector('[data-prince] .crown-shape').style.display = 'none';

      const [flying] = svgNodes(`<g>${crown(CROWN_POS.x, CROWN_POS.y, 0.22)}</g>`);
      fx.appendChild(flying);
      keep(gsap.timeline()
        .to(flying, { y: -60, rotation: 180, transformOrigin: '50% 50%', duration: 0.5, ease: 'power2.out' })
        .to(flying, { x: 50, y: 110, rotation: 400, duration: 0.6, ease: 'power2.in' })
        .add(() => {
          flying.remove();
          splash(CROWN_POS.x + 50, 40, true);
          sfx.splash();
          calmTheSea();
        }));
      say('You offered the crown to the sea.');
    }

    function calmTheSea() {
      rain.stop();
      sfx.chime();
      throwBtn.hidden = true;
      keep(gsap.to(g, { calm: 1, duration: 2.6, ease: 'power2.out' }));
      keep(gsap.to(svg.querySelector('[data-storm-sky]'), { opacity: 0, duration: 2.6 }));
      keep(gsap.to(svg.querySelector('[data-rain]'), { opacity: 0, duration: 1.5 }));
      const state = { water, progress };
      keep(gsap.to(state, {
        water: 0,
        progress: 1,
        duration: 2.4,
        ease: 'power1.inOut',
        onUpdate: () => {
          water = state.water;
          progress = state.progress;
        },
      }));
      keep(gsap.delayedCall(2.8, () => {
        phase = 'won';
        say('The storm is calmed!');
        overlay('The sea is calm!', 'The crown is gone, but the storm has passed. Temasek lies ahead.', 'Continue', () => onWin());
      }));
    }

    function lose() {
      phase = 'lost';
      rain.stop();
      crownBtn.hidden = true;
      throwBtn.disabled = true;
      panel.querySelector('[data-captain]')?.remove();
      say('The ship is sinking.');
      overlay(
        'The ship is sinking!',
        'Too much water came aboard. Try again, and save your cargo for when the water rises high.',
        'Try again',
        () => {
          assist = Math.min(assist + 1, 3);
          start();
        },
      );
    }

    function tick(_time, deltaMs) {
      const dt = Math.min(deltaMs / 1000, 0.05);
      t += dt;
      const amp = 1 - 0.75 * g.calm;
      const rock = (reduced ? 0.4 : 1) * (Math.sin(t * 1.6) * 7 * amp) + g.lurch;
      const bob = (reduced ? 0.4 : 1) * (Math.sin(t * 2.1) * 6 * amp) + g.lurchY;
      shipEl.setAttribute('transform', `translate(${SHIP_X},${(SHIP_Y + bob).toFixed(1)}) rotate(${rock.toFixed(2)}) scale(${SHIP_S})`);
      const sy = 1 - 0.65 * g.calm;
      for (const w of waveEls) {
        const x = ((t * w.speed * (1 - 0.6 * g.calm)) % w.len).toFixed(1);
        w.el.setAttribute('transform', `translate(${x},${(w.y * (1 - sy)).toFixed(1)}) scale(1,${sy.toFixed(3)})`);
      }

      if (phase === 'storm' || phase === 'crown') {
        water += rise * floodRate() * dt;
        if (phase === 'storm') {
          progress = Math.min(0.86, progress + dt / 24);
          if (progress >= 0.86) enterCrownPhase();
        }
        nextWave -= dt;
        if (nextWave <= 0) {
          bigWave();
          nextWave = 2.6 + Math.random() * 0.8;
        }
        if (water >= 100) {
          water = 100;
          lose();
        }
      }
      updateHUD();
    }

    // ---- Wiring ----
    $('[data-start]').addEventListener('click', () => {
      $('[data-overlay]').remove();
      phase = 'storm';
      throwBtn.disabled = false;
      rain.start();
      sfx.thunder();
      say('The storm begins. Water is coming in.');
      throwBtn.focus();
    });
    throwBtn.addEventListener('click', nextCargo);
    crownBtn.addEventListener('click', offerCrown);
    crownHit.addEventListener('click', offerCrown);
    svg.querySelectorAll('.cargo-item').forEach((item) => {
      item.addEventListener('click', () => throwCargo(Number(item.dataset.i)));
    });

    function onKey(e) {
      if (e.target.closest?.('.cargo-item') && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        throwCargo(Number(e.target.closest('.cargo-item').dataset.i));
        return;
      }
      if (e.target === crownHit && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        offerCrown();
        return;
      }
      const n = Number(e.key);
      if (n >= 1 && n <= CARGO_LIST.length) throwCargo(n - 1);
      if (e.key === 'c' || e.key === 'C') offerCrown();
    }
    document.addEventListener('keydown', onKey);
    gsap.ticker.add(tick);
    updateHUD();
    $('[data-start]').focus();

    return () => {
      gsap.ticker.remove(tick);
      document.removeEventListener('keydown', onKey);
      tweens.forEach((tw) => tw.kill());
      gsap.killTweensOf(g);
      rain.stop();
    };
  }

  start();
  return () => cleanupRun?.();
}
