import assert from 'node:assert/strict';
import { createInitialBag, drawTiles, calculateWordScore, validateWord } from './app.mjs';

const bag = createInitialBag();
assert.equal(bag.length, 98, 'Initial bag should contain 98 tiles');

const { drawn, remainingBag } = drawTiles(bag, 7, () => 0.1);
assert.equal(drawn.length, 7, 'Should draw 7 tiles');
assert.equal(remainingBag.length, 91, 'Remaining bag should have 91 tiles');

const tiles = [
  { letter: 'C', row: 0, col: 0 },
  { letter: 'A', row: 0, col: 1 },
  { letter: 'T', row: 0, col: 2 }
];
const score = calculateWordScore(tiles, { '0,0': 'DL' });
assert.equal(score, (3*2) + 1 + 1, 'CAT with C on DL should equal 8 points');

const scoreWithWordMult = calculateWordScore(tiles, { '0,2': 'TW' });
assert.equal(scoreWithWordMult, (3 + 1 + 1) * 3, 'CAT with T on TW should equal 15 points');

assert.equal(validateWord('CAT'), true, 'CAT should be valid');
assert.equal(validateWord('XZ'), false, 'Short invalid word should fail strict check if not length >= 3');

console.log('PASS: All Lexicon Matrix Grid tests passed successfully.');