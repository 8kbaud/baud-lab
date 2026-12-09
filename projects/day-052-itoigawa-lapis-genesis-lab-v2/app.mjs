export function calculateMetamorphicGrade(lazurite, calcite, pyrite, pressureKbar, tempC, waterRecyclePct = 80) {
  const total = lazurite + calcite + pyrite;
  if (total <= 0) {
    return { grade: 'Invalid', stability: 0, quality: 0, facies: 'Undeveloped', ecoScore: 0 };
  }
  const normLaz = lazurite / total;
  const normCal = calcite / total;
  const normPyr = pyrite / total;

  const targetLaz = 0.65;
  const targetCal = 0.25;
  const targetPyr = 0.10;

  const compositionalDeviation = Math.abs(normLaz - targetLaz) + Math.abs(normCal - targetCal) + Math.abs(normPyr - targetPyr);
  const pressureDeviation = Math.abs(pressureKbar - 6.5) / 6.5;
  const tempDeviation = Math.abs(tempC - 450) / 450;

  const stabilityScore = Math.max(0, 100 - (compositionalDeviation * 40 + pressureDeviation * 30 + tempDeviation * 30));
  
  let facies = 'Greenschist Facies';
  if (pressureKbar > 8.0 && tempC > 500) {
    facies = 'Eclogite-Transition Facies';
  } else if (pressureKbar >= 5.0 && pressureKbar <= 8.0 && tempC >= 400 && tempC <= 500) {
    facies = 'High-Pressure Subduction Facies';
  } else if (tempC < 300) {
    facies = 'Diagenetic / Low-T Alteration';
  }

  let grade = 'Commercial Grade B';
  if (stabilityScore > 85 && normLaz >= 0.55) {
    grade = 'Gem Grade A+ (Itoigawa Imperial)';
  } else if (stabilityScore > 65) {
    grade = 'Standard Commercial Grade A';
  } else if (stabilityScore > 40) {
    grade = 'Utility Industrial Grade';
  } else {
    grade = 'Barren Calc-Silicate Rock';
  }

  // v2 Eco-footprint calculation: energy load based on pressure/temp + water cooling penalty offset by recycling rate
  const energyKWh = (tempC * 1.5) + (pressureKbar * 20);
  const waterLitres = Math.max(5, energyKWh * 1.8 * (1 - (waterRecyclePct / 100)));
  const ecoScore = Math.max(0, Math.min(100, 100 - (waterLitres / 15) - (energyKWh / 120)));

  return { grade, stability: Math.round(stabilityScore * 10) / 10, facies, energyKWh: Math.round(energyKWh), waterLitres: Math.round(waterLitres * 10) / 10, ecoScore: Math.round(ecoScore * 10) / 10 };
}