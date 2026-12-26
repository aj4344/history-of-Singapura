import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as ch1Art from '../src/art/ch1.js';
import * as ch2Art from '../src/art/ch2.js';
import * as ch3Art from '../src/art/ch3.js';
import * as ch4Art from '../src/art/ch4.js';
import * as ch5Art from '../src/art/ch5.js';
import * as ch6Art from '../src/art/ch6.js';
import * as ch7Art from '../src/art/ch7.js';
import { GOODS, DISHES, NEEDS } from '../src/art/props.js';
import { figure, ship, beast, palm, roundel, seal, singa, crown, CARGO } from '../src/art/kit.js';
import { chapters } from '../src/content/chapters.js';
import { checkWellFormed } from './helpers.js';

const scenes = [ch1Art, ch2Art, ch3Art, ch4Art, ch5Art, ch6Art, ch7Art].flatMap((mod, i) =>
  Object.entries(mod).flatMap(([name, fn]) =>
    name === 'naming'
      ? [['ch1 naming(stand)', () => fn('stand')], ['ch1 naming(raise)', () => fn('raise')]]
      : [[`ch${i + 1} ${name}`, fn]],
  ),
);

for (const [name, fn] of scenes) {
  test(`scene ${name} renders valid, labelled SVG`, () => {
    const svg = fn();
    assert.match(svg, /^<svg viewBox="0 0 800 500"/);
    assert.match(svg, /role="img" aria-label="[^"]{20,}"/, 'needs a meaningful aria-label');
    assert.equal(checkWellFormed(svg), null);
    assert.doesNotMatch(svg, /NaN|undefined|\[object/, 'no broken numbers or values');
  });

  test(`scene ${name} has no duplicate ids`, () => {
    const ids = [...fn().matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length);
  });
}

test('gradient ids stay unique when two scenes share the page', () => {
  const ids = [...(ch1Art.storm() + ch1Art.storm()).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length);
});

test('every figure pose and option renders cleanly', () => {
  for (const pose of ['stand', 'point', 'raise', 'spear', 'rifle', 'open']) {
    for (const opts of [{}, { crown: true, cape: true }, { beard: true, flip: true }, { head: 'helmet', dress: 'plain' }, { head: 'tophat', dress: 'coat' }, { head: 'bun', dress: 'skirt' }]) {
      const out = figure({ x: 10, y: 20, pose, ...opts });
      assert.equal(checkWellFormed(out), null, pose);
      assert.doesNotMatch(out, /NaN|undefined/, pose);
    }
  }
});

test('kit pieces render cleanly', () => {
  const pieces = [
    ship({ x: 0, y: 0 }), beast({ x: 0, y: 0 }), beast({ x: 0, y: 0, silhouette: '#000' }),
    palm(0, 0, 100, 10), seal(), singa(), crown(0, 0), ...Object.values(CARGO),
    ...Object.values(GOODS), ...Object.values(DISHES), ...Object.values(NEEDS),
  ];
  for (const p of pieces) {
    assert.equal(checkWellFormed(p), null);
    assert.doesNotMatch(p, /NaN|undefined/);
  }
});

test('every chapter has a roundel icon', () => {
  const empty = roundel('no-such-icon').length;
  for (const c of chapters) assert.ok(roundel(c.icon).length > empty, `missing icon "${c.icon}"`);
});
