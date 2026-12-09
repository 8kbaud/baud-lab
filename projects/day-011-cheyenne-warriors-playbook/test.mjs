import assert from 'node:assert/strict';
import { createPlay, simulateDrive } from './app.mjs';

console.log('Running Cheyenne Warriors test suite...');

const play1 = createPlay('Blitz Buster', 'Arena-Spread', 'Deep-Cross');
assert.equal(play1.name, 'Blitz Buster');
assert.equal(play1.formation, 'Arena-Spread');
assert.equal(play1.expectedYardage, 12);

const play2 = createPlay('Ice Breaker', 'Wyoming-Tight', 'Curl');
const drive = simulateDrive([play1, play2]);
assert.equal(drive.totalYards, 20);
assert.equal(drive.touchdown, false);

console.log('All tests passed successfully!');
