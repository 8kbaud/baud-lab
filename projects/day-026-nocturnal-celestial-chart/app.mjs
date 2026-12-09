export function calculateAstrolabeAngle(baseAngle, gearRatio, timeElapsed) { return (baseAngle + (gearRatio * timeElapsed)) % 360; }

export function getCelestialFrequency(nodeIndex, rootFreq = 220) {
  const pentatonicRatios = [1, 1.125, 1.25, 1.5, 1.6875, 2];
  const octave = Math.floor(nodeIndex / pentatonicRatios.length);
  const index = nodeIndex % pentatonicRatios.length;
  return rootFreq * pentatonicRatios[index] * Math.pow(2, octave);
}