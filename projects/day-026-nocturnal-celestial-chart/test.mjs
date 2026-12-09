import assert from 'node:assert/strict';
import { calculateAstrolabeAngle, getCelestialFrequency } from './app.mjs';

const angle1 = calculateAstrolabeAngle(45, 2.5, 10);
assert.strictEqual(angle1, 70);

const angle2 = calculateAstrolabeAngle(350, 1.0, 20);
assert.strictEqual(angle2, 10);

const freq0 = getCelestialFrequency(0, 200);
assert.strictEqual(freq0, 200);

const freq3 = getCelestialFrequency(3, 200);
assert.strictEqual(freq3, 300);

const edgeFreq = getCelestialFrequency(-1, 200);
assert.ok(typeof edgeFreq === 'number');

console.log('PASS: All celestial astrolabe calculations verified successfully.');