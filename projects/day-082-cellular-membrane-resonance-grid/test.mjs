import assert from 'node:assert/strict';
import { createSequencerState, toggleStep, calculateStepFrequency, applyDriftCorrection } from './app.mjs';

const state = createSequencerState(8, 4);
assert.equal(state.steps, 8, 'Step count should be 8');
assert.equal(state.rows, 4, 'Row count should be 4');

const toggled = toggleStep(state, 0, 0);
assert.equal(toggled.grid[0][0], !state.grid[0][0], 'Step 0,0 should toggle state');

const freqRow0Col0 = calculateStepFrequency(0, 0, 0);
assert.equal(freqRow0Col0, 130.81, 'Base frequency for row 0 col 0 should be C3 (130.81 Hz)');

const driftedState = applyDriftCorrection(state, 5);
assert.equal(driftedState.drift, 5, 'Drift correction value should update correctly');

const freqDrifted = calculateStepFrequency(1, 4, 5);
assert.equal(typeof freqDrifted, 'number', 'Calculated drifted frequency must be a number');
assert.ok(freqDrifted > 164.81, 'Frequency should scale up with step offset and drift');

console.log('PASS: All Cellular Membrane Resonance Grid tests passed successfully.');