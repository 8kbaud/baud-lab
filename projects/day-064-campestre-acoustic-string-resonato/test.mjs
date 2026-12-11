import assert from 'node:assert/strict';
import { calculateStringFrequency, stepKarplusStrong, parseSequenceStep, computeDampeningFactor } from './app.mjs';

const freqA = calculateStringFrequency(440, 0);
assert.strictEqual(freqA, 440, 'Base frequency for 440Hz with 0 offset should be 440');

const freqB = calculateStringFrequency(440, 12);
assert.strictEqual(freqB, 880, 'One octave up from 440Hz should be 880Hz');

const dummyBuffer = new Float32Array([1.0, -1.0, 0.5, -0.5]);
const processed = stepKarplusStrong(dummyBuffer, 0.99);
assert.strictEqual(processed.length, 4, 'Buffer length should remain 4');
assert.ok(Math.abs(processed[0]) < 1.0, 'Karplus strong energy should decay');

const notes = [220, 330, 440, 550];
const selectedNote = parseSequenceStep(2, notes);
assert.strictEqual(selectedNote, 440, 'Step 2 should map to 440Hz');

const damp = computeDampeningFactor(50);
assert.ok(damp >= 0.95 && damp <= 1.0, 'Dampening factor should be within valid acoustic bounds');

console.log('PASS: All test.mjs assertions passed successfully.');