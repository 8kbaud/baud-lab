export function calculateMetamorphicGrade(lazurite, calcite, pyrite, pressureKbar, tempC) {
  const total = lazurite + calcite + pyrite;
  if (total <= 0) {
    return { grade: 'Invalid', stability: 0, quality: 0, facies: 'Undeveloped' };
  }
  const normLaz = lazurite / total;
  const normCal = calcite / total;
  const normPyr = pyrite / total;

  // Ideal ratio for high-grade lapis: ~0.65 lazurite, ~0.25 calcite, ~0.10 pyrite
  const targetLaz = 0.65;
  const targetCal = 0.25;
  const targetPyr = 0.10;

  const compositionalDeviation = Math.abs(normLaz - targetLaz) + Math.abs(normCal - targetCal) + Math.abs(normPyr - targetPyr);
  
  // Ideal pressure: 6.5 kbar, Ideal temp: 450 C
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
  } else if (stabilityScore > 70) {
    grade = 'Jewelry Grade A';
  } else if (stabilityScore < 40) {
    grade = 'Barren Calc-Silicate Rock';
  }

  return {
    grade,
    stability: parseFloat(stabilityScore.toFixed(1)),
    quality: parseFloat((stabilityScore * normLaz).toFixed(1)),
    facies
  };
}