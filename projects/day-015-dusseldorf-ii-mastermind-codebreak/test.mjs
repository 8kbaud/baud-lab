import assert from 'node:assert';
import { evaluateGuess, MastermindGame, generateSecretCode } from './app.mjs';

console.log('Running Düsseldorf II Mastermind tests...');

// Test secret generation
const code = generateSecretCode(4, false);
assert.strictEqual(code.length, 4);

// Test exact match (4 black pegs)
const secret = ['red', 'blue', 'green', 'yellow'];
const evalExact = evaluateGuess(secret, ['red', 'blue', 'green', 'yellow']);
assert.deepStrictEqual(evalExact, { black: 4, white: 0 });

// Test mixed match
const evalMixed = evaluateGuess(secret, ['red', 'yellow', 'blue', 'purple']);
assert.deepStrictEqual(evalMixed, { black: 1, white: 2 });

// Test complete miss
const evalMiss = evaluateGuess(secret, ['cyan', 'cyan', 'cyan', 'cyan']);
assert.deepStrictEqual(evalMiss, { black: 0, white: 0 });

// Test Game Controller
const game = new MastermindGame(3);
assert.strictEqual(game.status, 'playing');

game.submitGuess(['cyan', 'cyan', 'cyan', 'cyan']);
assert.strictEqual(game.guesses.length, 1);
assert.strictEqual(game.status, 'playing');

console.log('All assertions passed successfully!');
process.exit(0);