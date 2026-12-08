export function calculateTileScore(tiles, firingTempC) {
  if (!Array.isArray(tiles) || tiles.length === 0) return 0;
  const baseScore = tiles.reduce((acc, t) => acc + (t.length || 1), 0);
  let multiplier = 1.0;
  if (firingTempC >= 1200 && firingTempC <= 1280) {
    multiplier = 1.3; // Vitreous stoneware optimum
  } else if (firingTempC > 1280) {
    multiplier = 0.8; // Overfired warping
  } else {
    multiplier = 0.9; // Underfired porous
  }
  return Math.round(baseScore * multiplier * 10) / 10;
}

export function getGlazeAppearance(firingTempC) {
  if (firingTempC < 1150) return { name: "Porous Bisque", color: "#d7ccc8" };
  if (firingTempC <= 1280) return { name: "Vitreous Satin Glaze", color: "#8d6e63" };
  return { name: "Overfired Crystalline", color: "#4e342e" };
}