import { strict as assert } from 'assert';
import { atlasData } from './atlas.js';

assert.equal(atlasData.edition, "1984 National Geographic World Atlas");
assert.equal(atlasData.publisher, "National Geographic Society");

const ussr = atlasData.getRegion('ussr');
assert.ok(ussr, "USSR region should exist in 1984 atlas data");
assert.equal(ussr.status, "Historical");

console.log('All atlas data tests passed successfully.');
process.exit(0);
