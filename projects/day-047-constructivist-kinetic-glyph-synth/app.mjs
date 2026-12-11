export function createGlyphMatrix(count, width, height) {
  const glyphs = [];
  const chars = ['A', 'E', 'O', 'X', 'Z', 'V', 'M', 'H'];
  for (let i = 0; i < count; i++) {
    glyphs.push({
      char: chars[i % chars.length],
      x: (width / (count + 1)) * (i + 1),
      y: height / 2 + Math.cos(i) * 50,
      vx: 0.5,
      vy: 0.3,
      size: 32
    });
  }
  return { glyphs };
}

export function calculateGlyphFrequency(x, y, width, height) {
  const nx = x / width;
  const ny = y / height;
  const minFreq = 100;
  const maxFreq = 900;
  const freq = minFreq + ((nx * 0.7 + ny * 0.3) % 1) * (maxFreq - minFreq);
  return Math.round(freq);
}

export function validateMatrixState(matrix) {
  return Array.isArray(matrix.glyphs) && matrix.glyphs.length > 0;
}
