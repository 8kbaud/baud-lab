import assert from 'node:assert/strict';
import { parseMatrixCode, sampleRecords } from './archive.mjs';

console.log('Running archive tests...');

const parsed = parseMatrixCode('S 2530 791 S1');
assert.equal(parsed.valid, true);
assert.equal(parsed.likelyPressingPlant, 'Polydor/DG Hanover (Stamper)');

assert.equal(sampleRecords.length, 2);
assert.equal(sampleRecords[0].pressingYear, 1978);

console.log('All archive tests passed successfully!');
