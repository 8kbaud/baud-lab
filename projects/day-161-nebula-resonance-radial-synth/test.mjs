import assert from 'node:assert/strict';
import { calculateStepAngle, updateSequencerGrid, computeOscilloscopeSample } from './app.mjs';

const angle = calculateStepAngle(0, 8);
assert.strictEqual(angle, 0);

const angleHalf = calculateStepAngle(4, 8);
assert.strictEqual(angleHalf, Math.PI);

const grid = [
  [false, false],
  [false, false]
];
const updated = updateSequencerGrid(grid, 1, 0);
assert.strictEqual(updated[1][0], true);
assert.strictEqual(updated[0][0], false);

const sampleSine = computeOscilloscopeSample(0, 1, 'sine');
assert.strictEqual(sampleSine, 0);

const sampleEdge = computeOscilloscopeSample(Math.PI / 2, 1, 'square');
assert.ok(typeof sampleEdge === 'number');

console.log('PASS: all tests passed successfully.');
