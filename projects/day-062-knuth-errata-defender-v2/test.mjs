import assert from 'node:assert/strict';
import { processErrataTicket, calculateQueuePressure } from './app.mjs';

const res1 = processErrataTicket({ isNoise: true, correctlyRejected: true }, { tokens: 50 });
assert.equal(res1.newTokens, 65);
assert.equal(res1.scoreDelta, 10);

const res2 = processErrataTicket({ isNoise: false, correctlyApproved: true }, { tokens: 50 });
assert.equal(res2.newTokens, 40);
assert.equal(res2.scoreDelta, 20);

const res3 = processErrataTicket({ isNoise: true, correctlyRejected: false }, { tokens: 90 });
assert.equal(res3.newTokens, 100);
assert.equal(res3.isOverflow, true);

const res4 = processErrataTicket({ isNoise: false, correctlyApproved: true }, { tokens: 5 });
assert.equal(res4.newTokens, 0);

assert.equal(calculateQueuePressure(12, 10), true);
assert.equal(calculateQueuePressure(5, 10), false);

console.log('PASS: all app.mjs tests passed successfully.');
