import { test } from 'node:test';
import assert from 'node:assert/strict';

// state.js reads localStorage once on import, so each case loads a fresh copy.
async function loadWith(stored) {
  const saved = {};
  globalThis.localStorage = {
    getItem: () => stored,
    setItem: (k, v) => {
      saved[k] = v;
    },
  };
  const mod = await import(`../src/core/state.js?case=${Math.random()}`);
  return { ...mod, saved };
}

test('starts fresh when nothing is saved', async () => {
  const { state } = await loadWith(null);
  assert.deepEqual(state, { completed: {}, muted: false, lang: 'en' });
});

test('survives corrupted or hand-edited save data', async () => {
  for (const bad of ['not json', '{"completed":null}', '{"completed":{"1":{"stars":"lots"},"x":{"stars":2}}}', '[]']) {
    const { state, completeChapter } = await loadWith(bad);
    assert.deepEqual(state.completed, {}, bad);
    completeChapter(1, 2);
    assert.deepEqual(state.completed, { 1: { stars: 2 } }, bad);
  }
});

test('keeps a known language and drops an unknown one', async () => {
  assert.equal((await loadWith('{"lang":"ta"}')).state.lang, 'ta');
  assert.equal((await loadWith('{"lang":"xx"}')).state.lang, 'en');
});

test('keeps the best score and saves it', async () => {
  const { state, completeChapter, saved } = await loadWith('{"completed":{"1":{"stars":2}},"muted":true}');
  assert.equal(state.muted, true);
  completeChapter(1, 1);
  assert.equal(state.completed[1].stars, 2, 'a worse score must not overwrite a better one');
  completeChapter(1, 3);
  assert.equal(state.completed[1].stars, 3);
  assert.match(Object.values(saved).at(-1), /"stars":3/);
});

test('still works when storage is blocked', async () => {
  globalThis.localStorage = {
    getItem: () => {
      throw new Error('blocked');
    },
    setItem: () => {
      throw new Error('blocked');
    },
  };
  const { state, completeChapter } = await import(`../src/core/state.js?case=${Math.random()}`);
  assert.doesNotThrow(() => completeChapter(1, 3));
  assert.equal(state.completed[1].stars, 3);
});
