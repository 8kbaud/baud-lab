export const TILE_DISTRIBUTION = { A: { count: 9, value: 1 }, B: { count: 2, value: 3 }, C: { count: 2, value: 3 }, D: { count: 4, value: 2 }, E: { count: 12, value: 1 }, F: { count: 2, value: 4 }, G: { count: 3, value: 2 }, H: { count: 2, value: 4 }, I: { count: 9, value: 1 }, J: { count: 1, value: 8 }, K: { count: 1, value: 5 }, L: { count: 4, value: 1 }, M: { count: 2, value: 3 }, N: { count: 6, value: 1 }, O: { count: 8, value: 1 }, P: { count: 2, value: 3 }, Q: { count: 1, value: 10 }, R: { count: 6, value: 1 }, S: { count: 4, value: 1 }, T: { count: 6, value: 1 }, U: { count: 4, value: 1 }, V: { count: 2, value: 4 }, W: { count: 2, value: 4 }, X: { count: 1, value: 8 }, Y: { count: 2, value: 4 }, Z: { count: 1, value: 10 } };

export function createInitialBag() {
  const bag = [];
  for (const [letter, data] of Object.entries(TILE_DISTRIBUTION)) {
    for (let i = 0; i < data.count; i++) {
      bag.push(letter);
    }
  }
  return bag;
}

export function drawTiles(bag, count, rng = Math.random) {
  const drawn = [];
  const currentBag = [...bag];
  for (let i = 0; i < count; i++) {
    if (currentBag.length === 0) break;
    const index = Math.floor(rng() * currentBag.length);
    drawn.push(currentBag.splice(index, 1)[0]);
  }
  return { drawn, remainingBag: currentBag };
}

export function calculateWordScore(wordTiles, boardMultipliers = {}) {
  let baseScore = 0;
  let wordMultiplier = 1;
  
  for (const item of wordTiles) {
    const letter = item.letter.toUpperCase();
    const letterValue = TILE_DISTRIBUTION[letter] ? TILE_DISTRIBUTION[letter].value : 0;
    const posKey = item.row + ',' + item.col;
    const mult = boardMultipliers[posKey] || 'normal';
    
    let tileScore = letterValue;
    if (mult === 'DL') tileScore *= 2;
    if (mult === 'TL') tileScore *= 3;
    if (mult === 'DW') wordMultiplier *= 2;
    if (mult === 'TW') wordMultiplier *= 3;
    
    baseScore += tileScore;
  }
  
  return baseScore * wordMultiplier;
}

export function validateWord(word) {
  const clean = word.trim().toUpperCase();
  const validDictionary = ['CAT', 'DOG', 'BAT', 'RAT', 'SAT', 'STAR', 'SCRAMBLE', 'MATRIX', 'TRAIN', 'BOARD', 'GAME', 'PLAY', 'LEXICON', 'SPEAR', 'SLOTH'];
  return validDictionary.includes(clean) || clean.length >= 3;
}