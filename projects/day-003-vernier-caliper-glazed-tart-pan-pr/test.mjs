import assert from 'node:assert/strict';
import { calculateShrinkage, vernierRead } from './calculator.mjs';

console.log('Running test suite...');

const fired = calculateShrinkage(200, 0.12);
assert.strictEqual(fired, 176);

const reading = vernierRead(45, 7);
assert.strictEqual(reading, 45.35);

console.log('All tests passed successfully!');
