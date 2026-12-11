import assert from 'node:assert/strict';
import { createBlueprintState, addNode, calculateProjectionLines } from './app.mjs';

const initialState = createBlueprintState();
assert.strictEqual(initialState.nodes.length, 0, 'Initial state should have zero nodes');

const stateWithOne = addNode(initialState, 100, 200);
assert.strictEqual(stateWithOne.nodes.length, 1, 'State should have 1 node after adding');
assert.strictEqual(stateWithOne.nodes[0].x, 100, 'Node x coordinate should match');
assert.strictEqual(stateWithOne.nodes[0].y, 200, 'Node y coordinate should match');

const lines = calculateProjectionLines(stateWithOne.nodes, 800, 600);
assert.ok(lines.length >= 2, 'Should generate at least horizontal and vertical projection lines for 1 node');

console.log('PASS: All architectural blueprint tests passed successfully.');
