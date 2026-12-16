export function createGameState() {
  return {
    score: 0,
    lives: 3,
    gameOver: false,
    tension: 50,
    shuttles: [
      { id: 1, x: 100, y: 50, speed: 2, symbol: 'ꚠ', matched: false },
      { id: 2, x: 300, y: 120, speed: 1.5, symbol: 'ꚡ', matched: false },
      { id: 3, x: 500, y: 200, speed: 2.2, symbol: 'ꚢ', matched: false }
    ]
  };
}

export function updateGameStep(state) {
  if (state.gameOver) return state;
  let newLives = state.lives;
  let newScore = state.score;
  
  const updatedShuttles = state.shuttles.map(s => {
    let nx = s.x + s.speed;
    let matched = s.matched;
    if (nx > 800) {
      if (!matched) {
        newLives -= 1;
      }
      return {
        ...s,
        x: -40,
        y: Math.floor(Math.random() * 320) + 40,
        speed: 1.5 + Math.random() * 2,
        matched: false
      };
    }
    return { ...s, x: nx, matched };
  });

  return {
    ...state,
    score: newScore,
    lives: newLives,
    shuttles: updatedShuttles,
    gameOver: newLives <= 0
  };
}

export function handleInput(state, type, payload) {
  if (state.gameOver) return state;
  if (type === 'keydown') {
    let nt = state.tension;
    if (payload === 'ArrowUp' || payload === 'w') nt = Math.min(100, state.tension + 10);
    if (payload === 'ArrowDown' || payload === 's') nt = Math.max(0, state.tension - 10);
    return { ...state, tension: nt };
  }
  if (type === 'click') {
    let newScore = state.score;
    let updatedShuttles = state.shuttles.map(s => {
      const dist = Math.abs(s.x - payload.x);
      if (dist < 40 && !s.matched) {
        newScore += 25;
        return { ...s, matched: true };
      }
      return s;
    });
    return { ...state, score: newScore, shuttles: updatedShuttles };
  }
  return state;
}