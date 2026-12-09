export function processErrataTicket(ticket, bucket) {
  const maxCapacity = 100;
  const cost = ticket.isNoise ? 15 : -10;
  const newTokens = Math.max(0, Math.min(maxCapacity, bucket.tokens + cost));
  const scoreDelta = ticket.isNoise ? (ticket.correctlyRejected ? 10 : -15) : (ticket.correctlyApproved ? 20 : -10);
  return {
    newTokens,
    scoreDelta,
    isOverflow: newTokens >= maxCapacity,
    isDepleted: newTokens <= 0
  };
}

export function calculateQueuePressure(queueLength, threshold) {
  return queueLength >= threshold;
}
