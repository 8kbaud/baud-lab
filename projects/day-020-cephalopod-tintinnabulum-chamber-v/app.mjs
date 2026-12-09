export function calculateVortexRadius(initialRadius, speed, timeDelta) { return initialRadius + (speed * timeDelta); }

export function updateTentaclePosition(tipX, tipY, targetX, targetY, smoothing) { const nextX = tipX + (targetX - tipX) * smoothing; const nextY = tipY + (targetY - tipY) * smoothing; return { x: nextX, y: nextY }; }

export function computeTentacleTension(baseX, baseY, tipX, tipY) { const dist = Math.hypot(tipX - baseX, tipY - baseY); return dist * 0.05; }

export function getHarmonicFrequency(baseFreq, semitoneOffset) { return baseFreq * Math.pow(2, semitoneOffset / 12); }

export function calculateTurbulenceDecay(currentEnergy, decayRate) { return Math.max(0, currentEnergy - decayRate); }