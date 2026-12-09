export function calculateLissajousPoint(cx, cy, scale, freqX, freqY, phaseX, phaseY, t) {
  const x = cx + Math.sin(t * freqX + phaseX) * scale;
  const y = cy + Math.cos(t * freqY + phaseY) * scale;
  return { x, y };
}

export function generateTracePoints(cx, cy, scale, freqX, freqY, phaseX, phaseY, steps = 100) {
  const points = [];
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    points.push(calculateLissajousPoint(cx, cy, scale, freqX, freqY, phaseX, phaseY, t));
  }
  return points;
}

export function computePhaseOffset(mouseX, mouseY, width, height) {
  return {
    phaseX: (mouseX / width) * Math.PI * 4,
    phaseY: (mouseY / height) * Math.PI * 4
  };
}

export function clampDecay(decay) {
  return Math.max(0.05, Math.min(0.5, decay));
}