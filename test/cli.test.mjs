import test from 'node:test';
import assert from 'node:assert/strict';
import { listPacks, findPack } from '../src/packs.mjs';

test('each published pack has a unique, resolvable name', () => {
  const packs = listPacks();
  assert.ok(packs.length);
  assert.equal(new Set(packs.map(p => p.name)).size, packs.length);
  for (const pack of packs) assert.equal(findPack(pack.name).name, pack.name);
  assert.equal(findPack('unknown-test-pack'), undefined);
});
