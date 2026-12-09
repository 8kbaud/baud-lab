import assert from 'node:assert/strict';
import { calculateBellFrequencies, advanceStep, toggleStepState, createDefaultGrid, getStepActiveStates } from './app.mjs';

const freqs = calculateBellFrequencies(220, [1, 2.76, 5.4]);
assert.equal(freqs.length, 3);
assert.equal(freqs[0], 220);
assert.equal(freqs[1], 607.2);

let step = advanceStep(3, 8);
assert.equal(step, 4);

let loopStep = advanceStep(7, 8);
assert.equal(loopStep, 0);

const grid = createDefaultGrid(4, 8);
assert.equal(grid.length, 4);
assert.equal(grid[0].length, 8);
assert.equal(grid[0][0], 1);

const toggled = toggleStepState(grid, 0, 0);
assert.equal(toggled[0][0], 0);

const activeStates = getStepActiveStates(grid, 0);
assert.deepEqual(activeStates, [1, 1, 1, 1]);

console.log('PASS: All Kottiyoor bell synth engine tests passed successfully.');