export function computeNextStep(currentStep, totalSteps, speedMultiplier) {
  const next = (currentStep + speedMultiplier) % totalSteps;
  return next < 0 ? next + totalSteps : next;
}

export function getFrequencyForDegree(degree, baseFreq = 220) {
  const semitones = [0, 2, 4, 7, 9, 12, 14, 16];
  const semitone = semitones[degree % semitones.length];
  const octaveOffset = Math.floor(degree / semitones.length);
  return baseFreq * Math.pow(2, (semitone + octaveOffset * 12) / 12);
}

export function calculateOrbitalPosition(angleRad, radius) {
  return {
    x: Math.cos(angleRad) * radius,
    y: Math.sin(angleRad) * radius
  };
}