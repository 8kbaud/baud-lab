import assert from 'node:assert/strict';
import { calculateStepFrequency, createDefaultSequence } from './app.mjs';

const freq0 = calculateStepFrequency(0);
assert.equal(freq0, 130.81);

const freq7 = calculateStepFrequency(7);
assert.equal(freq7, 329.63);

const freqEdge = calculateStepFrequency(16);
assert.equal(freqEdge, 130.81);

const seq = createDefaultSequence(16);
assert.equal(seq.length, 16);
assert.equal(seq[0], true);
assert.equal(seq[1], false);

console.log('PASS: Aether vector synthesizer tests passed successfully.');
