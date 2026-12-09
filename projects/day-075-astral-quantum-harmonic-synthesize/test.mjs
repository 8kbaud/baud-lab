import assert from 'node:assert/strict';
import { calculateHarmonicFrequency, advanceHarmonicStep, evaluateProbabilityGate } from './app.mjs';

const base = 110;
const freq = calculateHarmonicFrequency(base, 3);
assert.strictEqual(freq, 440, 'Harmonic index 3 should be 4x base frequency');

const next = advanceHarmonicStep(2, 8);
assert.strictEqual(next, 3, 'Harmonic step should advance by 1');

const wrap = advanceHarmonicStep(7, 8);
assert.strictEqual(wrap, 0, 'Harmonic step should wrap around');

const gateTrue = evaluateProbabilityGate(0.8, 0.5);
assert.strictEqual(gateTrue, true, 'Probability gate should allow trigger when random value is lower');

const gateFalse = evaluateProbabilityGate(0.2, 0.5);
assert.strictEqual(gateFalse, false, 'Probability gate should block trigger when random value is higher');

console.log('PASS: All quantum harmonic synthesizer tests passed successfully.');
