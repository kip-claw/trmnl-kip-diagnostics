import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { validateDashboard } from '../scripts/validate-fixtures.mjs';

const recipeRoot = new URL('../recipe/', import.meta.url);
const layouts = [
  ['default', new URL('../recipe/markup.liquid', import.meta.url)],
  ...((await readdir(new URL('../recipe/layouts/', import.meta.url))).map((name) => [name, new URL(`../recipe/layouts/${name}`, import.meta.url)]))
];

test('every fixture satisfies the public payload contract', async () => {
  for (const name of await readdir(new URL('../fixtures/', import.meta.url))) {
    const payload = JSON.parse(await readFile(new URL(`../fixtures/${name}`, import.meta.url), 'utf8'));
    assert.deepEqual(validateDashboard(payload), [], name);
  }
});

test('every layout reveals status, freshness, and missing-data guards', async () => {
  for (const [name, path] of layouts) {
    const liquid = await readFile(path, 'utf8');
    assert.match(liquid, /status\.label/, `${name} must show the derived state`);
    assert.match(liquid, /generated_at/, `${name} must show freshness`);
    assert.match(liquid, /\{% if pi %\}/, `${name} must guard Pi data`);
    assert.match(liquid, /\{% if internet %\}/, `${name} must guard Internet data`);
  }
});
