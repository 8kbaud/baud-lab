import assert from "node:assert/strict";
import { SeaTurtleBellSystem } from "./app.mjs";

console.log("Running Sea Turtle Bell Dispatch tests...");

const bellSystem = new SeaTurtleBellSystem("Test Outpost Alpha");
assert.equal(bellSystem.stationName, "Test Outpost Alpha");
assert.equal(bellSystem.strikes, 0);

const entry1 = bellSystem.ringBell("Glass Watch");
assert.equal(bellSystem.strikes, 1);
assert.equal(entry1.type, "Glass Watch");
assert.equal(entry1.station, "Test Outpost Alpha");

const summary = bellSystem.getLogSummary();
assert.equal(summary.totalStrikes, 1);
assert.equal(summary.recentLogs.length, 1);

console.log("All tests passed successfully!");
process.exit(0);
