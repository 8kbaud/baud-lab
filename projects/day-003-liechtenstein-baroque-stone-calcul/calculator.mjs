export function calculateStoneStress(density, height, area) {
  if (area <= 0 || height < 0 || density <= 0) {
    throw new Error('Invalid physical dimensions');
  }
  const volume = height * area;
  const mass = volume * density;
  const stressPascals = (mass * 9.81) / area;
  return stressPascals / 1e6;
}
