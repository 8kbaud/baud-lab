import assert from 'node:assert/strict';
import { evaluateGuess, generateSecret } from './app.mjs';

console.log('Running Alpoge Mastermind tests...');

const secret = [1, 9, 7, 8];
const exactMatch = evaluateGuess(secret, [1, 9, 7, 8]);
assert.deepEqual(exactMatch, { blacks: 4, whites: 0, hasSorry: false });

const partialMatch = evaluateGuess(secret, [8, 9, 0, 1]);
assert.equal(partialMatch.blacks, 1);
assert.equal(partialMatch.whites, 2);
assert.equal(partialMatch.hasSorry, true);

const generated = generateSecret(12345);
assert.equal(generated.length, 4);
generated.forEach(n => {
  assert(n >= 0 && n <= 9);
});

console.log('All tests passed successfully!');
