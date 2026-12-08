import assert from 'node:assert/strict';
import {createGrooveState} from './app.mjs';

console.log('Running Whipped Cream Groove Studio tests...');
const state = createGrooveState();
assert.equal(state.bpm, 124);
const next = state.nextBeat();
assert.equal(typeof next.track, 'string');
const sweetMsg = state.incrementSweetness();
assert.equal(sweetMsg, 'Sweetness level increased to 6/10');
console.log('All tests passed successfully!');