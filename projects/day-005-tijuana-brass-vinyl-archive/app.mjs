export const catalog = [
  { id: 1, title: "Whipped Cream", duration: "2:44", style: "Instrumental Pop", bpm: 112 },
  { id: 2, title: "A Taste of Honey", duration: "2:43", style: "Bossa Nova", bpm: 104 },
  { id: 3, title: "Green Peppers", duration: "1:48", style: "Mariachi Jazz", bpm: 120 },
  { id: 4, title: "Whipped Cream Reprise", duration: "0:30", style: "Latin Pop", bpm: 115 }
];

export function calculateGrooveWidth(radius) {
  return (radius % 5 === 0) ? 3.5 : 2.8;
}

export function simulateAudioTone(bpm, isPlaying) {
  if (!isPlaying) return null;
  return `Simulating brass tone at ${bpm} BPM with Tijuana groove resonance.`;
}
