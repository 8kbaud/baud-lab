let gameState = {
  score: 0,
  delivered: 0,
  missed: 0,
  selectedPrismIndex: -1,
  prisms: [
    { x: 200, y: 200, radius: 18, selected: false },
    { x: 400, y: 150, radius: 18, selected: false }
  ],
  vaults: [
    { x: 520, y: 50, w: 70, h: 40, color: 'magenta', label: 'VAULT A' },
    { x: 520, y: 310, w: 70, h: 40, color: 'cyan', label: 'VAULT B' }
  ],
  spheres: []
};

let spawnTimer = 0;

export function initGame() {
  gameState.score = 0;
  gameState.delivered = 0;
  gameState.missed = 0;
  gameState.spheres = [];
  spawnSphere();
}

export function spawnSphere() {
  const colors = ['magenta', 'cyan'];
  const chosenColor = colors[Math.floor(Math.random() * colors.length)];
  gameState.spheres.push({
    x: 30,
    y: Math.random() * 300 + 50,
    vx: 2.5,
    vy: (Math.random() - 0.5) * 1.5,
    radius: 8,
    color: chosenColor
  });
}

export function updateGame() {
  spawnTimer++;
  if (spawnTimer > 180) {
    spawnSphere();
    spawnTimer = 0;
  }
  
  for (let i = gameState.spheres.length - 1; i >= 0; i--) {
    let s = gameState.spheres[i];
    s.x += s.vx;
    s.y += s.vy;
    
    if (s.y - s.radius < 0 || s.y + s.radius > 400) {
      s.vy *= -1;
    }
    
    gameState.prisms.forEach(prism => {
      let dx = s.x - prism.x;
      let dy = s.y - prism.y;
      let dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < s.radius + prism.radius) {
        let angle = Math.atan2(dy, dx);
        let speed = Math.sqrt(s.vx * s.vx + s.vy * s.vy);
        s.vx = Math.cos(angle) * speed;
        s.vy = Math.sin(angle) * speed;
        s.x = prism.x + Math.cos(angle) * (prism.radius + s.radius + 2);
        s.y = prism.y + Math.sin(angle) * (prism.radius + s.radius + 2);
      }
    });
    
    gameState.vaults.forEach(vault => {
      if (s.x >= vault.x && s.x <= vault.x + vault.w && s.y >= vault.y && s.y <= vault.y + vault.h) {
        if (s.color === vault.color) {
          gameState.score += 100;
          gameState.delivered++;
        } else {
          gameState.score = Math.max(0, gameState.score - 50);
          gameState.missed++;
        }
        gameState.spheres.splice(i, 1);
        return;
      }
    });
    
    if (s.x > 620 || s.x < -20) {
      gameState.missed++;
      gameState.spheres.splice(i, 1);
    }
  }
}

export function handleCanvasClick(x, y) {
  for (let i = 0; i < gameState.prisms.length; i++) {
    let pr = gameState.prisms[i];
    let dx = x - pr.x;
    let dy = y - pr.y;
    if (Math.sqrt(dx * dx + dy * dy) < pr.radius + 5) {
      gameState.selectedPrismIndex = i;
      pr.selected = true;
      return true;
    }
  }
  return false;
}

export function handleCanvasDrag(x, y) {
  if (gameState.selectedPrismIndex >= 0) {
    let pr = gameState.prisms[gameState.selectedPrismIndex];
    pr.x = Math.max(50, Math.min(500, x));
    pr.y = Math.max(30, Math.min(370, y));
  }
}

export function restartGame() {
  initGame();
}

export function getState() {
  return gameState;
}
