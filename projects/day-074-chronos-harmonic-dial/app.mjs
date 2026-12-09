export function createHarmonicNode(x, y, type = 'primary') {
  return {
    x: Number(x),
    y: Number(y),
    frequency: Math.random() * 2 + 1,
    phase: Math.random() * Math.PI * 2,
    amplitude: type === 'primary' ? 25 : 12,
    cohesion: 75,
    type: type
  };
}

export function updateHarmonicNode(node, width, height, harmonicMode) {
  if (!harmonicMode) {
    node.phase += node.frequency * 0.05;
    node.x += Math.sin(node.phase) * 0.6;
    node.y += Math.cos(node.phase) * 0.6;
  } else {
    node.cohesion = Math.min(100, node.cohesion + 0.5);
    node.amplitude *= 0.99;
  }
  return node;
}

export function calculateHarmonicResonance(nodes) {
  if (!nodes || nodes.length === 0) return 0;
  const total = nodes.reduce((sum, n) => sum + n.cohesion, 0);
  return Math.round(total / nodes.length);
}