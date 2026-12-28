import assert from 'node:assert/strict';
import { calculateDistillationYield, generateAlchemyCode, clampTemperature } from './app.mjs';

assert.equal(calculateDistillationYield(10, 2), 28.28);
assert.equal(calculateDistillationYield(0, 5), 0);
assert.equal(generateAlchemyCode(0), 'Aether Elixir #4200');
assert.equal(generateAlchemyCode(1), 'Sulfur Elixir #4201');
assert.equal(clampTemperature(150, 0, 100), 100);
console.log('PASS: all pure engine tests passed successfully.');