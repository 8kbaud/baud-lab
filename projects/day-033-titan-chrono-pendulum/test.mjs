import assert from 'node:assert/strict';
import { getStepFrequency, calculateSpiralNode } from './app.mjs';

const f0 = getStepFrequency(0);
assert.strictEqual(typeof f0, 'number');
assert(f0 > 100 && f0 < 120);

const f4 = getStepFrequency(4);
assert(f4 > f0);

const originNode = calculateSpiralNode(0, 250, 250);
assert.strictEqual(originNode.x, 262);
assert.strictEqual(originNode.y, 250);

const laterNode = calculateSpiralNode(Math.PI, 250, 250);
assert(laterNode.x !== 250);
assert(laterNode.y !== 250);

console.log('PASS');
