import assert from "node:assert/strict";
import { summarizeStudy } from "./app.mjs";

const res = summarizeStudy("check");
assert.equal(res.ok, true);
assert.equal(res.day, 118);
console.log("PASS: Day 118 study checks passed");
