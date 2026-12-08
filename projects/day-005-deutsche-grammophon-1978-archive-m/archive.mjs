export function parseMatrixCode(code) {
  if (!code || typeof code !== 'string') {
    throw new Error('Invalid matrix code input');
  }
  const clean = code.trim().toUpperCase();
  const isStamper = /^[S]?[0-9]{1,2}[A-Z]/.test(clean) || clean.includes('S');
  return {
    code: clean,
    valid: clean.length >= 6,
    likelyPressingPlant: clean.includes('S') ? 'Polydor/DG Hanover (Stamper)' : 'Standard Pressing',
    hasStamperMark: isStamper
  };
}

export const sampleRecords = [
  {
    catalogNumber: "2530 791",
    artist: "Martha Argerich",
    composer: "Chopin",
    title: "Piano Sonatas No. 2 & 3",
    pressingYear: 1978,
    matrixCode: "S 2530 791 S1"
  },
  {
    catalogNumber: "2530 906",
    artist: "Maurizio Pollini",
    composer: "Beethoven",
    title: "Late Piano Sonatas Op. 109 & 110",
    pressingYear: 1978,
    matrixCode: "S 2530 906 S2"
  }
];