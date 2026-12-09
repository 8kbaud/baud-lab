import assert from 'node:assert/strict';
import { evaluateFusion, generateSecret, COLORS } from './app.mjs';

console.log('Running Copilot Fusion unit tests...');

// Test 1: Exact match
const secret1 = ['red', 'blue', 'green', 'yellow'];
const guess1 = ['red', 'blue', 'green', 'yellow'];
const res1 = evaluateFusion(secret1, guess1);
assert.deepEqual(res1, { black: 4, white: 0, won: true });

// Test 2: Mixed black and white
const secret2 = ['red', 'blue', 'green', 'yellow'];
const guess2 = ['red', 'green', 'blue', 'purple'];
const res2 = evaluateFusion(secret2, guess2);
assert.equal(res2.black, 1);
assert.equal(res2.white, 2);
assert.equal(res2.won, false);

// Test 3: Secret generator length
const sec = generateSecret(4);
assert.equal(sec.length, 4);
sec.forEach(c => assert.ok(COLORS.includes(c)));

console.log('All Copilot Fusion tests passed successfully.');
