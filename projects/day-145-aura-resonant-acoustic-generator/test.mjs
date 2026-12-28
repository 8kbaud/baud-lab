import assert from 'node:assert/strict';
import { createSequencerState, stepNext, getStepFrequency } from './app.mjs';

const state = createSequencerState();
assert.equal(state.tempo, 120, 'Default tempo should be 120');
assert.equal(state.currentStep, -1, 'Initial current step should be -1');

const freq0 = stepNext(state);
assert.equal(state.currentStep, 0, 'First step index should be 0');
assert.equal(freq0, 220.0, 'First step frequency should match');

const customFreq = getStepFrequency(state, 5);
assert.equal(customFreq, 369.99, 'Step 5 frequency should be correct');

console.log('PASS');
