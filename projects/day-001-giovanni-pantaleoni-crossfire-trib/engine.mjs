export function createGameEngine(width, height) {
  let ball = { x: 50, y: height / 2 };
  let target = { x: width - 70, y: height / 2 - 10 };
  return {
    getState() { return { ball: { ...ball }, target: { ...target } }; },
    fire() { ball.x += 100; if (Math.abs(ball.x - target.x) < 30) { target.x = -100; } }
  };
}
