export function calculateShrinkage(rawDiameterMm, shrinkageRate = 0.12) {
  if (typeof rawDiameterMm !== 'number' || rawDiameterMm <= 0) {
    throw new Error('Invalid raw diameter');
  }
  const firedDiameter = rawDiameterMm * (1 - shrinkageRate);
  return Number(firedDiameter.toFixed(2));
}

export function vernierRead(mainScaleMm, noniusIndex) {
  return Number((mainScaleMm + (noniusIndex * 0.05)).toFixed(2));
}
