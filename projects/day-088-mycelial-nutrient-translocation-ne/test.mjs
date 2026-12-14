import assert from 'node:assert/strict';
import { createSimulation, addSpore, addNode, updateSimulation, pulseNodes } from './app.mjs';

const state = createSimulation(800, 600);
assert.strictEqual(state.spores.length, 1, 'Initial spore count should be 1');
assert.strictEqual(state.nodes.length, 1, 'Initial node count should be 1');

const state2 = addSpore(state, 100, 200);
assert.strictEqual(state2.spores.length, 2, 'Spore count should increase after adding');
assert.strictEqual(state2.spores[1].x, 100, 'New spore x coordinate should match');

const state3 = addNode(state2, 300, 400);
assert.strictEqual(state3.nodes.length, 2, 'Node count should increase');
assert.strictEqual(state3.nodes[1].pulse, 20, 'New node pulse should be initialized');

const statePulsed = pulseNodes(state3);
assert.strictEqual(statePulsed.nodes[0].pulse, 40, 'Pulse action should increase node pulse amplitude');

const updatedState = updateSimulation(state3, 800, 600, 0.016);
assert.strictEqual(updatedState.spores.length, 2, 'Spore count remains stable after update');
assert.notStrictEqual(updatedState.spores[0].x, state3.spores[0].x, 'Spore x position should update over time');

console.log('PASS: All mycelial network assertions passed successfully.');
