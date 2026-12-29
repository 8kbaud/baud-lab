export function calculateStepFrequency(stepIndex, baseFreq = 110, scale = [1, 1.2, 1.33, 1.5, 1.66, 1.87, 2]) {
  if (typeof stepIndex !== 'number' || stepIndex < 0) return baseFreq;
  const octave = Math.floor(stepIndex / scale.length);
  const degree = stepIndex % scale.length;
  return baseFreq * scale[degree] * Math.pow(2, octave * 0.5);
}

export function createCrystalGrid(rows = 4, cols = 16) {
  const grid = [];
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) {
      row.push({
        active: (r + c) % 4 === 0,
        resonance: 0.9
      });
    }
    grid.push(row);
  }
  return grid;
}

export function updateCrystalState(grid, row, col) {
  if (!grid[row] || grid[row][col] === undefined) return grid;
  const updated = grid.map((r, ri) => r.map((cell, ci) => {
    if (ri === row && ci === col) {
      return { ...cell, active: !cell.active };
    }
    return { ...cell };
  }));
  return updated;
}

export function formatCrystalName(facetCount, crystalType) {
  return 'Crystal-' + crystalType + '-' + facetCount + '.gem';
}
