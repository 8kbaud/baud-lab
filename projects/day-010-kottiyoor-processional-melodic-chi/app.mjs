export function calculateBellFrequencies(baseFreq, ratios) { return ratios.map(function(ratio) { return Math.round((baseFreq * ratio) * 100) / 100; }); }

export function advanceStep(currentStep, totalSteps) { return (currentStep + 1) % totalSteps; }

export function toggleStepState(grid, row, col) { const updated = grid.map(function(r) { return r.slice(); }); updated[row][col] = updated[row][col] === 1 ? 0 : 1; return updated; }

export function createDefaultGrid(rows, cols) { const grid = []; for (let r = 0; r < rows; r++) { const row = []; for (let c = 0; c < cols; c++) { row.push(c === 0 || c === 4 ? 1 : 0); } grid.push(row); } return grid; }

export function getStepActiveStates(grid, stepIndex) { return grid.map(function(row) { return row[stepIndex]; }); }