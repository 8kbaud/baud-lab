export function calculateTijuanaBassFilter(frequency, volume) {
  if (frequency < 0 || volume < 0) {
    throw new Error("Frequency and volume must be non-negative");
  }
  const brassBoost = frequency >= 800 && frequency <= 3500 ? 1.45 : 1.0;
  return Math.round(frequency * volume * brassBoost * 100) / 100;
}

export function getAlbumMetadata() {
  return {
    title: "Whipped Cream & Other Delights",
    artist: "Herb Alpert & The Tijuana Brass",
    year: 1965,
    artDirector: "Peter Whorf",
    note: "Utilized practical illusion with shaving cream for durability under hot studio lights."
  };
}
