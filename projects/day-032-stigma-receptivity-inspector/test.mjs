import assert from 'node:assert/strict';
import { calculateReceptivity, simulatePollenGrain } from './app.mjs';

console.log('Running Stigma Receptivity Inspector tests...');

// Test 1: Optimal conditions
const optimal = calculateReceptivity(65, 6.8, 1.0);
assert.equal(optimal.status, 'Optimal Germination');
assert.ok(optimal.germinationIndex > 90);

// Test 2: Suboptimal conditions
const poor = calculateReceptivity(10, 3.0, 0.2);
assert.equal(poor.status, 'Rejected');
assert.ok(poor.germinationIndex < 45);

// Test 3: Boundary error checks
assert.throws(() => calculateReceptivity(-5, 7, 0.5), /Moisture out of bounds/);
assert.throws(() => calculateReceptivity(50, 15, 0.5), /pH out of bounds/);

// Test 4: Pollen grain collision simulation
const grain = { id: 1, x: 200, y: 200 };
const stigma = { centerX: 200, centerY: 200, radius: 50 };
const sim = simulatePollenGrain(grain, stigma);
assert.equal(sim.adhered, true);
assert.equal(sim.distance, 0);

console.log('All tests passed successfully!');
