import assert from 'node:assert/strict';
import { searchArchives, database } from './engine.mjs';

console.log('Running Paradise Archive Navigator tests...');

// Test 1: Database structure verification
assert(Array.isArray(database), 'Database should be an array');
assert(database.length > 0, 'Database should not be empty');

// Test 2: Valid search matching
const resultsSamoa = searchArchives('Samoa');
assert(resultsSamoa.length > 0, 'Should find records matching Samoa');
assert(resultsSamoa[0].title.includes('Samoan'), 'First result should match expected title');

// Test 3: Case insensitivity and whitespace trimming
const resultsCase = searchArchives('  VERIFICATION ');
assert(resultsCase.length > 0, 'Should handle case and whitespace correctly');

// Test 4: Empty or invalid query handling
assert.deepEqual(searchArchives(''), [], 'Empty query should return empty array');
assert.deepEqual(searchArchives(null), [], 'Null query should return empty array');

console.log('All tests passed successfully!');
