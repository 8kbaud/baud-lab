import assert from 'node:assert/strict';
import { evaluateAudit } from './app.mjs';

console.log('Running Chat Control Backdoor Audit verification tests...');

// Test 1: Low risk parameters
const lowResult = evaluateAudit({ scope: 10, encryptionWeight: 10, tolerance: 5 });
assert.equal(lowResult.riskLevel, 'SECURE');
assert.ok(lowResult.riskScore < 40);

// Test 2: Critical backdoor parameters
const critResult = evaluateAudit({ scope: 90, encryptionWeight: 95, tolerance: 40 });
assert.equal(critResult.riskLevel, 'CRITICAL');
assert.ok(critResult.riskScore > 75);

// Test 3: Boundary checks
const boundResult = evaluateAudit({ scope: 50, encryptionWeight: 50, tolerance: 20 });
assert.ok(typeof boundResult.riskScore === 'number');
assert.ok(typeof boundResult.summary === 'string');

console.log('All verification tests passed successfully.');
process.exit(0);
