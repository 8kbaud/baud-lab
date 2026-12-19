import assert from "node:assert/strict";
import { summarizeStudy } from "./app.mjs";

const res = summarizeStudy("check");
assert.equal(res.ok, true);
assert.equal(res.day, 109);
console.log("PASS: Day 109 study checks passed");
