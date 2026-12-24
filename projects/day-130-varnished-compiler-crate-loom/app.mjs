export function calculateNetworkThroughput(nodes, edges) {
  if (!nodes || nodes.length === 0) return 0;
  let totalCapacity = nodes.reduce((acc, n) => acc + (n.capacity || 10), 0);
  let activeConnections = edges ? edges.length : 0;
  let bottleneckPenalty = activeConnections > (nodes.length * 2) ? 1.5 : 1.0;
  return Math.round((totalCapacity * (1 + activeConnections * 0.1)) / bottleneckPenalty);
}

export function updateNodePosition(node, dx, dy, maxX, maxY) {
  return {
    ...node,
    x: Math.max(20, Math.min(maxX - 20, node.x + dx)),
    y: Math.max(20, Math.min(maxY - 20, node.y + dy))
  };
}