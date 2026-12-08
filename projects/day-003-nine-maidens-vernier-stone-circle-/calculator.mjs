export function calculateVernier(mainScale, vernierReading) {
  const main = parseFloat(mainScale) || 0;
  const vernier = parseFloat(vernierReading) || 0;
  return Number((main + (vernier * 0.05)).toFixed(2));
}

export function getMonumentCoordinates(offsetMetersX, offsetMetersY) {
  const baseLat = 50.184;
  const baseLon = -5.253;
  const latDelta = offsetMetersY / 111320;
  const lonDelta = offsetMetersX / (111320 * Math.cos(baseLat * Math.PI / 180));
  return {
    lat: Number((baseLat + latDelta).toFixed(5)),
    lon: Number((baseLon + lonDelta).toFixed(5))
  };
}