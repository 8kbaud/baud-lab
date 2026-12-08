import assert from 'node:assert/strict';
import { calculateVernier, getMonumentCoordinates } from './calculator.mjs';

console.log('Running tests for Nine Maidens Vernier & Stone Circle Field Calculator...');

// Test Vernier Calculation
const reading = calculateVernier(12, 4);
assert.equal(reading, 12.20);

// Test Geospatial Anchor
const coords = getMonumentCoordinates(100, -50);
assert.equal(typeof coords.lat, 'number');
assert.equal(typeof coords.lon, 'number');

console.log('All assertions passed successfully.');
