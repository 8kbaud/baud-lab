import assert from 'node:assert/strict';
import { computeNextStep, getFrequencyForDegree, calculateOrbitalPosition } from './app.mjs';

const step1 = computeNextStep(3, 16, 1);
assert.strictEqual(step1, 4, 'Step should increment by 1');

const stepWrap = computeNextStep(15, 16, 2);
assert.strictEqual(stepWrap, 1, 'Step should wrap around at totalSteps');

const freqA = getFrequencyForDegree(0, 220);
assert.strictEqual(freqA, 220, 'Degree 0 should return base frequency 220');

const freqB = getFrequencyForDegree(4, 220);
assert.ok(freqB > 220, 'Higher degree should return higher frequency');

const pos = calculateOrbitalPosition(0, 100);
assert.strictEqual(Math.round(pos.x), 100, 'Cos(0)*100 should be 100');
assert.strictEqual(Math.round(pos.y), 0, 'Sin(0)*100 should be 0');

console.log('PASS: All app.mjs astronomical synthesizer tests passed successfully.');