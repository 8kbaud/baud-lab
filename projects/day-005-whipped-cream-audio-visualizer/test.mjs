import assert from 'node:assert/strict';
import { calculateTijuanaBassFilter, getAlbumMetadata } from './app.mjs';

console.log('Running Whipped Cream Audio Visualizer tests...');

const filtered = calculateTijuanaBassFilter(1000, 0.5);
assert.equal(typeof filtered, 'number');
assert.ok(filtered > 0);

const meta = getAlbumMetadata();
assert.equal(meta.year, 1965);
assert.equal(meta.artDirector, 'Peter Whorf');

console.log('All tests passed successfully!');
