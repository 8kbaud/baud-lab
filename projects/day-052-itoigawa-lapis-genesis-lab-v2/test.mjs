import assert from 'node:assert/strict';
import { calculateMetamorphicGrade } from './app.mjs';

// Test 1: Ideal Itoigawa genesis conditions with 80% water recycle
const res1 = calculateMetamorphicGrade(65, 25, 10, 6.5, 450, 80);
assert.equal(res1.grade, 'Gem Grade A+ (Itoigawa Imperial)');
assert.equal(res1.facies, 'High-Pressure Subduction Facies');
assert.strictEqual(res1.stability > 90, true);
assert.strictEqual(res1.ecoScore > 50, true);

// Test 2: Low stability edge case
const res2 = calculateMetamorphicGrade(10, 80, 10, 1.0, 150, 20);
assert.equal(res2.grade, 'Barren Calc-Silicate Rock');

// Test 3: Zero total inputs edge case
const res3 = calculateMetamorphicGrade(0, 0, 0, 5.0, 400, 50);
assert.equal(res3.grade, 'Invalid');

console.log('PASS: All metamorphic simulation and eco-footprint assertions passed successfully.');