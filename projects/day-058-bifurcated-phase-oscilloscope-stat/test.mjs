import assert from 'node:assert/strict';
import { computeLissajousPoint, calculateHarmonicDrift, getPhosphorColor } from './app.mjs';

const pt = computeLissajousPoint(0, 1, 1, 0, 800, 600);
assert.equal(typeof pt.x, 'number');
assert.equal(Math.round(pt.x), 400);
assert.equal(Math.round(pt.y), 300);

const drift = calculateHarmonicDrift(3.0, 0.2, 0);
assert.equal(drift, 3.0);

const colorLow = getPhosphorColor(0);
assert.equal(colorLow, 'rgb(0,35,0)');

const colorHigh = getPhosphorColor(1);
assert.equal(colorHigh, 'rgb(70,255,90)');

console.log('PASS: all oscilloscope core tests passed successfully.');