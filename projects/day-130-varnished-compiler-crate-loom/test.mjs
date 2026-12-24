import assert from 'node:assert/strict';
import { calculateNetworkThroughput, updateNodePosition } from './app.mjs';

const nodes = [
  { id: 'c1', capacity: 15, x: 100, y: 100 },
  { id: 'c2', capacity: 20, x: 200, y: 200 }
];
const edges = [{ from: 'c1', to: 'c2' }];

const throughput = calculateNetworkThroughput(nodes, edges);
assert.strictEqual(typeof throughput, 'number');
assert.ok(throughput > 0, 'Throughput must be positive');

const overloadedEdges = Array(10).fill({ from: 'c1', to: 'c2' });
const heavyThroughput = calculateNetworkThroughput(nodes, overloadedEdges);
assert.ok(heavyThroughput > 0, 'Should handle dense edge connections');

const updated = updateNodePosition(nodes[0], 50, -30, 800, 600);
assert.strictEqual(updated.x, 150);
assert.strictEqual(updated.y, 70);

const clamped = updateNodePosition(nodes[0], -500, 1000, 800, 600);
assert.strictEqual(clamped.x, 20);
assert.strictEqual(clamped.y, 580);

console.log('PASS: all tests passed successfully.');