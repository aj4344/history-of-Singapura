import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import en from '../src/i18n/en.js';
import ms from '../src/i18n/ms.js';
import zh from '../src/i18n/zh.js';
import ta from '../src/i18n/ta.js';
import { chapters } from '../src/content/chapters.js';
import { mergeChapter } from '../src/core/i18n.js';
import { checkWellFormed } from './helpers.js';

const vars = (s) => [...s.matchAll(/\{\w+\}/g)].map((m) => m[0]).filter((v, i, a) => a.indexOf(v) === i).sort();
// Chinese writes "the 1600s" as the 17th century.
const digits = (s) => (s.replace('17 世纪', '1600').replace(/(\d),(\d{3})/g, '$1$2').match(/\d{4,}/g) || []).sort();

test('every text key used in the code exists in English', () => {
  for (const dir of ['screens', 'games', 'ui']) {
    for (const f of readdirSync(new URL(`../src/${dir}/`, import.meta.url))) {
      const src = readFileSync(new URL(`../src/${dir}/${f}`, import.meta.url), 'utf8');
      for (const [, key] of src.matchAll(/\btr?\('([\w.]+)'/g)) assert.ok(key in en, `${f} uses missing key "${key}"`);
    }
  }
});

for (const [code, pack] of Object.entries({ ms, zh, ta })) {
  test(`${code}: interface text is complete and keeps its placeholders`, () => {
    assert.deepEqual(Object.keys(pack.ui).sort(), Object.keys(en).sort());
    for (const [k, s] of Object.entries(pack.ui)) {
      assert.deepEqual(vars(s), vars(en[k]), `${code} ${k}: placeholders differ`);
      assert.equal(checkWellFormed(s), null, `${code} ${k}`);
    }
  });

  for (const ch of chapters) {
    test(`${code}: chapter ${ch.n} matches the English structure`, () => {
      const tr = pack.chapters[ch.n];
      const { panels, facts, quiz } = ch.content;
      assert.ok(tr.title && tr.era);
      assert.equal(tr.panels.length, panels.length);
      panels.forEach((p, i) => {
        const x = tr.panels[i];
        const at = `${code} ch${ch.n} panel ${i + 1}`;
        if (p.game) return assert.equal(x, null, at);
        assert.ok(x.alt?.length > 8, `${at}: picture description`);
        assert.equal(Boolean(x.caption), Boolean(p.caption), `${at}: caption`);
        assert.equal(Boolean(x.next), Boolean(p.next), `${at}: button`);
        assert.equal(x.bubbles?.length || 0, p.bubbles?.length || 0, `${at}: bubbles`);
      });
      for (const side of ['legend', 'history']) {
        assert.equal(tr.facts[side].length, facts[side].length);
        // Years and counts must survive translation.
        facts[side].forEach((s, i) => assert.deepEqual(digits(tr.facts[side][i]), digits(s), `${code} ch${ch.n} ${side} ${i + 1}`));
        for (const s of tr.facts[side]) assert.equal(checkWellFormed(s), null);
      }
      assert.equal(tr.quiz.length, quiz.length);
      for (const q of tr.quiz) {
        assert.equal(new Set(q.options).size, 4, q.q);
        assert.ok(q.explain);
      }
      const merged = mergeChapter(ch, tr).content;
      assert.deepEqual(merged.quiz.map((q) => q.answer), quiz.map((q) => q.answer));
      assert.deepEqual(merged.facts.sources, facts.sources);
      assert.equal(Boolean(merged.facts.record), Boolean(facts.record));
    });
  }
}
