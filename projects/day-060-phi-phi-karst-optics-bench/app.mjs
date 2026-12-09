export function computeDiffractionStep(frequency, phase, time) {
  const points = [];
  const samples = 120;
  let totalEnergy = 0;

  for (let i = 0; i < samples; i++) {
    const t = (i / samples) * Math.PI * 2;
    const x = Math.sin(t * frequency + phase + time);
    const y = Math.cos(t * 1.5 - time * 0.5) * Math.sin(t + phase);
    points.push({ x, y });
    totalEnergy += Math.abs(x * y);
  }

  return {
    frequency,
    phase,
    time,
    energy: Number((totalEnergy / samples).toFixed(4)),
    points
  };
}