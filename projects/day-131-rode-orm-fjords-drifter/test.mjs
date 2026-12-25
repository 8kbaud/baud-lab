import assert from 'node:assert/strict';
import { calculateWindForce, updateShipState, checkCollision } from './app.mjs';

const wf = calculateWindForce(0, 0, { angle: 0, strength: 2.0 });
assert.strictEqual(wf, 2.0, 'Wind force should be maximum when aligned');

const initialState = { x: 100, y: 200, vx: 1, vy: 0, angle: 0, sailAngle: 0, speed: 1.5, score: 0, gameOver: false, distance: 0 };
const updatedState = updateShipState(initialState, { angle: 0, strength: 2.0 });
assert.ok(updatedState.speed > 1.5, 'Speed should increase with favorable wind');

const hit = checkCollision(100, 100, 105, 105, 20);
assert.strictEqual(hit, true, 'Should detect collision when within radius');

const noHit = checkCollision(100, 100, 200, 200, 20);
assert.strictEqual(noHit, false, 'Should not detect collision when far apart');

const edgeState = { x: 100, y: 30, vx: 1, vy: -5, angle: 0, sailAngle: 0, speed: 1.5, score: 0, gameOver: false, distance: 0 };
const boundedState = updateShipState(edgeState, { angle: 0, strength: 0 });
assert.ok(boundedState.y >= 45, 'Ship should respect upper fjord boundary');

console.log('PASS: All Rode Orm navigation assertions verified successfully.');
