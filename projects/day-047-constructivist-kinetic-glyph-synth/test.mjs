import assert from 'node:assert/strict';
import { createGlyphMatrix, calculateGlyphFrequency, validateMatrixState } from './app.mjs';

// Test 1: Matrix creation
const matrix = createGlyphMatrix(4, 800, 400);
assert.equal(matrix.glyphs.length, 4, 'Matrix should initialize with 4 glyphs');

// Test 2: Validation check
assert.equal(validateMatrixState(matrix), true, 'Matrix state should be valid');

// Test 3: Frequency calculation range
const f1 = calculateGlyphFrequency(200, 200, 800, 400);
assert.equal(typeof f1, 'number', 'Frequency should be a number');
assert.ok(f1 >= 100 && f1 <= 900, 'Frequency should be within valid musical range');

// Test 4: Frequency origin edge case
const f2 = calculateGlyphFrequency(0, 0, 800, 400);
assert.equal(f2, 100, 'Origin should yield base frequency 100');

// Test 5: Glyph character property
assert.equal(typeof matrix.glyphs[0].char, 'string', 'Glyph should have a character string');

console.log('PASS: All Constructivist Matrix test assertions successfully verified.');
