export function createElement(x, y, width, height) {
  const types = ['circle', 'ring', 'polygon'];
  const colors = ['#38bdf8', '#f43f5e', '#facc15', '#a855f7'];
  return {
    x: x,
    y: y,
    vx: (Math.random() - 0.5) * 1.5,
    vy: (Math.random() - 0.5) * 1.5,
    radius: 8 + Math.random() * 12,
    type: types[Math.floor(Math.random() * types.length)],
    color: colors[Math.floor(Math.random() * colors.length)]
  };
}

export function updateElements(elements, pulses, width, height) {
  return elements.map(el => {
    let nx = el.x + el.vx;
    let ny = el.y + el.vy;
    let nvx = el.vx * 0.99;
    let nvy = el.vy * 0.99;

    if (nx < 30) nvx += 0.2;
    if (nx > width - 30) nvx -= 0.2;
    if (ny < 30) nvy += 0.2;
    if (ny > height - 30) nvy -= 0.2;

    pulses.forEach(p => {
      let dx = p.x - nx;
      let dy = p.y - ny;
      let dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < p.maxRadius && dist > 2) {
        let force = (1 - dist / p.maxRadius) * 0.5;
        nvx += (dx / dist) * force;
        nvy += (dy / dist) * force;
      }
    });

    nx = Math.max(20, Math.min(width - 20, nx));
    ny = Math.max(20, Math.min(height - 20, ny));

    return {
      ...el,
      x: nx,
      y: ny,
      vx: nvx,
      vy: nvy
    };
  });
}

export function calculateEnergy(elements) {
  if (!elements || elements.length === 0) return 1;
  let totalSpeed = elements.reduce((sum, e) => sum + Math.sqrt(e.vx * e.vx + e.vy * e.vy), 0);
  let avgSpeed = totalSpeed / elements.length;
  let energy = Math.max(0, 1 - avgSpeed / 6);
  return energy;
}
