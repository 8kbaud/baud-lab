import assert from 'node:assert/strict';
import { createCounterpointState, updateStep, spawnParticle } from './app.mjs';

const state = createCounterpointState(800, 600);
assert.equal(state.width, 800, 'State width should be initialized correctly');
assert.equal(state.height, 600, 'State height should be initialized correctly');
assert.equal(state.voices.length, 4, 'Should initialize with 4 vector voices');

const steppedState = updateStep(state);
assert.equal(steppedState.time > state.time, true, 'Time should advance upon updateStep');

const spawnedState = spawnParticle(steppedState, 100, 200, '#d94f30');
assert.equal(spawnedState.particles.length, 1, 'Should successfully spawn a vector tracer particle');
assert.equal(spawnedState.particles[0].x, 100, 'Particle x coordinate should match input');

console.log('PASS');
