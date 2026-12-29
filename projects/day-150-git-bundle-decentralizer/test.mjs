import assert from 'node:assert/strict';
import { calculateBundleGravity, verifyBundleChecksum } from './app.mjs';

assert.strictEqual(calculateBundleGravity(10, 0.5), 637.5);
assert.strictEqual(calculateBundleGravity(0, 0.5), 0);
assert.strictEqual(calculateBundleGravity(5, 0), 212.5);

const checksum = verifyBundleChecksum('repo-v1.bundle', 12345);
assert.ok(checksum.startsWith('sha256:'));
assert.strictEqual(verifyBundleChecksum('', 12345), 'INVALID_BUNDLE');

console.log('PASS: All git bundle decentralization tests verified successfully.');
