export function evaluateGlaze(temp, flux) {
  if (temp >= 1200 && temp <= 1260 && flux >= 0.3 && flux <= 0.45) {
    return { status: 'vitrified', foodSafe: true };
  } else if (temp < 1200) {
    return { status: 'porous', foodSafe: false };
  } else {
    return { status: 'overfired', foodSafe: false };
  }
}
