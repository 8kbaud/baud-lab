import assert from 'node:assert/strict';
import { calculateMoistureDecay, calculateFlattening, createSpecimen } from './app.mjs';

// Test 1: Moisture decay when pressed
const m1 = calculateMoistureDecay(100, true, 1);
assert.equal(m1, 99.2, 'Moisture should decay correctly when pressed');

// Test 2: Moisture unchanged when not pressed
const m2 = calculateMoistureDecay(100, false, 1);
assert.equal(m2, 100, 'Moisture should remain unchanged when unpressed');

// Test 3: Flattening increases when pressed
const f1 = calculateFlattening(0.2, true, 1);
assert.equal(f1, 0.22, 'Flattening should increment when pressed');

// Test 4: Flattening max cap edge case
const fMax = calculateFlattening(0.99, true, 10);
assert.equal(fMax, 1.0, 'Flattening should cap at 1.0');

// Test 5: Specimen creation factory
const spec = createSpecimen('fern', 150, 200);
assert.equal(spec.type, 'fern');
assert.equal(spec.moisture, 100);
assert.equal(spec.x, 150);

console.log('PASS: all herbarium calculations verified.');