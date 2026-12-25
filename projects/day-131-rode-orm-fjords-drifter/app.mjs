export function calculateWindForce(shipAngle, sailAngle, wind) {
  const relativeAngle = wind.angle - (shipAngle + sailAngle);
  return Math.cos(relativeAngle) * wind.strength;
}

export function updateShipState(state, wind) {
  const force = calculateWindForce(state.angle, state.sailAngle, wind);
  const newSpeed = Math.max(0.5, Math.min(4.0, state.speed + force * 0.05));
  const vx = Math.cos(state.angle) * newSpeed;
  const vy = Math.sin(state.angle) * newSpeed;

  let newY = state.y + vy;
  if (newY < 45) newY = 45;
  if (newY > 405) newY = 405;

  return {
    ...state,
    speed: newSpeed,
    vx,
    vy,
    y: newY
  };
}

export function checkCollision(x1, y1, x2, y2, radius) {
  const dx = x1 - x2;
  const dy = y1 - y2;
  const distance = Math.sqrt(dx * dx + dy * dy);
  return distance < (radius + 12);
}
