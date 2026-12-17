import assert from 'node:assert/strict';
import { createElement, updateElements, calculateEnergy } from './app.mjs';

const el = createElement(150, 250, 800, 600);
assert.strictEqual(el.x, 150);
assert.strictEqual(el.y, 250);
assert.ok(typeof el.type === 'string');
assert.ok(typeof el.color === 'string');

const initX = el.x;
const initY = el.y;
el.vx = 3;
el.vy = 4;
const updated = updateElements([el], [], 800, 600);
assert.strictEqual(updated.length, 1);
assert.notStrictEqual(updated[0].x, initX);
assert.notStrictEqual(updated[0].y, initY);

const staticEl = { x: 100, y: 100, vx: 0, vy: 0, radius: 10, type: 'circle', color: '#fff' };
const energy = calculateEnergy([staticEl]);
assert.strictEqual(energy, 1);

const edgeEl = { x: 5, y: 5, vx: -15, vy: -15, radius: 10, type: 'ring', color: '#fff' };
const edgeUpdated = updateElements([edgeEl], [], 800, 600);
assert.ok(edgeUpdated[0].x >= 20);
assert.ok(edgeUpdated[0].y >= 20);

const emptyEnergy = calculateEnergy([]);
assert.strictEqual(emptyEnergy, 1);

console.log('PASS: All kinetic vector mandala tests passed successfully.');
