export const REGIONS = [
  { code: '772-STU', name: 'Stuart', lat: 27.1975, lon: -80.2528, baseDial: 9 },
  { code: '772-PSL', name: 'Port St. Lucie', lat: 27.2730, lon: -80.3582, baseDial: 7 },
  { code: '772-VRB', name: 'Vero Beach', lat: 27.6389, lon: -80.3973, baseDial: 2 },
  { code: '772-OKC', name: 'Okeechobee North', lat: 27.4784, lon: -80.8260, baseDial: 7 }
];

export function calculateCompassSpan(radius, angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    spanX: Number((radius * Math.cos(rad)).toFixed(4)),
    spanY: Number((radius * Math.sin(rad)).toFixed(4)),
    perimeter: Number((2 * Math.PI * radius).toFixed(4))
  };
}

export function evaluateDeductiveCode(secretCode, guessCode) {
  const secret = String(secretCode).split('');
  const guess = String(guessCode).split('');
  let exact = 0;
  let partial = 0;

  const secretPool = [];
  const guessPool = [];

  for (let i = 0; i < secret.length; i++) {
    if (secret[i] === guess[i]) {
      exact++;
    } else {
      secretPool.push(secret[i]);
      guessPool.push(guess[i]);
    }
  }

  for (let i = 0; i < guessPool.length; i++) {
    const index = secretPool.indexOf(guessPool[i]);
    if (index !== -1) {
      partial++;
      secretPool.splice(index, 1);
    }
  }

  return { exact, partial, solved: exact === secret.length };
}
