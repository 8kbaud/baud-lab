export function createInitialState() {
  return {
    ball: { x: 60, y: 60, vx: 0, vy: 0, r: 9, trail: [] },
    gems: [
      { x: 150, y: 100, r: 7, collected: false },
      { x: 380, y: 80, r: 7, collected: false },
      { x: 240, y: 280, r: 7, collected: false },
      { x: 400, y: 300, r: 7, collected: false },
      { x: 100, y: 300, r: 7, collected: false }
    ],
    hazards: [
      { x: 200, y: 180, r: 24 },
      { x: 320, y: 200, r: 20 }
    ],
    score: 0,
    timeLeft: 50,
    gameOver: false,
    won: false
  };
}

export function updateGameState(state, keys, dt) {
  if (state.gameOver) return state;

  let timeLeft = state.timeLeft - dt;
  if (timeLeft <= 0) {
    return { ...state, timeLeft: 0, gameOver: true, won: false };
  }

  let ax = 0;
  let ay = 0;
  const accel = 380;

  if (keys['ArrowLeft'] || keys['a'] || keys['A']) ax -= accel;
  if (keys['ArrowRight'] || keys['d'] || keys['D']) ax += accel;
  if (keys['ArrowUp'] || keys['w'] || keys['W']) ay -= accel;
  if (keys['ArrowDown'] || keys['s'] || keys['S']) ay += accel;

  let vx = (state.ball.vx + ax * dt) * 0.91;
  let vy = (state.ball.vy + ay * dt) * 0.91;
  let x = state.ball.x + vx * dt;
  let y = state.ball.y + vy * dt;

  const margin = state.ball.r;
  const maxX = 480;
  const maxY = 360;

  if (x < margin) { x = margin; vx = -vx * 0.4; }
  else if (x > maxX - margin) { x = maxX - margin; vx = -vx * 0.4; }

  if (y < margin) { y = margin; vy = -vy * 0.4; }
  else if (y > maxY - margin) { y = maxY - margin; vy = -vy * 0.4; }

  let trail = [...state.ball.trail, { x, y }].slice(-15);

  let gems = state.gems.map(g => {
    if (g.collected) return g;
    let dx = g.x - x;
    let dy = g.y - y;
    let dist = Math.sqrt(dx * dx + dy * dy);
    return dist < (g.r + state.ball.r) ? { ...g, collected: true } : g;
  });

  let score = gems.filter(g => g.collected).length;
  let won = score === gems.length;
  let gameOver = won || state.gameOver;
  if (won) timeLeft += 5;

  for (let h of state.hazards) {
    let hdx = h.x - x;
    let hdy = h.y - y;
    let hdist = Math.sqrt(hdx * hdx + hdy * hdy);
    if (hdist < (h.r + state.ball.r)) {
      vx *= 0.5;
      vy *= 0.5;
      timeLeft = Math.max(0, timeLeft - dt * 4);
    }
  }

  return {
    ...state,
    ball: { x, y, vx, vy, r: state.ball.r, trail },
    gems,
    score,
    timeLeft,
    gameOver,
    won
  };
}