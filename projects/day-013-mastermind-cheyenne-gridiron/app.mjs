export const PLAY_TYPES = ['RUN', 'PASS', 'BLITZ', 'SCREEN', 'ZONE', 'KICK'];

export function generateSecretCode(rng = Math.random, length = 4) {
  const code = [];
  for (let i = 0; i < length; i++) {
    const idx = Math.floor(rng() * PLAY_TYPES.length);
    code.push(PLAY_TYPES[idx]);
  }
  return code;
}

export function evaluateGuess(secret, guess) {
  let exact = 0;
  let near = 0;
  const secretCounts = {};
  const guessCounts = {};

  for (let i = 0; i < secret.length; i++) {
    if (secret[i] === guess[i]) {
      exact++;
    } else {
      secretCounts[secret[i]] = (secretCounts[secret[i]] || 0) + 1;
      guessCounts[guess[i]] = (guessCounts[guess[i]] || 0) + 1;
    }
  }

  for (const play of Object.keys(guessCounts)) {
    if (secretCounts[play]) {
      near += Math.min(secretCounts[play], guessCounts[play]);
    }
  }

  return { exact, near };
}
