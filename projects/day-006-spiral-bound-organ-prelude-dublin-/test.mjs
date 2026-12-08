import assert from 'node:assert/strict';
import { calculateToleranceIndex, getOrganChordProgression } from './simulator.mjs';

console.log('Running tests for Spiral Bound Organ Prelude & Tolerance Simulator...');

const index = calculateToleranceIndex(5, 0.8, 2);
assert.equal(typeof index, 'number');
assert.ok(index >= 0 && index <= 100);

const chord = getOrganChordProgression('D_MINOR');
assert.equal(Array.isArray(chord), true);
assert.equal(chord.length, 4);

console.log('All tests passed successfully!');
