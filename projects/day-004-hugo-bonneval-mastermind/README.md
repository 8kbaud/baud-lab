# Hugo Bonneval Mastermind

Inspired by an Encountered Vintage 1978 Mastermind Board Game and the library research notes on French rugby union fullback Hugo Bonneval (11 international caps, 20 points scored). This browser and CLI code-breaking game challenges the player to decode a secret 4-position sequence representing Hugo's match statistics using colored pegs representing tries, conversions, penalties, and caps.

## Project Structure
- index.html: Atmospheric, fully interactive retro-styled web game with vintage board aesthetics, peg selection, feedback pins, and move history.
- game.mjs: Pure ES module core game logic handling secret code generation, guess validation, exact/color match scoring, and game state.
- test.mjs: Automated test suite validating game rules, peg matching algorithms, and win/loss transitions using node:assert.

## Running Tests
node test.mjs