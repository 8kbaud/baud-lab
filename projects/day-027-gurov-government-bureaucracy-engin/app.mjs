export function evaluatePolicy(state, decree) {
  if (!state || typeof state !== 'object') throw new Error('Invalid state');
  if (!decree || typeof decree !== 'object') throw new Error('Invalid decree');

  const treasuryCost = decree.cost || 10;
  const stabilityImpact = decree.stability || 0;
  const approvalImpact = decree.approval || 0;

  const nextTreasury = Math.max(0, Math.min(100, state.treasury - treasuryCost));
  const nextStability = Math.max(0, Math.min(100, state.stability + stabilityImpact));
  const nextApproval = Math.max(0, Math.min(100, state.approval + approvalImpact));

  const activeDecrees = [...(state.activeDecrees || []), decree.name];

  return {
    treasury: nextTreasury,
    stability: nextStability,
    approval: nextApproval,
    activeDecrees,
    turn: (state.turn || 1) + 1
  };
}

export function calculateCabinetRating(state) {
  const avg = (state.treasury + state.stability + state.approval) / 3;
  if (avg >= 70) return 'Optimal Governance';
  if (avg >= 45) return 'Moderate Equilibrium';
  return 'Critical Bureaucratic Strain';
}
