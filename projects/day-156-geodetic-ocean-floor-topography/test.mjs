import assert from 'node:assert/strict';
import { clamp, createGrid, stepDiffusion, applyBrush } from './app.mjs';

assert.strictEqual(clamp(5, 0, 10), 5);
assert.strictEqual(clamp(-2, 0, 10), 0);
assert.strictEqual(clamp(15, 0, 10), 10);

const grid = createGrid(3, 3, 10);
assert.strictEqual(grid.length, 9);
assert.strictEqual(grid[4], 10);

const diffused = stepDiffusion(grid, 3, 3, 1.0);
assert.strictEqual(diffused[4], 10);

const brushed = applyBrush(createGrid(3, 3, 0), 3, 3, 1, 1, 2, 5);
assert.ok(brushed[4] > 0);

console.log('PASS: Geodetic Ocean Floor Topography tests passed successfully.');