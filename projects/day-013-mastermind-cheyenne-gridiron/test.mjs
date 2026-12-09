import assert from 'node:assert/strict';
import { PLAY_TYPES, generateSecretCode, evaluateGuess } from './app.mjs';

console.log('Running Mastermind Cheyenne Gridiron tests...');

// Test 1: Play types validation
assert.equal(PLAY_TYPES.length, 6);
assert.ok(PLAY_TYPES.includes('PASS'));

// Test 2: Secret code generation
const mockRng = () => 0;
const code = generateSecretCode(mockRng, 4);
assert.deepEqual(code, ['RUN', 'RUN', 'RUN', 'RUN']);

// Test 3: Evaluation exact matches
const secret = ['RUN', 'PASS', 'BLITZ', 'KICK'];
const guess1 = ['RUN', 'PASS', 'BLITZ', 'KICK'];
assert.deepEqual(evaluateGuess(secret, guess1), { exact: 4, near: 0 });

// Test 4: Evaluation mixed matches
const guess2 = ['PASS', 'RUN', 'BLITZ', 'SCREEN'];
const evalResult = evaluateGuess(secret, guess2);
assert.equal(evalResult.exact, 1); // BLITZ is exact at index 2
assert.equal(evalResult.near, 2);  // RUN and PASS are present elsewhere

console.log('All tests passed successfully!');
