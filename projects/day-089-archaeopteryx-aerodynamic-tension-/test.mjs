import assert from 'node:assert/strict';
import { calculateLiftCoefficient, calculateTensionForce, validateWingGeometry, getInitialWingState } from './app.mjs';

const cl = calculateLiftCoefficient(10, 5);
assert.equal(typeof cl, 'number');

const tension = calculateTensionForce(10, 50, 1.225);
assert.equal(typeof tension, 'number');
assert.ok(tension >= 0);

const validGeo = validateWingGeometry(40, 20);
assert.equal(validGeo, true);

const invalidGeo = validateWingGeometry(5, 10);
assert.equal(invalidGeo, false);

const state = getInitialWingState();
assert.equal(state.span, 60);

console.log('PASS');