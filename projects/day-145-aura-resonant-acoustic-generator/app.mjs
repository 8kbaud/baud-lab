export function createSequencerState() {
  return {
    tempo: 120,
    currentStep: -1,
    steps: [true, false, false, true, false, false, true, false, true, false, false, false, true, false, false, false],
    frequencies: [220.0, 246.94, 277.18, 293.66, 329.63, 369.99, 415.30, 440.0, 493.88, 554.37, 587.33, 659.25, 739.99, 830.61, 880.0, 987.77]
  };
}

export function stepNext(state) {
  state.currentStep = (state.currentStep + 1) % state.steps.length;
  if (state.steps[state.currentStep]) {
    return state.frequencies[state.currentStep];
  }
  return 0;
}

export function getStepFrequency(state, index) {
  return state.frequencies[index % state.frequencies.length];
}
