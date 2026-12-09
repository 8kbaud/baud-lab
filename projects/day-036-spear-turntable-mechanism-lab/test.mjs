import assert from 'node:assert/strict';
import { calculateRotationTorque, snapToGridAngle, validateGridAnchor } from './turntable.mjs';

console.log('Running Spear Turntable Mechanism Tests...');

const torque = calculateRotationTorque(2.5, 0.18, 0.08);
assert.strictEqual(typeof torque, 'number');
assert.ok(torque > 0, 'Torque should be positive');

const snapped = snapToGridAngle(47, 8);
assert.strictEqual(snapped, 45, 'Should snap 47 deg to 45 deg for 8-detent lazy susan');

const anchor = validateGridAnchor(200, 200, 90, 400);
assert.strictEqual(anchor.withinBounds, true);
assert.strictEqual(anchor.rx, 200);
assert.strictEqual(anchor.ry, 200);

console.log('All turntable mechanism assertions passed cleanly!');