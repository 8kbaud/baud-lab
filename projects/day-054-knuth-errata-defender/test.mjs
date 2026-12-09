import assert from 'node:assert/strict';
import { processErrataTicket, calculateQueuePressure } from './app.mjs';

// Test 1: Noise ticket correctly rejected reduces tokens and adds score
const res1 = processErrataTicket({ isNoise: true, correctlyRejected: true }, { tokens: 50 });
assert.equal(res1.newTokens, 65);
assert.equal(res1.scoreDelta, 10);

// Test 2: Valid ticket correctly approved increases tokens and adds score
const res2 = processErrataTicket({ isNoise: false, correctlyApproved: true }, { tokens: 50 });
assert.equal(res2.newTokens, 40);
assert.equal(res2.scoreDelta, 20);

// Test 3: Overflow condition
const res3 = processErrataTicket({ isNoise: true, correctlyRejected: false }, { tokens: 90 });
assert.equal(res3.newTokens, 100);
assert.equal(res3.isOverflow, true);

// Test 4: Token floor boundary at 0
const res4 = processErrataTicket({ isNoise: false, correctlyApproved: true }, { tokens: 5 });
assert.equal(res4.newTokens, 0);

// Test 5: Queue pressure threshold check
assert.equal(calculateQueuePressure(12, 10), true);
assert.equal(calculateQueuePressure(5, 10), false);

console.log('PASS: all app.mjs tests passed successfully.');