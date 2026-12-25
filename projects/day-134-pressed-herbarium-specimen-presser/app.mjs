export function createHerbariumState() {
  return {
    nodes: [
      { id: 'fern_alpha', label: 'fern_alpha', x: 150, y: 100, auth: true },
      { id: 'moss_beta', label: 'moss_beta', x: 500, y: 120, auth: false },
      { id: 'lichen_gamma', label: 'lichen_gamma', x: 300, y: 280, auth: true }
    ]
  };
}

export function updateNodePosition(state, index, x, y) {
  const updatedNodes = state.nodes.map((node, i) => {
    if (i === index) {
      return Object.assign({}, node, { x: x, y: y });
    }
    return node;
  });
  return Object.assign({}, state, { nodes: updatedNodes });
}

export function toggleAuthModule(state, index) {
  const updatedNodes = state.nodes.map((node, i) => {
    if (i === index) {
      return Object.assign({}, node, { auth: !node.auth });
    }
    return node;
  });
  return Object.assign({}, state, { nodes: updatedNodes });
}

export function computeProbeMetrics(state) {
  const centerX = 400;
  const centerY = 200;
  let closestNode = state.nodes[0];
  let minDist = Infinity;

  state.nodes.forEach(node => {
    const dist = Math.hypot(node.x - centerX, node.y - centerY);
    if (dist < minDist) {
      minDist = dist;
      closestNode = node;
    }
  });

  const activeAuth = closestNode.auth ? 'taxa_secure_press' : 'default_dry';
  const summary = 'Target ' + closestNode.id + ' selected via press distance ' + Math.round(minDist) + 'px with taxa module [' + activeAuth + '].';

  return {
    activeTarget: closestNode.id,
    activeAuth: activeAuth,
    minDistance: Math.round(minDist),
    summary: summary
  };
}
