export const COLORS = ['red', 'blue', 'green', 'yellow', 'purple', 'cyan'];

export function evaluateFusion(secret, guess) {
  if (!Array.isArray(secret) || !Array.isArray(guess) || secret.length !== guess.length) {
    throw new Error('Invalid code length or inputs');
  }
  
  let black = 0;
  let white = 0;
  
  const secretCounts = {};
  const guessCounts = {};
  
  const matchedSecret = new Array(secret.length).fill(false);
  const matchedGuess = new Array(guess.length).fill(false);
  
  // Exact matches (black pegs)
  for (let i = 0; i < secret.length; i++) {
    if (guess[i] === secret[i]) {
      black++;
      matchedSecret[i] = true;
      matchedGuess[i] = true;
    }
  }
  
  // Color matches (white pegs)
  for (let i = 0; i < guess.length; i++) {
    if (matchedGuess[i]) continue;
    for (let j = 0; j < secret.length; j++) {
      if (matchedSecret[j]) continue;
      if (guess[i] === secret[j]) {
        white++;
        matchedSecret[j] = true;
        break;
      }
    }
  }
  
  return { black, white, won: black === secret.length };
}

export function generateSecret(length = 4) {
  const result = [];
  for (let i = 0; i < length; i++) {
    const idx = Math.floor(Math.random() * COLORS.length);
    result.push(COLORS[idx]);
  }
  return result;
}
