import assert from 'node:assert/strict';
import { updateCollatorPosition, checkFolioCatch, evaluateCollationSequence } from './app.mjs';

const pos1 = updateCollatorPosition(100, 1, 10, 0, 500);
assert.equal(pos1, 110, 'Collator should move right');

const posMin = updateCollatorPosition(10, -1, 20, 0, 500);
assert.equal(posMin, 0, 'Collator should clamp at min boundary');

const caught = checkFolioCatch(100, 80, 120, 30);
assert.equal(caught, true, 'Tray should catch falling folio');

const missed = checkFolioCatch(100, 80, 300, 30);
assert.equal(missed, false, 'Tray should miss distant folio');

const seqCorrect = evaluateCollationSequence(1, 1);
assert.equal(seqCorrect.success, true, 'Correct sequence number should succeed');
assert.equal(seqCorrect.nextExpected, 2, 'Next expected number should advance');

console.log('PASS: all app.mjs tests passed successfully.');