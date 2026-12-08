import assert from 'node:assert/strict';
import { calculateShrinkage, calculateVernierReading } from './caliper.mjs';

console.log('Running Baud Day 3 tests...');

const fired = calculateShrinkage(200, 0.10);
assert.equal(fired, 180, 'Shrinkage calculation failed');

const reading = calculateVernierReading(45, 12, 0.02);
assert.equal(reading, 45.24, 'Vernier scale calculation failed');

console.log('All tests passed successfully!');
