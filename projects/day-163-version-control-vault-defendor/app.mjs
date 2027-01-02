export function updateGameState(state, input) {
  if (state.gameOver) return state;
  let nextScore = state.score;
  let nextHealth = state.health;
  let nextBundles = state.bundles.map(b => ({
    ...b,
    x: b.x - b.speed
  }));

  let nextProjectiles = state.projectiles.map(p => ({
    ...p,
    x: p.x + 8
  })).filter(p => p.x < 800);

  if (input.fire) {
    nextProjectiles.push({ x: 60, y: state.playerY, radius: 4 });
  }

  let survivingBundles = [];
  for (let b of nextBundles) {
    let hit = false;
    for (let p of nextProjectiles) {
      let dx = b.x - p.x;
      let dy = b.y - p.y;
      if (Math.sqrt(dx * dx + dy * dy) < b.radius + p.radius) {
        hit = true;
        if (b.type === 'corrupt') {
          nextHealth -= 20;
        } else {
          nextScore += 100;
        }
        break;
      }
    }
    if (hit) continue;

    if (b.x < 0) {
      if (b.type === 'valid') {
        nextHealth -= 10;
      }
    } else {
      survivingBundles.push(b);
    }
  }

  let gameOver = nextHealth <= 0;
  return {
    ...state,
    score: nextScore,
    health: Math.max(0, nextHealth),
    bundles: survivingBundles,
    projectiles: nextProjectiles,
    gameOver
  };
}

export function createInitialState() {
  return {
    score: 0,
    health: 100,
    playerX: 60,
    playerY: 200,
    bundles: [
      { x: 700, y: 150, radius: 16, speed: 2, type: 'valid' }
    ],
    projectiles: [],
    gameOver: false
  };
}