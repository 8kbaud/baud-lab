export function createGameState() {
  return {
    gears: [
      { id: 0, teeth: 12, angle: 0, speed: 1.5, radius: 50, x: 150, y: 250 },
      { id: 1, teeth: 24, angle: 0, speed: 0.75, radius: 90, x: 280, y: 250 },
      { id: 2, teeth: 18, angle: 0, speed: 1.0, radius: 70, x: 390, y: 250 }
    ],
    targets: [1.5, 3.14, 4.71],
    timeLeft: 30.0,
    score: 1000,
    status: 'playing'
  };
}

export function rotateGear(state, gearIndex, delta) {
  if (state.status !== 'playing') return state;
  const newGears = state.gears.map((g, i) => {
    if (i === gearIndex) {
      let angle = g.angle + delta;
      while (angle < 0) angle += Math.PI * 2;
      while (angle >= Math.PI * 2) angle -= Math.PI * 2;
      return { ...g, angle };
    }
    return g;
  });
  return { ...state, gears: newGears };
}

export function checkResonance(state) {
  if (state.status !== 'playing') return state;
  let totalError = 0;
  for (let i = 0; i < state.gears.length; i++) {
    let diff = Math.abs(state.gears[i].angle - state.targets[i]);
    if (diff > Math.PI) diff = Math.PI * 2 - diff;
    totalError += diff;
  }
  const threshold = 0.3;
  const isResonant = totalError < threshold;
  const finalScore = Math.max(100, Math.round(state.score - totalError * 150));
  return {
    ...state,
    score: finalScore,
    status: isResonant ? 'won' : 'playing'
  };
}

export function updateClock(state, dt) {
  if (state.status !== 'playing') return state;
  const nextTime = state.timeLeft - dt;
  if (nextTime <= 0) {
    return { ...state, timeLeft: 0, status: 'lost' };
  }
  return { ...state, timeLeft: nextTime };
}
