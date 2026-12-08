import { calculateStoneStress } from './calculator.mjs';

const stress = calculateStoneStress(2700, 3.5, 1.2);
console.log('Calculated Stress (MPa):', stress);

if (typeof stress === 'number' && stress > 0) {
  console.log('TEST PASSED: Stone stress calculation is valid.');
  process.exit(0);
} else {
  console.error('TEST FAILED');
  process.exit(1);
}
