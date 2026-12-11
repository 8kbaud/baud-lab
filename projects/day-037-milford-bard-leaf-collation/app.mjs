export function updateCollatorPosition(currentX, direction, speed, minX, maxX) {
  let nextX = currentX + direction * speed;
  if (nextX < minX) nextX = minX;
  if (nextX > maxX) nextX = maxX;
  return nextX;
}

export function checkFolioCatch(trayX, trayWidth, folioX, folioWidth) {
  const trayCenter = trayX + trayWidth / 2;
  const folioCenter = folioX + folioWidth / 2;
  return Math.abs(trayCenter - folioCenter) <= (trayWidth / 2 + folioWidth / 2);
}

export function evaluateCollationSequence(currentExpected, caughtNumber) {
  if (caughtNumber === currentExpected) {
    return { success: true, nextExpected: currentExpected >= 8 ? 1 : currentExpected + 1, scoreDelta: 100 };
  } else {
    return { success: false, nextExpected: 1, scoreDelta: -50 };
  }
}