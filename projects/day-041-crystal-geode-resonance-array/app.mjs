export function getSpecimenFrequency(row, col) {
  const baseFreq = 110.0;
  const semitones = (row * 4 + col * 3) % 24;
  return baseFreq * Math.pow(2, semitones / 12);
}

export function calculateCrystalNode(index, total, radius) {
  const angle = (index / total) * Math.PI * 2;
  return {
    x: Math.round(150 + radius * Math.cos(angle)),
    y: Math.round(150 + radius * Math.sin(angle))
  };
}