export function calculateGearTension(gears, torqueConstant, damping) {
  let totalStress = 0;
  for (let i = 0; i < gears.length; i++) {
    const gear = gears[i];
    const dTheta = gear.angle - gear.originAngle;
    const force = -torqueConstant * dTheta;
    gear.stress = Math.abs(force);
    totalStress += 0.5 * torqueConstant * dTheta * dTheta;
  }
  return Number(totalStress.toFixed(4));
}

export function updateEscapementMode(modes, activeId) {
  return modes.map(m => {
    if (m.id === activeId) {
      return Object.assign({}, m, { active: !m.active });
    }
    return m;
  });
}
