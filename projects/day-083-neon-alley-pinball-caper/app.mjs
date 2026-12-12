export function createGameState(width, height) {
  return {
    width,
    height,
    score: 0,
    lives: 3,
    gameOver: false,
    won: false,
    projectiles: [],
    targets: [
      { id: 1, x: 180, y: 150, vx: 1.5, vy: 0.8, radius: 18, hit: false },
      { id: 2, x: 420, y: 180, vx: -1.2, vy: 1.0, radius: 18, hit: false },
      { id: 3, x: 300, y: 120, vx: 0.8, vy: -1.2, radius: 18, hit: false },
      { id: 4, x: 150, y: 300, vx: 1.8, vy: -0.5, radius: 18, hit: false },
      { id: 5, x: 450, y: 320, vx: -1.5, vy: -0.8, radius: 18, hit: false }
    ]
  };
}

export function fireProjectile(state, angle, speed) {
  if (state.gameOver || state.won) return state;
  const newProj = {
    x: 300,
    y: 450,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    radius: 8
  };
  return {
    ...state,
    projectiles: [...state.projectiles, newProj]
  };
}

export function updateGameState(state) {
  if (state.gameOver || state.won) return state;

  const updatedTargets = state.targets.map(t => {
    if (t.hit) return t;
    let nx = t.x + t.vx;
    let ny = t.y + t.vy;
    let nvx = t.vx;
    let nvy = t.vy;
    if (nx < 40 || nx > state.width - 40) nvx *= -1;
    if (ny < 40 || ny > state.height - 120) nvy *= -1;
    return { ...t, x: nx, y: ny, vx: nvx, vy: nvy };
  });

  let updatedProjs = [];
  let currentScore = state.score;
  let currentLives = state.lives;

  state.projectiles.forEach(p => {
    const nx = p.x + p.vx;
    const ny = p.y + p.vy;
    if (nx >= 0 && nx <= state.width && ny >= 0 && ny <= state.height) {
      updatedProjs.push({ ...p, x: nx, y: ny });
    } else {
      currentLives -= 1;
    }
  });

  let hitOccurred = false;
  updatedTargets.forEach(t => {
    if (t.hit) return;
    updatedProjs = updatedProjs.filter(p => {
      const dist = Math.hypot(p.x - t.x, p.y - t.y);
      if (dist < p.radius + t.radius) {
        t.hit = true;
        currentScore += 100;
        hitOccurred = true;
        return false;
      }
      return true;
    });
  });

  const allHit = updatedTargets.every(t => t.hit);
  const won = allHit;
  const gameOver = currentLives <= 0;

  return {
    ...state,
    score: currentScore,
    lives: currentLives,
    targets: updatedTargets,
    projectiles: updatedProjs,
    won,
    gameOver
  };
}
