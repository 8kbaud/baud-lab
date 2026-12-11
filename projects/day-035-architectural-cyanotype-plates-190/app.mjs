export function createBlueprintState() {
  return {
    nodes: []
  };
}

export function addNode(state, x, y) {
  return {
    ...state,
    nodes: [...state.nodes, { x, y, id: state.nodes.length + 1 }]
  };
}

export function calculateProjectionLines(nodes, width, height) {
  const lines = [];
  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i];
    lines.push({ x1: 0, y1: n.y, x2: width, y2: n.y });
    lines.push({ x1: n.x, y1: 0, x2: n.x, y2: height });
    
    for (let j = i + 1; j < nodes.length; j++) {
      const m = nodes[j];
      lines.push({ x1: n.x, y1: n.y, x2: m.x, y2: m.y });
    }
  }
  return lines;
}
