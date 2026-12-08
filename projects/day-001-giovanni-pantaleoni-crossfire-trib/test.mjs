import assert from 'node:assert/strict';
import { createGameEngine } from './engine.mjs';

const engine = createGameEngine(600, 400);
const state = engine.getState();
assert.equal(state.ball.x, 50);
engine.fire();
assert.equal(engine.getState().ball.x, 150);
console.log('All tests passed successfully!');
