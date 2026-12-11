import assert from 'node:assert/strict';
import { calculateHarmonicFrequency, updateParticleVelocity, serializeHarmonics } from './app.mjs';

const freq0 = calculateHarmonicFrequency(0, 110);
assert.equal(freq0, 110, 'Base harmonic frequency should match mode 0');

const freqHigh = calculateHarmonicFrequency(3, 110, 1.5);
assert.equal(freqHigh, 110 * Math.pow(1.5, 3), 'Higher mode frequency calculation should be correct');

const edgeFreq = calculateHarmonicFrequency(10, 110);
assert.equal(edgeFreq, 110, 'Edge case out of bounds mode should return base frequency');

const vel = updateParticleVelocity(5.0, 2.0, 0.9);
assert.equal(vel, 6.3, 'Particle velocity calculation with damping should match');

const serialized = serializeHarmonics([true, false, true]);
assert.deepEqual(serialized, [1, 0, 1], 'Harmonic serialization should handle boolean/number states correctly');

console.log('PASS: all tests completed successfully.');