import assert from 'node:assert/strict';
import { rotateMirror, advanceBeam, checkWinCondition } from './app.mjs';

assert.equal(rotateMirror(0), 90);
assert.equal(rotateMirror(270), 0);

const testBeam = { x: 1, y: 1, dx: 1, dy: 0, active: true };
const mirrors = [{ x: 2, y: 1, angle: 0 }];
const absorbers = [];

const advanced = advanceBeam(testBeam, 5, 5, mirrors, absorbers);
assert.equal(advanced.x, 2);
assert.equal(advanced.y, 1);
assert.equal(advanced.dy, -1);

const outBeam = { x: 4, y: 4, dx: 1, dy: 0, active: true };
const outAdvanced = advanceBeam(outBeam, 5, 5, [], []);
assert.equal(outAdvanced.active, false);
assert.equal(outAdvanced.reason, 'out_of_bounds');

assert.equal(checkWinCondition(3, 3), true);
assert.equal(checkWinCondition(1, 3), false);

console.log('PASS: All prismatic node circuit tests passed successfully.');