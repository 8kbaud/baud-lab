import assert from 'node:assert/strict';
import { createSpecimen, updatePressState, calculateHerbariumStats } from './app.mjs';

var s1 = createSpecimen('fern', 100, 200);
assert.equal(s1.type, 'fern');
assert.equal(s1.x, 100);
assert.equal(s1.y, 200);

var list = [s1, createSpecimen('leaf', 150, 250)];
var updated = updatePressState(list, 3);
assert.equal(updated[0].pressed, true);
assert.equal(updated[1].pressed, true);

var stats = calculateHerbariumStats(updated);
assert.equal(stats.total, 2);
assert.equal(stats.pressed, 2);
assert.equal(stats.density, 1);

var emptyStats = calculateHerbariumStats([]);
assert.equal(emptyStats.total, 0);
assert.equal(emptyStats.density, 0);

console.log('PASS: herbarium mechanics verified successfully');