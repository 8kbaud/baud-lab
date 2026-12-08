import assert from 'node:assert/strict';
import { calculateAbcQuality, evaluateVojtaHeight } from './app.mjs';

console.log('Running Alpoge ABC & Vojta verification tests...');

const res1 = calculateAbcQuality(2, 3, 5);
assert.strictEqual(res1.c, 5);
assert.strictEqual(res1.radical, 30);
assert(typeof res1.quality === 'number');

const vojt = evaluateVojtaHeight(15.4, 2, 5.0);
assert.strictEqual(vojt.anomaly, true);
assert.strictEqual(vojt.status, 'Anomaly Detected');

console.log('All tests passed successfully!');
