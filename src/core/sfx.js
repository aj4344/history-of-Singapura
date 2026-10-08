// Tiny synthesized sound effects (Web Audio). No audio files to download.
import { state, save } from './state.js';

let ctx = null;
let master = null;
let noiseBuf = null;
let rainNode = null;

function audio() {
  try {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = state.muted ? 0 : 0.55;
      master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function noiseBuffer(ac) {
  if (noiseBuf) return noiseBuf;
  noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
  const data = noiseBuf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return noiseBuf;
}

function noise({ dur, freq, type = 'lowpass', q = 0.8, gain = 0.4, attack = 0.01, loop = false }) {
  const ac = audio();
  if (!ac) return null;
  const src = ac.createBufferSource();
  src.buffer = noiseBuffer(ac);
  src.loop = loop;
  const filter = ac.createBiquadFilter();
  filter.type = type;
  filter.frequency.value = freq;
  filter.Q.value = q;
  const g = ac.createGain();
  const t = ac.currentTime;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + attack);
  if (!loop) g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(filter).connect(g).connect(master);
  src.start(t);
  if (!loop) src.stop(t + dur + 0.05);
  return { src, g };
}

function tone(freq, delay = 0, dur = 0.6, type = 'sine', gain = 0.18) {
  const ac = audio();
  if (!ac) return;
  const o = ac.createOscillator();
  const g = ac.createGain();
  const t = ac.currentTime + delay;
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + dur + 0.05);
}

const safe = (fn) => (...args) => {
  try {
    fn(...args);
  } catch {
    // Sound is optional.
  }
};

export const sfx = {
  page: safe(() => noise({ dur: 0.16, freq: 2400, type: 'bandpass', gain: 0.12 })),
  pop: safe(() => tone(720, 0, 0.12, 'triangle', 0.08)),
  splash: safe(() => {
    noise({ dur: 0.55, freq: 1100, gain: 0.45 });
    tone(220, 0, 0.18, 'sine', 0.08);
  }),
  wave: safe(() => noise({ dur: 1.1, freq: 520, gain: 0.32, attack: 0.25 })),
  thunder: safe(() => noise({ dur: 2.4, freq: 170, gain: 0.9, attack: 0.02 })),
  chime: safe(() => [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.12, 1.1, 'sine', 0.14))),
  right: safe(() => [659.25, 987.77].forEach((f, i) => tone(f, i * 0.09, 0.4, 'triangle', 0.12))),
  wrong: safe(() => tone(185, 0, 0.35, 'sawtooth', 0.06)),
};

export const rain = {
  start: safe(() => {
    if (rainNode) return;
    rainNode = noise({ dur: 0, freq: 1800, type: 'highpass', gain: 0.07, attack: 0.8, loop: true });
  }),
  stop: safe(() => {
    if (!rainNode || !ctx) return;
    const { src, g } = rainNode;
    g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.4);
    src.stop(ctx.currentTime + 2);
    rainNode = null;
  }),
};

export function toggleMute() {
  state.muted = !state.muted;
  save();
  if (master && ctx) master.gain.setTargetAtTime(state.muted ? 0 : 0.55, ctx.currentTime, 0.05);
  return state.muted;
}

// Browsers only allow audio after a user gesture.
export function unlockAudio() {
  audio();
}
