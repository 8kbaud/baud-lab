export function createPlay(name, formation, routeType) {
  if (!name || typeof name !== 'string') throw new Error('Invalid play name');
  const validFormations = ['Arena-Spread', 'Wyoming-Tight', 'Blizzard-Isolation'];
  if (!validFormations.includes(formation)) throw new Error('Invalid formation');
  
  return {
    id: 'play_' + Math.random().toString(36).substr(2, 6),
    name,
    formation,
    routeType: routeType || 'Quick-Slant',
    expectedYardage: formation === 'Arena-Spread' ? 12 : 8,
    successRate: 0.74
  };
}

export function simulateDrive(playList) {
  if (!Array.isArray(playList) || playList.length === 0) {
    return { totalYards: 0, touchdown: false, summary: 'No plays executed' };
  }
  let totalYards = 0;
  playList.forEach(p => {
    totalYards += p.expectedYardage;
  });
  const touchdown = totalYards >= 50;
  return {
    totalYards,
    touchdown,
    summary: touchdown ? 'Touchdown Warriors!' : `Drive stalled at ${totalYards} yards.`
  };
}
