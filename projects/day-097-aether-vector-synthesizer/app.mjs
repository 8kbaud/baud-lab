export function calculateStepFrequency(stepIndex) {
  const baseFrequencies = [
    130.81, 146.83, 164.81, 196.00, 220.00, 246.94, 293.66, 329.63,
    349.23, 392.00, 440.00, 493.88, 523.25, 587.33, 659.25, 698.46
  ];
  return baseFrequencies[stepIndex % baseFrequencies.length];
}

export function createDefaultSequence(length = 16) {
  const seq = new Array(length).fill(false);
  const activeIndices = [0, 2, 4, 7, 10, 12, 14];
  activeIndices.forEach(idx => {
    if (idx < length) seq[idx] = true;
  });
  return seq;
}
