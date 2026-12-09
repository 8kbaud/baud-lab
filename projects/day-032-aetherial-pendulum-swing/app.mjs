export function createInitialState() {
  return {
    ball: { x: 240, y: 100, vx: 0, vy: 0, r: 10 },
    anchor: { x: 240, y: 40 },
    tethered: true,
    orbs: [
      { x: 100, y: 180, r: 8, collected: false },
      { x: 380, y: 180, r: 8, collected: false },
      { x: 150, y: 300, r: 8, collected: false },
      { x: 330, y: 300, r: 8, collected: false }
    ],
    score: 0,
    timeLeft: 30,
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

  let tethered = state.tethered;
  if (keys[' '] || keys['Space']) {
    tethered = !tethered;
  }

  let x = state.ball.x;
  let y = state.ball.y;
  let vx = state.ball.vx;
  let vy = state.ball.vy;

  if (tethered) {
    let dx = x - state.anchor.x;
    let dy = y - state.anchor.y;
    let dist = Math.sqrt(dx * dx + dy * dy);
    let targetDist = 120;
    
    vy += 300 * dt; // gravity
    vx += (keys['ArrowLeft'] || keys['a'] ? -200 : keys['ArrowRight'] || keys['d'] ? 200 : 0) * dt;
    
    x += vx * dt;
    y += vy * dt;

    let ndx = x - state.anchor.x;
    let ndy = y - state.anchor.y;
    let ndist = Math.sqrt(ndx * ndx + ndy * ndy);
    if (ndist !== 0) {
      x = state.anchor.x + (ndx / ndist) * targetDist;
      y = state.anchor.y + (ndy / ndist) * targetDist;
    }
    vx = 0;
    vy = 0;
  } else {
    let ax = 0;
    let ay = 300;
    if (keys['ArrowLeft'] || keys['a']) ax -= 250;
    if (keys['ArrowRight'] || keys['d']) ax += 250;
    if (keys['ArrowUp'] || keys['w']) ay -= 250;

    vx = (vx + ax * dt) * 0.98;
    vy = (vy + ay * dt) * 0.98;
    x += vx * dt;
    y += vy * dt;
  }

  let nextOrbs = state.orbs.map(o => {
    if (o.collected) return o;
    let dx = x - o.x;
    let dy = y - o.y;
    if (Math.sqrt(dx * dx + dy * dy) < state.ball.r + o.r) {
      return { ...o, collected: true };
    }
    return o;
  });

  let score = nextOrbs.filter(o => o.collected).length;
  let won = score === nextOrbs.length;
  let gameOver = won || state.gameOver;

  return {
    ...state,
    ball: { x, y, vx, vy, r: state.ball.r },
    tethered,
    orbs: nextOrbs,
    score,
    timeLeft,
    won,
    gameOver
  };
}