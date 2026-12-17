import assert from 'node:assert/strict';
import { calculateHarmonicFrequency, clampValue, getSpecimenStatus } from './app.mjs';

const freq = calculateHarmonicFrequency(300, 1.5);
assert.equal(freq, 450, 'Harmonic frequency calculation should equal 450');

const clampedLow = clampValue(-10, 0, 100);
assert.equal(clampedLow, 0, 'Clamp should return minimum when below range');

const clampedHigh = clampValue(150, 0, 100);
assert.equal(clampedHigh, 100, 'Clamp should return maximum when above range');

const statusActive = getSpecimenStatus(true);
assert.equal(statusActive, 'Vibrating', 'Status should be Vibrating when active');

const statusDormant = getSpecimenStatus(false);
assert.equal(statusDormant, 'Dormant', 'Status should be Dormant when inactive');

console.log('PASS');
