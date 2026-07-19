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

test('every layout reveals status, freshness, guarded metrics, and renderer-safe markup', async () => {
  for (const [name, path] of layouts) {
    const liquid = await readFile(path, 'utf8');
    assert.match(liquid, /status\.label/, `${name} must show the derived state`);
    assert.match(liquid, /generated_at/, `${name} must show freshness`);
    assert.match(liquid, /\{% if pi %\}/, `${name} must guard Pi data`);
    assert.match(liquid, /\{% if internet %\}/, `${name} must guard Internet data`);
    assert.match(liquid, /\{% if jobs %\}/, `${name} must guard job data`);
    assert.match(liquid, /\{% if voice %\}/, `${name} must guard voice data`);
    assert.doesNotMatch(liquid, /\bopacity\s*:/i, `${name} must not use unsupported opacity`);
    assert.doesNotMatch(liquid, /@font-face|font-family/i, `${name} must use TRMNL fonts`);
    assert.doesNotMatch(liquid, /\basync\b|window\.onload|addEventListener\s*\(\s*['\"]load/i, `${name} must not use renderer-unsafe API calls`);
  }
});

test('settings use a safe demo endpoint and configurable polling URL', async () => {
  const settings = await readFile(new URL('../recipe/settings.yml', import.meta.url), 'utf8');
  assert.match(settings, /polling_url: '\{\{ trmnl\.plugin_settings\.custom_fields_values\.diagnostics_url \}\}'/);
  assert.match(settings, /default: https:\/\/raw\.githubusercontent\.com\/kip-claw\/trmnl-kip-diagnostics\/main\/fixtures\/healthy\.json/);
  assert.match(settings, /placeholder: https:\/\/example\.com\/api\/trmnl\.json/);
  assert.doesNotMatch(settings, /kip\.computer/);
});

test('the default layout uses TRMNL title-bar and outlined metric components', async () => {
  const liquid = await readFile(new URL('../recipe/markup.liquid', import.meta.url), 'utf8');
  assert.match(liquid, /class="title_bar"/, 'default layout must use the Framework title bar');
  assert.match(liquid, /class="grid grid--cols-3 gap--small"/, 'default layout must group metrics in a Framework grid');
  assert.equal((liquid.match(/class="item outline p--small"/g) ?? []).length, 9, 'default layout must use nine outlined metric items');
  assert.match(liquid, /voice\.audio_minutes_30d/, 'default layout must show the published voice-usage metric');
});
