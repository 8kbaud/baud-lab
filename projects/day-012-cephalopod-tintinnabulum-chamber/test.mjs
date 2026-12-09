import assert from 'node:assert/strict';
import { calculateVortexRadius, updateTentaclePosition, computeTentacleTension, getHarmonicFrequency } from './app.mjs';

// Test 1: Vortex expansion calculation
const r1 = calculateVortexRadius(5, 1.5, 10);
assert.strictEqual(r1, 20, 'Vortex radius should expand correctly');

// Test 2: Tentacle position interpolation
const pos = updateTentaclePosition(100, 100, 200, 200, 0.1);
assert.strictEqual(pos.x, 110, 'Tentacle X smoothing should interpolate correctly');
assert.strictEqual(pos.y, 110, 'Tentacle Y smoothing should interpolate correctly');

// Test 3: Tentacle tension calculation
const tension = computeTentacleTension(100, 100, 130, 140);
// hypot(30, 40) = 50 * 0.05 = 2.5
assert.strictEqual(tension, 2.5, 'Tentacle tension calculation should match distance ratio');

// Test 4: Harmonic frequency calculation
const freq = getHarmonicFrequency(100, 12);
assert.strictEqual(Math.round(freq), 200, 'Octave jump (12 semitones) should double frequency');

// Test 5: Edge case zero motion
const edgePos = updateTentaclePosition(150, 150, 150, 150, 0.5);
assert.strictEqual(edgePos.x, 150, 'Zero displacement should remain unchanged');
assert.strictEqual(edgePos.y, 150, 'Zero displacement should remain unchanged');

console.log('PASS: All test.mjs assertions successfully verified.');
