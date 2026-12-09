export function calculatePhytolithIndex(samples, baseClarity, refractionFactor = 0.15, taxonomicPrefix = 'SPEC-PHYTO') {
  if (!Array.isArray(samples)) {
    throw new Error('Samples must be an array');
  }
  if (typeof baseClarity !== 'number' || baseClarity <= 0) {
    throw new Error('Base clarity must be a positive number');
  }
  return samples.map((sample, index) => {
    const depthTier = index + 1;
    const spectralScore = Math.round(baseClarity * Math.pow(1.0 + depthTier * refractionFactor, depthTier) * 100) / 100;
    const specimenId = taxonomicPrefix + '-' + depthTier + '-' + (sample.genus ? sample.genus.replace(/\s+/g, '').toUpperCase() : 'FLORA');
    return {
      genus: sample.genus,
      location: sample.location,
      depthTier,
      spectralScore,
      specimenId
    };
  });
}