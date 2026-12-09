export function calculateHarmonicFrequency(baseFreq, harmonicIndex) {
  return baseFreq * (harmonicIndex + 1);
}

export function advanceHarmonicStep(currentStep, totalSteps = 8) {
  return (currentStep + 1) % totalSteps;
}

export function evaluateProbabilityGate(probability, randomValue = Math.random()) {
  return randomValue <= probability;
}
