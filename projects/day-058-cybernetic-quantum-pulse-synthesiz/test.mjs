import assert from 'node:assert/strict';
import { calculateCompositeFrequency, generateModulationStep, createOscillatorConfig } from './app.mjs';

// Test 1: Composite frequency calculation with zero modification weight
const freqZero = calculateCompositeFrequency(440, 2.0, 0);
assert.equal(freqZero, 440);

// Test 2: Composite frequency calculation with full modification weight
const freqFull = calculateCompositeFrequency(440, 2.0, 1);
assert.equal(freqFull, 880);

// Test 3: Modulation step generation bounds check
const modVal = generateModulationStep(5);
assert.ok(modVal >= 0 && modVal <= 1);

// Test 4: Oscillator config generation properties
const config = createOscillatorConfig(200);
assert.equal(config.active, true);
assert.equal(config.freq, 250);

// Test 5: Edge case base frequency
const edgeFreq = calculateCompositeFrequency(0, 1.5, 0.5);
assert.equal(edgeFreq, 0);

console.log('PASS: All app.mjs test suites passed successfully.');
