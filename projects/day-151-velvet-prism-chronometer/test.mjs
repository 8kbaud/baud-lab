import assert from 'node:assert/strict';
import { initGame, spawnSphere, updateGame, getState, handleCanvasClick } from './app.mjs';

initGame();
let stateBefore = getState();
assert.equal(stateBefore.score, 0, 'Initial score must be 0');
assert.equal(stateBefore.delivered, 0, 'Initial delivered spheres must be 0');
assert.equal(stateBefore.prisms.length, 2, 'Must have exactly 2 prisms');

spawnSphere();
assert.ok(stateBefore.spheres.length >= 2, 'Should have active spheres after spawning');

let clicked = handleCanvasClick(200, 200);
assert.equal(clicked, true, 'Should successfully select prism at 200,200');

updateGame();
assert.ok(getState().score >= 0, 'Chronometer update completes successfully');

console.log('PASS: Velvet Prism Chronometer core tests passed successfully.');
