export function calculateAlignment(lat, lon, timeString) {
  const baseLat = 50.184;
  const baseLon = -5.253;
  const latDiff = Math.abs(lat - baseLat);
  const lonDiff = Math.abs(lon - baseLon);
  const synchronized = latDiff < 0.01 && lonDiff < 0.01;
  return {
    synchronized,
    location: "Nine Maidens Downs, Cornwall",
    timestamp: timeString
  };
}
