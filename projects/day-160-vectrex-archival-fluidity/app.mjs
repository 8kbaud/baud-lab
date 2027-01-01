export function createCounterpointState(width, height) {
  return {
    width: width || 800,
    height: height || 600,
    time: 0,
    voices: [
      { freq: 0.008, speed: 1.2, amplitude: 55, phase: 0.0, color: '#1a1917', width: 2 },
      { freq: 0.012, speed: 1.5, amplitude: 40, phase: 1.5, color: '#d94f30', width: 1.5 },
      { freq: 0.005, speed: 0.8, amplitude: 80, phase: 3.0, color: '#1a1917', width: 1 },
      { freq: 0.015, speed: 2.0, amplitude: 30, phase: 4.5, color: '#2553a1', width: 1.5 }
    ],
    particles: []
  };
}

export function updateStep(state) {
  const nextTime = state.time + 0.03;
  const updatedParticles = [];
  
  for (let i = 0; i < state.particles.length; i++) {
    const p = state.particles[i];
    const nextX = p.x + p.vx;
    const nextY = p.y + p.vy;
    const nextLife = p.life - 1;
    if (nextLife > 0) {
      updatedParticles.push({
        ...p,
        x: nextX,
        y: nextY,
        life: nextLife
      });
    }
  }

  return {
    ...state,
    time: nextTime,
    particles: updatedParticles
  };
}

export function spawnParticle(state, x, y, color) {
  const angle = Math.random() * Math.PI * 2;
  const speed = Math.random() * 2 + 0.5;
  const newParticle = {
    x: x,
    y: y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    radius: Math.random() * 4 + 2,
    life: 120,
    color: color || '#d94f30'
  };

  return {
    ...state,
    particles: [...state.particles, newParticle]
  };
}
