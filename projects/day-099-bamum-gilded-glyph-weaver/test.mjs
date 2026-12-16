import assert from 'node:assert/strict';
import { createGameState, updateGameStep, handleInput } from './app.mjs';

const initialState = createGameState();
assert.equal(initialState.score, 0, 'Initial score should be 0');
assert.equal(initialState.lives, 3, 'Initial lives should be 3');
assert.equal(initialState.tension, 50, 'Initial tension should be 50');
assert.equal(initialState.shuttles.length, 3, 'Should have 3 initial shuttles');

let steppedState = updateGameStep(initialState);
assert.ok(steppedState.shuttles[0].x > initialState.shuttles[0].x, 'Shuttle should move right');

let adjustedState = handleInput(initialState, 'keydown', 'ArrowUp');
assert.equal(adjustedState.tension, 60, 'Tension should increase to 60');

console.log('PASS: All app.mjs tests passed successfully.');