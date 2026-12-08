import assert from 'node:assert/strict';
import { calculateTileScore, getGlazeAppearance } from './gameLogic.mjs';

console.log('Running tests for Stoneware Word-Tile Kiln...');

const score = calculateTileScore(['CERAMIC', 'TART'], 1250);
assert.equal(typeof score, 'number');
assert(score > 0, 'Score should be positive');

const glaze = getGlazeAppearance(1250);
assert.equal(glaze.name, 'Vitreous Satin Glaze');

console.log('All tests passed successfully!');
