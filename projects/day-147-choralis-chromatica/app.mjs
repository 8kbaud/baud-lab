export function updateGameState(state, dt) {
  let newTension = state.tension + dt * 0.8;
  let gameOver = state.gameOver;
  if (newTension >= 100) {
    newTension = 100;
    gameOver = true;
  }
  return {
    ...state,
    tension: newTension,
    gameOver: gameOver
  };
}

export function checkResolution(state) {
  let allResolved = true;
  for (let node of state.nodes) {
    let dist = Math.hypot(node.x - node.targetX, node.y - node.targetY);
    if (dist > 30) {
      allResolved = false;
      break;
    }
  }
  return allResolved;
}
