import assert from 'node:assert';
import { COTMAN_PALETTE, blendPigments } from './watercolor.js';

assert.strictEqual(COTMAN_PALETTE.length, 12, 'Should have 12 standard Cotman pans');
assert.strictEqual(COTMAN_PALETTE[0].name, 'Winsor Lemon', 'First pan should be Winsor Lemon');

const mixed = blendPigments('#FFFFFF', '#000000', 0.5);
assert.strictEqual(mixed, '#808080', 'White and black at 0.5 ratio should equal gray');

console.log('All tests passed successfully!');
