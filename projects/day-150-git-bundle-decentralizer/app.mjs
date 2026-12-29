export function calculateBundleGravity(nodeCount, decentralizationFactor) {
  if (nodeCount <= 0) return 0;
  const baseMass = 42.5;
  return Number((baseMass * nodeCount * (1 + decentralizationFactor)).toFixed(2));
}

export function verifyBundleChecksum(bundleId, seed) {
  if (!bundleId) return 'INVALID_BUNDLE';
  let hash = 0;
  const combined = bundleId + String(seed);
  for (let i = 0; i < combined.length; i++) {
    hash = (hash << 5) - hash + combined.charCodeAt(i);
    hash |= 0;
  }
  return 'sha256:' + Math.abs(hash).toString(16).padStart(8, '0');
}
