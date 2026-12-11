export function createSequencerState(steps, rows) {
  const grid = [];
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < steps; c++) {
      row.push((r + c) % 3 === 0 ? true : false);
    }
    grid.push(row);
  }
  return { steps, rows, grid };
}

export function toggleStep(state, row, col) {
  const newGrid = state.grid.map((rArr, rIdx) =>
    rArr.map((val, cIdx) => (rIdx === row && cIdx === col ? !val : val))
  );
  return { ...state, grid: newGrid };
}

export function calculateStepFrequency(row, col) {
  const baseFrequencies = [130.81, 164.81, 196.00, 246.94];
  const base = baseFrequencies[row % baseFrequencies.length];
  const semitoneOffset = col * 0.5;
  return Number((base * Math.pow(2, semitoneOffset / 12)).toFixed(2));
}
