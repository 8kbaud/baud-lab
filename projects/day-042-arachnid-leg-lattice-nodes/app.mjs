export function createInitialState(width, height) {
  const nodes = [];
  const count = 18;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const dist = 100 + (i % 3) * 50;
    const x = width / 2 + Math.cos(angle) * dist;
    const y = height / 2 + Math.sin(angle) * dist;
    const connections = [];
    if (i > 0) connections.push(i - 1);
    if (i > 3) connections.push(i - 4);
    nodes.push({
      id: i,
      x,
      y,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      radius: 6 + (i % 3) * 2,
      hexLabel: '0x' + ((i * 31) & 0xff).toString(16).toUpperCase().padStart(2, '0'),
      connections
    });
  }
  return {
    nodes,
    pulse: 0.0
  };
}

export function updateSimulation(state, width, height, pointer) {
  const damping = 0.92;
  const spring = 0.05;
  
  let pulse = state.pulse;
  if (pulse > 0) {
    pulse *= 0.95;
    if (pulse < 0.01) pulse = 0;
  }
  
  const newNodes = state.nodes.map(node => {
    let vx = node.vx;
    let vy = node.vy;
    let x = node.x + vx;
    let y = node.y + vy;
    
    if (x < 40) { x = 40; vx *= -1; }
    if (x > width - 40) { x = width - 40; vx *= -1; }
    if (y < 40) { y = 40; vy *= -1; }
    if (y > height - 40) { y = height - 40; vy *= -1; }
    
    if (pointer && pointer.active) {
      const dx = pointer.x - x;
      const dy = pointer.y - y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150 && dist > 5) {
        vx -= (dx / dist) * 0.8;
        vy -= (dy / dist) * 0.8;
      }
    }
    
    return { ...node, x, y, vx: vx * damping, vy: vy * damping };
  });

  newNodes.forEach(node => {
    node.connections.forEach(targetId => {
      const target = newNodes.find(n => n.id === targetId);
      if (target) {
        const dx = target.x - node.x;
        const dy = target.y - node.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const restDist = 70;
        const force = (dist - restDist) * spring;
        if (dist > 0) {
          const fx = (dx / dist) * force;
          const fy = (dy / dist) * force;
          node.vx += fx * 0.5;
          node.vy += fy * 0.5;
          target.vx -= fx * 0.5;
          target.vy -= fy * 0.5;
        }
      }
    });
  });

  return {
    ...state,
    nodes: newNodes,
    pulse
  };
}
