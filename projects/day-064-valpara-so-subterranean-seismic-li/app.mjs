export function createNode(x, y, type = 'stratum') {
  return {
    x: Number(x),
    y: Number(y),
    vx: (Math.random() - 0.5) * 1.5,
    vy: (Math.random() - 0.5) * 1.5,
    radius: type === 'fault' ? 14 : 6,
    stress: 50,
    type: type
  };
}

export function updateNode(node, width, height, seismicMode) {
  if (!seismicMode) {
    node.x += node.vx;
    node.y += node.vy;
    if (node.x < 10 || node.x > width - 10) node.vx *= -1;
    if (node.y < 10 || node.y > height - 10) node.vy *= -1;
  } else {
    node.vx *= 0.95;
    node.vy *= 0.95;
    node.stress = Math.min(100, node.stress + 0.5);
  }
  return node;
}

export function calculateTectonicStability(nodes) {
  if (!nodes || nodes.length === 0) return 0;
  const totalStress = nodes.reduce((sum, n) => sum + n.stress, 0);
  return Math.round(totalStress / nodes.length);
}