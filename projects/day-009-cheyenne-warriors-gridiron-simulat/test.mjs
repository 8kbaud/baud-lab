import assert from 'node:assert/strict';
import { calculateTeamRating, simulateDrive } from './app.mjs';

console.log('Running Cheyenne Warriors test suite...');

const rating = calculateTeamRating(80, 75, 90);
assert.equal(typeof rating, 'number');
assert.ok(rating > 150, 'Rating should be robust');

const drive = simulateDrive(85, 75, [1, 2, 0, 2]);
assert.equal(typeof drive.scored, 'boolean');
assert.equal(typeof drive.points, 'number');

console.log('All tests passed successfully!');
process.exit(0);