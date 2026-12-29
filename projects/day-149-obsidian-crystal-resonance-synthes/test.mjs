import assert from 'node:assert/strict';
import { calculateStepFrequency, createCrystalGrid, updateCrystalState, formatCrystalName } from './app.mjs';

const freq0 = calculateStepFrequency(0, 110);
assert.strictEqual(freq0, 110, 'Base frequency at step 0 should be 110');

const freqIndex = calculateStepFrequency(1, 110);
assert.strictEqual(freqIndex, 132, 'Step 1 should scale correctly');

const grid = createCrystalGrid(2, 4);
assert.strictEqual(grid.length, 2, 'Grid should have 2 rows');
assert.strictEqual(grid[0].length, 4, 'Grid row should have 4 cols');

const updatedGrid = updateCrystalState(grid, 0, 0);
assert.strictEqual(updatedGrid[0][0].active, !grid[0][0].active, 'Grid cell state should toggle');

const crystalStr = formatCrystalName(64, 'Obsidian');
assert.strictEqual(crystalStr, 'Crystal-Obsidian-64.gem', 'Crystal filename should be correctly formatted');

console.log('PASS: all app.mjs tests passed successfully!');
