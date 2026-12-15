export function updateGame(state, input) {
  if (state.gameOver || state.won) return state;
  let nextScore = state.score;
  let nextMisses = state.misses;
  let nextPlayerX = Math.max(40, Math.min(360, state.playerX + (input.dx || 0)));
  let nextMonoliths = [];
  for (let m of state.monoliths) {
    let ny = m.y + m.speed;
    let caught = ny >= 340 && ny <= 380 && Math.abs(m.x - nextPlayerX) < 45;
    if (caught) {
      nextScore += 10;
    } else if (ny > 400) {
      nextMisses += 1;
    } else {
      nextMonoliths.push({ x: m.x, y: ny, speed: m.speed, type: m.type });
    }
  }
  let won = nextScore >= 100;
  let gameOver = nextMisses >= 5;
  return {
    ...state,
    score: nextScore,
    misses: nextMisses,
    playerX: nextPlayerX,
    monoliths: nextMonoliths,
    won,
    gameOver
  };
}