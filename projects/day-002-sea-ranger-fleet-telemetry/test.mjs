import assert from 'node:assert/strict';
import { calculateFleetMetrics, formatCrewSummary } from './fleet.mjs';

console.log('Running Sea Ranger Fleet Telemetry tests...');

const testData = { windKnots: 15, sailAreaM2: 200, crewCount: 6 };
const res = calculateFleetMetrics(testData);

assert.equal(typeof res.vesselSpeed, 'number');
assert.equal(typeof res.emissionOffsetPct, 'number');
assert.equal(res.operationalStatus, 'optimal');

const summary = formatCrewSummary(24);
assert.equal(summary.includes('24'), true);

console.log('All Sea Ranger tests passed successfully!');
