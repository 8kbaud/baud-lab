import assert from 'node:assert/strict';
import { calculateEmotionalResonance, getDramaticVerdict, DRAMA_CODES } from './app.mjs';

console.log('Running Nagbabagang Luha verification tests...');

const secret = ['TEARS', 'FIRE', 'PRIDE', 'VOWS'];

// Test 1: Exact match
const r1 = calculateEmotionalResonance(['TEARS', 'FIRE', 'PRIDE', 'VOWS'], secret);
assert.equal(r1.exact, 4);
assert.equal(r1.partial, 0);
assert.equal(r1.resonanceScore, 100);

// Test 2: Mixed match
const r2 = calculateEmotionalResonance(['TEARS', 'PRIDE', 'FIRE', 'PAIN'], secret);
assert.equal(r2.exact, 1);
assert.equal(r2.partial, 2);
assert.equal(r2.resonanceScore, 45);

// Test 3: Verdicts
assert.equal(getDramaticVerdict(100), 'Nagbabagang Tagpo! (Blazing Climax)');
assert.equal(getDramaticVerdict(20), 'Cold Silence (Malamig na Pagtatama)');

console.log('All Nagbabagang Luha verification tests passed successfully!');
