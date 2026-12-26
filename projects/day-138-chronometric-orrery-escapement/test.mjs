import assert from 'node:assert/strict';
import { calculateEscapementTick, computePendulumNode } from './app.mjs';

const res1 = calculateEscapementTick(1.0, 30, 0.2, 1.0);
assert.strictEqual(typeof res1.angle, 'number');
assert.strictEqual(typeof res1.torque, 'number');
assert.ok(res1.efficiency >= 0 && res1.efficiency <= 1);

const node = computePendulumNode(100, 50, 100, 0);
assert.strictEqual(node.x, 100);
assert.strictEqual(node.y, 150);

const edgeNode = computePendulumNode(0, 0, 50, Math.PI);
assert.strictEqual(edgeNode.x, 0);
assert.strictEqual(edgeNode.y, -50);

console.log('PASS: All escapement and pendulum calculations verified successfully.');