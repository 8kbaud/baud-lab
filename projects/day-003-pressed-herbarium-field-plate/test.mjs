import assert from 'node:assert/strict';
import { calculateScore, updateSpecimenPosition } from './app.mjs';

assert.equal(calculateScore(0.3, 10, 2), 0);
assert.equal(calculateScore(0.9, 5, 2), Math.floor(200 * 0.9 + 50));
assert.equal(calculateScore(1.0, 0, 5), 500);

const spec = { x: 100, y: 100, vx: 10, vy: -10 };
const updated = updateSpecimenPosition(spec, 500, 500, 1);
assert.equal(updated.x, 110);
assert.equal(updated.y, 90);

console.log('PASS: all tests passed successfully.');