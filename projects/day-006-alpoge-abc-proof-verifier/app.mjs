export function calculateAbcQuality(a, b, c) {
  if (a <= 0 || b <= 0 || c <= 0 || a + b !== c) {
    throw new Error('Invalid coprime or summation triplet (must have a + b = c)');
  }
  const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
  const getPrimeFactors = (n) => {
    const factors = new Set();
    let d = 2;
    while (d * d <= n) {
      while (n % d === 0) {
        factors.add(d);
        n /= d;
      }
      d++;
    }
    if (n > 1) factors.add(n);
    return factors;
  };
  const allFactors = new Set([
    ...getPrimeFactors(a),
    ...getPrimeFactors(b),
    ...getPrimeFactors(c)
  ]);
  let radical = 1;
  for (const p of allFactors) {
    radical *= p;
  }
  const quality = Math.log(c) / Math.log(radical);
  return { a, b, c, radical, quality, exceedsOne: quality > 1.0 };
}

export function evaluateVojtaHeight(height, degree, exceptionalBound) {
  const normalized = height / Math.max(1, degree);
  const anomaly = normalized > exceptionalBound;
  return { normalized, anomaly, status: anomaly ? 'Anomaly Detected' : 'Bounded Within Normal Limits' };
}