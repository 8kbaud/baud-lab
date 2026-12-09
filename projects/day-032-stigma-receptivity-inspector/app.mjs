export function calculateReceptivity(moisture, pH, compatibility) {
  if (moisture < 0 || moisture > 100) throw new Error("Moisture out of bounds");
  if (pH < 0 || pH > 14) throw new Error("pH out of bounds");
  if (compatibility < 0 || compatibility > 1) throw new Error("Compatibility out of bounds");

  const optimalMoisture = 65;
  const optimalpH = 6.8;
  
  const moistureScore = Math.max(0, 1 - Math.abs(moisture - optimalMoisture) / 50);
  const phScore = Math.max(0, 1 - Math.abs(pH - optimalpH) / 4);
  
  const germinationIndex = (moistureScore * 0.4 + phScore * 0.3 + compatibility * 0.3) * 100;
  
  let status = "Rejected";
  if (germinationIndex >= 75) {
    status = "Optimal Germination";
  } else if (germinationIndex >= 45) {
    status = "Partial Adhesion";
  }

  return {
    germinationIndex: Number(germinationIndex.toFixed(2)),
    status,
    timestamp: Date.now()
  };
}

export function simulatePollenGrain(grain, stigmaState) {
  const dist = Math.hypot(grain.x - stigmaState.centerX, grain.y - stigmaState.centerY);
  const adhered = dist <= stigmaState.radius;
  return {
    id: grain.id,
    adhered,
    distance: Number(dist.toFixed(1))
  };
}
