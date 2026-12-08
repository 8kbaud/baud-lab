import assert from 'node:assert/strict';
import { getAlbumDetails, calculateCreamSimulation } from './app.mjs';

console.log('Running Whipped Cream test suite...');

const details = getAlbumDetails();
assert.equal(details.year, 1965);
assert.equal(details.artist, "Herb Alpert & The Tijuana Brass");
assert.equal(details.artDirector, "Peter Whorf");

const sim = calculateCreamSimulation(50);
assert.equal(sim.shavingCreamUsed, true);
assert.equal(sim.visualIntensity, 60);

console.log('All tests passed successfully!');
