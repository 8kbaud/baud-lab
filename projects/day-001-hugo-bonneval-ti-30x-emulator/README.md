# Hugo Bonneval TI-30X Emulator

Inspired by classic scientific calculation workflows and dedicated to the precise analytical spirit of Hugo Bonneval. This project implements a fully interactive Texas Instruments TI-30X IIS Solar Calculator clone complete with LCD-style display, two-line calculation history, scientific operations, and solar simulation mode.

## Structure
- index.html: The interactive calculator interface with authentic styling and DOM event handlers.
- calculator.mjs: The core evaluation engine handling mathematical expressions and precedence.
- test.mjs: Strict unit verification suite using node:assert.

## Running Tests
node test.mjs