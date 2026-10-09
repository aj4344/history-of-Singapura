import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as ch1Art from '../src/art/ch1.js';
import { figure, ship, beast, palm, roundel, seal, singa, crown, CARGO } from '../src/art/kit.js';
import { chapters } from '../src/content/chapters.js';
import { checkWellFormed } from './helpers.js';

const scenes = Object.entries(ch1Art).flatMap(([name, fn]) =>
  name === 'naming' ? [['naming(stand)', () => fn('stand')], ['naming(raise)', () => fn('raise')]] : [[name, fn]],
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
  for (const pose of ['stand', 'point', 'raise', 'spear', 'open']) {
    for (const opts of [{}, { crown: true, cape: true }, { beard: true, flip: true }]) {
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
