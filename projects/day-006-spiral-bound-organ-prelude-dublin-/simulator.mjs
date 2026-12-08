export function calculateToleranceIndex(vigilance, discretionFactor, policePresence) {
  const rawScore = (discretionFactor * 100) - (vigilance * policePresence);
  return Math.max(0, Math.min(100, Math.round(rawScore)));
}

export function getOrganChordProgression(keySignature) {
  const progressions = {
    'D_MINOR': ['D4', 'F4', 'A4', 'D5'],
    'E_MINOR': ['E4', 'G4', 'B4', 'E5'],
    'A_DORIAN': ['A3', 'C4', 'E4', 'G4']
  };
  return progressions[keySignature] || progressions['D_MINOR'];
}
