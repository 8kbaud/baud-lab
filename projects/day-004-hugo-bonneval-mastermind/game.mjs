export const PEG_COLORS = ['blue', 'red', 'yellow', 'green', 'purple', 'orange'];

export function generateSecretCode(rng = Math.random) {
  const code = [];
  for (let i = 0; i < 4; i++) {
    const idx = Math.floor(rng() * PEG_COLORS.length);
    code.push(PEG_COLORS[idx]);
  }
  return code;
}

export function evaluateGuess(secret, guess) {
  let exactMatches = 0;
  let colorMatches = 0;
  const secretCounts = {};
  const guessCounts = {};
  const secretRemaining = [];
  const guessRemaining = [];

  for (let i = 0; i < 4; i++) {
    if (secret[i] === guess[i]) {
      exactMatches++;
    } else {
      secretRemaining.push(secret[i]);
      guessRemaining.push(guess[i]);
    }
  }

  for (const color of secretRemaining) {
    secretCounts[color] = (secretCounts[color] || 0) + 1;
  }

  for (const color of guessRemaining) {
    guessCounts[color] = (guessCounts[color] || 0) + 1;
  }

  for (const color of Object.keys(guessCounts)) {
    if (secretCounts[color]) {
      colorMatches += Math.min(secretCounts[color], guessCounts[color]);
    }
  }

  return { exact: exactMatches, near: colorMatches };
}

export class MastermindGame {
  constructor(secretOverride = null) {
    this.secret = secretOverride || generateSecretCode();
    this.guesses = [];
    this.status = 'playing';
    this.maxAttempts = 8;
  }

  makeGuess(guessArray) {
    if (this.status !== 'playing') throw new Error('Game is over');
    if (!Array.isArray(guessArray) || guessArray.length !== 4) {
      throw new Error('Guess must be an array of 4 peg colors');
    }

    const evaluation = evaluateGuess(this.secret, guessArray);
    this.guesses.push({ guess: guessArray, ...evaluation });

    if (evaluation.exact === 4) {
      this.status = 'won';
    } else if (this.guesses.length >= this.maxAttempts) {
      this.status = 'lost';
    }

    return evaluation;
  }
}