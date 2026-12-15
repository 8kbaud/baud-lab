import assert from 'node:assert/strict';
import { updateGame } from './app.mjs';

const initialState = {
  score: 0,
  misses: 0,
  playerX: 200,
  monoliths: [{ x: 200, y: 350, speed: 2, type: 'monolith' }],
  gameOver: false,
  won: false
};

const caughtState = updateGame(initialState, { dx: 0 });
assert.equal(caughtState.score, 10, 'Score should increase by 10 when catching monolith');

const missState = updateGame({
  score: 0,
  misses: 0,
  playerX: 50,
  monoliths: [{ x: 300, y: 410, speed: 2, type: 'monolith' }],
  gameOver: false,
  won: false
}, { dx: 0 });
assert.equal(missState.misses, 1, 'Misses should increase when monolith falls past threshold');

const winState = updateGame({
  score: 90,
  misses: 0,
  playerX: 200,
  monoliths: [{ x: 200, y: 350, speed: 2, type: 'monolith' }],
  gameOver: false,
  won: false
}, { dx: 0 });
assert.equal(winState.won, true, 'Game should be won when score reaches 100');

const edgeState = updateGame({
  score: 0,
  misses: 4,
  playerX: 50,
  monoliths: [{ x: 300, y: 410, speed: 2, type: 'monolith' }],
  gameOver: false,
  won: false
}, { dx: 0 });
assert.equal(edgeState.gameOver, true, 'Game should be over when misses reach 5');

const moveState = updateGame(initialState, { dx: 25 });
assert.equal(moveState.playerX, 225, 'Player X should update correctly based on input dx');

console.log('PASS: all test.mjs assertions passed successfully.');