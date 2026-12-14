export function calculateLiftCoefficient(angle, camber) {
  const base = Math.sin(angle * Math.PI / 180);
  return Math.round((base * 2.5 + camber * 1.2) * 100) / 100;
}

export function calculateTensionForce(velocity, span, airDensity) {
  const force = 0.5 * airDensity * Math.pow(velocity, 2) * span * 0.04;
  return Math.round(force * 100) / 100;
}

export function validateWingGeometry(featherLength, rachisCurvature) {
  if (featherLength < 10 || featherLength > 100) return false;
  if (rachisCurvature < 0 || rachisCurvature > 50) return false;
  return true;
}

export function getInitialWingState() {
  return {
    angle: 12,
    camber: 5,
    velocity: 15,
    span: 60,
    featherLength: 35,
    rachisCurvature: 15
  };
}