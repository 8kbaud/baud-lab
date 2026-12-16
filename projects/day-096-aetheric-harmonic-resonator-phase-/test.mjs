import assert from 'node:assert/strict';
import { calculateResonanceDrift, resolvePhaseLockIdempotency, updateHarmonicParticles } from './app.mjs';

const drift = calculateResonanceDrift(440, Math.PI / 2, 0.1);
assert.equal(typeof drift.phaseDelta, 'number');
assert.equal(typeof drift.effectiveFreq, 'number');

const cache = new Set();
const first = resolvePhaseLockIdempotency('sig_99', cache);
assert.equal(first.status, 'SUCCESS_LOCK');
const second = resolvePhaseLockIdempotency('sig_99', cache);
assert.equal(second.status, 'LOCKED_DUPLICATE_P2002');
assert.equal(second.code, 'P2002');

const particles = [{ x: 100, y: 100, vx: 2, vy: 2, life: 1.0, decay: 0.1 }];
const updated = updateHarmonicParticles(particles, 800, 600);
assert.equal(updated.length, 1);
assert.ok(updated[0].x > 100);
console.log('PASS: All pure logic tests passed successfully.');