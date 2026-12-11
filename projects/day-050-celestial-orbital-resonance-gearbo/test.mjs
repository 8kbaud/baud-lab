import assert from 'node:assert/strict';
import { createInitialState, updateSimulation } from './app.mjs';

const state = createInitialState(800, 600);

assert.equal(typeof state, 'object', 'State must be an object');
assert.ok(Array.isArray(state.gears), 'State must contain gears collection');
assert.equal(state.gears.length, 12, 'Initial state must generate exactly 12 gears');
assert.equal(typeof state.resonance, 'number', 'Resonance must be a number');

const updated = updateSimulation(state, 800, 600, { x: 400, y: 300, active: true });
assert.equal(updated.gears.length, 12, 'Updated state must maintain gear count');

const edgeState = updateSimulation(state, 800, 600, { x: 9999, y: 9999, active: true });
assert.ok(Number.isFinite(edgeState.gears[0].x), 'Gear position must remain finite after update');

console.log('PASS');