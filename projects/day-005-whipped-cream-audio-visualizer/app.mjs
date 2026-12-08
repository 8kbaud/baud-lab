export function getAlbumDetails() {
  return {
    title: "Whipped Cream & Other Delights",
    artist: "Herb Alpert & The Tijuana Brass",
    year: 1965,
    artDirector: "Peter Whorf",
    model: "Dolores Erickson"
  };
}

export function calculateCreamSimulation(densityInput) {
  const density = Number(densityInput);
  if (isNaN(density)) throw new Error("Invalid density value");
  return {
    density: density,
    shavingCreamUsed: true,
    visualIntensity: Math.min(100, Math.max(0, density * 1.2))
  };
}