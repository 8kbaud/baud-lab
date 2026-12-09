export function calculateSynthesizerFrequency(baseFreq, annuityRevenue, stewardshipCap) {
  if (baseFreq <= 0) return 0;
  const revFactor = 1 + (annuityRevenue / 1000);
  const stewFactor = Math.max(0.1, 1 - (0.05 * stewardshipCap));
  return baseFreq * revFactor * stewFactor;
}

export function calculateMarketSustainability(annuityRevenue, stewardshipCap, salesVolume) {
  const fixedRevenue = annuityRevenue * 12;
  const volumeRevenue = salesVolume * 15;
  const totalRevenue = fixedRevenue + volumeRevenue;
  const rtfCost = 50000 + (stewardshipCap * 1000);
  const netProfit = totalRevenue - rtfCost;
  const sustainable = netProfit >= 0;
  return {
    totalRevenue,
    rtfCost,
    netProfit,
    sustainable
  };
}