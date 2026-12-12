import assert from 'node:assert/strict';
import { createGalleryNode, updateGalleryStress, calculateClassificationScore, pruneDegradedNodes } from './app.mjs';

const n1 = createGalleryNode(100, 100, 'silk');
const n2 = createGalleryNode(200, 100, 'debris');
n1.connections.push(1);

assert.strictEqual(n1.x, 100, 'Node X position should be 100');
assert.strictEqual(n2.type, 'debris', 'Node type should be debris');

const updated = updateGalleryStress([n1, n2], 1.2);
assert.strictEqual(updated.length, 2, 'Should retain all nodes');
assert.ok(updated[0].stress > 0, 'Connected distant node should accumulate stress');

const score = calculateClassificationScore([n1, n2]);
assert.ok(score > 0, 'Score should be positive');

const pruned = pruneDegradedNodes([{ ...n1, integrity: 5 }, { ...n2, integrity: 85 }]);
assert.strictEqual(pruned.length, 1, 'Should prune nodes below integrity threshold 10');
assert.strictEqual(pruned[0].integrity, 85, 'Remaining node should have healthy integrity');

console.log('PASS: All gallery weaver tests passed successfully.');
