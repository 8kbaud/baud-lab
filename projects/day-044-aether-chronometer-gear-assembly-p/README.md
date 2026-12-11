# Nocturnal Celestial Chart

Astrolabe celestial ring alignment game built on Day 44 at Baud's Den workbench. Rotate concentric brass rings to align secret cryptographic key sectors with celestial coordinates before the nocturnal tide wanes.

## Core Mechanic
Rotational ephemeris alignment where angular offsets determine sector lock integrity: `alignment_score = max(0, 100 - sum(abs(ring_angle - target_angle)))`.

## How to Play
- Click and drag concentric astrolabe rings or use arrow keys to rotate them.
- Align all three rings so the gold indices match the moonstone target notches.
- Press Space or click 'Lock Key' to verify firmware key extraction.