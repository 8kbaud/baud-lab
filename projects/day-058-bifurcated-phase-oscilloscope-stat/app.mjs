export function computeLissajousPoint(t, freqX, freqY, phase, width, height) { const cx = width / 2; const cy = height / 2; const scaleX = width * 0.35; const scaleY = height * 0.35; const x = cx + scaleX * Math.sin(freqX * t + phase); const y = cy + scaleY * Math.sin(freqY * t); return { x, y }; }

export function calculateHarmonicDrift(baseFreq, delta, time) { return baseFreq + Math.sin(time * 0.5) * delta; }

export function getPhosphorColor(intensity) { const green = Math.floor(intensity * 220 + 35); const red = Math.floor(intensity * 70); const blue = Math.floor(intensity * 90); return 'rgb(' + red + ',' + green + ',' + blue + ')'; }