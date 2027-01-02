import assert from 'node:assert/strict';
import { createInitialState, updateGameState } from './app.mjs';

let state = createInitialState();
assert.strictEqual(state.score, 0, 'Initial score must be 0');
assert.strictEqual(state.health, 100, 'Initial health must be 100');

let next = updateGameState(state, { fire: false });
assert.strictEqual(next.bundles.length, 1, 'Bundle remains');
assert.ok(next.bundles[0].x < 700, 'Bundle moves left');

let shootingState = updateGameState(next, { fire: true });
assert.strictEqual(shootingState.projectiles.length, 1, 'Projectile created');

let deadState = { ...state, health: 0, gameOver: false };
let finalState = updateGameState(deadState, { fire: false });
assert.strictEqual(finalState.gameOver, true, 'Game over triggers when health is 0');

console.log('PASS: All game logic tests passed successfully.');