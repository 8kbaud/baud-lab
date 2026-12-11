import assert from 'node:assert/strict';
import { getSpecimenFrequency, calculateCrystalNode } from './app.mjs';

const f0 = getSpecimenFrequency(0, 0);
assert.strictEqual(typeof f0, 'number');
assert(f0 >= 100 && f0 <= 120);

const fAdvanced = getSpecimenFrequency(2, 3);
assert(fAdvanced > f0);

const node0 = calculateCrystalNode(0, 4, 100);
assert.strictEqual(node0.x, 250);
assert.strictEqual(node0.y, 150);

const node1 = calculateCrystalNode(1, 4, 100);
assert.strictEqual(node1.x, 150);
assert.strictEqual(node1.y, 250);

const edgeNode = calculateCrystalNode(2, 4, 50);
assert.strictEqual(edgeNode.x, 100);
assert.strictEqual(edgeNode.y, 150);

console.log('PASS');