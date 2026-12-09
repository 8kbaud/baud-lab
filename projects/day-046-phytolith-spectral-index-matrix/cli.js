#!/usr/bin/env node
import { calculatePhytolithIndex } from './app.mjs';
const sampleFlora = [
  { genus: 'Silica Acicular', location: 'Boreal Bog' },
  { genus: 'Opaline Globular', location: 'Alluvial Basin' },
  { genus: 'Elongate Dendritic', location: 'Arid Plateau' }
];
console.log('--- PHYTOLITH SPECTRAL INDEX MATRIX ---');
const results = calculatePhytolithIndex(sampleFlora, 150, 0.15, 'BOTANIC-REF');
results.forEach(r => {
  console.log('Tier ' + r.depthTier + ': ' + r.genus + ' (' + r.location + ') -> Score: ' + r.spectralScore + ' [ID: ' + r.specimenId + ']');
});