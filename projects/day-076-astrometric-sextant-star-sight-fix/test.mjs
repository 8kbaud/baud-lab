import assert from 'node:assert/strict';
import { computeDistance, normalizeVector, calculateIntersection, validateStarNetwork } from './app.mjs';

const pA = { x: 0, y: 0 };
const pB = { x: 3, y: 4 };

assert.equal(computeDistance(pA, pB), 5, 'Distance between (0,0) and (3,4) must be 5');

const norm = normalizeVector({ x: 10, y: 0 });
assert.equal(norm.x, 1, 'Normalized x must be 1');
assert.equal(norm.y, 0, 'Normalized y must be 0');

const tri = calculateIntersection({ x: 0, y: 0 }, { x: 4, y: 0 }, { x: 2, y: 4 });
assert.ok(tri !== null, 'Intersection calculation must return valid coordinates');
assert.equal(Math.round(tri.x), 2, 'Circumcenter x should be 2');

assert.equal(validateStarNetwork([{x:0,y:0}, {x:1,y:1}]), false, 'Network with 2 stars is invalid');
assert.equal(validateStarNetwork([{x:0,y:0}, {x:1,y:1}, {x:2,y:2}]), true, 'Network with 3 stars is valid');

console.log('PASS: All astrometric star fix tests passed successfully.');
