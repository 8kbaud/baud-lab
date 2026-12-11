import assert from 'node:assert/strict';
import { updateWaterParticle, calculateScore, createGrid } from './app.mjs';

const grid = createGrid(10);
grid[2][2] = { type: 'prism', angle: 90 };

const p = { x: 40, y: 40, vx: 1, vy: 1, active: true };
const updated = updateWaterParticle(p, grid, 10, 20);
assert.strictEqual(updated.vx, 0, 'Particle vx should be deflected to 0 by 90-deg prism');
assert.strictEqual(updated.vy, 2, 'Particle vy should be deflected to 2 by 90-deg prism');

const scoreA = calculateScore(5, 1);
assert.strictEqual(scoreA, 35, 'Score for 5 collected and 1 spilled should be 35');

const scoreB = calculateScore(2, 5);
assert.strictEqual(scoreB, 0, 'Score should clamp to 0 when penalties exceed collections');

const testGrid = createGrid(5);
assert.strictEqual(testGrid.length, 5, 'Grid height should match parameter');
assert.strictEqual(testGrid[0].length, 5, 'Grid width should match parameter');

console.log('PASS: all purity and simulation tests verified successfully.');