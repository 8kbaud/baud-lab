import assert from 'node:assert/strict';
import { computeDiffractionStep } from './app.mjs';

const result = computeDiffractionStep(3.0, 0.5, 1.0);

assert.equal(typeof result, 'object', 'Result must be an object');
assert.equal(result.frequency, 3.0, 'Frequency should match input');
assert.equal(result.phase, 0.5, 'Phase should match input');
assert.equal(Array.isArray(result.points), true, 'Points must be an array');
assert.equal(result.points.length, 120, 'Should generate 120 sample points');
assert.equal(typeof result.energy, 'number', 'Energy must be a numeric value');
assert.ok(result.energy >= 0, 'Energy must be non-negative');

console.log('PASS');