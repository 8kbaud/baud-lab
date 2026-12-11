export function stepSimulation(nodes, width, height, damping = 0.98, gravity = 0.2) {
  for (let i = 0; i < nodes.length; i++) {
    let n = nodes[i];
    let vx = (n.x - n.ox) * damping;
    let vy = (n.y - n.oy) * damping + gravity;
    n.ox = n.x;
    n.oy = n.y;
    n.x += vx;
    n.y += vy;
    
    if (n.x < 20) { n.x = 20; n.ox = n.x + vx * 0.5; }
    if (n.x > width - 20) { n.x = width - 20; n.ox = n.x + vx * 0.5; }
    if (n.y < 20) { n.y = 20; n.oy = n.y + vy * 0.5; }
    if (n.y > height - 20) { n.y = height - 20; n.oy = n.y + vy * 0.5; }
  }

  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      let a = nodes[i];
      let b = nodes[j];
      let dx = b.x - a.x;
      let dy = b.y - a.y;
      let dist = Math.hypot(dx, dy);
      let targetDist = 70;
      if (dist < 140 && dist > 1) {
        let force = (dist - targetDist) * 0.05;
        let fx = (dx / dist) * force;
        let fy = (dy / dist) * force;
        a.x += fx * 0.5;
        a.y += fy * 0.5;
        b.x -= fx * 0.5;
        b.y -= fy * 0.5;
      }
    }
  }
  return nodes;
}

export function createNode(x, y, color) {
  return {
    x: x,
    y: y,
    ox: x + (Math.random() - 0.5) * 4,
    oy: y + (Math.random() - 0.5) * 4,
    color: color
  };
}
