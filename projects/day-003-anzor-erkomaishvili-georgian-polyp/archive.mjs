export const georgianModes = [
  { name: 'Khandaturi', region: 'Kakheti', voices: 3, description: 'Deep drone bass with parallel fourths and fifths.' },
  { name: 'Megrelian Nana', region: 'Samegrelo', voices: 3, description: 'Lyrical lullaby structure with intricate ornamentation.' },
  { name: 'Svanuri Lile', region: 'Svaneti', voices: 3, description: 'Archaic sun-worshipping hymn with booming sustained drones.' }
];

export function calculateOperationalTolerance(riskFactor, complianceLevel) {
  if (riskFactor < 0 || riskFactor > 100) throw new Error('Invalid risk factor');
  if (complianceLevel < 0 || complianceLevel > 100) throw new Error('Invalid compliance level');
  const toleranceIndex = Math.round((100 - riskFactor) * 0.6 + complianceLevel * 0.4);
  let status = 'Strict Enforcement';
  if (toleranceIndex > 70) status = 'Operational Tolerance Zone';
  else if (toleranceIndex > 40) status = 'Monitored Grey Area';
  return { toleranceIndex, status };
}
