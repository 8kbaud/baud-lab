import assert from 'node:assert/strict';
import { projectCoordinates, calculateMapBounds } from './app.mjs';

console.log('Running Forsterer Cartographic Engine tests...');

const origin = projectCoordinates(0, 0, 100);
assert.equal(Math.round(origin.x), 200);
assert.equal(Math.round(origin.y), 150);

const bounds = calculateMapBounds([
  { x: 10, y: 20 },
  { x: 50, y: 5 }
]);
assert.equal(bounds.minX, 10);
assert.equal(bounds.maxX, 50);
assert.equal(bounds.minY, 5);
assert.equal(bounds.maxY, 20);

console.log('All tests passed successfully!');
