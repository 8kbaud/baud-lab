export const COLORS = ['red', 'blue', 'green', 'yellow', 'purple', 'cyan'];

export function generateSecretCode(length = 4, allowDuplicates = false) {
  const code = [];
  const pool = [...COLORS];
  for (let i = 0; i < length; i++) {
    const idx = Math.floor(Math.random() * pool.length);
    code.push(pool[idx]);
    if (!allowDuplicates) {
      pool.splice(idx, 1);
    }
  }
  return code;
}

export function evaluateGuess(secret, guess) {
  let black = 0;
  let white = 0;
  const secretPool = [...secret];
  const guessPool = [...guess];

  // First pass: exact matches (black pegs)
  for (let i = 0; i < guess.length; i++) {
    if (guess[i] === secretPool[i]) {
      black++;
      secretPool[i] = null;
      guessPool[i] = null;
    }
  }

  // Second pass: color matches in wrong position (white pegs)
  for (let i = 0; i < guess.length; i++) {
    if (guessPool[i] !== null) {
      const matchIdx = secretPool.indexOf(guessPool[i]);
      if (matchIdx !== -1) {
        white++;
        secretPool[matchIdx] = null;
      }
    }
  }

  return { black, white };
}

export class MastermindGame {
  constructor(maxAttempts = 10) {
    this.maxAttempts = maxAttempts;
    this.secret = generateSecretCode();
    this.guesses = [];
    this.status = 'playing'; // playing, won, lost
  }

  submitGuess(guess) {
    if (this.status !== 'playing') return null;
    if (guess.length !== 4) throw new Error('Guess must be length 4');

    const evaluation = evaluateGuess(this.secret, guess);
    this.guesses.push({ guess, evaluation });

    if (evaluation.black === 4) {
      this.status = 'won';
    } else if (this.guesses.length >= this.maxAttempts) {
      this.status = 'lost';
    }

    return evaluation;
  }

  reset() {
    this.secret = generateSecretCode();
    this.guesses = [];
    this.status = 'playing';
  }
}