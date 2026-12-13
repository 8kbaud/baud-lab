export function calculateScore(capturedCount, penaltyCount) {
  let base = capturedCount * 100;
  let penalty = penaltyCount * 50;
  return Math.max(0, base - penalty);
}

export function checkPolygonCollision(px, py, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    let xi = poly[i].x, yi = poly[i].y;
    let xj = poly[j].x, yj = poly[j].y;
    let intersect = ((yi > py) != (yj > py)) && (px < (xj - xi) * (py - yi) / (yj - yi) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

export function updateEntity(entity, bounds) {
  entity.x += entity.vx;
  entity.y += entity.vy;
  if (entity.x < bounds.left || entity.x > bounds.right) entity.vx *= -1;
  if (entity.y < bounds.top || entity.y > bounds.bottom) entity.vy *= -1;
  return entity;
}