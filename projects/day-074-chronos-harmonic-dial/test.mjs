import assert from 'node:assert/strict';
import { createHarmonicNode, updateHarmonicNode, calculateHarmonicResonance } from './app.mjs';

const nodeA = createHarmonicNode(100, 200, 'primary');
assert.equal(nodeA.x, 100, 'Harmonic node x coordinate should initialize correctly');
assert.equal(nodeA.type, 'primary', 'Harmonic node type should be primary');

const nodeB = createHarmonicNode(200, 300, 'secondary');
const updated = updateHarmonicNode(nodeB, 800, 600, false);
assert.equal(typeof updated.x, 'number', 'Updated harmonic node x should remain a number');

const resonance = calculateHarmonicResonance([nodeA, nodeB]);
assert.equal(resonance, 75, 'Initial cohesion resonance average should be 75');

const testNode = createHarmonicNode(400, 400, 'secondary');
testNode.cohesion = 60;
updateHarmonicNode(testNode, 800, 600, true);
assert.equal(testNode.cohesion, 60.5, 'Harmonic mode should increment cohesion correctly');

console.log('PASS: all tests passed successfully');