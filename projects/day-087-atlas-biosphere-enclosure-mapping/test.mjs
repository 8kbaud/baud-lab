import assert from 'node:assert/strict';
import { calculateScore, checkPolygonCollision, updateEntity } from './app.mjs';

assert.strictEqual(calculateScore(3, 1), 250);
assert.strictEqual(calculateScore(1, 5), 0);

const square = [{x: 0, y: 0}, {x: 100, y: 0}, {x: 100, y: 100}, {x: 0, y: 100}];
assert.strictEqual(checkPolygonCollision(50, 50, square), true);
assert.strictEqual(checkPolygonCollision(150, 150, square), false);

const ent = {x: 10, y: 10, vx: 2, vy: 2};
const updated = updateEntity(ent, {left: 0, right: 100, top: 0, bottom: 100});
assert.strictEqual(updated.x, 12);

console.log('PASS');