import { strict as assert } from 'assert';
import pkg from './songbook.js';
const { songs, getSong, getTotalSongs } = pkg;

assert.equal(getTotalSongs(), 2);
const first = getSong(1);
assert.equal(first.title, "Pine Needle Rag");
assert.equal(first.key, "G");
console.log('All songbook tests passed successfully.');
