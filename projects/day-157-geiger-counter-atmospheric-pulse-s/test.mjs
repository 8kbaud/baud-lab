import assert from 'node:assert/strict';
import { createSequenceState, toggleStep, getStepFrequency } from './app.mjs';

const state = createSequenceState();
assert.strictEqual(state.tempo, 120);
assert.strictEqual(state.steps.length, 8);

const toggled = toggleStep(state, 1);
assert.strictEqual(toggled.steps[1], true);

const toggledBack = toggleStep(toggled, 1);
assert.strictEqual(toggledBack.steps[1], false);

const freq = getStepFrequency(180, 0);
assert.strictEqual(freq, 180);

const freqEdge = getStepFrequency(180, 4);
assert.strictEqual(freqEdge, 360);

console.log('PASS: All Geiger synthesizer tests passed successfully.');
