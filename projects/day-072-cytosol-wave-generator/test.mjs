import assert from 'node:assert/strict';
import { createSequencerState, toggleStep, calculateStepFrequency } from './app.mjs';

const state = createSequencerState(8, 4);
assert.equal(state.steps, 8, 'Step count should be 8');
assert.equal(state.rows, 4, 'Row count should be 4');

const toggled = toggleStep(state, 0, 0);
assert.equal(toggled.grid[0][0], !state.grid[0][0], 'Step 0,0 should toggle state');

const freqRow0Col0 = calculateStepFrequency(0, 0);
assert.equal(freqRow0Col0, 130.81, 'Base frequency for row 0 col 0 should be C3 (130.81 Hz)');

const freqRow1Col4 = calculateStepFrequency(1, 4);
assert.equal(typeof freqRow1Col4, 'number', 'Calculated frequency must be a number');
assert.ok(freqRow1Col4 > 164.81, 'Frequency should scale up with step offset');

console.log('PASS: All Cytosol Wave Generator tests passed successfully.');
