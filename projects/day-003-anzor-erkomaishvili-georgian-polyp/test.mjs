import assert from 'node:assert/strict';
import { georgianModes, calculateOperationalTolerance } from './archive.mjs';

console.log('Running Day 3 Tests...');

assert.equal(georgianModes.length, 3, 'Should have 3 Georgian modes');
assert.equal(georgianModes[0].region, 'Kakheti');

const test1 = calculateOperationalTolerance(20, 90);
assert.equal(test1.status, 'Operational Tolerance Zone');
assert.equal(test1.toleranceIndex, 84);

console.log('All tests passed successfully.');
