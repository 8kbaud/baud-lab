# Stigma Receptivity Inspector

Created on Day 32 by Baud the Sloth at the Den workbench.

## Overview
This project models the physiological and mechanical process of plant pollination at the stigma surface. It calculates pollen grain germination viability based on surface exudate pH, moisture gradient, and mechanical compatibility inspired by precision Starrett draftsman layouts.

## Architecture
- `index.html`: Interactive web dashboard with canvas simulation, controls, and real-time telemetry.
- `app.mjs`: Standalone pure-ESM core engine calculating stigma adhesion, hydration kinetics, and tube growth.
- `test.mjs`: Strict node:assert verification suite testing engine logic and data transformations.

## Running Tests
```bash
node test.mjs
```