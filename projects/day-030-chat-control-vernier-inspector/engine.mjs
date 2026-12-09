export function calculateScanningRisk(packetSize, encryptionLevel, backdoorTolerance) {
  if (typeof packetSize !== 'number' || typeof encryptionLevel !== 'number' || typeof backdoorTolerance !== 'number') {
    throw new Error('Invalid input types for risk calculation');
  }
  const baseRisk = (packetSize * 0.05) + ((10 - encryptionLevel) * 4.2);
  const adjusted = baseRisk * (1 + (backdoorTolerance / 50));
  return Math.min(100, Math.max(0, parseFloat(adjusted.toFixed(2))));
}

export function calibrateTolerance(currentSetting, adjustmentDelta) {
  const res = currentSetting + adjustmentDelta;
  if (res < 0) return 0;
  if (res > 100) return 100;
  return parseFloat(res.toFixed(1));
}

export function auditEncryptionBreach(protocolName, backdoorActive) {
  if (!protocolName) throw new Error('Protocol name required');
  return {
    protocol: protocolName,
    compromised: backdoorActive,
    severityScore: backdoorActive ? 94.5 : 12.0,
    recommendation: backdoorActive ? 'Immediate architectural decoupling required' : 'Protocol integrity verified'
  };
}
