export function calculateStepAngle(stepIndex, totalSteps) { return (stepIndex / totalSteps) * Math.PI * 2; }

export function updateSequencerGrid(grid, step, active) {
  if (!grid || !grid[step]) return grid;
  const newGrid = grid.map(row => [...row]);
  newGrid[step][active] = !newGrid[step][active];
  return newGrid;
}

export function computeOscilloscopeSample(phase, frequency, waveform) {
  let val = 0;
  if (waveform === 'sine') {
    val = Math.sin(phase * frequency);
  } else if (waveform === 'square') {
    val = Math.sin(phase * frequency) >= 0 ? 1 : -1;
  } else if (waveform === 'sawtooth') {
    val = (phase * frequency) % (Math.PI * 2) / (Math.PI * 2) * 2 - 1;
  } else {
    val = Math.sin(phase * frequency) * Math.cos(phase * 0.5);
  }
  return val;
}
