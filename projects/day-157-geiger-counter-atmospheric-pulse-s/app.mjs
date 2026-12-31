export function createSequenceState() {
  return {
    tempo: 120,
    cutoff: 1500,
    carrier: 180,
    steps: [true, false, true, true, false, true, false, true]
  };
}

export function toggleStep(state, index) {
  const newSteps = [...state.steps];
  newSteps[index] = !newSteps[index];
  return { ...state, steps: newSteps };
}

export function getStepFrequency(carrier, index) {
  const multipliers = [1, 1.33, 1.5, 1.8, 2, 1.6, 1.25, 1];
  return carrier * (multipliers[index % multipliers.length]);
}
