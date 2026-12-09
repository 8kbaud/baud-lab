import assert from 'node:assert/strict';
import { REGIONS, calculateCompassSpan, evaluateDeductiveCode } from './app.mjs';

console.log('Running Day 33 772 Treasure Coast Compass Tests...');

assert.equal(REGIONS.length, 4, 'Should contain 4 Treasure Coast regions');
assert.equal(REGIONS[0].code, '772-STU', 'First region should be Stuart');

const span = calculateCompassSpan(100, 90);
assert.equal(span.spanX, 0, 'Cosine of 90 deg is 0');
assert.equal(span.spanY, 100, 'Sine of 90 deg is 100');
assert.equal(span.perimeter, Number((2 * Math.PI * 100).toFixed(4)), 'Perimeter calculation correct');

const evalResult = evaluateDeductiveCode('7727', '7277');
assert.equal(evalResult.exact, 1, 'Should find 1 exact match');
assert.equal(evalResult.partial, 3, 'Should find 3 partial matches');
assert.equal(evalResult.solved, false, 'Should not be solved yet');

const solvedResult = evaluateDeductiveCode('7727', '7727');
assert.equal(solvedResult.solved, true, 'Exact match should solve code');

console.log('All tests passed successfully!');
