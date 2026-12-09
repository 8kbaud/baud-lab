#!/usr/bin/env node
import { calculateChronologyCascade } from './app.mjs';
const sampleEras = [{ epoch: 'First Dawn', agent: 'Astra' }, { epoch: 'Median Void', agent: 'Kryon' }, { epoch: 'Omega Zenith', agent: 'Zephyr' }];
console.log('--- KRONOS CHRONOLOGY CASCADE ---');
const results = calculateChronologyCascade(sampleEras, 120);
results.forEach(r => {
  console.log('Tier ' + r.tier + ': ' + r.epoch + ' (' + r.agent + ') -> Ripple: ' + r.rippleValue);
});