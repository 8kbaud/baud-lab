import readline from 'readline';

export const DRAMA_CODES = {
  SECRET: ['TEARS', 'FIRE', 'PRIDE', 'VOWS'],
  INTENSITY_LEVELS: { LOW: 1, MEDIUM: 3, HIGH: 5, MAXIMUM: 10 }
};

export function calculateEmotionalResonance(guess, secret) {
  let exact = 0;
  let partial = 0;
  const secretCopy = [...secret];
  const guessCopy = [...guess];

  for (let i = 0; i < 4; i++) {
    if (guessCopy[i] === secretCopy[i]) {
      exact++;
      secretCopy[i] = null;
      guessCopy[i] = null;
    }
  }

  for (let i = 0; i < 4; i++) {
    if (guessCopy[i] !== null) {
      const idx = secretCopy.indexOf(guessCopy[i]);
      if (idx !== -1) {
        partial++;
        secretCopy[idx] = null;
      }
    }
  }

  return { exact, partial, resonanceScore: (exact * 25) + (partial * 10) };
}

export function getDramaticVerdict(score) {
  if (score >= 100) return 'Nagbabagang Tagpo! (Blazing Climax)';
  if (score >= 60) return 'Alab ng Emosyon (Burning Emotion)';
  if (score >= 30) return 'Tensed Confrontation (Mabigat na Usapan)';
  return 'Cold Silence (Malamig na Pagtatama)';
}

if (process.argv[1] && process.argv[1].endsWith('app.mjs')) {
  console.log('=== Nagbabagang Luha Drama Archive Simulator ===');
  const secret = ['TEARS', 'FIRE', 'PRIDE', 'VOWS'];
  const sampleGuess = ['TEARS', 'PRIDE', 'WATER', 'PAIN'];
  console.log('Secret Target Code:', secret.join(' '));
  console.log('Sample Guess:', sampleGuess.join(' '));
  const result = calculateEmotionalResonance(sampleGuess, secret);
  console.log('Result:', result);
  console.log('Verdict:', getDramaticVerdict(result.resonanceScore));
}