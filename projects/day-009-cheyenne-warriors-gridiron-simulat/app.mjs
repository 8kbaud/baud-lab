export function calculateTeamRating(offense, defense, morale) {
  if (typeof offense !== 'number' || typeof defense !== 'number' || typeof morale !== 'number') {
    throw new Error('All stats must be numbers');
  }
  const base = (offense * 1.2) + (defense * 1.1) + (morale * 0.7);
  return Math.round(base * 10) / 10;
}

export function simulateDrive(homeRating, awayRating, playbookCode) {
  if (!Array.isArray(playbookCode) || playbookCode.length !== 4) {
    throw new Error('Playbook code must be an array of 4 digits');
  }
  const diff = homeRating - awayRating;
  const tacticalBonus = playbookCode.reduce((acc, val) => acc + (val % 3), 0);
  const successProbability = Math.min(0.9, Math.max(0.1, 0.5 + (diff * 0.02) + (tacticalBonus * 0.03)));
  const roll = 0.55;
  const scored = roll <= successProbability;
  return {
    successProbability: Math.round(successProbability * 100) / 100,
    scored,
    points: scored ? 7 : 0
  };
}