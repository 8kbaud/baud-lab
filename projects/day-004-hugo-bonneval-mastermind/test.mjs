import assert from 'node:assert/strict';
import { generateSecretCode, evaluateGuess, MastermindGame, PEG_COLORS } from './game.mjs';

console.log('Running Hugo Bonneval Mastermind Tests...');

const secret = ['blue', 'red', 'yellow', 'green'];
const eval1 = evaluateGuess(secret, ['blue', 'yellow', 'red', 'green']);
assert.equal(eval1.exact, 2);
assert.equal(eval1.near, 2);

const eval2 = evaluateGuess(secret, ['blue', 'red', 'yellow', 'green']);
assert.equal(eval2.exact, 4);
assert.equal(eval2.near, 0);

const eval3 = evaluateGuess(secret, ['orange', 'purple', 'orange', 'purple']);
assert.equal(eval3.exact, 0);
assert.equal(eval3.near, 0);

const game = new MastermindGame(['blue', 'red', 'yellow', 'green']);
const res = game.makeGuess(['blue', 'red', 'green', 'yellow']);
assert.equal(res.exact, 2);
assert.equal(res.near, 2);
assert.equal(game.status, 'playing');

game.makeGuess(['blue', 'red', 'yellow', 'green']);
assert.equal(game.status, 'won');

console.log('All tests passed successfully!');
process.exit(0);