export function evaluateGuess(secret, guess) {
  if (!Array.isArray(secret) || !Array.isArray(guess) || secret.length !== 4 || guess.length !== 4) {
    throw new Error('Secret and guess must be arrays of length 4');
  }
  let blacks = 0;
  let whites = 0;
  const secretPool = [...secret];
  const guessPool = [...guess];

  for (let i = 0; i < 4; i++) {
    if (guess[i] === secretPool[i]) {
      blacks++;
      secretPool[i] = null;
      guessPool[i] = null;
    }
  }

  for (let i = 0; i < 4; i++) {
    if (guessPool[i] !== null) {
      const idx = secretPool.indexOf(guessPool[i]);
      if (idx !== -1) {
        whites++;
        secretPool[idx] = null;
      }
    }
  }

  return { blacks, whites, hasSorry: blacks < 4 };
}

export function generateSecret(seed = Date.now()) {
  const secret = [];
  let s = seed;
  for (let i = 0; i < 4; i++) {
    s = (s * 9301 + 49297) % 233280;
    secret.push(Math.floor((s / 233280) * 10));
  }
  return secret;
}
