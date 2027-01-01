import assert from 'node:assert/strict';
import { calculateLissajousPoint, updatePhaseFromDrag, getPresetRatio } from './app.mjs';

const pt0 = calculateLissajousPoint(0, 3, 2, 0, 1.57, 0.5);
assert.equal(typeof pt0.x, 'number');
assert.equal(typeof pt0.y, 'number');

const pt1 = calculateLissajousPoint(1.0, 3, 2, 0, 1.57, 0);
const pt2 = calculateLissajousPoint(1.0, 3, 2, 0, 1.57, 0);
assert.equal(pt1.x, pt2.x);
assert.equal(pt1.y, pt2.y);

const drag = updatePhaseFromDrag(300, 200, 600, 400);
assert.equal(drag.phaseX, Math.PI);
assert.equal(drag.phaseY, Math.PI);

const preset = getPresetRatio(1);
assert.equal(preset.fx, 3);
assert.equal(preset.fy, 2);

const edgePt = calculateLissajousPoint(1.5, 0, 0, 0, 0, 0);
assert.equal(edgePt.x, 0);
assert.equal(edgePt.y, 1);

console.log('PASS: All test assertions successfully verified.');
