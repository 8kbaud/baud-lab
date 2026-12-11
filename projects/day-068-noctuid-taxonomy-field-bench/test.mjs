import assert from 'node:assert/strict';
import { createTaxonomyTree, getSpecimenDetails, mergeSubclasses } from './app.mjs';

const tree = createTaxonomyTree();
assert.equal(tree.specimens.length, 4, 'Initial tree should have 4 specimens');

const spec = getSpecimenDetails(tree, 's2');
assert.equal(spec.species, 'funebris', 'Should retrieve specimen s2');

const edgeSpec = getSpecimenDetails(tree, 'nonexistent');
assert.equal(edgeSpec.id, 's1', 'Should fallback to first specimen for edge case id');

const mergedTree = mergeSubclasses(tree, 's1');
assert.equal(mergedTree.subclassesMerged, true, 'Subclasses should be marked as merged');
assert.ok(mergedTree.specimens[0].group.includes('Merged Clade'), 'Target subfamily specimens should be updated');

console.log('PASS: All taxonomy hierarchy tests passed successfully.');
