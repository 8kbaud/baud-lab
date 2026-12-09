export function calculateStepInterval(tempo) {
  return (60 / tempo) * 500;
}

export function toggleGridCell(state, act, pitch) {
  const newState = state.map(row => [...row]);
  newState[act][pitch] = !newState[act][pitch];
  return newState;
}

export function getNextStep(currentStep, totalActs = 5) {
  return (currentStep + 1) % totalActs;
}

export function getActFrequency(pitchIndex) {
  const frequencies = [523.25, 440.00, 349.23, 293.66, 220.00];
  return frequencies[pitchIndex] || 440.00;
}

export function validateGridDimensions(state) {
  return Array.isArray(state) && state.length === 5 && state.every(row => Array.isArray(row) && row.length === 5);
}