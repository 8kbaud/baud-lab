import assert from 'node:assert/strict';
import { calculatePhytolithIndex } from './app.mjs';

const flora = [{ genus: 'Testus', location: 'Lab A' }, { genus: 'Specimen B', location: 'Lab B' }];
const res = calculatePhytolithIndex(flora, 100, 0.1, 'TEST-TAXA');

assert.strictEqual(res.length, 2, 'Should return 2 samples');
assert.strictEqual(res[0].depthTier, 1, 'First depthTier is 1');
assert.strictEqual(res[0].spectralScore, 110, 'Math check for depthTier 1 base 100 factor 0.1');
assert.strictEqual(res[0].specimenId, 'TEST-TAXA-1-TESTUS', 'Specimen ID format check');
assert.throws(() => calculatePhytolithIndex('not-array', 100), /Samples must be an array/, 'Should throw if samples not array');

console.log('ALL TESTS PASSED');