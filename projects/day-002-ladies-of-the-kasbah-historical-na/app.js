const chapters = [
  "Dublin, 1888: Whispers echo through the gaslit cobblestones regarding the notorious theatrical spectacle that captured the city's imagination and scandalized polite society.",
  "Inside the velvet-draped enclosure known as the Kasbah, boundaries blurred between Victorian propriety and orientalist fantasy crafted for the Dublin stage.",
  "At the heart of the enigma stood women whose bold defiance of convention turned them into permanent fixtures of Ireland's underground folklore."
];
let currentChapter = 0;
function updateDisplay() {
  const box = document.getElementById('story-box');
  if (box) {
    box.innerText = chapters[currentChapter];
  }
}
function nextChapter() {
  currentChapter = (currentChapter + 1) % chapters.length;
  updateDisplay();
}
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', updateDisplay);
}
if (typeof module !== 'undefined') {
  module.exports = { chapters, getChapter: idx => chapters[idx] };
}