export function checkSonarAlignment(sonarAngle, targetAngle, tolerance) {
  let diff = Math.abs(sonarAngle - targetAngle) % (Math.PI * 2);
  if (diff > Math.PI) diff = Math.PI * 2 - diff;
  return diff <= tolerance;
}

export function updateSonarScore(score, missed, aligned) {
  if (aligned) {
    return { score: score + 15, missed: missed, gameOver: false, win: score + 15 >= 150 };
  } else {
    const newMissed = missed + 1;
    return { score: score, missed: newMissed, gameOver: newMissed >= 4, win: false };
  }
}
