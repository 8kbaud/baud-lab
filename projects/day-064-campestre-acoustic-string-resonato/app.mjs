export function calculateStringFrequency(baseFreq, semitoneOffset) { return baseFreq * Math.pow(2, semitoneOffset / 12); }

export function stepKarplusStrong(buffer, dampening) {
  const len = buffer.length;
  const nextBuffer = new Float32Array(len);
  for (let i = 0; i < len; i++) {
    const prev = buffer[i];
    const next = buffer[(i + 1) % len];
    nextBuffer[i] = ((prev + next) * 0.5) * dampening;
  }
  return nextBuffer;
}

export function parseSequenceStep(stepValue, activeNotes) {
  if (!stepValue) return null;
  const index = Math.abs(Math.floor(stepValue)) % activeNotes.length;
  return activeNotes[index];
}

export function computeDampeningFactor(knobValue) {
  const clamped = Math.max(0, Math.min(100, knobValue));
  return 0.95 + (clamped / 100) * 0.048;
}