import assert from 'node:assert/strict';
import { createGameState, fireProjectile, updateGameState } from './app.mjs';

const initialState = createGameState(600, 500);
assert.strictEqual(initialState.score, 0, 'Initial score should be 0');
assert.strictEqual(initialState.lives, 3, 'Initial lives should be 3');
assert.strictEqual(initialState.targets.length, 5, 'Should have 5 pinball targets');

const firedState = fireProjectile(initialState, -Math.PI / 2, 10);
assert.strictEqual(firedState.projectiles.length, 1, 'Pinball projectile should be added');

const updatedState = updateGameState(firedState);
assert.strictEqual(updatedState.projectiles.length, 1, 'Projectile should move');

console.log('PASS: All pinball caper tests passed successfully.');
