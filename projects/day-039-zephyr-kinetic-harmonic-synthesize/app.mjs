export function calculateHarmonicFrequency(mode, baseFreq = 110, harmonicRatio = 1.5) {
  if (mode < 0 || mode > 6) { return baseFreq; }
  return baseFreq * Math.pow(harmonicRatio, mode);
}

export function updateParticleVelocity(currentVel, windForce, damping = 0.95) {
  return (currentVel + windForce) * damping;
}

export function serializeHarmonics(states) {
  return states.map(s => s ? Math.round(s * 100) / 100 : 0);
}