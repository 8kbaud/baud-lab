export function updateWaterParticle(p, grid, gridSize, cellSize) {
  p.x += p.vx;
  p.y += p.vy;
  
  const gx = Math.floor(p.x / cellSize);
  const gy = Math.floor(p.y / cellSize);
  
  if (gx >= 0 && gx < gridSize && gy >= 0 && gy < gridSize) {
    const cell = grid[gy][gx];
    if (cell && cell.type === 'prism') {
      if (cell.angle === 0) { p.vx = 2; p.vy = 0; }
      else if (cell.angle === 90) { p.vx = 0; p.vy = 2; }
      else if (cell.angle === 180) { p.vx = -2; p.vy = 0; }
      else if (cell.angle === 270) { p.vx = 0; p.vy = -2; }
    }
  }
  
  return { x: p.x, y: p.y, vx: p.vx, vy: p.vy, active: p.y < gridSize * cellSize && p.x >= 0 && p.x <= gridSize * cellSize };
}

export function calculateScore(collected, spilled) {
  return Math.max(0, (collected * 10) - (spilled * 15));
}

export function createGrid(size) {
  const g = [];
  for (let y = 0; y < size; y++) {
    const row = [];
    for (let x = 0; x < size; x++) {
      row.push({ type: 'empty', angle: 0 });
    }
    g.push(row);
  }
  return g;
}