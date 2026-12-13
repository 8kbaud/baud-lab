import assert from 'node:assert/strict';
import { calculateGearTension, updateEscapementMode } from './app.mjs';

const gears = [
  { id: 1, originAngle: 0, angle: 0.5, stress: 0 },
  { id: 2, originAngle: 1.5, angle: 1.5, stress: 0 }
];

const stressVal = calculateGearTension(gears, 2.0, 0.05);
assert.equal(typeof stressVal, 'number');
assert.ok(stressVal > 0, 'Stress should be positive when displaced');
assert.equal(gears[0].stress > 0, true);
assert.equal(gears[1].stress, 0);

const modes = [{ id: 'sideral', active: false }, { id: 'solar', active: true }];
const updated = updateEscapementMode(modes, 'sideral');
assert.equal(updated[0].active, true);
assert.equal(updated[1].active, true);

console.log('PASS');
