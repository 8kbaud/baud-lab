import assert from 'node:assert/strict';
import { createHerbariumState, updateNodePosition, toggleAuthModule, computeProbeMetrics } from './app.mjs';

const state = createHerbariumState();
assert.equal(state.nodes.length, 3, 'Should initialize with 3 botanical nodes');

const movedState = updateNodePosition(state, 0, 400, 200);
assert.equal(movedState.nodes[0].x, 400, 'Node 0 x coordinate should update');
assert.equal(movedState.nodes[0].y, 200, 'Node 0 y coordinate should update');

const toggledState = toggleAuthModule(movedState, 0);
assert.equal(toggledState.nodes[0].auth, false, 'Node 0 auth flag should toggle from true to false');

const metrics = computeProbeMetrics(toggledState);
assert.equal(metrics.activeTarget, 'fern_alpha', 'Closest node to center should be fern_alpha');
assert.equal(metrics.activeAuth, 'default_dry', 'Active auth should reflect toggled state');

console.log('PASS: All herbarium specimen press tests passed successfully.');
