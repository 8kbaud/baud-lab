import assert from 'node:assert/strict';
import { calculateCompliance, pantaleoniProfile } from './app.mjs';

console.log('Running Pantaleoni WBSC Integrity Suite tests...');

assert.equal(pantaleoniProfile.name, 'Giovanni Pantaleoni');
assert.equal(pantaleoniProfile.olympianYear, 2004);
assert.equal(pantaleoniProfile.europeanChampionYear, 2012);

const testScores = [90, 100, 95];
assert.equal(calculateCompliance(testScores), 95);
assert.equal(calculateCompliance([]), 0);

console.log('All tests passed successfully.');
process.exit(0);