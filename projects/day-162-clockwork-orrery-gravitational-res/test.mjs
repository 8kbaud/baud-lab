import assert from 'node:assert/strict';
import { calculateOrbitalResonance, updateCelestialPosition, calculateGravitationalStability } from './app.mjs';

const res1 = calculateOrbitalResonance(100, 5, 2);
assert.equal(res1, 12.944);

const res2 = calculateOrbitalResonance(50, 0, 1);
assert.equal(res2, 0);

const pos = updateCelestialPosition({ x: 0, y: 0 }, 1, 100, 200, 200, 0);
assert.deepEqual(pos, { x: 300, y: 200 });

const stab1 = calculateGravitationalStability(50, 50);
assert.equal(stab1, 100);

const stab2 = calculateGravitationalStability(60, 50);
assert.equal(stab2, 68);

console.log('PASS: all orrery calculations verified successfully.');
