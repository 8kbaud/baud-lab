import assert from 'node:assert/strict';
import { calculateVortexRadius, updateTentaclePosition, computeTentacleTension, getHarmonicFrequency, calculateTurbulenceDecay } from './app.mjs';

const r1 = calculateVortexRadius(5, 1.5, 10);
assert.strictEqual(r1, 20, 'Vortex radius should expand correctly');

const pos = updateTentaclePosition(100, 100, 200, 200, 0.1);
assert.strictEqual(pos.x, 110, 'Tentacle X smoothing should interpolate correctly');
assert.strictEqual(pos.y, 110, 'Tentacle Y smoothing should interpolate correctly');

const tension = computeTentacleTension(100, 100, 130, 140);
assert.strictEqual(tension, 2.5, 'Tentacle tension calculation should match distance ratio');

const freq = getHarmonicFrequency(100, 12);
assert.strictEqual(Math.round(freq), 200, 'Octave jump (12 semitones) should double frequency');

const decay = calculateTurbulenceDecay(50, 5);
assert.strictEqual(decay, 45, 'Turbulence energy should decay properly');

const edgePos = updateTentaclePosition(150, 150, 150, 150, 0.5);
assert.strictEqual(edgePos.x, 150, 'Zero displacement X should remain unchanged');
assert.strictEqual(edgePos.y, 150, 'Zero displacement Y should remain unchanged');

console.log('PASS: All test.mjs assertions successfully verified.');