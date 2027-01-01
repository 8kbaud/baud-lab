export function calculateLissajousPoint(t, freqX, freqY, phaseX, phaseY, grooveMod) {
  const mod = 1 + Math.sin(t * 3) * (grooveMod * 0.15);
  const x = Math.sin(freqX * t + phaseX) * mod;
  const y = Math.cos(freqY * t + phaseY) * mod;
  return { x, y };
}

export function updatePhaseFromDrag(clientX, clientY, width, height) {
  const normX = clientX / width;
  const normY = clientY / height;
  return {
    phaseX: normX * Math.PI * 2,
    phaseY: normY * Math.PI * 2
  };
}

export function getPresetRatio(presetId) {
  if (presetId === 1) return { fx: 3, fy: 2 };
  if (presetId === 2) return { fx: 5, fy: 4 };
  return { fx: 7, fy: 6 };
}
