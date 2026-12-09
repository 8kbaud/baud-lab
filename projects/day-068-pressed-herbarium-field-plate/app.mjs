export function calculateMoistureDecay(currentMoisture, isPressed, dt) {
  let m = currentMoisture;
  if (isPressed) {
    m -= 0.8 * dt;
    if (m < 0) m = 0;
  }
  return m;
}

export function calculateFlattening(currentFlatten, isPressed, dt) {
  let f = currentFlatten;
  if (isPressed) {
    f += 0.02 * dt;
    if (f > 1.0) f = 1.0;
  }
  return f;
}

export function createSpecimen(type, x, y) {
  return {
    type,
    x,
    y,
    moisture: 100,
    flatten: 0,
    rotation: 0
  };
}