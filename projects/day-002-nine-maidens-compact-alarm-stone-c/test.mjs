import assert from 'node:assert/strict';
import { calculateAlignment } from './align.mjs';

const res = calculateAlignment(50.184, -5.253, '12:00:00');
assert.equal(res.synchronized, true);
assert.equal(res.location, 'Nine Maidens Downs, Cornwall');
console.log('All tests passed successfully!');
