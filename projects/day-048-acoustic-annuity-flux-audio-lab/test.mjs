import assert from 'node:assert/strict';
import { calculateSynthesizerFrequency, calculateMarketSustainability } from './app.mjs';

const freq1 = calculateSynthesizerFrequency(440, 500, 2);
assert.equal(Math.round(freq1), 594);

const freqEdge = calculateSynthesizerFrequency(440, 0, 10);
assert.equal(Math.round(freqEdge), 220);

const freqZero = calculateSynthesizerFrequency(0, 500, 2);
assert.equal(freqZero, 0);

const market1 = calculateMarketSustainability(2000, 5, 100);
assert.equal(market1.totalRevenue, 25500);
assert.equal(market1.rtfCost, 55000);
assert.equal(market1.sustainable, false);

const market2 = calculateMarketSustainability(6000, 2, 200);
assert.equal(market2.sustainable, true);

console.log('PASS: all sound engine and market tests passed successfully.');