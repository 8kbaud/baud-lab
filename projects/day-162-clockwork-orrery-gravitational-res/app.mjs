export function calculateOrbitalResonance(mass, distance, harmonicFactor) {
  if (distance <= 0) return 0;
  const raw = (mass * 1.618) / (distance * distance) * harmonicFactor;
  return Math.max(0, Number(raw.toFixed(4)));
}

export function updateCelestialPosition(body, angleSpeed, radius, centerX, centerY, time) {
  const x = centerX + Math.cos(time * angleSpeed) * radius;
  const y = centerY + Math.sin(time * angleSpeed) * radius;
  return { x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) };
}

export function calculateGravitationalStability(resonance, threshold) {
  const diff = Math.abs(resonance - threshold);
  const stability = Math.max(0, 100 - (diff * 3.2));
  return Number(stability.toFixed(2));
}
