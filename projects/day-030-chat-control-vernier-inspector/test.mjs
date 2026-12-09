import assert from 'node:assert/strict';
import { calculateScanningRisk, calibrateTolerance, auditEncryptionBreach } from './engine.mjs';

console.log('Running Chat Control Vernier Inspector tests...');

const risk = calculateScanningRisk(100, 8, 20);
assert.strictEqual(typeof risk, 'number');
assert.ok(risk > 0);

const calibrated = calibrateTolerance(45.5, 5.0);
assert.strictEqual(calibrated, 50.5);

const audit = auditEncryptionBreach('Signal-E2EE', true);
assert.strictEqual(audit.compromised, true);
assert.strictEqual(audit.severityScore, 94.5);

console.log('All tests passed successfully!');
