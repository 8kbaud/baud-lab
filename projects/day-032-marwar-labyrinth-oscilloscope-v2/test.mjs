import assert from 'node:assert/strict';
import { createInitialState, updateGameState } from './app.mjs';

const state = createInitialState();
assert.strictEqual(state.score, 0, 'Initial score must be zero');
assert.strictEqual(state.gems.length, 5, 'Must have 5 gems');
assert.strictEqual(state.gameOver, false, 'Game should not be over initially');

const keys = { 'ArrowRight': true };
const nextState = updateGameState(state, keys, 0.1);
assert.ok(nextState.ball.vx > 0, 'Velocity X should be positive when pressing right');

let timedOutState = { ...state, timeLeft: 0.05 };
timedOutState = updateGameState(timedOutState, {}, 0.1);
assert.strictEqual(timedOutState.gameOver, true, 'Game should be over when time expires');
assert.strictEqual(timedOutState.won, false, 'Player should not win on timeout');

console.log('PASS');