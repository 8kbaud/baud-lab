import assert from 'node:assert/strict';
import { calculateLissajousPoint, generateTracePoints, computePhaseOffset, clampDecay } from './app.mjs';

const pt = calculateLissajousPoint(100, 100, 50, 2, 2, 0, 0, 0);
assert.equal(pt.x, 100);
assert.equal(pt.y, 150);

const points = generateTracePoints(100, 100, 50, 1, 1, 0, 0, 10);
assert.equal(points.length, 11);

const phase = computePhaseOffset(400, 300, 800, 600);
assert.equal(phase.phaseX, Math.PI * 2);
assert.equal(phase.phaseY, Math.PI * 2);

const validDecay = clampDecay(0.2);
assert.equal(validDecay, 0.2);

const clampedDecay = clampDecay(0.01);
assert.equal(clampedDecay, 0.05);

console.log('PASS: All Moctezumite Oscilloscope Trace tests passed successfully.');