import assert from 'node:assert/strict';
import { catalog, calculateGrooveWidth, simulateAudioTone } from './app.mjs';

console.log('Running Tijuana Brass Vinyl Archive test suite...');

assert.equal(catalog.length, 4, 'Catalog should contain 4 tracks');
assert.equal(catalog[0].title, 'Whipped Cream', 'First track must be Whipped Cream');

const groove = calculateGrooveWidth(60);
assert.equal(typeof groove, 'number', 'Groove width must be numeric');
assert.ok(groove > 0, 'Groove width must be positive');

const tone = simulateAudioTone(112, true);
assert.equal(typeof tone, 'string', 'Audio simulation should return a status string');

const stoppedTone = simulateAudioTone(112, false);
assert.equal(stoppedTone, null, 'Stopped turntable should not simulate audio');

console.log('All tests passed successfully!');
