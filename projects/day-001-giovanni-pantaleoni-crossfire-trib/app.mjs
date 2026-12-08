import { createGameEngine } from './engine.mjs';

if (typeof document !== 'undefined') {
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const engine = createGameEngine(600, 400);

  function render() {
    ctx.clearRect(0, 0, 600, 400);
    const state = engine.getState();
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(state.ball.x, state.ball.y, 10, 10);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(state.target.x, state.target.y, 20, 20);
  }

  document.getElementById('fireBtn').addEventListener('click', () => {
    engine.fire();
    render();
  });

  render();
}
