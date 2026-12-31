export function calculateAngleHarmony(angleA, angleB, targetSum) { const diff = Math.abs((angleA + angleB) % 360 - targetSum); return Math.max(0, 100 - diff * 2); }
export function updateSpecimenMoisture(currentMoisture, decayRate) { return Math.max(0, currentMoisture - decayRate); }
export function checkPlateCompletion(specimens, targetCount) { if (!Array.isArray(specimens)) return false; const placed = specimens.filter(s => s && s.placed).length; return placed >= targetCount; }
export function calculateScore(baseScore, timeRemaining, harmonyBonus) { return Math.floor(baseScore + (timeRemaining * 1.5) + (harmonyBonus * 2)); }
export function createSpecimen(id, name, angle, symmetry) { return { id, name, angle, symmetry, placed: false, moisture: 100 }; }