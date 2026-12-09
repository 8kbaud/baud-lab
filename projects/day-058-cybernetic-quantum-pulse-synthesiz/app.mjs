export function calculateCompositeFrequency(baseFreq, harmonicRatio, modWeight) {
  const pComponent = baseFreq;
  const harmonicComponent = baseFreq * harmonicRatio;
  return pComponent * (1 - modWeight) + harmonicComponent * modWeight;
}

export function generateModulationStep(stepIndex) {
  const seed = Math.sin(stepIndex * 55.4) * 10000;
  return Number((seed - Math.floor(seed)).toFixed(4));
}

export function createOscillatorConfig(base) {
  return {
    active: true,
    freq: base * 1.25
  };
}
