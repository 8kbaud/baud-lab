import assert from 'node:assert/strict';
import { updateSkater } from './app.mjs';

const initialSkater = { x: 400, y: 300, vx: 5, vy: 0, inAir: false, radius: 12 };
const updated = updateSkater(initialSkater, 0.1);

assert.strictEqual(typeof updated.x, 'number');
assert.strictEqual(typeof updated.y, 'number');
assert.strictEqual(typeof updated.vx, 'number');
assert.strictEqual(typeof updated.vy, 'number');
assert.strictEqual(updated.y <= 400 - 12, true);

console.log('PASS: All skater physics assertions passed successfully.');