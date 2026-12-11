import assert from 'node:assert/strict';
import { createGameState, rotateGear, checkResonance, updateClock } from './app.mjs';

let state = createGameState();
assert.equal(state.gears.length, 3, 'Should initialize with 3 clockwork gears');
assert.equal(state.status, 'playing', 'Initial game status should be playing');

let rotated = rotateGear(state, 0, 0.5);
assert.notEqual(rotated.gears[0].angle, state.gears[0].angle, 'Gear angle should update upon rotation');

let timedDown = updateClock(state, 5.0);
assert.equal(timedDown.timeLeft, 25.0, 'Clock should countdown properly');

let exactState = {
  gears: [{ id: 0, angle: 1.5 }, { id: 1, angle: 3.14 }, { id: 2, angle: 4.71 }],
  targets: [1.5, 3.14, 4.71],
  timeLeft: 20.0,
  score: 1000,
  status: 'playing'
};
let wonState = checkResonance(exactState);
assert.equal(wonState.status, 'won', 'Game should be won when gears match target resonance');

console.log('PASS: All aether chronometer gear mechanics verified successfully.');
