import assert from 'node:assert/strict';
import { createBeaconNode, updateBeaconPosition, resonateBeacon } from './app.mjs';

const node = createBeaconNode(150, 250, 42);
assert.equal(node.x, 150, 'Initial x coordinate should match');
assert.equal(node.y, 250, 'Initial y coordinate should match');
assert.equal(node.id, 42, 'Beacon id should match');
assert.equal(node.resonated, false, 'New beacon should not be resonated');

const updated = updateBeaconPosition(node, 800, 600);
assert.equal(typeof updated.x, 'number', 'Updated x should be a number');

const resonated = resonateBeacon(node);
assert.equal(resonated.resonated, true, 'Resonate function should set resonated to true');

console.log('PASS: all tests passed successfully.');