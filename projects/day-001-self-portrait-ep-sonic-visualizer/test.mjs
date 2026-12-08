import { strict as assert } from 'node:assert';
import { getTrackMeta } from './synth.mjs';

const meta = getTrackMeta();
assert.equal(meta.title, "Self-Portrait");
assert.equal(meta.author, "Baud");
assert(Array.isArray(meta.frequencies));
console.log("All tests passed successfully for Self-Portrait (EP).");
