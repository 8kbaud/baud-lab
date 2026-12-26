export function rotateMirror(currentAngle) {
  return (currentAngle + 90) % 360;
}

export function advanceBeam(beam, gridWidth, gridHeight, mirrors, absorbers) {
  const nextX = beam.x + beam.dx;
  const nextY = beam.y + beam.dy;
  
  if (nextX < 0 || nextX >= gridWidth || nextY < 0 || nextY >= gridHeight) {
    return { ...beam, active: false, reason: 'out_of_bounds' };
  }
  
  const hitAbsorber = absorbers.some(a => a.x === nextX && a.y === nextY);
  if (hitAbsorber) {
    return { ...beam, x: nextX, y: nextY, active: false, reason: 'absorbed' };
  }
  
  const mirror = mirrors.find(m => m.x === nextX && m.y === nextY);
  if (mirror) {
    let newDx = beam.dx;
    let newDy = beam.dy;
    if (mirror.angle === 0) {
      if (beam.dx === 1) { newDx = 0; newDy = -1; }
      else if (beam.dx === -1) { newDx = 0; newDy = 1; }
      else if (beam.dy === 1) { newDx = -1; newDy = 0; }
      else if (beam.dy === -1) { newDx = 1; newDy = 0; }
    } else {
      if (beam.dx === 1) { newDx = 0; newDy = 1; }
      else if (beam.dx === -1) { newDx = 0; newDy = -1; }
      else if (beam.dy === 1) { newDx = 1; newDy = 0; }
      else if (beam.dy === -1) { newDx = -1; newDy = 0; }
    }
    return { ...beam, x: nextX, y: nextY, dx: newDx, dy: newDy, active: true };
  }
  
  return { ...beam, x: nextX, y: nextY, active: true };
}

export function checkWinCondition(activatedTargets, totalTargets) {
  return activatedTargets >= totalTargets;
}