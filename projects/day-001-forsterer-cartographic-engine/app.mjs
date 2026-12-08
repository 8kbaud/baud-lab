export function projectCoordinates(lat, lon, scale = 100) {
  const x = lon * (Math.PI / 180) * scale + 200;
  const y = -lat * (Math.PI / 180) * scale + 150;
  return { x, y };
}

export function calculateMapBounds(points) {
  if (!points || points.length === 0) return { minX: 0, maxX: 0, minY: 0, maxY: 0 };
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const p of points) {
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }
  return { minX, maxX, minY, maxY };
}