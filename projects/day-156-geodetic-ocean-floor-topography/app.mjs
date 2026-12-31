export function clamp(val, min, max) { return Math.max(min, Math.min(max, val)); }
export function createGrid(cols, rows, initialVal = 0) {
  const grid = new Float32Array(cols * rows);
  if (initialVal !== 0) {
    grid.fill(initialVal);
  }
  return grid;
}
export function stepDiffusion(grid, cols, rows, damp = 0.99) {
  const next = new Float32Array(cols * rows);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const idx = y * cols + x;
      let sum = grid[idx];
      let count = 1;
      if (x > 0) { sum += grid[idx - 1]; count++; }
      if (x < cols - 1) { sum += grid[idx + 1]; count++; }
      if (y > 0) { sum += grid[idx - cols]; count++; }
      if (y < rows - 1) { sum += grid[idx + cols]; count++; }
      next[idx] = (sum / count) * damp;
    }
  }
  return next;
}
export function applyBrush(grid, cols, rows, cx, cy, radius, strength) {
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < radius) {
        const idx = y * cols + x;
        const factor = 1 - (dist / radius);
        grid[idx] += strength * factor;
      }
    }
  }
  return grid;
}