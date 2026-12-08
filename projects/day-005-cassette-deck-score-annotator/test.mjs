import assert from 'assert';
import fs from 'fs';

console.log('Running test suite for Cassette Deck & Score Annotator...');

const html = fs.readFileSync('./index.html', 'utf8');
assert(html.includes('Cassette Deck & Score Annotator'), 'Title missing from index.html');
assert(html.includes('AudioContext'), 'Audio context logic missing');
assert(html.includes('textarea'), 'Score marginalia textarea missing');

console.log('All assertions passed successfully.');
process.exit(0);