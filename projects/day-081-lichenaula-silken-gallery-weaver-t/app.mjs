export function createGalleryNode(x, y, type = 'silk') {
  return {
    x,
    y,
    type,
    integrity: 100,
    stress: 0,
    radius: type === 'silk' ? 12 : 8,
    connections: []
  };
}

export function updateGalleryStress(nodes, tensionFactor = 1.05) {
  return nodes.map((node, i) => {
    let accumulatedStress = node.stress;
    node.connections.forEach(targetIdx => {
      if (nodes[targetIdx]) {
        const dx = nodes[targetIdx].x - node.x;
        const dy = nodes[targetIdx].y - node.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 60) {
          accumulatedStress += (dist - 60) * 0.1 * tensionFactor;
        }
      }
    });
    const newIntegrity = Math.max(0, node.integrity - accumulatedStress * 0.05);
    return {
      ...node,
      stress: Math.min(100, accumulatedStress),
      integrity: parseFloat(newIntegrity.toFixed(2))
    };
  });
}

export function calculateClassificationScore(nodes) {
  if (!nodes || nodes.length === 0) return 0;
  const totalIntegrity = nodes.reduce((sum, n) => sum + n.integrity, 0);
  const silkCount = nodes.filter(n => n.type === 'silk').length;
  const debrisCount = nodes.filter(n => n.type === 'debris').length;
  const ratio = silkCount > 0 ? debrisCount / silkCount : 0;
  return parseFloat(((totalIntegrity / nodes.length) * (1 + Math.min(ratio, 1)) * 0.5).toFixed(2));
}

export function pruneDegradedNodes(nodes) {
  return nodes.filter(n => n.integrity > 10);
}
