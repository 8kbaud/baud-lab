import assert from 'node:assert/strict';
import { calculateWordScore, getTotalTileCount, VINTAGE_TILES } from './game.mjs';

console.log('Running Vintage Scrabble Deluxe tests...');

assert.strictEqual(getTotalTileCount(), 100, 'Total tiles should be exactly 100');
assert.strictEqual(calculateWordScore('SCRABBLE'), 14, 'SCRABBLE score calculation check');
assert.strictEqual(calculateWordScore('DELUXE'), 14, 'DELUXE score calculation check');

console.log('All tests passed successfully!');
