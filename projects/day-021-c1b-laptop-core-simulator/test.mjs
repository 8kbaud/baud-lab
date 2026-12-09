import assert from 'node:assert/strict';
import { simulateC1BLoad } from './app.mjs';

console.log('Running C1B Laptop Core Simulator tests...');

const result = simulateC1BLoad(1000000000, 8);
assert.strictEqual(result.targetConnections, 1000000000, 'Target connections should match');
assert.strictEqual(result.workers, 8, 'Worker count should match');
assert.strictEqual(result.totalAllocated, 1000000000, 'Total allocated must equal target');
assert.strictEqual(result.workerStats.length, 8, 'Must return 8 worker stats');
assert.strictEqual(result.bottleneckDetected, true, 'Billion connections should trigger high-scale bottleneck mode');

const smallResult = simulateC1BLoad(1000, 4);
assert.strictEqual(smallResult.bottleneckDetected, false, 'Small loads should not trigger bottlenecks');

console.log('All C1B simulation tests passed successfully!');
