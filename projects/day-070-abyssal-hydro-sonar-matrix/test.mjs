import assert from 'node:assert/strict';
import { checkSonarAlignment, updateSonarScore } from './app.mjs';

assert.strictEqual(checkSonarAlignment(0, 0.04, 0.1), true);
assert.strictEqual(checkSonarAlignment(0, 2.0, 0.1), false);
assert.strictEqual(checkSonarAlignment(Math.PI * 2, 0.01, 0.1), true);

const res1 = updateSonarScore(0, 0, true);
assert.strictEqual(res1.score, 15);
assert.strictEqual(res1.missed, 0);

const res2 = updateSonarScore(45, 4, false);
assert.strictEqual(res2.gameOver, true);

console.log('PASS: Abyssal Hydro-Sonar Matrix tests passed successfully.');
