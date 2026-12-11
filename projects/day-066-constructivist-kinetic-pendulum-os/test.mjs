import assert from 'node:assert/strict';
import { stepSimulation, createNode } from './app.mjs';

const n1 = createNode(200, 200, '#e11d48');
const n2 = createNode(260, 200, '#eab308');
const nodes = [n1, n2];

const updated = stepSimulation(nodes, 800, 600);
assert.strictEqual(updated.length, 2, 'Should maintain node count');
assert.ok(typeof updated[0].x === 'number', 'Node X should remain a number');
assert.ok(typeof updated[0].y === 'number', 'Node Y should remain a number');

const nEdge = createNode(5, 5, '#1d4ed8');
const bounded = stepSimulation([nEdge], 800, 600);
assert.ok(bounded[0].x >= 20, 'Node X should be bounded at minimum');
assert.ok(bounded[0].y >= 20, 'Node Y should be bounded at minimum');

console.log('PASS');
