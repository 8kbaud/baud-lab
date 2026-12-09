export function updateSkater(skater, dt) {
  let { x, y, vx, vy, inAir, radius } = skater;
  const gravity = 500;
  
  vy += gravity * dt;
  x += vx;
  y += vy * dt;

  const flatBottomY = 400;

  if (y > flatBottomY - radius) {
    y = flatBottomY - radius;
    vy = -vy * 0.8;
    vx *= 0.99;
  }

  return { x, y, vx, vy, inAir, radius };
}