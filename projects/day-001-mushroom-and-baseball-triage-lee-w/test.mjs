import { evaluateForage } from './triage.mjs';
const res = evaluateForage('Golden Guide Mushroom', false);
if(res.edible !== true) { console.error('Test failed'); process.exit(1); }
console.log('All tests passed successfully.'); process.exit(0);