export function createCoverManifest(options = {}) {
  const density = options.density || 18;
  const lighting = options.lighting || 45;
  const mood = options.mood || 'classic';
  let bgColor = '#f8fafc';
  let creamColor = '#ffffff';
  let textColor = '#0f172a';
  if (mood === 'mystic') {
    bgColor = '#0f172a';
    creamColor = '#cbd5e1';
    textColor = '#f8fafc';
  } else if (mood === 'warm') {
    bgColor = '#fef3c7';
    creamColor = '#fffbeb';
    textColor = '#b45309';
  }
  return {
    title: "Whipped Cream & Other Delights",
    year: 1965,
    director: "Peter Whorf",
    mood,
    bgColor,
    creamColor,
    textColor,
    peaks: density * 4,
    lightingAngle: lighting
  };
}
export function calculateVisualContrast(lighting, density) {
  return Number(((lighting * 0.7) + (density * 1.5)).toFixed(2));
}