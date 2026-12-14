export function createSimulation(width, height) {
  return {
    spores: [{ x: width / 2, y: height / 2, vx: 15, vy: -10, nutrient: 100 }],
    nodes: [{ x: width / 2 + 80, y: height / 2 - 50, pulse: 0 }]
  };
}

export function addSpore(state, x, y) {
  const angle = Math.random() * Math.PI * 2;
  const speed = 20 + Math.random() * 30;
  return {
    ...state,
    spores: [...state.spores, { x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, nutrient: 100 }]
  };
}

export function addNode(state, x, y) {
  return {
    ...state,
    nodes: [...state.nodes, { x, y, pulse: 20 }]
  };
}

export function pulseNodes(state) {
  return {
    ...state,
    nodes: state.nodes.map(n => ({ ...n, pulse: 40 }))
  };
}

export function updateSimulation(state, width, height, dt) {
  const updatedSpores = state.spores.map(p => {
    let vx = p.vx;
    let vy = p.vy;
    state.nodes.forEach(n => {
      const dx = n.x - p.x;
      const dy = n.y - p.y;
      const distSq = dx * dx + dy * dy + 400;
      const force = 4000 / distSq;
      vx += (dx / Math.sqrt(distSq)) * force * dt;
      vy += (dy / Math.sqrt(distSq)) * force * dt;
    });
    const speed = Math.sqrt(vx * vx + vy * vy);
    const maxSpeed = 100;
    if (speed > maxSpeed) {
      vx = (vx / speed) * maxSpeed;
      vy = (vy / speed) * maxSpeed;
    }
    let x = p.x + vx * dt;
    let y = p.y + vy * dt;
    if (x < 0) x = width;
    if (x > width) x = 0;
    if (y < 0) y = height;
    if (y > height) y = 0;
    return { x, y, vx, vy, nutrient: p.nutrient };
  });
  return { ...state, spores: updatedSpores };
}
