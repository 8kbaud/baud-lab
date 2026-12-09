import assert from 'node:assert/strict';
import { calculateStepInterval, toggleGridCell, getNextStep, getActFrequency, validateGridDimensions } from './app.mjs';

assert.equal(calculateStepInterval(120), 250, 'Step interval at 120 bpm should be 250ms');

const initialGrid = Array(5).fill(false).map(() => Array(5).fill(false));
const updatedGrid = toggleGridCell(initialGrid, 2, 3);
assert.equal(updatedGrid[2][3], true, 'Grid cell at act 2, pitch 3 should be toggled true');
assert.equal(initialGrid[2][3], false, 'Original grid state should remain immutable');

assert.equal(getNextStep(3, 5), 4, 'Next step from 3 should be 4');
assert.equal(getNextStep(4, 5), 0, 'Next step from 4 should wrap around to 0');

assert.equal(getActFrequency(0), 523.25, 'Pitch index 0 should return C5 frequency');

const valid = validateGridDimensions(initialGrid);
assert.equal(valid, true, 'Grid dimensions must be 5x5');

console.log('PASS: All Sonzogno Opera Resonance Grid tests passed successfully.');