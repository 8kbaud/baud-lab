export function calculateHarmonicFrequency(base, multiplier) {
  return base * multiplier;
}

export function clampValue(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

export function getSpecimenStatus(active) {
  return active ? 'Vibrating' : 'Dormant';
}
