import assert from 'node:assert/strict';
import { calculateBonnevalStats } from './app.mjs';

const stats = calculateBonnevalStats(11, 20);
assert.equal(stats.caps, 11);
assert.equal(stats.points, 20);
assert.equal(stats.ppg, 1.82);
console.log('All Bonneval stats tests passed successfully!');