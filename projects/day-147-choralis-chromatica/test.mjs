import assert from 'node:assert/strict';
import { updateGameState, checkResolution } from './app.mjs';

const initialState = {
  score: 0,
  tension: 50,
  nodes: [
    { id: 1, x: 200, y: 100, targetX: 200, targetY: 100, radius: 22 },
    { id: 2, x: 400, y: 200, targetX: 400, targetY: 200, radius: 22 }
  ],
  gameOver: false,
  won: false
};

const updated = updateGameState(initialState, 1.0);
assert.strictEqual(updated.tension > 50, true, 'Tension should increase over time');

const resolved = checkResolution(initialState);
assert.strictEqual(resolved, true, 'Nodes at target position should return true for resolution');

const unresolvedState = {
  ...initialState,
  nodes: [
    { id: 1, x: 10, y: 10, targetX: 200, targetY: 100, radius: 22 },
    { id: 2, x: 400, y: 200, targetX: 400, targetY: 200, radius: 22 }
  ]
};
const unresolved = checkResolution(unresolvedState);
assert.strictEqual(unresolved, false, 'Distant nodes should return false for resolution');

const maxTensionState = { ...initialState, tension: 99.5 };
const gameoverTest = updateGameState(maxTensionState, 1.0);
assert.strictEqual(gameoverTest.gameOver, true, 'Game should trigger gameOver at tension 100');

const edgeCaseState = { ...initialState, tension: 0 };
const edgeUpdated = updateGameState(edgeCaseState, 0.0);
assert.strictEqual(edgeUpdated.tension, 0, 'Zero delta time should not change tension');

console.log('PASS');
