import assert from 'node:assert/strict';
import { calculateAngleHarmony, updateSpecimenMoisture, checkPlateCompletion, calculateScore, createSpecimen } from './app.mjs';

const harmony = calculateAngleHarmony(90, 90, 180);
assert.equal(harmony, 100, 'Exact angle match should yield 100 harmony');

const moisture = updateSpecimenMoisture(80, 15);
assert.equal(moisture, 65, 'Moisture should decrease correctly');

const zeroMoisture = updateSpecimenMoisture(10, 25);
assert.equal(zeroMoisture, 0, 'Moisture should not drop below zero');

const specimens = [{ placed: true }, { placed: true }, { placed: false }];
assert.equal(checkPlateCompletion(specimens, 2), true, 'Plate should be complete when target count reached');

const score = calculateScore(500, 20, 50);
assert.equal(score, 630, 'Score calculation should include base, time, and harmony bonus');

const specimen = createSpecimen(1, 'Fern', 45, 4);
assert.equal(specimen.name, 'Fern', 'Specimen should be created with correct name');

console.log('PASS: All herbarium game logic tests passed successfully.');