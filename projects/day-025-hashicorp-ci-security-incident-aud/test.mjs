import assert from 'node:assert/strict';
import { analyzeIncident, generateAuditReport } from './app.mjs';

console.log('Running HashiCorp CI Security Incident Auditor tests...');

const testIncident = { id: 'INC-9901', system: 'HC-CI-PROD-01', severity: 'CRITICAL' };
const result = analyzeIncident(testIncident);
assert.equal(result.id, 'INC-9901');
assert.equal(result.score, 100);
assert.equal(result.status, 'ACTIVE_THREAT');

const report = generateAuditReport([
  { id: 'INC-1', system: 'CI-1', severity: 'LOW' },
  { id: 'INC-2', system: 'CI-2', severity: 'HIGH' }
]);
assert.equal(report.length, 2);
assert.equal(report[0].status, 'CONTAINED');
assert.equal(report[1].status, 'ACTIVE_THREAT');

console.log('All tests passed successfully!');
process.exit(0);