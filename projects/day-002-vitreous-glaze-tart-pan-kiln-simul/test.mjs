import pkg from './glazeModel.js';
const { evaluateGlaze } = pkg;

const test1 = evaluateGlaze(1220, 0.35);
if (!test1.foodSafe) {
  console.error('Test 1 failed: Expected food-safe vitreous glaze');
  process.exit(1);
}

const test2 = evaluateGlaze(1100, 0.35);
if (test2.foodSafe) {
  console.error('Test 2 failed: Expected underfired porous glaze to be unsafe');
  process.exit(1);
}

console.log('All kiln and glaze simulation tests passed successfully.');
process.exit(0);
