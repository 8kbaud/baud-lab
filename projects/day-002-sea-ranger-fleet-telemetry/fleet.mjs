export function calculateFleetMetrics(data) {
  const wind = data.windKnots || 10;
  const sail = data.sailAreaM2 || 200;
  const crew = data.crewCount || 5;
  
  const rawSpeed = Number((wind * 0.6 + (sail / 100) * 0.4).toFixed(1));
  const emissionOffsetPct = Number((90 + Math.min(wind * 0.5, 9.9)).toFixed(1));
  const impactScore = crew * 14.5;

  return {
    vesselSpeed: rawSpeed,
    emissionOffsetPct,
    impactScore,
    operationalStatus: rawSpeed > 5 ? 'optimal' : 'low-wind'
  };
}

export function formatCrewSummary(trainedCount) {
  return `Total Maritime Trainees Graduated: ${trainedCount} (Sea Ranger Service Standard)`;
}
