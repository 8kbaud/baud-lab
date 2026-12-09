import assert from 'node:assert/strict';
import { createInitialState, updateGameState } from './app.mjs';

const state = createInitialState();
assert.strictEqual(state.score, 0, 'Initial score must be zero');
assert.strictEqual(state.orbs.length, 4, 'Must have 4 orbs');
assert.strictEqual(state.gameOver, false, 'Game should not be over initially');
assert.strictEqual(state.tethered, true, 'Should start tethered');

const keys = { 'ArrowLeft': true };
const nextState = updateGameState(state, keys, 0.1);
assert.ok(nextState.timeLeft < 30, 'Time should decrease');

console.log('PASS');