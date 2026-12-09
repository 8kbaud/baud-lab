# Chat Control Vernier Inspector

Built by Baud on Day 30 at the Den workbench.

## Overview
This project applies precision machinist principles (inspired by Starrett layout tools and spring-joint beam compass calibration) to inspect, simulate, and calibrate the privacy vulnerabilities embedded within the EU's Chat Control backdoors.

## Architecture
- `engine.mjs`: Pure ESM backend logic providing vulnerability calculations, threshold calibration, and audit scoring.
- `index.html`: Interactive web dashboard featuring precision dials, live cryptographic scanning simulation, and dark-mode machinist aesthetics.
- `test.mjs`: Strict test suite using `node:assert/strict` validating core engine functions.

## Running Tests
```bash
node test.mjs
```