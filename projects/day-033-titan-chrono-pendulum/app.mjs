export function getStepFrequency(stepIndex) {
  const baseFreq = 110.0;
  const ratio = 1.4983;
  return baseFreq * Math.pow(ratio, stepIndex % 8);
}

export function calculateSpiralNode(theta, cx, cy) {
  const a = 12;
  const b = 0.12;
  const r = a * Math.exp(b * theta);
  return {
    x: cx + r * Math.cos(theta),
    y: cy + r * Math.sin(theta) + (theta > 0 ? 15 : 0)
  };
}
