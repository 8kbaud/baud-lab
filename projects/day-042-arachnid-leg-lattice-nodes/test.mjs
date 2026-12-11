import assert from 'node:assert/strict';
import { createInitialState, updateSimulation } from './app.mjs';

const state = createInitialState(800, 600);

assert.equal(typeof state, 'object', 'State must be an object');
assert.ok(Array.isArray(state.nodes), 'State must contain nodes collection');
assert.equal(state.nodes.length, 18, 'Initial state must generate exactly 18 nodes');
assert.equal(typeof state.pulse, 'number', 'Pulse must be a number');

const updated = updateSimulation(state, 800, 600, { x: 400, y: 300, active: true });
assert.equal(updated.nodes.length, 18, 'Updated state must maintain node count');

const edgeState = updateSimulation(state, 800, 600, { x: 9999, y: 9999, active: true });
assert.ok(Number.isFinite(edgeState.nodes[0].x), 'Node position must remain finite after update');

console.log('PASS');
