import assert from 'node:assert/strict';
import { calculateCyanotypeRatio, getExposureStepEnvelope } from './app.mjs';

const r1 = calculateCyanotypeRatio(0, 1.0);
assert.equal(r1, 1.0);

const r2 = calculateCyanotypeRatio(300, 1.0);
assert.equal(r2, 1.5);

const rMax = calculateCyanotypeRatio(5000, 1.0);
assert.equal(rMax, 3.0);

const envActive = getExposureStepEnvelope(0, [true, false, true]);
assert.equal(envActive, 1.0);

const envInactive = getExposureStepEnvelope(1, [true, false, true]);
assert.equal(envInactive, 0.0);

console.log('PASS: All cyanotype exposure ratio and envelope tests passed successfully.');