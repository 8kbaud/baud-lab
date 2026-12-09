import assert from 'node:assert/strict';
import { createNode, updateNode, calculateTectonicStability } from './app.mjs';

const nodeA = createNode(100, 200, 'fault');
assert.equal(nodeA.x, 100, 'Node x coordinate should initialize correctly');
assert.equal(nodeA.type, 'fault', 'Node type should be fault');

const nodeB = createNode(150, 250, 'stratum');
const updated = updateNode(nodeB, 800, 600, false);
assert.equal(typeof updated.x, 'number', 'Updated node x should remain a number');

const stability = calculateTectonicStability([nodeA, nodeB]);
assert.equal(stability, 50, 'Initial tectonic stability average should be 50');

const seismicNode = createNode(300, 300, 'stratum');
seismicNode.stress = 60;
updateNode(seismicNode, 800, 600, true);
assert.equal(seismicNode.stress, 60.5, 'Seismic mode should increment stress correctly');

console.log('PASS: all tests passed successfully');