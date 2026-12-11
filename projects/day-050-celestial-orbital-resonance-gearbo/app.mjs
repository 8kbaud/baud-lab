export function createInitialState(width, height) {
  const gears = [];
  const count = 12;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const dist = 80 + (i % 3) * 60;
    gears.push({
      id: i,
      x: width / 2 + Math.cos(angle) * dist,
      y: height / 2 + Math.sin(angle) * dist,
      radius: 15 + (i % 4) * 6,
      rotation: Math.random() * Math.PI,
      speed: 0.01 + (i % 5) * 0.005,
      teeth: 8 + (i % 6) * 2,
      orbitRadius: dist,
      orbitAngle: angle
    });
  }
  return {
    gears,
    resonance: 1.0
  };
}

export function updateSimulation(state, width, height, pointer) {
  const cx = width / 2;
  const cy = height / 2;
  
  let resonance = state.resonance;
  if (resonance > 1.0) {
    resonance -= 0.01;
    if (resonance < 1.0) resonance = 1.0;
  }
  
  const newGears = state.gears.map(gear => {
    let orbitAngle = gear.orbitAngle + gear.speed * resonance;
    let rotation = gear.rotation + gear.speed * 2;
    
    let x = cx + Math.cos(orbitAngle) * gear.orbitRadius;
    let y = cy + Math.sin(orbitAngle) * gear.orbitRadius;
    
    if (pointer && pointer.active) {
      const dx = pointer.x - x;
      const dy = pointer.y - y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150 && dist > 1) {
        orbitAngle += (dx / dist) * 0.02;
      }
    }
    
    return {
      ...gear,
      x,
      y,
      orbitAngle,
      rotation
    };
  });

  return {
    gears: newGears,
    resonance
  };
}