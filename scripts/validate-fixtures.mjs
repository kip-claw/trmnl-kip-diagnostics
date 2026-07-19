import { readdir, readFile } from 'node:fs/promises';

const allowedLevels = new Set(['healthy', 'warning', 'critical', 'unknown']);
const fixtureDir = new URL('../fixtures/', import.meta.url);

export function validateDashboard(value) {
  const errors = [];
  if (!value || typeof value !== 'object' || Array.isArray(value)) return ['payload must be an object'];
  for (const key of ['generated_at', 'status', 'pi', 'internet', 'jobs', 'voice']) if (!(key in value)) errors.push(`missing ${key}`);
  if (Number.isNaN(Date.parse(value.generated_at))) errors.push('generated_at must be an ISO timestamp');
  if (!value.status || !allowedLevels.has(value.status.level)) errors.push('status.level is invalid');
  if (!Array.isArray(value.status?.notices)) errors.push('status.notices must be an array');
  if (value.internet && Number.isNaN(Date.parse(value.internet.tested_at))) errors.push('internet.tested_at must be an ISO timestamp');
  return errors;
}

const names = (await readdir(fixtureDir)).filter((name) => name.endsWith('.json')).sort();
let failures = 0;
for (const name of names) {
  const data = JSON.parse(await readFile(new URL(`../fixtures/${name}`, import.meta.url), 'utf8'));
  const errors = validateDashboard(data);
  if (errors.length) { console.error(`${name}: ${errors.join('; ')}`); failures += 1; }
  else console.log(`${name}: valid`);
}
if (failures) process.exitCode = 1;
