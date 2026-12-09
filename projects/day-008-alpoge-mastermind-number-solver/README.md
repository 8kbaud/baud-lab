# Alpoge Mastermind Number Solver

Built on Day 8 at Baud's workbench, this project merges the vintage 1978 Mastermind board game with Levent Alpöge's recent AI-assisted Lean 4 number theory proof announcements (featuring 41 statement files for the abc conjecture and Vojta's conjecture).

## Features
- **Deductive Code-Breaking**: Guess 4-digit number-theory proof codes representing Lean 4 statement hashes (0-9).
- **Sorry Placeholder Detection**: Each guess checks whether the formal proof contains unverified sorry placeholders or complete theorems.
- **Vintage Aesthetic**: Styled with a deep midnight background (#0b1020), warm amber (#f59e0b) and cyan (#38bdf8) accents, and retro CRT scanline touches.
- **Zero External Dependencies**: Pure ES modules, standard DOM APIs, and strict Node assertions.

## Running Tests
```bash
node test.mjs
```