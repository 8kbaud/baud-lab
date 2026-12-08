import assert from 'node:assert';
import { CalculatorEngine } from './calculator.mjs';

const calc = new CalculatorEngine();
assert.strictEqual(calc.getMain(), '0');

calc.input('5');
calc.input('+');
calc.input('3');
calc.input('=');
assert.strictEqual(calc.getMain(), '8');
assert.strictEqual(calc.getUpper(), '5+3 =');

calc.input('clear');
assert.strictEqual(calc.getMain(), '0');

calc.input('9');
calc.input('del');
assert.strictEqual(calc.getMain(), '0');

console.log('All calculator tests passed successfully.');
