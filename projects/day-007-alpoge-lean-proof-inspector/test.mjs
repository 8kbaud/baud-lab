import assert from 'node:assert/strict';
import { parseLeanStatements, SAMPLE_FILES } from './app.mjs';

console.log('Running Alpoge Lean Proof Inspector tests...');

const results = parseLeanStatements(SAMPLE_FILES);
assert.equal(results.length, 2, 'Should parse two sample Lean files');
assert.equal(results[0].hasSorry, true, 'AbcConjecture should flag sorry');
assert.equal(results[1].hasSorry, false, 'VojtaConjecture should be verified');

console.log('All tests passed successfully!');
