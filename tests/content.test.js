import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chapters, chapterByNumber } from '../src/content/chapters.js';

const GAMES = ['storm', 'throw', 'wall', 'stall', 'messenger', 'builder', 'hawker'];

test('chapters are numbered 1..7 in order, with titles and eras', () => {
  assert.deepEqual(chapters.map((c) => c.n), [1, 2, 3, 4, 5, 6, 7]);
  for (const c of chapters) {
    assert.ok(c.title && c.era && c.icon, `chapter ${c.n} is missing title, era or icon`);
  }
  assert.equal(chapterByNumber(1).title, 'The Lion City');
  assert.equal(chapterByNumber(99), undefined);
});

for (const c of chapters.filter((ch) => ch.content)) {
  const { panels, facts, quiz } = c.content;

  test(`chapter ${c.n}: every panel is a valid story panel or a known game`, () => {
    assert.ok(panels.length > 0);
    for (const [i, p] of panels.entries()) {
      if (p.game) {
        assert.ok(GAMES.includes(p.game), `panel ${i + 1}: unknown game "${p.game}"`);
        continue;
      }
      assert.equal(typeof p.art, 'function', `panel ${i + 1}: art must be a function`);
      assert.ok(['legend', 'history'].includes(p.tag), `panel ${i + 1}: tag must be legend or history`);
      assert.ok(p.caption || p.bubbles?.length, `panel ${i + 1}: needs a caption or a bubble`);
      for (const b of p.bubbles || []) {
        assert.ok(b.who && b.text, `panel ${i + 1}: bubble needs a speaker and text`);
        assert.ok(b.x >= 0 && b.x <= 100 && b.y >= 0 && b.y <= 100, `panel ${i + 1}: bubble off the panel`);
        // On wide screens the Legend/History tag fills the top right corner.
        const underTag = b.y < 15 && b.x + (b.w || 42) > 83;
        assert.ok(!underTag, `panel ${i + 1}: bubble covers the Legend/History tag`);
      }
      if (p.sfx) assert.ok(p.sfx.x >= 0 && p.sfx.x <= 100 && p.sfx.y >= 0 && p.sfx.y <= 100);
    }
  });

  test(`chapter ${c.n}: a game panel is never first or last`, () => {
    assert.ok(!panels[0].game && !panels[panels.length - 1].game);
  });

  test(`chapter ${c.n}: facts cover legend and history with https sources`, () => {
    assert.ok(facts.legend.length >= 2 && facts.history.length >= 2);
    assert.ok(facts.sources.length >= 2);
    for (const [label, url] of facts.sources) {
      assert.ok(label.length > 3);
      assert.match(url, /^https:\/\//);
    }
  });

  test(`chapter ${c.n}: quiz questions are answerable`, () => {
    assert.equal(quiz.length, 3);
    for (const q of quiz) {
      assert.equal(q.options.length, 4, q.q);
      assert.equal(new Set(q.options).size, 4, `duplicate options: ${q.q}`);
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4, `bad answer index: ${q.q}`);
      assert.ok(q.explain.length > 10, `missing explanation: ${q.q}`);
    }
    // Correct answers shouldn't always sit in the same slot.
    assert.ok(new Set(quiz.map((q) => q.answer)).size > 1);
  });
}
