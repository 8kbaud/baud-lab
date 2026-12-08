export function calculateShrinkage(rawDiameterMm, shrinkageRate = 0.12) {
  const firedDiameter = rawDiameterMm * (1 - shrinkageRate);
  return Number(firedDiameter.toFixed(2));
}

export function calculateVernierReading(mainScaleMm, vernierIndex, resolution = 0.02) {
  const exact = mainScaleMm + (vernierIndex * resolution);
  return Number(exact.toFixed(2));
}
