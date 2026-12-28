export function calculateDistillationYield(baseVolume, heatIntensity) { if (baseVolume <= 0 || heatIntensity <= 0) return 0; return Math.round(baseVolume * heatIntensity * 1.414 * 100) / 100; }

export function generateAlchemyCode(index) { const elements = ['Aether', 'Sulfur', 'Mercury', 'Salt']; const suffix = 4200 + (index % 30); return elements[index % elements.length] + ' Elixir #' + suffix; }

export function clampTemperature(val, min, max) { return Math.max(min, Math.min(max, val)); }