export function tuneFrequency(currentFreq, step = 10) { return (currentFreq + step) % 1000; }
export function calculateWaveStep(x, y, freq, speed) { return { x: x + Math.cos(freq * 0.01) * speed, y: y + Math.sin(freq * 0.01) * speed }; }
export function checkResonance(waveX, waveY, nodeX, nodeY, tolerance) { const dx = waveX - nodeX; const dy = waveY - nodeY; return (dx * dx + dy * dy) <= (tolerance * tolerance); }
export function updateHarmonics(currentHarmonic, bonus) { return currentHarmonic + bonus; }