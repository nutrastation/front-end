import assert from 'node:assert/strict';
import { PAKISTAN_CITIES, filterPakistanCities } from '../lib/pakistan-cities';

console.log('--- RUNNING PAKISTAN CITIES TESTS ---');

assert.ok(PAKISTAN_CITIES.length >= 100, `Expected 100+ cities, got ${PAKISTAN_CITIES.length}`);
assert.equal(PAKISTAN_CITIES[PAKISTAN_CITIES.length - 1], 'Other', 'Must end with Other');

for (const city of ['Karachi', 'Lahore', 'Islamabad', 'Sargodha', 'Gujranwala', 'Gujrat', 'Swat', 'Gwadar', 'Skardu', 'Mirpur (AJK)']) {
  assert.ok(PAKISTAN_CITIES.includes(city), `Expected city "${city}" in PAKISTAN_CITIES`);
}

const gujMatches = filterPakistanCities('guj');
assert.ok(gujMatches.includes('Gujranwala'), 'Typing "guj" includes Gujranwala');
assert.ok(gujMatches.includes('Gujrat'), 'Typing "guj" includes Gujrat');
assert.equal(gujMatches[gujMatches.length - 1], 'Other', 'Filtered results keep Other at bottom');

const sarMatches = filterPakistanCities('sar');
assert.ok(sarMatches.includes('Sargodha'), 'Typing "sar" includes Sargodha');
assert.equal(sarMatches[sarMatches.length - 1], 'Other', 'Filtered results keep Other at bottom');

const unknownMatches = filterPakistanCities('zzzzvillage');
assert.deepEqual(unknownMatches, ['Other'], 'Unknown query still shows Other fallback');

console.log(`✅ PASSED: ${PAKISTAN_CITIES.length} Pakistan cities & live search filter verified`);
